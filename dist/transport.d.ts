import type { FranzPayOptions, HttpMethod, RequestOptions } from "./core-types";
import type { Params } from "./encode";
export declare const DEFAULT_BASE_URL = "https://franzpay.franzai.com";
/** Sends authenticated JSON requests, retries network errors, maps every failure to a FranzPayError. */
export declare class Transport {
    private readonly apiKey;
    private readonly base;
    private readonly fetchImpl;
    private readonly retries;
    constructor(apiKey: string | undefined, options?: FranzPayOptions);
    get baseUrl(): string;
    request<T>(method: HttpMethod, path: string, params?: Params, options?: RequestOptions): Promise<T>;
    private buildInit;
    private send;
    private parse;
}
