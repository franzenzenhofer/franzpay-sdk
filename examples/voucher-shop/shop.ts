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

// Wait for the payment without a webhook server (scripts, tests, agents) ...
const paid = await waitForEvent(fp, { type: "checkout.session.completed", timeoutMs: 120_000 });
console.log(`paid: ${paid.id}`);

// ... or receive it in your server. Mount on any Hono app: app.post("/webhook", webhook)
export const webhook = honoWebhook("whsec_from_your_endpoint", (event) => {
  if (event.type === "checkout.session.completed") console.log("fulfil order", event.data.object["client_reference_id"]);
});
