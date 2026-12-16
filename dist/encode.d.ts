export type Params = Record<string, unknown>;
/** Stripe style bracket encoding: `{ expand: ["a"], metadata: { k: "v" } }` -> `expand[]=a&metadata[k]=v`. */
export declare const encodeQuery: (params: Params) => string;
