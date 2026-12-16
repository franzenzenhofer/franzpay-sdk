import type { FranzPayOptions, HttpMethod, RequestOptions } from "./core-types";
import { encodeQuery } from "./encode";
import type { Params } from "./encode";
import { errorFromResponse, FranzPayError, networkError } from "./errors";

export const DEFAULT_BASE_URL = "https://franzpay.franzai.com";
const DEFAULT_RETRIES = 2;
const RETRY_BASE_MS = 250;

const envBase = (): string | undefined => {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return proc?.env?.["FRANZPAY_API_BASE"];
};

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/** Sends authenticated JSON requests, retries network errors, maps every failure to a FranzPayError. */
export class Transport {
  private readonly base: string;
  private readonly fetchImpl: typeof fetch;
  private readonly retries: number;

  public constructor(private readonly apiKey: string | undefined, options: FranzPayOptions = {}) {
    this.base = (options.baseUrl ?? envBase() ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    const custom = options.fetch;
    this.fetchImpl = custom ?? ((input, init) => globalThis.fetch(input, init));
    this.retries = options.maxNetworkRetries ?? DEFAULT_RETRIES;
  }

  public get baseUrl(): string {
    return this.base;
  }

  public async request<T>(method: HttpMethod, path: string, params?: Params, options: RequestOptions = {}): Promise<T> {
    const query = method === "POST" || params === undefined ? "" : encodeQuery(params);
    const url = `${this.base}${path}${query === "" ? "" : `?${query}`}`;
    const init = this.buildInit(method, params, options);
    const response = await this.send(url, init);
    const text = await response.text();
    if (!response.ok) throw errorFromResponse(response.status, text);
    return this.parse<T>(text, response.status);
  }

  private buildInit(method: HttpMethod, params: Params | undefined, options: RequestOptions): RequestInit {
    const headers: Record<string, string> = { accept: "application/json", ...options.headers };
    if (this.apiKey !== undefined && options.anonymous !== true) headers["authorization"] = `Bearer ${this.apiKey}`;
    const hasBody = method === "POST";
    if (hasBody) headers["content-type"] = "application/json";
    if (hasBody) headers["idempotency-key"] = options.idempotencyKey ?? crypto.randomUUID();
    return {
      method,
      headers,
      ...(hasBody ? { body: JSON.stringify(params ?? {}) } : {}),
      ...(options.signal === undefined ? {} : { signal: options.signal }),
    };
  }

  private async send(url: string, init: RequestInit): Promise<Response> {
    let lastError: unknown;
    for (let attempt = 0; attempt <= this.retries; attempt += 1) {
      try {
        return await this.fetchImpl(url, init);
      } catch (error) {
        lastError = error;
        if (init.signal?.aborted === true) break;
        if (attempt < this.retries) await sleep(RETRY_BASE_MS * 2 ** attempt);
      }
    }
    throw networkError(this.base, lastError);
  }

  private parse<T>(text: string, status: number): T {
    try {
      return JSON.parse(text) as T;
    } catch {
      throw new FranzPayError({ message: `Response is not JSON: ${text.slice(0, 200)}`, status, code: "invalid_response" });
    }
  }
}
