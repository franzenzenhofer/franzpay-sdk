import type { FranzPayClient } from "./client";
import { FranzPayError } from "./errors";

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
  readonly client_reference_id: string | null;
  readonly metadata: Readonly<Record<string, string>>;
}

export interface Shop {
  /** Creates every product with its price once (safe to call again) and returns name -> price id. */
  setup(): Promise<ReadonlyMap<string, string>>;
  /** A hosted checkout session for one product of the shop. Send the buyer to `session.url`. */
  checkout(productName: string, options?: CheckoutOptions): Promise<ShopSession>;
}

interface CreatedProduct {
  readonly id: string;
  readonly default_price: string | { readonly id: string } | null;
}

const priceIdOf = (product: CreatedProduct): string => {
  const price = product.default_price;
  const id = typeof price === "string" ? price : price?.id;
  if (id === undefined) throw new FranzPayError({ message: `Product ${product.id} has no default price.`, status: 0, code: "shop_setup_failed" });
  return id;
};

/** The voucher-shop recipe in one call: products with prices, then one checkout session per order. */
export const createShop = (config: ShopConfig): Shop => {
  const prices = new Map<string, string>();
  const { client } = config;

  const setup = async (): Promise<ReadonlyMap<string, string>> => {
    for (const product of config.products) {
      if (prices.has(product.name)) continue;
      const created = await client.request<CreatedProduct>("POST", "/v1/products", {
        name: product.name,
        ...(product.description === undefined ? {} : { description: product.description }),
        default_price_data: { currency: "fes", unit_amount: product.price },
      });
      prices.set(product.name, priceIdOf(created));
    }
    return prices;
  };

  const checkout = async (productName: string, options: CheckoutOptions = {}): Promise<ShopSession> => {
    const known = await setup();
    const price = known.get(productName);
    if (price === undefined) {
      throw new FranzPayError({
        message: `Unknown product "${productName}".`,
        status: 0,
        type: "invalid_request_error",
        code: "resource_missing",
        fix: `Use one of: ${config.products.map((p) => p.name).join(", ")}.`,
      });
    }
    return client.request<ShopSession>("POST", "/v1/checkout/sessions", {
      mode: "payment",
      line_items: [{ price, quantity: options.quantity ?? 1 }],
      ...(config.successUrl === undefined ? {} : { success_url: config.successUrl }),
      ...(config.cancelUrl === undefined ? {} : { cancel_url: config.cancelUrl }),
      ...(options.reference === undefined ? {} : { client_reference_id: options.reference }),
      ...(options.metadata === undefined ? {} : { metadata: options.metadata }),
    });
  };

  return { setup, checkout };
};
