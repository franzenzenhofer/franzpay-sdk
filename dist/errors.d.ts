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
export declare class FranzPayError extends Error {
    readonly type: string;
    readonly code: string | undefined;
    readonly param: string | undefined;
    readonly fix: string | undefined;
    readonly doc_url: string | undefined;
    /** HTTP status, 0 when the server was never reached. */
    readonly status: number;
    /** The parsed response body (or the raw text when it was not JSON). */
    readonly raw: unknown;
    constructor(init: FranzPayErrorInit);
}
/** A webhook body that was not signed by your endpoint secret (or is too old). */
export declare class FranzPaySignatureError extends FranzPayError {
    constructor(message: string, fix: string);
}
/** Builds the error for a non-2xx response; never throws on odd bodies. */
export declare const errorFromResponse: (status: number, text: string) => FranzPayError;
export declare const networkError: (base: string, cause: unknown) => FranzPayError;
