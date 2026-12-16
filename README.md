# franzpay

TypeScript SDK for [FranzPay](https://franzpay.franzai.com/docs): Stripe-shaped payments in **FES, play money with no real value**. Typed, zero dependencies, `fetch` only. Runs on Node 20+, Bun, Cloudflare Workers and browsers (publishable key).

## Install

No npm registry needed. Import the bundle straight from the website (types in `/sdk/franzpay.d.ts`):

```html
<script type="module">
  import { FranzPay, fes } from "https://franzpay.franzai.com/sdk/franzpay.mjs";
</script>
```

Or install from GitHub (the repo root is this package, `dist/` is committed):

```sh
npm install --allow-git=root github:franzenzenhofer/franzpay-sdk
```

## Quickstart

```ts
import { FranzPay, fes, formatFes, verifyWebhook } from "franzpay";

const { client: fp } = await FranzPay.signup({ name: "Voucher Shop" }); // 2.000,00 FES, keys returned once
const product = await fp.products.create({ name: "Voucher", default_price_data: { currency: "fes", unit_amount: fes("25,00") } });
const customer = await fp.customers.create({ name: "Ada", metadata: { plan: "gold" } });
for await (const c of fp.customers.list()) console.log(c.id, c.name);   // walks every page
console.log(formatFes(2500));                                           // "25,00 FES"

// in your webhook route, with the raw body:
const event = await verifyWebhook(rawBody, request.headers.get("franzpay-signature")!, "whsec_...");
```

Existing keys: `new FranzPay("sk_fes_...")` (base URL from `baseUrl` or env `FRANZPAY_API_BASE`). Errors are `FranzPayError` (`type`, `code`, `param`, `message`, `fix`, `status`, `raw`). Every POST gets an automatic `Idempotency-Key`; network errors are retried twice.

Also: `waitForEvent`, `createShop`, `honoWebhook`, `expressWebhook`. Full reference: https://franzpay.franzai.com/docs

The resource methods and types are generated from the FranzPay API spec. FES is play money: never enter real card data.
