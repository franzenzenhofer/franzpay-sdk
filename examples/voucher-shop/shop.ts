import { createShop, fes, formatFes, FranzPay, honoWebhook, waitForEvent } from "../../src";

// A voucher shop in one file: products, a checkout session per order, a verified webhook. FES is play money.
const { client: fp, secret_key: secretKey } = await FranzPay.signup({ name: "Voucher Shop" });
console.log(`shop key ${secretKey.slice(0, 12)}... start balance ${formatFes((await fp.balance.retrieve()).available[0]?.amount ?? 0)}`);

const shop = createShop({
  client: fp,
  products: [
    { name: "Voucher 10", price: fes(10) },
    { name: "Voucher 25", price: fes("25,00") },
  ],
  successUrl: "https://example.com/thanks?session={CHECKOUT_SESSION_ID}",
});

const session = await shop.checkout("Voucher 25", { reference: "ORDER-1", metadata: { motif: "stars" } });
console.log(`send the buyer to ${session.url}`);

// Your own orders: what was ordered and what it costs. A real shop keeps them in its database.
const orders = new Map([["ORDER-1", { amount: fes("25,00"), delivered: false }]]);

/** Delivers an order once, and only when FranzPay confirms that exactly this order was paid in full. */
const fulfilOnce = async (sessionId: string): Promise<void> => {
  const proof = await fp.checkout.sessions.retrieve(sessionId);
  const order = orders.get(proof.client_reference_id ?? "");
  if (order === undefined || proof.payment_status !== "paid" || proof.amount_total !== order.amount) {
    console.error(`session ${sessionId} does not fit an order: look at it by hand`);
    return;
  }
  if (order.delivered) return;
  order.delivered = true;
  console.log(`deliver ${proof.client_reference_id}`);
};

// Wait for THIS payment without a webhook server (scripts, tests, agents) ...
await waitForEvent(fp, { type: "checkout.session.completed", timeoutMs: 120_000, match: (event) => event.data.object["id"] === session.id });
await fulfilOnce(session.id);

// ... or receive it in your server. Mount on any Hono app: app.post("/webhook", webhook)
export const webhook = honoWebhook(process.env["FRANZPAY_WEBHOOK_SECRET"] ?? "", async (event) => {
  if (event.type === "checkout.session.completed") await fulfilOnce(String(event.data.object["id"]));
});
