import type { FranzPayClient } from "./client";
import type { EventType } from "./generated/events";
import type { FranzPayEvent } from "./webhook";
export interface WaitForEventOptions {
    /** Event type to wait for, e.g. "checkout.session.completed". */
    readonly type: EventType;
    /** Only events after this event id. Default: only events that happen from now on. */
    readonly after?: string;
    readonly timeoutMs?: number;
    readonly intervalMs?: number;
    /** Extra check on the event, e.g. `(e) => e.data.object.id === session.id`. */
    readonly match?: (event: FranzPayEvent) => boolean;
}
/**
 * Polls GET /v1/events?after= until an event of `type` arrives (no webhook server needed: ideal for scripts and tests).
 * Throws FranzPayError code `event_timeout` when nothing arrives in `timeoutMs`.
 */
export declare const waitForEvent: (client: FranzPayClient, options: WaitForEventOptions) => Promise<FranzPayEvent>;
