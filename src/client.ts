import type { FranzPayOptions, HttpMethod, RequestOptions } from "./core-types";
import type { Params } from "./encode";
import { OPS } from "./generated/ops";
import type { AccountsCreateParams, AccountsCreateResult, FranzPayResources } from "./generated/types";
import { buildResources } from "./resources";
import type { Tree } from "./resources";
import { Transport } from "./transport";

/** Marks a client that sends no API key (only public endpoints such as sign-up work). */
const ANONYMOUS = Symbol("franzpay.anonymous");

/** What sign-up returns plus a client already authenticated with the new secret key. */
export type SignupResult = AccountsCreateResult & { readonly client: FranzPay };

export class FranzPayClient {
  private readonly transport: Transport;

  public constructor(apiKey: string | typeof ANONYMOUS, options: FranzPayOptions = {}) {
    if (apiKey !== ANONYMOUS && (typeof apiKey !== "string" || apiKey === "")) {
      throw new TypeError("FranzPay needs an API key: new FranzPay(\"sk_fes_...\"). Get one with FranzPay.signup({ name }).");
    }
    this.transport = new Transport(apiKey === ANONYMOUS ? undefined : apiKey, options);
    Object.assign(this, buildResources(OPS, this.transport) as Tree);
  }

  /** The API origin this client talks to. */
  public get baseUrl(): string {
    return this.transport.baseUrl;
  }

  /** Any endpoint, also ones the SDK has no method for: `fp.request("GET", "/v1/balance")`. */
  public request<T = unknown>(method: HttpMethod, path: string, params?: Params, options?: RequestOptions): Promise<T> {
    return this.transport.request<T>(method, path, params, options);
  }

  /** A client without a key, for public endpoints (sign-up, the public room). */
  public static anonymous(options: FranzPayOptions = {}): FranzPay {
    return new FranzPayClient(ANONYMOUS, options) as FranzPay;
  }

  /** Creates an account with 2.000,00 FES play money and a client for it. No key needed. */
  public static async signup(params: AccountsCreateParams, options: FranzPayOptions = {}): Promise<SignupResult> {
    const created = await FranzPayClient.anonymous(options).accounts.create(params);
    return { ...created, client: new FranzPayClient(created.secret_key, options) as FranzPay };
  }
}

export type FranzPay = FranzPayClient & FranzPayResources;

export interface FranzPayConstructor {
  new (apiKey: string, options?: FranzPayOptions): FranzPay;
  anonymous(options?: FranzPayOptions): FranzPay;
  signup(params: AccountsCreateParams, options?: FranzPayOptions): Promise<SignupResult>;
}

/** `new FranzPay("sk_fes_...")`: the typed client. Resources like `fp.customers.create(...)` are generated from the API spec. */
export const FranzPay: FranzPayConstructor = FranzPayClient as unknown as FranzPayConstructor;
