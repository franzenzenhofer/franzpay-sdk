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
  /** Only events after this event id. Default: with `match` also the latest earlier events, without it only events from now on. */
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

const eventPage = (client: FranzPayClient, type: EventType, after: string | undefined): Promise<EventPage> =>
  client.request<EventPage>("GET", "/v1/events", { type, limit: PAGE_SIZE, ...(after === undefined ? {} : { after }) });

/**
 * Polls GET /v1/events?after= until an event of `type` arrives (no webhook server needed: ideal for scripts and tests).
 * With `match`, a fitting event from before the call counts too: a buyer may pay before the shop starts to wait.
 * Throws FranzPayError code `event_timeout` when nothing arrives in `timeoutMs`.
 */
export const waitForEvent = async (client: FranzPayClient, options: WaitForEventOptions): Promise<FranzPayEvent> => {
  const deadline = Date.now() + (options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const { type, match } = options;
  let cursor = options.after;
  if (cursor === undefined) {
    const earlier = await eventPage(client, type, undefined);
    const found = match === undefined ? undefined : earlier.data.find(match);
    if (found !== undefined) return found;
    cursor = earlier.data[0]?.id;
  }
  for (;;) {
    const page = await eventPage(client, type, cursor);
    const found = page.data.find((event) => match?.(event) ?? true);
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
