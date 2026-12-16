import type { FranzPayEvent } from "./webhook";
export type EventHandler = (event: FranzPayEvent) => void | Promise<void>;
/** The part of a Hono context these handlers use (no hono dependency needed). */
export interface HonoLikeContext {
    readonly req: {
        text(): Promise<string>;
        header(name: string): string | undefined;
    };
    json(body: unknown, status?: number): Response;
}
/** `app.post("/webhook", honoWebhook(secret, async (event) => { ... }))`. 400 on a bad signature, 500 if your handler throws (FranzPay retries). */
export declare const honoWebhook: (secret: string, onEvent: EventHandler) => (c: HonoLikeContext) => Promise<Response>;
/** The part of an Express request these handlers use. `body` is a Buffer/string from express.raw(), or `rawBody` is set. */
export interface ExpressLikeRequest {
    readonly headers: Readonly<Record<string, string | string[] | undefined>>;
    readonly body?: unknown;
    readonly rawBody?: unknown;
}
export interface ExpressLikeResponse {
    status(code: number): {
        json(body: unknown): unknown;
    };
}
/** `app.post("/webhook", express.raw({ type: "application/json" }), expressWebhook(secret, async (event) => { ... }))`. */
export declare const expressWebhook: (secret: string, onEvent: EventHandler) => (request: ExpressLikeRequest, response: ExpressLikeResponse) => Promise<void>;
