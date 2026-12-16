import type { FranzPayClient } from "./client";
import { FranzPayError } from "./errors";
import type { EventType } from "./generated/events";
import type { FranzPayEvent } from "./webhook";

const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_INTERVAL_MS = 750;
const PAGE_SIZE = 100;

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

interface EventPage {
  readonly data: readonly FranzPayEvent[];
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/** Newest event id, the starting point for "from now on". */
const newestEventId = async (client: FranzPayClient): Promise<string | undefined> => {
  const page = await client.request<EventPage>("GET", "/v1/events", { limit: 1 });
  return page.data[0]?.id;
};

/**
 * Polls GET /v1/events?after= until an event of `type` arrives (no webhook server needed: ideal for scripts and tests).
 * Throws FranzPayError code `event_timeout` when nothing arrives in `timeoutMs`.
 */
export const waitForEvent = async (client: FranzPayClient, options: WaitForEventOptions): Promise<FranzPayEvent> => {
  const deadline = Date.now() + (options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  let cursor = options.after ?? (await newestEventId(client));
  for (;;) {
    const page = await client.request<EventPage>("GET", "/v1/events", { limit: PAGE_SIZE, ...(cursor === undefined ? {} : { after: cursor }) });
    const found = page.data.find((event) => event.type === options.type && (options.match?.(event) ?? true));
    if (found !== undefined) return found;
    cursor = page.data.at(-1)?.id ?? cursor;
    if (Date.now() >= deadline) break;
    await sleep(options.intervalMs ?? DEFAULT_INTERVAL_MS);
  }
  throw new FranzPayError({
    message: `No ${options.type} event arrived within ${options.timeoutMs ?? DEFAULT_TIMEOUT_MS} ms.`,
    status: 0,
    code: "event_timeout",
    fix: "Check that the buyer paid, or raise timeoutMs. List recent events with fp.request(\"GET\", \"/v1/events\").",
  });
};
