export interface FieldInfo {
    readonly name: string;
    readonly type: "string" | "integer" | "number" | "boolean" | "json";
    readonly required: boolean;
    readonly description: string;
    /** Integer cents of FES: the CLI also accepts --fes 25,00 for it. */
    readonly cents: boolean;
}
export interface OpDocs {
    readonly id: string;
    readonly summary: string;
    readonly fields: readonly FieldInfo[];
}
export declare const OP_DOCS: readonly OpDocs[];
