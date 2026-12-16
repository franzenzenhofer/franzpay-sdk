export declare const EVENT_TYPES: readonly ["checkout.session.completed", "checkout.session.expired", "payment_intent.created", "payment_intent.succeeded", "payment_intent.canceled", "refund.created", "transfer.created", "issuing_card.created", "issuing_card.updated", "payment.succeeded", "payment.received"];
export type EventType = (typeof EVENT_TYPES)[number];
/** The Stripe API version whose object shapes FranzPay follows. */
export declare const API_VERSION = "2026-09-30.endive";
