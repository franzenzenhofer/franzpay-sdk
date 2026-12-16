/** Per-call options, the last argument of every resource method. */
export interface RequestOptions {
    /** Replays the same result for the same key. Default: a fresh random UUID on every POST. */
    readonly idempotencyKey?: string;
    readonly signal?: AbortSignal;
    /** Send no API key for this call (public endpoints). Set for you on operations that need no key. */
    readonly anonymous?: boolean;
    /** Extra HTTP headers. */
    readonly headers?: Readonly<Record<string, string>>;
}
export interface FranzPayOptions {
    /** API origin. Default: env FRANZPAY_API_BASE (Node), else https://franzpay.franzai.com */
    readonly baseUrl?: string;
    /** Your own fetch (tests, proxies, edge runtimes). Default: the global fetch. */
    readonly fetch?: typeof fetch;
    /** Retries after a network error (never after an API answer). Default 2. */
    readonly maxNetworkRetries?: number;
}
/** What every list endpoint returns (Stripe list envelope). */
export interface PageLike<T> {
    readonly data: readonly T[];
    readonly has_more: boolean;
}
/** An awaitable first page that is also an async iterator over ALL pages. */
export type ListPromise<T, P extends PageLike<T> = PageLike<T>> = Promise<P> & AsyncIterable<T> & {
    /** Walks every page lazily: `for await (const item of list.autoPagingIterate())`. */
    autoPagingIterate(): AsyncGenerator<T, void, undefined>;
    /** Collects items across pages. `limit` stops the walk (required, like stripe-node). */
    autoPagingToArray(options: {
        readonly limit: number;
    }): Promise<T[]>;
};
export type HttpMethod = "GET" | "POST" | "DELETE";
/** Who may call an operation: none = no key, pk = publishable or secret key, sk = secret key. */
export type OpAuth = "none" | "pk" | "sk" | "admin";
