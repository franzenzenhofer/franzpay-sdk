import type { HttpMethod, OpAuth } from "../core-types";
export interface OpInfo {
    readonly id: string;
    readonly method: HttpMethod;
    /** Path with {param} placeholders. */
    readonly path: string;
    readonly auth: OpAuth;
    /** SDK namespace, e.g. ["checkout", "sessions"]. */
    readonly namespace: readonly string[];
    readonly verb: string;
    /** Leading positional arguments of the SDK method. */
    readonly pathParams: readonly string[];
    /** False when the operation takes nothing but its path params. */
    readonly hasParams: boolean;
    /** List operations: the result can be iterated across pages. */
    readonly paginated: boolean;
}
export declare const OPS: readonly OpInfo[];
