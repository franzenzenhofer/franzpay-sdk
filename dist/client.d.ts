import type { FranzPayOptions, HttpMethod, RequestOptions } from "./core-types";
import type { Params } from "./encode";
import type { AccountsCreateParams, AccountsCreateResult, FranzPayResources } from "./generated/types";
/** Marks a client that sends no API key (only public endpoints such as sign-up work). */
declare const ANONYMOUS: unique symbol;
/** What sign-up returns plus a client already authenticated with the new secret key. */
export type SignupResult = AccountsCreateResult & {
    readonly client: FranzPay;
};
export declare class FranzPayClient {
    private readonly transport;
    constructor(apiKey: string | typeof ANONYMOUS, options?: FranzPayOptions);
    /** The API origin this client talks to. */
    get baseUrl(): string;
    /** Any endpoint, also ones the SDK has no method for: `fp.request("GET", "/v1/balance")`. */
    request<T = unknown>(method: HttpMethod, path: string, params?: Params, options?: RequestOptions): Promise<T>;
    /** A client without a key, for public endpoints (sign-up, the public room). */
    static anonymous(options?: FranzPayOptions): FranzPay;
    /** Creates an account with 2.000,00 FES play money and a client for it. No key needed. */
    static signup(params: AccountsCreateParams, options?: FranzPayOptions): Promise<SignupResult>;
}
export type FranzPay = FranzPayClient & FranzPayResources;
export interface FranzPayConstructor {
    new (apiKey: string, options?: FranzPayOptions): FranzPay;
    anonymous(options?: FranzPayOptions): FranzPay;
    signup(params: AccountsCreateParams, options?: FranzPayOptions): Promise<SignupResult>;
}
/** `new FranzPay("sk_fes_...")`: the typed client. Resources like `fp.customers.create(...)` are generated from the API spec. */
export declare const FranzPay: FranzPayConstructor;
export {};
