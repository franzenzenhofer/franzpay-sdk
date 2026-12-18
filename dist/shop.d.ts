import type { FranzPayClient } from "./client";
export interface ShopProduct {
    readonly name: string;
    /** Price in integer cents of FES: use fes("25,00"). */
    readonly price: number;
    readonly description?: string;
}
export interface ShopConfig {
    readonly client: FranzPayClient;
    readonly products: readonly ShopProduct[];
    /** Where the hosted checkout sends the buyer after paying. */
    readonly successUrl?: string;
    readonly cancelUrl?: string;
}
export interface CheckoutOptions {
    /** Your own order id, returned on the session and in the webhook. */
    readonly reference?: string;
    readonly quantity?: number;
    readonly metadata?: Readonly<Record<string, string>>;
}
export interface ShopSession {
    readonly id: string;
    /** The hosted checkout page to send the buyer to. */
    readonly url: string | null;
    readonly status: string;
    readonly payment_status: string;
    /** What the buyer pays, in cents: compare it with your own order before you deliver. */
    readonly amount_total: number;
    readonly client_reference_id: string | null;
    readonly metadata: Readonly<Record<string, string>>;
}
export interface Shop {
    /** Creates the products that do not exist yet (same name and price = exists) and returns name -> price id. */
    setup(): Promise<ReadonlyMap<string, string>>;
    /** A hosted checkout session for one product of the shop. Send the buyer to `session.url`. */
    checkout(productName: string, options?: CheckoutOptions): Promise<ShopSession>;
}
/** The voucher-shop recipe in one call: products with prices, then one checkout session per order. */
export declare const createShop: (config: ShopConfig) => Shop;
