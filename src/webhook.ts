import { FranzPaySignatureError } from "./errors";
import type { EventType } from "./generated/events";

export const DEFAULT_TOLERANCE_SECONDS = 300;
/** Headers FranzPay signs every delivery with (the second one makes stripe-node style code work unchanged). */
export const SIGNATURE_HEADERS = ["franzpay-signature", "stripe-signature"] as const;

/** An event as delivered to your webhook and returned by GET /v1/events. */
export interface FranzPayEvent<T = Record<string, unknown>> {
  readonly id: string;
  readonly object: "event";
  readonly type: EventType;
  readonly created: number;
  readonly livemode: boolean;
  readonly data: { readonly object: T };
  readonly [extra: string]: unknown;
}

const encoder = new TextEncoder();

const toHex = (bytes: ArrayBuffer): string =>
  [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");

/** HMAC-SHA256 hex of `message`, WebCrypto only (Node 20+, Workers, Bun, browsers). */
export const hmacHex = async (secret: string, message: string): Promise<string> => {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
};

const safeEqual = (a: string, b: string): boolean => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

interface ParsedHeader {
  readonly timestamp: number;
  readonly signatures: readonly string[];
}

const parseHeader = (header: string): ParsedHeader => {
  const parts = header.split(",").map((part) => part.trim().split("="));
  const timestamp = Number(parts.find(([name]) => name === "t")?.[1]);
  const signatures = parts.filter(([name]) => name === "v1").map(([, value]) => value ?? "");
  if (!Number.isInteger(timestamp) || signatures.length === 0) {
    throw new FranzPaySignatureError(
      "The signature header has no timestamp (t=) or no v1 signature.",
      "Pass the raw FranzPay-Signature header value, e.g. t=1700000000,v1=abc...",
    );
  }
  return { timestamp, signatures };
};

const parseEvent = (rawBody: string): FranzPayEvent => {
  try {
    return JSON.parse(rawBody) as FranzPayEvent;
  } catch {
    throw new FranzPaySignatureError("The signed body is not JSON.", "Verify the raw request body, not a parsed object.");
  }
};

/**
 * Checks a webhook delivery exactly like stripe-node's constructEvent: HMAC-SHA256 of `<t>.<rawBody>` with the endpoint
 * secret, constant-time compare, timestamp within `toleranceSeconds`. Returns the typed event or throws FranzPaySignatureError.
 * `rawBody` must be the exact bytes received (text), never re-serialized JSON.
 */
export const verifyWebhook = async (
  rawBody: string,
  signatureHeader: string,
  secret: string,
  toleranceSeconds: number = DEFAULT_TOLERANCE_SECONDS,
): Promise<FranzPayEvent> => {
  const { timestamp, signatures } = parseHeader(signatureHeader);
  const expected = await hmacHex(secret, `${timestamp}.${rawBody}`);
  if (!signatures.some((signature) => safeEqual(signature, expected))) {
    throw new FranzPaySignatureError(
      "No signature matches the body and secret.",
      "Use the signing secret of THIS endpoint (whsec_..., shown once when it was created) and the unmodified raw body.",
    );
  }
  const age = Math.floor(Date.now() / 1000) - timestamp;
  if (toleranceSeconds > 0 && Math.abs(age) > toleranceSeconds) {
    throw new FranzPaySignatureError(
      `The timestamp is ${age} seconds off (tolerance ${toleranceSeconds}).`,
      "Reject replays on purpose; if your clock is wrong, fix it or raise toleranceSeconds.",
    );
  }
  return parseEvent(rawBody);
};
