// packages/franzpay/src/generated/ops.ts
var OPS = [
  { id: "customers.create", method: "POST", path: "/v1/customers", auth: "sk", namespace: ["customers"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "customers.retrieve", method: "GET", path: "/v1/customers/{id}", auth: "sk", namespace: ["customers"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "customers.update", method: "POST", path: "/v1/customers/{id}", auth: "sk", namespace: ["customers"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "customers.list", method: "GET", path: "/v1/customers", auth: "sk", namespace: ["customers"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "customers.del", method: "DELETE", path: "/v1/customers/{id}", auth: "sk", namespace: ["customers"], verb: "del", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "issuing.cardholders.create", method: "POST", path: "/v1/issuing/cardholders", auth: "sk", namespace: ["issuing", "cardholders"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "issuing.cardholders.retrieve", method: "GET", path: "/v1/issuing/cardholders/{id}", auth: "sk", namespace: ["issuing", "cardholders"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "issuing.cardholders.update", method: "POST", path: "/v1/issuing/cardholders/{id}", auth: "sk", namespace: ["issuing", "cardholders"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "issuing.cardholders.list", method: "GET", path: "/v1/issuing/cardholders", auth: "sk", namespace: ["issuing", "cardholders"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "issuing.cards.create", method: "POST", path: "/v1/issuing/cards", auth: "sk", namespace: ["issuing", "cards"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "issuing.cards.retrieve", method: "GET", path: "/v1/issuing/cards/{id}", auth: "sk", namespace: ["issuing", "cards"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "issuing.cards.update", method: "POST", path: "/v1/issuing/cards/{id}", auth: "sk", namespace: ["issuing", "cards"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "issuing.cards.list", method: "GET", path: "/v1/issuing/cards", auth: "sk", namespace: ["issuing", "cards"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "products.create", method: "POST", path: "/v1/products", auth: "sk", namespace: ["products"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "products.retrieve", method: "GET", path: "/v1/products/{id}", auth: "pk", namespace: ["products"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "products.update", method: "POST", path: "/v1/products/{id}", auth: "sk", namespace: ["products"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "products.list", method: "GET", path: "/v1/products", auth: "pk", namespace: ["products"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "products.del", method: "DELETE", path: "/v1/products/{id}", auth: "sk", namespace: ["products"], verb: "del", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "prices.create", method: "POST", path: "/v1/prices", auth: "sk", namespace: ["prices"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "prices.retrieve", method: "GET", path: "/v1/prices/{id}", auth: "pk", namespace: ["prices"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "prices.update", method: "POST", path: "/v1/prices/{id}", auth: "sk", namespace: ["prices"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "prices.list", method: "GET", path: "/v1/prices", auth: "pk", namespace: ["prices"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "payment_links.create", method: "POST", path: "/v1/payment_links", auth: "sk", namespace: ["paymentLinks"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "payment_links.retrieve", method: "GET", path: "/v1/payment_links/{id}", auth: "sk", namespace: ["paymentLinks"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_links.update", method: "POST", path: "/v1/payment_links/{id}", auth: "sk", namespace: ["paymentLinks"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_links.list", method: "GET", path: "/v1/payment_links", auth: "sk", namespace: ["paymentLinks"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "checkout.sessions.create", method: "POST", path: "/v1/checkout/sessions", auth: "pk", namespace: ["checkout", "sessions"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "checkout.sessions.retrieve", method: "GET", path: "/v1/checkout/sessions/{id}", auth: "pk", namespace: ["checkout", "sessions"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "checkout.sessions.list", method: "GET", path: "/v1/checkout/sessions", auth: "sk", namespace: ["checkout", "sessions"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "checkout.sessions.expire", method: "POST", path: "/v1/checkout/sessions/{id}/expire", auth: "sk", namespace: ["checkout", "sessions"], verb: "expire", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "checkout.sessions.list_line_items", method: "GET", path: "/v1/checkout/sessions/{id}/line_items", auth: "pk", namespace: ["checkout", "sessions"], verb: "list_line_items", pathParams: ["id"], hasParams: true, paginated: true },
  { id: "checkout.sessions.pay", method: "POST", path: "/v1/checkout/sessions/{id}/pay", auth: "sk", namespace: ["checkout", "sessions"], verb: "pay", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "checkout.sessions.pay_with_card", method: "POST", path: "/v1/checkout/sessions/{id}/pay_with_card", auth: "none", namespace: ["checkout", "sessions"], verb: "pay_with_card", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.create", method: "POST", path: "/v1/payment_intents", auth: "sk", namespace: ["paymentIntents"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "payment_intents.retrieve", method: "GET", path: "/v1/payment_intents/{id}", auth: "pk", namespace: ["paymentIntents"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.update", method: "POST", path: "/v1/payment_intents/{id}", auth: "sk", namespace: ["paymentIntents"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.confirm", method: "POST", path: "/v1/payment_intents/{id}/confirm", auth: "pk", namespace: ["paymentIntents"], verb: "confirm", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.cancel", method: "POST", path: "/v1/payment_intents/{id}/cancel", auth: "sk", namespace: ["paymentIntents"], verb: "cancel", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.list", method: "GET", path: "/v1/payment_intents", auth: "sk", namespace: ["paymentIntents"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "transfers.create", method: "POST", path: "/v1/transfers", auth: "sk", namespace: ["transfers"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "transfers.retrieve", method: "GET", path: "/v1/transfers/{id}", auth: "sk", namespace: ["transfers"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "transfers.list", method: "GET", path: "/v1/transfers", auth: "sk", namespace: ["transfers"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "refunds.create", method: "POST", path: "/v1/refunds", auth: "sk", namespace: ["refunds"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "refunds.retrieve", method: "GET", path: "/v1/refunds/{id}", auth: "sk", namespace: ["refunds"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "refunds.list", method: "GET", path: "/v1/refunds", auth: "sk", namespace: ["refunds"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "accounts.create", method: "POST", path: "/v1/accounts", auth: "none", namespace: ["accounts"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "account.retrieve", method: "GET", path: "/v1/account", auth: "sk", namespace: ["account"], verb: "retrieve", pathParams: [], hasParams: false, paginated: false },
  { id: "balance.retrieve", method: "GET", path: "/v1/balance", auth: "sk", namespace: ["balance"], verb: "retrieve", pathParams: [], hasParams: false, paginated: false },
  { id: "balance.summary", method: "GET", path: "/v1/balance/summary", auth: "sk", namespace: ["balance"], verb: "summary", pathParams: [], hasParams: false, paginated: false },
  { id: "balance_transactions.list", method: "GET", path: "/v1/balance_transactions", auth: "sk", namespace: ["balanceTransactions"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "balance_transactions.retrieve", method: "GET", path: "/v1/balance_transactions/{id}", auth: "sk", namespace: ["balanceTransactions"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "events.list", method: "GET", path: "/v1/events", auth: "sk", namespace: ["events"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "events.retrieve", method: "GET", path: "/v1/events/{id}", auth: "sk", namespace: ["events"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "events.resend", method: "POST", path: "/v1/events/{id}/resend", auth: "sk", namespace: ["events"], verb: "resend", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "webhook_endpoints.create", method: "POST", path: "/v1/webhook_endpoints", auth: "sk", namespace: ["webhookEndpoints"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "webhook_endpoints.retrieve", method: "GET", path: "/v1/webhook_endpoints/{id}", auth: "sk", namespace: ["webhookEndpoints"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "webhook_endpoints.update", method: "POST", path: "/v1/webhook_endpoints/{id}", auth: "sk", namespace: ["webhookEndpoints"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "webhook_endpoints.list", method: "GET", path: "/v1/webhook_endpoints", auth: "sk", namespace: ["webhookEndpoints"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "webhook_endpoints.del", method: "DELETE", path: "/v1/webhook_endpoints/{id}", auth: "sk", namespace: ["webhookEndpoints"], verb: "del", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "webhook_deliveries.list", method: "GET", path: "/v1/webhook_deliveries", auth: "sk", namespace: ["webhookDeliveries"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "webhook_bins.create", method: "POST", path: "/v1/webhook_bins", auth: "sk", namespace: ["webhookBins"], verb: "create", pathParams: [], hasParams: false, paginated: false },
  { id: "webhook_bins.retrieve", method: "GET", path: "/v1/webhook_bins/{id}", auth: "sk", namespace: ["webhookBins"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "room.retrieve", method: "GET", path: "/v1/room", auth: "none", namespace: ["room"], verb: "retrieve", pathParams: [], hasParams: false, paginated: false },
  { id: "wallet.receive_link", method: "POST", path: "/v1/receive_link", auth: "sk", namespace: ["wallet"], verb: "receive_link", pathParams: [], hasParams: false, paginated: false },
  { id: "wallet_links.create", method: "POST", path: "/v1/wallet_links", auth: "sk", namespace: ["walletLinks"], verb: "create", pathParams: [], hasParams: false, paginated: false }
];

// packages/franzpay/src/errors.ts
var FranzPayError = class extends Error {
  type;
  code;
  param;
  fix;
  doc_url;
  /** HTTP status, 0 when the server was never reached. */
  status;
  /** The parsed response body (or the raw text when it was not JSON). */
  raw;
  constructor(init) {
    super(init.message);
    this.name = "FranzPayError";
    this.type = init.type ?? "api_error";
    this.code = init.code;
    this.param = init.param;
    this.fix = init.fix;
    this.doc_url = init.doc_url;
    this.status = init.status;
    this.raw = init.raw;
  }
};
var FranzPaySignatureError = class extends FranzPayError {
  constructor(message, fix) {
    super({ message, status: 400, type: "invalid_request_error", code: "webhook_signature_invalid", fix });
    this.name = "FranzPaySignatureError";
  }
};
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var optionalString = (value) => typeof value === "string" ? value : void 0;
var errorFromResponse = (status, text) => {
  let raw = text;
  try {
    raw = JSON.parse(text);
  } catch {
    return new FranzPayError({ message: `HTTP ${status}: ${text.slice(0, 300)}`, status, code: "invalid_response", raw });
  }
  const body = isRecord(raw) && isRecord(raw["error"]) ? raw["error"] : {};
  return new FranzPayError({
    message: optionalString(body["message"]) ?? `HTTP ${status}`,
    status,
    type: optionalString(body["type"]),
    code: optionalString(body["code"]),
    param: optionalString(body["param"]),
    fix: optionalString(body["fix"]),
    doc_url: optionalString(body["doc_url"]),
    raw
  });
};
var networkError = (base, cause) => new FranzPayError({
  message: `Could not reach ${base}: ${cause instanceof Error ? cause.message : String(cause)}`,
  status: 0,
  type: "api_connection_error",
  code: "network_error",
  fix: "Check your internet connection and the baseUrl / FRANZPAY_API_BASE setting, then retry."
});

// packages/franzpay/src/paging.ts
var lastId = (item) => {
  const id = item?.id;
  if (typeof id === "string") return id;
  throw new FranzPayError({ message: "Cannot page: a list item has no string id.", status: 0, code: "paging_failed" });
};
async function* walk(first, fetchPage, params) {
  let page = await first;
  for (; ; ) {
    yield* page.data;
    const last = page.data.at(-1);
    if (!page.has_more || last === void 0) return;
    page = await fetchPage({ ...params, starting_after: lastId(last) });
  }
}
var toArray = async (iterator, limit) => {
  const items = [];
  for await (const item of iterator) {
    items.push(item);
    if (items.length >= limit) break;
  }
  return items;
};
var listPromise = (fetchPage, params) => {
  const first = fetchPage(params);
  const iterate = () => walk(first, fetchPage, params);
  return Object.assign(first, {
    [Symbol.asyncIterator]: iterate,
    autoPagingIterate: iterate,
    autoPagingToArray: (options) => toArray(iterate(), options.limit)
  });
};

// packages/franzpay/src/resources.ts
var fillPath = (op, ids) => op.pathParams.reduce((path, name, index) => {
  const value = ids[index];
  if (typeof value !== "string" || value === "") {
    throw new FranzPayError({
      message: `${op.id} needs the ${name} as argument ${index + 1} (a non-empty string).`,
      status: 0,
      type: "invalid_request_error",
      code: "parameter_missing",
      param: name,
      fix: `Call it as ${op.namespace.join(".")}.${op.verb}(${op.pathParams.map((p) => `<${p}>`).join(", ")}, params?).`
    });
  }
  return path.replace(`{${name}}`, encodeURIComponent(value));
}, op.path);
var methodFor = (op, transport) => (...args) => {
  try {
    return callOp(op, transport, args);
  } catch (error) {
    return Promise.reject(error);
  }
};
var callOp = (op, transport, args) => {
  const skip = op.pathParams.length;
  const path = fillPath(op, args.slice(0, skip));
  const paramsAt = op.hasParams ? skip : -1;
  const params = args[paramsAt] ?? {};
  const given = args[op.hasParams ? skip + 1 : skip];
  const options = op.auth === "none" ? { ...given, anonymous: true } : given;
  if (op.paginated) return listPromise((page) => transport.request(op.method, path, page, options), params);
  return transport.request(op.method, path, params, options);
};
var branch = (tree, name, opId) => {
  const existing = tree[name];
  if (existing === void 0) return tree[name] = {};
  if (typeof existing === "function") throw new Error(`SDK namespace clash at ${name} (${opId})`);
  return existing;
};
var buildResources = (ops, transport) => {
  const root = {};
  ops.forEach((op) => {
    const node = op.namespace.reduce((tree, name) => branch(tree, name, op.id), root);
    if (node[op.verb] !== void 0) throw new Error(`SDK method clash: ${op.id}`);
    node[op.verb] = methodFor(op, transport);
  });
  return root;
};

// packages/franzpay/src/encode.ts
var isPlainObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var collect = (key, value, out) => {
  if (value === void 0 || value === null) return;
  if (Array.isArray(value)) {
    value.forEach((item, index) => collect(isPlainObject(item) ? `${key}[${index}]` : `${key}[]`, item, out));
    return;
  }
  if (isPlainObject(value)) {
    Object.entries(value).forEach(([name, inner]) => collect(`${key}[${name}]`, inner, out));
    return;
  }
  out.push([key, String(value)]);
};
var encodeQuery = (params) => {
  const pairs = [];
  Object.entries(params).forEach(([key, value]) => collect(key, value, pairs));
  return pairs.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`).join("&");
};

// packages/franzpay/src/transport.ts
var DEFAULT_BASE_URL = "https://franzpay.franzai.com";
var DEFAULT_RETRIES = 2;
var RETRY_BASE_MS = 250;
var envBase = () => {
  const proc = globalThis.process;
  return proc?.env?.["FRANZPAY_API_BASE"];
};
var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var Transport = class {
  constructor(apiKey, options = {}) {
    this.apiKey = apiKey;
    this.base = (options.baseUrl ?? envBase() ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    const custom = options.fetch;
    this.fetchImpl = custom ?? ((input, init) => globalThis.fetch(input, init));
    this.retries = options.maxNetworkRetries ?? DEFAULT_RETRIES;
  }
  apiKey;
  base;
  fetchImpl;
  retries;
  get baseUrl() {
    return this.base;
  }
  async request(method, path, params, options = {}) {
    const query = method === "POST" || params === void 0 ? "" : encodeQuery(params);
    const url = `${this.base}${path}${query === "" ? "" : `?${query}`}`;
    const init = this.buildInit(method, params, options);
    const response = await this.send(url, init);
    const text = await response.text();
    if (!response.ok) throw errorFromResponse(response.status, text);
    return this.parse(text, response.status);
  }
  buildInit(method, params, options) {
    const headers = { accept: "application/json", ...options.headers };
    if (this.apiKey !== void 0 && options.anonymous !== true) headers["authorization"] = `Bearer ${this.apiKey}`;
    const hasBody = method === "POST";
    if (hasBody) headers["content-type"] = "application/json";
    if (hasBody) headers["idempotency-key"] = options.idempotencyKey ?? crypto.randomUUID();
    return {
      method,
      headers,
      ...hasBody ? { body: JSON.stringify(params ?? {}) } : {},
      ...options.signal === void 0 ? {} : { signal: options.signal }
    };
  }
  async send(url, init) {
    let lastError;
    for (let attempt = 0; attempt <= this.retries; attempt += 1) {
      try {
        return await this.fetchImpl(url, init);
      } catch (error) {
        lastError = error;
        if (init.signal?.aborted === true) break;
        if (attempt < this.retries) await sleep(RETRY_BASE_MS * 2 ** attempt);
      }
    }
    throw networkError(this.base, lastError);
  }
  parse(text, status) {
    try {
      return JSON.parse(text);
    } catch {
      throw new FranzPayError({ message: `Response is not JSON: ${text.slice(0, 200)}`, status, code: "invalid_response" });
    }
  }
};

// packages/franzpay/src/client.ts
var ANONYMOUS = /* @__PURE__ */ Symbol("franzpay.anonymous");
var FranzPayClient = class _FranzPayClient {
  transport;
  constructor(apiKey, options = {}) {
    if (apiKey !== ANONYMOUS && (typeof apiKey !== "string" || apiKey === "")) {
      throw new TypeError('FranzPay needs an API key: new FranzPay("sk_fes_..."). Get one with FranzPay.signup({ name }).');
    }
    this.transport = new Transport(apiKey === ANONYMOUS ? void 0 : apiKey, options);
    Object.assign(this, buildResources(OPS, this.transport));
  }
  /** The API origin this client talks to. */
  get baseUrl() {
    return this.transport.baseUrl;
  }
  /** Any endpoint, also ones the SDK has no method for: `fp.request("GET", "/v1/balance")`. */
  request(method, path, params, options) {
    return this.transport.request(method, path, params, options);
  }
  /** A client without a key, for public endpoints (sign-up, the public room). */
  static anonymous(options = {}) {
    return new _FranzPayClient(ANONYMOUS, options);
  }
  /** Creates an account with 2.000,00 FES play money and a client for it. No key needed. */
  static async signup(params, options = {}) {
    const created = await _FranzPayClient.anonymous(options).accounts.create(params);
    return { ...created, client: new _FranzPayClient(created.secret_key, options) };
  }
};
var FranzPay = FranzPayClient;

// packages/franzpay/src/generated/money.ts
var GROUPS = /\B(?=(\d{3})+(?!\d))/g;
var formatFes = (cents) => {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const whole = Math.floor(abs / 100).toString().replace(GROUPS, ".");
  const frac = (abs % 100).toString().padStart(2, "0");
  return `${sign}${whole},${frac} FES`;
};
var FES_PLAIN = /^(\d+)(?:[.,](\d{1,2}))?$/;
var FES_GROUPED = /^(\d{1,3}(?:\.\d{3})+)(?:,(\d{1,2}))?$/;
var tryParseFes = (text) => {
  const trimmed = text.trim();
  const match = FES_GROUPED.exec(trimmed) ?? FES_PLAIN.exec(trimmed);
  if (match === null) return void 0;
  const whole = (match[1] ?? "").replace(/\./g, "");
  return Number(whole) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
};
var parseFes = (text) => {
  const cents = tryParseFes(text);
  if (cents === void 0) throw new RangeError(`Not a FES amount: "${text}" (examples: 50, 12,50, 1.000,00).`);
  return cents;
};

// packages/franzpay/src/fes.ts
var CENTS_PER_FES = 100;
var FLOAT_TOLERANCE = 1e-6;
var fes = (amount) => {
  if (typeof amount === "string") return parseFes(amount);
  const cents = amount * CENTS_PER_FES;
  const rounded = Math.round(cents);
  if (!Number.isFinite(amount) || amount < 0 || Math.abs(cents - rounded) > FLOAT_TOLERANCE) {
    throw new RangeError(`Not a FES amount: ${String(amount)} (use a non-negative number with at most 2 decimals).`);
  }
  return rounded;
};

// packages/franzpay/src/generated/events.ts
var EVENT_TYPES = [
  "checkout.session.completed",
  "checkout.session.expired",
  "payment_intent.created",
  "payment_intent.succeeded",
  "payment_intent.canceled",
  "refund.created",
  "transfer.created",
  "issuing_card.created",
  "issuing_card.updated",
  "payment.succeeded",
  "payment.received"
];
var API_VERSION = "2026-09-30.endive";

// packages/franzpay/src/webhook.ts
var DEFAULT_TOLERANCE_SECONDS = 300;
var SIGNATURE_HEADERS = ["franzpay-signature", "stripe-signature"];
var encoder = new TextEncoder();
var toHex = (bytes) => [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
var hmacHex = async (secret, message) => {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
};
var safeEqual = (a, b) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};
var parseHeader = (header) => {
  const parts = header.split(",").map((part) => part.trim().split("="));
  const timestamp = Number(parts.find(([name]) => name === "t")?.[1]);
  const signatures = parts.filter(([name]) => name === "v1").map(([, value]) => value ?? "");
  if (!Number.isInteger(timestamp) || signatures.length === 0) {
    throw new FranzPaySignatureError(
      "The signature header has no timestamp (t=) or no v1 signature.",
      "Pass the raw FranzPay-Signature header value, e.g. t=1700000000,v1=abc..."
    );
  }
  return { timestamp, signatures };
};
var parseEvent = (rawBody) => {
  try {
    return JSON.parse(rawBody);
  } catch {
    throw new FranzPaySignatureError("The signed body is not JSON.", "Verify the raw request body, not a parsed object.");
  }
};
var verifyWebhook = async (rawBody, signatureHeader, secret, toleranceSeconds = DEFAULT_TOLERANCE_SECONDS) => {
  const { timestamp, signatures } = parseHeader(signatureHeader);
  const expected = await hmacHex(secret, `${timestamp}.${rawBody}`);
  if (!signatures.some((signature) => safeEqual(signature, expected))) {
    throw new FranzPaySignatureError(
      "No signature matches the body and secret.",
      "Use the signing secret of THIS endpoint (whsec_..., shown once when it was created) and the unmodified raw body."
    );
  }
  const age = Math.floor(Date.now() / 1e3) - timestamp;
  if (toleranceSeconds > 0 && Math.abs(age) > toleranceSeconds) {
    throw new FranzPaySignatureError(
      `The timestamp is ${age} seconds off (tolerance ${toleranceSeconds}).`,
      "Reject replays on purpose; if your clock is wrong, fix it or raise toleranceSeconds."
    );
  }
  return parseEvent(rawBody);
};

// packages/franzpay/src/handlers.ts
var RAW_BODY_FIX = 'Give the route the raw body: express.raw({ type: "application/json" }) before this handler, not express.json().';
var errorBody = (error) => {
  if (error instanceof FranzPayError) {
    return { error: { message: error.message, ...error.fix === void 0 ? {} : { fix: error.fix }, ...error.code === void 0 ? {} : { code: error.code } } };
  }
  return { error: { message: error instanceof Error ? error.message : String(error) } };
};
var statusOf = (error) => error instanceof FranzPaySignatureError ? 400 : 500;
var honoWebhook = (secret, onEvent) => async (c) => {
  try {
    const header = SIGNATURE_HEADERS.map((name) => c.req.header(name)).find((value) => value !== void 0);
    await onEvent(await verifyWebhook(await c.req.text(), header ?? "", secret));
    return c.json({ received: true });
  } catch (error) {
    return c.json(errorBody(error), statusOf(error));
  }
};
var asText = (value) => {
  if (typeof value === "string") return value;
  if (value instanceof Uint8Array) return new TextDecoder().decode(value);
  return void 0;
};
var headerOf = (request) => {
  const raw = SIGNATURE_HEADERS.map((name) => request.headers[name]).find((value) => value !== void 0);
  return (Array.isArray(raw) ? raw[0] : raw) ?? "";
};
var expressWebhook = (secret, onEvent) => async (request, response) => {
  try {
    const raw = asText(request.rawBody) ?? asText(request.body);
    if (raw === void 0) throw new FranzPaySignatureError("The request body is not raw text.", RAW_BODY_FIX);
    await onEvent(await verifyWebhook(raw, headerOf(request), secret));
    response.status(200).json({ received: true });
  } catch (error) {
    response.status(statusOf(error)).json(errorBody(error));
  }
};

// packages/franzpay/src/shop.ts
var priceIdOf = (product) => {
  const price = product.default_price;
  const id = typeof price === "string" ? price : price?.id;
  if (id === void 0) throw new FranzPayError({ message: `Product ${product.id} has no default price.`, status: 0, code: "shop_setup_failed" });
  return id;
};
var activeProducts = async (client, after) => {
  const page = await client.request(
    "GET",
    "/v1/products",
    { active: true, limit: 100, ...after === void 0 ? {} : { starting_after: after } }
  );
  const last = page.data.at(-1);
  return page.has_more && last !== void 0 ? [...page.data, ...await activeProducts(client, last.id)] : page.data;
};
var createShop = (config) => {
  const { client } = config;
  let ready;
  const createMissing = async () => {
    const prices = /* @__PURE__ */ new Map();
    const existing = await activeProducts(client);
    for (const product of config.products) {
      const known = existing.find((p) => p.name === product.name && p.unit_amount === product.price);
      const created = known ?? await client.request("POST", "/v1/products", {
        name: product.name,
        ...product.description === void 0 ? {} : { description: product.description },
        default_price_data: { currency: "fes", unit_amount: product.price }
      });
      prices.set(product.name, priceIdOf(created));
    }
    return prices;
  };
  const setup = () => {
    ready ??= createMissing().catch((error) => {
      ready = void 0;
      throw error;
    });
    return ready;
  };
  const checkout = async (productName, options = {}) => {
    const known = await setup();
    const price = known.get(productName);
    if (price === void 0) {
      throw new FranzPayError({
        message: `Unknown product "${productName}".`,
        status: 0,
        type: "invalid_request_error",
        code: "resource_missing",
        fix: `Use one of: ${config.products.map((p) => p.name).join(", ")}.`
      });
    }
    return client.request("POST", "/v1/checkout/sessions", {
      mode: "payment",
      line_items: [{ price, quantity: options.quantity ?? 1 }],
      ...config.successUrl === void 0 ? {} : { success_url: config.successUrl },
      ...config.cancelUrl === void 0 ? {} : { cancel_url: config.cancelUrl },
      ...options.reference === void 0 ? {} : { client_reference_id: options.reference },
      ...options.metadata === void 0 ? {} : { metadata: options.metadata }
    });
  };
  return { setup, checkout };
};

// packages/franzpay/src/wait.ts
var DEFAULT_TIMEOUT_MS = 3e4;
var DEFAULT_INTERVAL_MS = 750;
var PAGE_SIZE = 100;
var sleep2 = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var eventPage = (client, type, after) => client.request("GET", "/v1/events", { type, limit: PAGE_SIZE, ...after === void 0 ? {} : { after } });
var waitForEvent = async (client, options) => {
  const deadline = Date.now() + (options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const { type, match } = options;
  let cursor = options.after;
  if (cursor === void 0) {
    const earlier = await eventPage(client, type, void 0);
    const found = match === void 0 ? void 0 : earlier.data.find(match);
    if (found !== void 0) return found;
    cursor = earlier.data[0]?.id;
  }
  for (; ; ) {
    const page = await eventPage(client, type, cursor);
    const found = page.data.find((event) => match?.(event) ?? true);
    if (found !== void 0) return found;
    cursor = page.data.at(-1)?.id ?? cursor;
    if (Date.now() >= deadline) break;
    await sleep2(options.intervalMs ?? DEFAULT_INTERVAL_MS);
  }
  throw new FranzPayError({
    message: `No ${options.type} event arrived within ${options.timeoutMs ?? DEFAULT_TIMEOUT_MS} ms.`,
    status: 0,
    code: "event_timeout",
    fix: 'Check that the buyer paid, or raise timeoutMs. List recent events with fp.request("GET", "/v1/events").'
  });
};
export {
  API_VERSION,
  EVENT_TYPES,
  FranzPay,
  FranzPayClient,
  FranzPayError,
  FranzPaySignatureError,
  OPS,
  createShop,
  expressWebhook,
  fes,
  formatFes,
  honoWebhook,
  verifyWebhook,
  waitForEvent
};
