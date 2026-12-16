import { FranzPayError, FranzPaySignatureError } from "./errors";
import { SIGNATURE_HEADERS, verifyWebhook } from "./webhook";
import type { FranzPayEvent } from "./webhook";

export type EventHandler = (event: FranzPayEvent) => void | Promise<void>;

const RAW_BODY_FIX = "Give the route the raw body: express.raw({ type: \"application/json\" }) before this handler, not express.json().";

const errorBody = (error: unknown): { error: { message: string; fix?: string; code?: string } } => {
  if (error instanceof FranzPayError) {
    return { error: { message: error.message, ...(error.fix === undefined ? {} : { fix: error.fix }), ...(error.code === undefined ? {} : { code: error.code }) } };
  }
  return { error: { message: error instanceof Error ? error.message : String(error) } };
};

const statusOf = (error: unknown): number => (error instanceof FranzPaySignatureError ? 400 : 500);

/** The part of a Hono context these handlers use (no hono dependency needed). */
export interface HonoLikeContext {
  readonly req: { text(): Promise<string>; header(name: string): string | undefined };
  json(body: unknown, status?: number): Response;
}

/** `app.post("/webhook", honoWebhook(secret, async (event) => { ... }))`. 400 on a bad signature, 500 if your handler throws (FranzPay retries). */
export const honoWebhook = (secret: string, onEvent: EventHandler) => async (c: HonoLikeContext): Promise<Response> => {
  try {
    const header = SIGNATURE_HEADERS.map((name) => c.req.header(name)).find((value) => value !== undefined);
    await onEvent(await verifyWebhook(await c.req.text(), header ?? "", secret));
    return c.json({ received: true });
  } catch (error) {
    return c.json(errorBody(error), statusOf(error));
  }
};

/** The part of an Express request these handlers use. `body` is a Buffer/string from express.raw(), or `rawBody` is set. */
export interface ExpressLikeRequest {
  readonly headers: Readonly<Record<string, string | string[] | undefined>>;
  readonly body?: unknown;
  readonly rawBody?: unknown;
}

export interface ExpressLikeResponse {
  status(code: number): { json(body: unknown): unknown };
}

const asText = (value: unknown): string | undefined => {
  if (typeof value === "string") return value;
  if (value instanceof Uint8Array) return new TextDecoder().decode(value);
  return undefined;
};

const headerOf = (request: ExpressLikeRequest): string => {
  const raw = SIGNATURE_HEADERS.map((name) => request.headers[name]).find((value) => value !== undefined);
  return (Array.isArray(raw) ? raw[0] : raw) ?? "";
};

/** `app.post("/webhook", express.raw({ type: "application/json" }), expressWebhook(secret, async (event) => { ... }))`. */
export const expressWebhook = (secret: string, onEvent: EventHandler) =>
  async (request: ExpressLikeRequest, response: ExpressLikeResponse): Promise<void> => {
    try {
      const raw = asText(request.rawBody) ?? asText(request.body);
      if (raw === undefined) throw new FranzPaySignatureError("The request body is not raw text.", RAW_BODY_FIX);
      await onEvent(await verifyWebhook(raw, headerOf(request), secret));
      response.status(200).json({ received: true });
    } catch (error) {
      response.status(statusOf(error)).json(errorBody(error));
    }
  };
