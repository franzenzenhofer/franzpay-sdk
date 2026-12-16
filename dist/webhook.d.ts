import type { EventType } from "./generated/events";
export declare const DEFAULT_TOLERANCE_SECONDS = 300;
/** Headers FranzPay signs every delivery with (the second one makes stripe-node style code work unchanged). */
export declare const SIGNATURE_HEADERS: readonly ["franzpay-signature", "stripe-signature"];
/** An event as delivered to your webhook and returned by GET /v1/events. */
export interface FranzPayEvent<T = Record<string, unknown>> {
    readonly id: string;
    readonly object: "event";
    readonly type: EventType;
    readonly created: number;
    readonly livemode: boolean;
    readonly data: {
        readonly object: T;
    };
    readonly [extra: string]: unknown;
}
/** HMAC-SHA256 hex of `message`, WebCrypto only (Node 20+, Workers, Bun, browsers). */
export declare const hmacHex: (secret: string, message: string) => Promise<string>;
/**
 * Checks a webhook delivery exactly like stripe-node's constructEvent: HMAC-SHA256 of `<t>.<rawBody>` with the endpoint
 * secret, constant-time compare, timestamp within `toleranceSeconds`. Returns the typed event or throws FranzPaySignatureError.
 * `rawBody` must be the exact bytes received (text), never re-serialized JSON.
 */
export declare const verifyWebhook: (rawBody: string, signatureHeader: string, secret: string, toleranceSeconds?: number) => Promise<FranzPayEvent>;
