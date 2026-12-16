/** The error object FranzPay returns: `{ "error": { type, code, param, message, fix, doc_url } }`. */
export interface FranzPayErrorInit {
  readonly message: string;
  readonly status: number;
  readonly type?: string;
  readonly code?: string;
  readonly param?: string;
  readonly fix?: string;
  readonly doc_url?: string;
  readonly raw?: unknown;
}

/** Every failed call throws this. `code` is the stable machine-readable reason, `fix` says what to do next. */
export class FranzPayError extends Error {
  public readonly type: string;
  public readonly code: string | undefined;
  public readonly param: string | undefined;
  public readonly fix: string | undefined;
  public readonly doc_url: string | undefined;
  /** HTTP status, 0 when the server was never reached. */
  public readonly status: number;
  /** The parsed response body (or the raw text when it was not JSON). */
  public readonly raw: unknown;

  public constructor(init: FranzPayErrorInit) {
    super(init.message);
    this.name = "FranzPayError";
    this.type = init.type ?? "api_error";
    this.code = init.code;
    this.param = init.param;
    this.fix = init.fix;
    this.doc_url = init.doc_url;
    this.status = init.status;
    this.raw = init.raw;
  }
}

/** A webhook body that was not signed by your endpoint secret (or is too old). */
export class FranzPaySignatureError extends FranzPayError {
  public constructor(message: string, fix: string) {
    super({ message, status: 400, type: "invalid_request_error", code: "webhook_signature_invalid", fix });
    this.name = "FranzPaySignatureError";
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const optionalString = (value: unknown): string | undefined => (typeof value === "string" ? value : undefined);

/** Builds the error for a non-2xx response; never throws on odd bodies. */
export const errorFromResponse = (status: number, text: string): FranzPayError => {
  let raw: unknown = text;
  try {
    raw = JSON.parse(text);
  } catch {
    return new FranzPayError({ message: `HTTP ${status}: ${text.slice(0, 300)}`, status, code: "invalid_response", raw });
  }
  const body = isRecord(raw) && isRecord(raw["error"]) ? raw["error"] : {};
  return new FranzPayError({
    message: optionalString(body["message"]) ?? `HTTP ${status}`,
    status,
    type: optionalString(body["type"]),
    code: optionalString(body["code"]),
    param: optionalString(body["param"]),
    fix: optionalString(body["fix"]),
    doc_url: optionalString(body["doc_url"]),
    raw,
  });
};

export const networkError = (base: string, cause: unknown): FranzPayError =>
  new FranzPayError({
    message: `Could not reach ${base}: ${cause instanceof Error ? cause.message : String(cause)}`,
    status: 0,
    type: "api_connection_error",
    code: "network_error",
    fix: "Check your internet connection and the baseUrl / FRANZPAY_API_BASE setting, then retry.",
  });
