import type { OpInfo } from "./generated/ops";
import type { Transport } from "./transport";
type Method = (...args: unknown[]) => unknown;
export interface Tree {
    [name: string]: Tree | Method;
}
/** Builds `{ customers: { create, ... }, checkout: { sessions: { ... } } }` from the generated ops table. */
export declare const buildResources: (ops: readonly OpInfo[], transport: Transport) => Tree;
export {};
