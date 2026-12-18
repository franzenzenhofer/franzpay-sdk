/**
 * Every operation with the params you send and the result you get back, keyed by operation id.
 */
export interface FranzPayOperations {
    /**
     * Create a customer
     */
    "customers.create": {
        params: CustomersCreateParams;
        result: Customer;
    };
    /**
     * Retrieve a customer
     */
    "customers.retrieve": {
        result: Customer;
    };
    /**
     * Update a customer
     */
    "customers.update": {
        params: CustomersUpdateParams;
        result: Customer;
    };
    /**
     * List customers, newest first
     */
    "customers.list": {
        params: CustomersListParams;
        result: CustomerList;
    };
    /**
     * Delete a customer
     */
    "customers.del": {
        result: DeletedCustomer;
    };
    /**
     * Create a cardholder
     */
    "issuing.cardholders.create": {
        params: IssuingCardholdersCreateParams;
        result: IssuingCardholder;
    };
    /**
     * Retrieve a cardholder
     */
    "issuing.cardholders.retrieve": {
        params: IssuingCardholdersRetrieveParams;
        result: IssuingCardholder;
    };
    /**
     * Update a cardholder
     */
    "issuing.cardholders.update": {
        params: IssuingCardholdersUpdateParams;
        result: IssuingCardholder;
    };
    /**
     * List cardholders, newest first
     */
    "issuing.cardholders.list": {
        params: IssuingCardholdersListParams;
        result: IssuingCardholderList;
    };
    /**
     * Create a card
     */
    "issuing.cards.create": {
        params: IssuingCardsCreateParams;
        result: IssuingCard;
    };
    /**
     * Retrieve a card
     */
    "issuing.cards.retrieve": {
        params: IssuingCardsRetrieveParams;
        result: IssuingCard;
    };
    /**
     * Update a card
     */
    "issuing.cards.update": {
        params: IssuingCardsUpdateParams;
        result: IssuingCard;
    };
    /**
     * List cards, newest first
     */
    "issuing.cards.list": {
        params: IssuingCardsListParams;
        result: IssuingCardList;
    };
    /**
     * Create a product
     */
    "products.create": {
        params: ProductsCreateParams;
        result: Product;
    };
    /**
     * Retrieve a product
     */
    "products.retrieve": {
        params: ProductsRetrieveParams;
        result: Product;
    };
    /**
     * Update a product
     */
    "products.update": {
        params: ProductsUpdateParams;
        result: Product;
    };
    /**
     * List products, newest first
     */
    "products.list": {
        params: ProductsListParams;
        result: ProductList;
    };
    /**
     * Delete a product
     */
    "products.del": {
        result: DeletedProduct;
    };
    /**
     * Create a price
     */
    "prices.create": {
        params: PricesCreateParams;
        result: Price;
    };
    /**
     * Retrieve a price
     */
    "prices.retrieve": {
        params: PricesRetrieveParams;
        result: Price;
    };
    /**
     * Update a price
     */
    "prices.update": {
        params: PricesUpdateParams;
        result: Price;
    };
    /**
     * List prices, newest first
     */
    "prices.list": {
        params: PricesListParams;
        result: PriceList;
    };
    /**
     * Create a payment link
     */
    "payment_links.create": {
        params: PaymentLinksCreateParams;
        result: PaymentLink;
    };
    /**
     * Retrieve a payment link
     */
    "payment_links.retrieve": {
        params: PaymentLinksRetrieveParams;
        result: PaymentLink;
    };
    /**
     * Update a payment link
     */
    "payment_links.update": {
        params: PaymentLinksUpdateParams;
        result: PaymentLink;
    };
    /**
     * List payment links, newest first
     */
    "payment_links.list": {
        params: PaymentLinksListParams;
        result: PaymentLinkList;
    };
    /**
     * Create a checkout session
     */
    "checkout.sessions.create": {
        params: CheckoutSessionsCreateParams;
        result: CheckoutSession;
    };
    /**
     * Retrieve a checkout session
     */
    "checkout.sessions.retrieve": {
        params: CheckoutSessionsRetrieveParams;
        result: CheckoutSession;
    };
    /**
     * List checkout sessions, newest first
     */
    "checkout.sessions.list": {
        params: CheckoutSessionsListParams;
        result: CheckoutSessionList;
    };
    /**
     * Expire a checkout session
     */
    "checkout.sessions.expire": {
        params: CheckoutSessionsExpireParams;
        result: CheckoutSession;
    };
    /**
     * List the lines of a checkout session
     */
    "checkout.sessions.list_line_items": {
        params: CheckoutSessionsListLineItemsParams;
        result: ItemList2;
    };
    /**
     * Pay a checkout session with your balance
     */
    "checkout.sessions.pay": {
        params: CheckoutSessionsPayParams;
        result: CheckoutSession;
    };
    /**
     * Pay a checkout session with a FES card
     */
    "checkout.sessions.pay_with_card": {
        params: CheckoutSessionsPayWithCardParams;
        result: CheckoutSession;
    };
    /**
     * Create a payment intent
     */
    "payment_intents.create": {
        params: PaymentIntentsCreateParams;
        result: PaymentIntent;
    };
    /**
     * Retrieve a payment intent
     */
    "payment_intents.retrieve": {
        params: PaymentIntentsRetrieveParams;
        result: PaymentIntent;
    };
    /**
     * Update a payment intent
     */
    "payment_intents.update": {
        params: PaymentIntentsUpdateParams;
        result: PaymentIntent;
    };
    /**
     * Confirm a payment intent
     */
    "payment_intents.confirm": {
        params: PaymentIntentsConfirmParams;
        result: PaymentIntent;
    };
    /**
     * Cancel a payment intent
     */
    "payment_intents.cancel": {
        params: PaymentIntentsCancelParams;
        result: PaymentIntent;
    };
    /**
     * List payment intents, newest first
     */
    "payment_intents.list": {
        params: PaymentIntentsListParams;
        result: PaymentIntentList;
    };
    /**
     * Create a transfer
     */
    "transfers.create": {
        params: TransfersCreateParams;
        result: Transfer;
    };
    /**
     * Retrieve a transfer
     */
    "transfers.retrieve": {
        params: TransfersRetrieveParams;
        result: Transfer;
    };
    /**
     * List transfers, newest first
     */
    "transfers.list": {
        params: TransfersListParams;
        result: TransferList;
    };
    /**
     * Create a refund
     */
    "refunds.create": {
        params: RefundsCreateParams;
        result: Refund;
    };
    /**
     * Retrieve a refund
     */
    "refunds.retrieve": {
        params: RefundsRetrieveParams;
        result: Refund;
    };
    /**
     * List refunds, newest first
     */
    "refunds.list": {
        params: RefundsListParams;
        result: RefundList;
    };
    /**
     * Sign up: new account with 2.000,00 FES, a card and API keys
     */
    "accounts.create": {
        params: AccountsCreateParams;
        result: AccountsCreateResult;
    };
    /**
     * Retrieve your account
     */
    "account.retrieve": {
        result: Account;
    };
    /**
     * Retrieve your balance
     */
    "balance.retrieve": {
        result: Balance;
    };
    /**
     * Retrieve your earned, spent and printed FES plus your balance
     */
    "balance.summary": {
        result: BalanceSummary;
    };
    /**
     * List balance transactions, newest first
     */
    "balance_transactions.list": {
        params: BalanceTransactionsListParams;
        result: BalanceTransactionList;
    };
    /**
     * Retrieve a balance transaction
     */
    "balance_transactions.retrieve": {
        result: BalanceTransaction;
    };
    /**
     * List events, newest first
     */
    "events.list": {
        params: EventsListParams;
        result: EventList;
    };
    /**
     * Retrieve an event
     */
    "events.retrieve": {
        result: Event;
    };
    /**
     * Redeliver an event to your webhook endpoints
     */
    "events.resend": {
        result: EventResend;
    };
    /**
     * Create a webhook endpoint
     */
    "webhook_endpoints.create": {
        params: WebhookEndpointsCreateParams;
        result: WebhookEndpoint;
    };
    /**
     * Retrieve a webhook endpoint
     */
    "webhook_endpoints.retrieve": {
        result: WebhookEndpoint2;
    };
    /**
     * Update a webhook endpoint
     */
    "webhook_endpoints.update": {
        params: WebhookEndpointsUpdateParams;
        result: WebhookEndpoint2;
    };
    /**
     * List webhook endpoints, newest first
     */
    "webhook_endpoints.list": {
        params: WebhookEndpointsListParams;
        result: WebhookEndpoint2List;
    };
    /**
     * Delete a webhook endpoint
     */
    "webhook_endpoints.del": {
        result: DeletedWebhookEndpoint;
    };
    /**
     * List webhook delivery attempts, newest first
     */
    "webhook_deliveries.list": {
        params: WebhookDeliveriesListParams;
        result: WebhookDeliveryList;
    };
    /**
     * Create a webhook bin: a public URL that records every request
     */
    "webhook_bins.create": {
        result: WebhookBin;
    };
    /**
     * Retrieve a webhook bin and the requests it recorded
     */
    "webhook_bins.retrieve": {
        result: WebhookBin2;
    };
    /**
     * Public room statistics for the projector
     */
    "room.retrieve": {
        result: RoomStats;
    };
    /**
     * Get your personal FES receive link, creating it on first call
     */
    "wallet.receive_link": {
        result: PaymentLink;
    };
    /**
     * Create a new personal wallet link and invalidate the old one
     */
    "wallet_links.create": {
        result: WalletLink;
    };
}
export interface CustomersCreateParams {
    /**
     * Full name or business name
     */
    name?: string;
    /**
     * Email address
     */
    email?: string;
    /**
     * Phone number
     */
    phone?: string;
    /**
     * Free text for your own use
     */
    description?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
}
/**
 * A customer of your shop
 */
export interface Customer {
    /**
     * Unique id, starts with cus_
     */
    id: string;
    /**
     * Always "customer"
     */
    object: "customer";
    /**
     * Full name or business name
     */
    name: string | null;
    /**
     * Email address
     */
    email: string | null;
    /**
     * Phone number
     */
    phone: string | null;
    /**
     * Free text for your own use
     */
    description: string | null;
    /**
     * Always 0: FES customers pay with their own account or card
     */
    balance: 0;
    currency: null;
    delinquent: false;
    address: null;
    shipping: null;
    default_source: null;
    invoice_prefix: null;
    preferred_locales: string[];
    tax_exempt: "none";
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
}
export interface CustomersUpdateParams {
    /**
     * Full name or business name
     */
    name?: string;
    /**
     * Email address
     */
    email?: string;
    /**
     * Phone number
     */
    phone?: string;
    /**
     * Free text for your own use
     */
    description?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
}
export interface CustomersListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only customers with exactly this email
     */
    email?: string;
}
export interface CustomerList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: Customer[];
}
export interface DeletedCustomer {
    id: string;
    object: "customer";
    deleted: true;
}
export interface IssuingCardholdersCreateParams {
    /**
     * Name on the cards
     */
    name?: string;
    /**
     * Default individual
     */
    type?: "individual" | "company";
    /**
     * Email address
     */
    email?: string;
    /**
     * Phone number
     */
    phone_number?: string;
    /**
     * Billing address. Optional in FranzPay (Stripe requires it)
     */
    billing?: {
        address: {
            city?: string;
            country?: string;
            line1?: string;
            line2?: string;
            postal_code?: string;
            state?: string;
        };
    };
    /**
     * inactive = every card of this cardholder declines payments
     */
    status?: "active" | "inactive";
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Languages of the cardholder, e.g. ["de"]
     *
     * @maxItems 10
     */
    preferred_locales?: string[];
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
/**
 * The person or company that holds cards. Same shape as Stripe's issuing.cardholder plus FES extensions
 */
export interface IssuingCardholder {
    /**
     * Unique id, starts with ich_
     */
    id: string;
    /**
     * Always "issuing.cardholder"
     */
    object: "issuing.cardholder";
    /**
     * Billing address. Optional in FranzPay (Stripe requires it): empty fields are null
     */
    billing: {
        address: {
            city: string | null;
            country: string | null;
            line1: string | null;
            line2: string | null;
            postal_code: string | null;
            state: string | null;
        };
    };
    company: null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Email address
     */
    email: string | null;
    individual: null;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * Name on the cards. The default cardholder carries the account name
     */
    name: string;
    /**
     * Phone number
     */
    phone_number: string | null;
    preferred_locales: string[];
    requirements: {
        disabled_reason: null;
        past_due: string[];
    };
    spending_controls: {
        allowed_categories: null;
        blocked_categories: null;
        spending_limits: null;
        spending_limits_currency: null;
    };
    /**
     * inactive = every card of this cardholder declines payments
     */
    status: "active" | "inactive" | "blocked";
    type: "individual" | "company";
    /**
     * The acct_ id the cardholder belongs to (FES extension)
     */
    account: string;
    /**
     * True for the cardholder every new card uses when you pass none (FES extension)
     */
    default: boolean;
}
export interface IssuingCardholdersRetrieveParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface IssuingCardholdersUpdateParams {
    /**
     * Email address
     */
    email?: string;
    /**
     * Phone number
     */
    phone_number?: string;
    /**
     * Billing address. Optional in FranzPay (Stripe requires it)
     */
    billing?: {
        address: {
            city?: string;
            country?: string;
            line1?: string;
            line2?: string;
            postal_code?: string;
            state?: string;
        };
    };
    /**
     * inactive = every card of this cardholder declines payments
     */
    status?: "active" | "inactive";
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Languages of the cardholder, e.g. ["de"]
     *
     * @maxItems 10
     */
    preferred_locales?: string[];
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface IssuingCardholdersListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only cardholders with exactly this email
     */
    email?: string;
    /**
     * Only cardholders with exactly this phone number
     */
    phone_number?: string;
    /**
     * Only cardholders with this status
     */
    status?: "active" | "inactive" | "blocked";
    /**
     * Only cardholders of this type
     */
    type?: "individual" | "company";
    /**
     * Only objects created at this Unix time, or inside a range {gt, gte, lt, lte} of Unix times
     */
    created?: number | {
        /**
         * Created strictly after this Unix time
         */
        gt?: number;
        /**
         * Created at or after this Unix time
         */
        gte?: number;
        /**
         * Created strictly before this Unix time
         */
        lt?: number;
        /**
         * Created at or before this Unix time
         */
        lte?: number;
    };
}
export interface IssuingCardholderList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: IssuingCardholder[];
}
export interface IssuingCardsCreateParams {
    /**
     * Cardholder id (ich_...). FES extension: omitted = your default cardholder, so `currency` and `cardholder` are both optional
     */
    cardholder?: string;
    /**
     * Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"
     */
    currency?: string;
    /**
     * Only virtual: physical cards fail with 400 "FranzPay issues virtual play-money cards only"
     */
    type?: "virtual" | "physical";
    /**
     * Initial status. DEFAULT active (Stripe defaults to inactive): FES cards are usable at once
     */
    status?: "active" | "inactive";
    /**
     * Spending controls. On update, spending_limits replaces the old list
     */
    spending_controls?: {
        /**
         * Spending limits, one per interval; every limit must hold. An empty value removes all limits
         *
         * @maxItems 6
         */
        spending_limits?: {
            /**
             * Limit in integer cents: 5000 = 50,00 FES
             */
            amount: number;
            /**
             * per_authorization, daily, weekly, monthly, yearly or all_time
             */
            interval: "per_authorization" | "daily" | "weekly" | "monthly" | "yearly" | "all_time";
        }[];
    };
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Your name for the card, at most 40 characters (FES extension)
     */
    nickname?: string;
    /**
     * Card artwork: silver, aurora, mint, sunset, ultra. Omitted = a random one, in the API and in the wallet (FES extension)
     */
    design?: "silver" | "aurora" | "mint" | "sunset" | "ultra";
    /**
     * Legacy: all_time limit in cents, 0 removes it. Use spending_controls instead
     */
    spending_limit?: number;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
/**
 * A virtual play-money FES card. Same shape as Stripe's issuing.card plus FES extensions
 */
export interface IssuingCard {
    /**
     * Unique id, starts with ic_ (cards issued before 2026-12-16 keep card_)
     */
    id: string;
    /**
     * Always "issuing.card"
     */
    object: "issuing.card";
    /**
     * Always "FES"
     */
    brand: "FES";
    /**
     * Why the card was canceled, if given
     */
    cancellation_reason: ("design_rejected" | "lost" | "stolen") | null;
    cardholder: IssuingCardholder2;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    /**
     * 3-digit CVC. Stripe returns it only with expand[]=cvc; FranzPay always returns it because it is play money and agents need it to pay (expand[]=cvc is accepted and does nothing)
     */
    cvc: string;
    /**
     * Full 16-digit card number (starts 9476). Stripe returns it only with expand[]=number; FranzPay always returns it (expand[]=number is accepted and does nothing)
     */
    number: string;
    /**
     * Expiry month, 1 to 12 (the month the card was created)
     */
    exp_month: number;
    /**
     * Expiry year: 3 years after creation
     */
    exp_year: number;
    financial_account: null;
    /**
     * Last four digits of the number
     */
    last4: string;
    latest_fraud_warning: null;
    lifecycle_controls: null;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    personalization_design: null;
    replaced_by: null;
    replacement_for: null;
    replacement_reason: null;
    second_line: null;
    shipping: null;
    spending_controls: {
        allowed_card_presences: null;
        allowed_categories: null;
        allowed_merchant_countries: null;
        blocked_card_presences: null;
        blocked_categories: null;
        blocked_merchant_countries: null;
        /**
         * Every limit must hold: the most restrictive one wins. null = no limit
         */
        spending_limits: {
            /**
             * Limit in integer cents of FES: 2500 = 25,00 FES
             */
            amount: number;
            categories: null;
            /**
             * per_authorization = each payment; daily/weekly/monthly/yearly = calendar periods in UTC (day from 00:00 UTC, week from Sunday 00:00 UTC, month from the 1st, year from Jan 1); all_time = the whole life of the card
             */
            interval: "per_authorization" | "daily" | "weekly" | "monthly" | "yearly" | "all_time";
        }[] | null;
        spending_limits_currency: "fes" | null;
    };
    /**
     * active = can pay; inactive = frozen, declines every payment, can be activated again; canceled = final
     */
    status: "active" | "inactive" | "canceled";
    /**
     * Always virtual: FranzPay issues play-money cards only
     */
    type: "virtual";
    wallets: null;
    /**
     * Number in groups of four, e.g. "9476 1234 5678 9012" (FES extension)
     */
    number_display: string;
    /**
     * Your name for the card, at most 40 characters (FES extension)
     */
    nickname: string | null;
    /**
     * Card artwork (FES extension)
     */
    design: "silver" | "aurora" | "mint" | "sunset" | "ultra";
    /**
     * URL of the card artwork (FES extension)
     */
    design_image_url: string;
    /**
     * Spent with this card in its whole life in integer cents of FES: 2500 = 25,00 FES
     */
    spent: number;
    /**
     * Spent with this card in its whole life formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    spent_display: string;
    /**
     * The acct_ id that owns the card and pays with it (FES extension)
     */
    account: string;
    /**
     * Always true: FES is play money (FES extension)
     */
    play_money: true;
}
/**
 * The cardholder, always the full object
 */
export interface IssuingCardholder2 {
    /**
     * Unique id, starts with ich_
     */
    id: string;
    /**
     * Always "issuing.cardholder"
     */
    object: "issuing.cardholder";
    /**
     * Billing address. Optional in FranzPay (Stripe requires it): empty fields are null
     */
    billing: {
        address: {
            city: string | null;
            country: string | null;
            line1: string | null;
            line2: string | null;
            postal_code: string | null;
            state: string | null;
        };
    };
    company: null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Email address
     */
    email: string | null;
    individual: null;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * Name on the cards. The default cardholder carries the account name
     */
    name: string;
    /**
     * Phone number
     */
    phone_number: string | null;
    preferred_locales: string[];
    requirements: {
        disabled_reason: null;
        past_due: string[];
    };
    spending_controls: {
        allowed_categories: null;
        blocked_categories: null;
        spending_limits: null;
        spending_limits_currency: null;
    };
    /**
     * inactive = every card of this cardholder declines payments
     */
    status: "active" | "inactive" | "blocked";
    type: "individual" | "company";
    /**
     * The acct_ id the cardholder belongs to (FES extension)
     */
    account: string;
    /**
     * True for the cardholder every new card uses when you pass none (FES extension)
     */
    default: boolean;
}
export interface IssuingCardsRetrieveParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface IssuingCardsUpdateParams {
    /**
     * active <-> inactive freezes and unfreezes. canceled is FINAL and frees a card slot. Legacy: frozen = inactive
     */
    status?: "active" | "inactive" | "canceled" | "frozen";
    /**
     * Why you cancel the card
     */
    cancellation_reason?: "design_rejected" | "lost" | "stolen";
    /**
     * Spending controls. On update, spending_limits replaces the old list
     */
    spending_controls?: {
        /**
         * Spending limits, one per interval; every limit must hold. An empty value removes all limits
         *
         * @maxItems 6
         */
        spending_limits?: {
            /**
             * Limit in integer cents: 5000 = 50,00 FES
             */
            amount: number;
            /**
             * per_authorization, daily, weekly, monthly, yearly or all_time
             */
            interval: "per_authorization" | "daily" | "weekly" | "monthly" | "yearly" | "all_time";
        }[];
    };
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Your name for the card, at most 40 characters (FES extension)
     */
    nickname?: string;
    /**
     * Legacy: all_time limit in cents, 0 removes it. Use spending_controls instead
     */
    spending_limit?: number;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface IssuingCardsListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only cards of this cardholder
     */
    cardholder?: string;
    /**
     * Only cards with this status
     */
    status?: "active" | "inactive" | "canceled" | "frozen";
    /**
     * Only cards of this type
     */
    type?: "virtual" | "physical";
    /**
     * Only cards ending in these four digits
     */
    last4?: string;
    /**
     * Only cards expiring in this month
     */
    exp_month?: number;
    /**
     * Only cards expiring in this year
     */
    exp_year?: number;
    /**
     * Only objects created at this Unix time, or inside a range {gt, gte, lt, lte} of Unix times
     */
    created?: number | {
        /**
         * Created strictly after this Unix time
         */
        gt?: number;
        /**
         * Created at or after this Unix time
         */
        gte?: number;
        /**
         * Created strictly before this Unix time
         */
        lt?: number;
        /**
         * Created at or before this Unix time
         */
        lte?: number;
    };
}
export interface IssuingCardList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: IssuingCard[];
}
export interface ProductsCreateParams {
    /**
     * The product's name
     */
    name: string;
    /**
     * false archives the product, true restores it
     */
    active?: boolean;
    /**
     * What the product is. An empty string removes it
     */
    description?: string;
    /**
     * Image URLs of the product, at most 8
     *
     * @maxItems 8
     *
     * Items: Image URL
     */
    images?: string[];
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * A public page about the product. An empty string removes it
     */
    url?: string;
    /**
     * Creates the product's first price and makes it the default_price
     */
    default_price_data?: {
        /**
         * Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"
         */
        currency?: string;
        /**
         * Price in integer cents of FES: 2500 = 25,00 FES
         */
        unit_amount: number;
        /**
         * Not supported: FranzPay sells one-time prices only
         */
        recurring?: {
            [k: string]: unknown;
        };
    };
    /**
     * Legacy shortcut for default_price_data.unit_amount: price in integer cents of FES: 2500 = 25,00 FES
     */
    unit_amount?: number;
    /**
     * Legacy shortcut for images[0]
     */
    image_url?: string;
}
/**
 * A product you sell. Its price lives in a price object (default_price)
 */
export interface Product {
    /**
     * Unique id, starts with prod_
     */
    id: string;
    /**
     * Always "product"
     */
    object: "product";
    /**
     * Whether the product can be sold. Archive a product with active=false
     */
    active: boolean;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Unix seconds of the last change
     */
    updated: number;
    default_price: (string | Price) | null;
    /**
     * What the product is
     */
    description: string | null;
    /**
     * Image URLs, at most 8
     */
    images: string[];
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    marketing_features: {
        name: string;
    }[];
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * The product's name
     */
    name: string;
    package_dimensions: null;
    shippable: null;
    statement_descriptor: null;
    tax_code: null;
    unit_label: null;
    /**
     * A public page about the product
     */
    url: string | null;
    /**
     * FES extension: amount of the default price in integer cents, null without a default price
     */
    unit_amount: number | null;
    /**
     * FES extension: unit_amount for humans, e.g. "25,00 FES"
     */
    unit_amount_display: string | null;
}
/**
 * A price: how much a product costs (one-time, play money)
 */
export interface Price {
    /**
     * Unique id, starts with price_
     */
    id: string;
    /**
     * Always "price"
     */
    object: "price";
    /**
     * Whether the price can be used for new purchases. Archive a price with active=false
     */
    active: boolean;
    billing_scheme: "per_unit";
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    custom_unit_amount: {
        maximum: number | null;
        minimum: number | null;
        preset: number | null;
    } | null;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own unique key to find this price later
     */
    lookup_key: string | null;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * A label for you, never shown to buyers
     */
    nickname: string | null;
    /**
     * The product this price belongs to (prod_...): an id, or the full object when expanded with expand[]
     */
    product: string | {
        [k: string]: unknown;
    };
    /**
     * Always null: FranzPay sells one-time prices only
     */
    recurring: null;
    tax_behavior: "unspecified";
    tiers_mode: null;
    transform_quantity: null;
    type: "one_time";
    unit_amount: number | null;
    /**
     * unit_amount as a decimal string, e.g. "2500"; null for custom amounts
     */
    unit_amount_decimal: string | null;
    unit_amount_display: string | null;
}
export interface ProductsRetrieveParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface ProductsUpdateParams {
    /**
     * The product's name
     */
    name?: string;
    /**
     * false archives the product, true restores it
     */
    active?: boolean;
    /**
     * What the product is. An empty string removes it
     */
    description?: string;
    /**
     * Image URLs of the product, at most 8
     *
     * @maxItems 8
     *
     * Items: Image URL
     */
    images?: string[];
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * A public page about the product. An empty string removes it
     */
    url?: string;
    /**
     * Price to use as default_price, must belong to this product
     */
    default_price?: string;
    /**
     * Legacy: creates a new price with this amount and makes it the default in integer cents of FES: 2500 = 25,00 FES
     */
    unit_amount?: number;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface ProductsListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only active (true) or archived (false) products
     */
    active?: boolean;
}
export interface ProductList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: Product[];
}
export interface DeletedProduct {
    id: string;
    object: "product";
    deleted: true;
}
export interface PricesCreateParams {
    /**
     * Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"
     */
    currency?: string;
    /**
     * Product this price belongs to (use this OR product_data)
     */
    product?: string;
    /**
     * Create the product together with the price (instead of passing `product`)
     */
    product_data?: {
        /**
         * Name of the product
         */
        name: string;
        /**
         * Description of the product
         */
        description?: string;
        /**
         * Your own key/value strings, stored on the object and returned with it
         */
        metadata?: {
            [k: string]: string;
        };
    };
    /**
     * Price in integer cents of FES: 2500 = 25,00 FES
     */
    unit_amount?: number;
    custom_unit_amount?: {
        /**
         * true: the payer chooses the amount (within minimum and maximum)
         */
        enabled?: boolean;
        /**
         * Lowest amount the payer may choose in integer cents of FES: 2500 = 25,00 FES
         */
        minimum?: number;
        /**
         * Highest amount the payer may choose in integer cents of FES: 2500 = 25,00 FES
         */
        maximum?: number;
        /**
         * Amount the checkout suggests in integer cents of FES: 2500 = 25,00 FES
         */
        preset?: number;
    };
    /**
     * Not supported: FranzPay sells one-time prices only. Sending it returns an error
     */
    recurring?: {
        [k: string]: unknown;
    };
    /**
     * A label for you, never shown to buyers
     */
    nickname?: string;
    /**
     * false archives the price, true restores it
     */
    active?: boolean;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Your own unique key to find this price later. An empty string removes it
     */
    lookup_key?: string;
    /**
     * true moves the lookup_key from the price that has it now to this price
     */
    transfer_lookup_key?: boolean;
}
export interface PricesRetrieveParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PricesUpdateParams {
    /**
     * A label for you, never shown to buyers
     */
    nickname?: string;
    /**
     * false archives the price, true restores it
     */
    active?: boolean;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Your own unique key to find this price later. An empty string removes it
     */
    lookup_key?: string;
    /**
     * true moves the lookup_key from the price that has it now to this price
     */
    transfer_lookup_key?: boolean;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PricesListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only prices of this product
     */
    product?: string;
    /**
     * Only active (true) or archived (false) prices
     */
    active?: boolean;
    /**
     * Only prices of this type (all FranzPay prices are one_time)
     */
    type?: "one_time" | "recurring";
    /**
     * Only prices with one of these lookup keys
     *
     * @maxItems 10
     */
    lookup_keys?: string[];
}
export interface PriceList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: Price[];
}
export interface PaymentLinksCreateParams {
    /**
     * What the link sells: [{price, quantity}]
     *
     * @minItems 1
     * @maxItems 20
     */
    line_items?: {
        /**
         * An active one-time price (price_...) of one of your products
         */
        price: string;
        /**
         * How many of the price the buyer gets
         */
        quantity?: number;
    }[];
    /**
     * Legacy: sell this product's default price (use line_items instead)
     */
    product?: string;
    /**
     * Legacy: quantity for `product`
     */
    quantity?: number;
    /**
     * What happens after the buyer paid
     */
    after_completion?: {
        /**
         * hosted_confirmation shows FranzPay's page, redirect sends the buyer to redirect.url
         */
        type: "hosted_confirmation" | "redirect";
        redirect?: {
            /**
             * Where the buyer is sent after paying
             */
            url: string;
        };
        hosted_confirmation?: {
            custom_message?: string;
        };
    };
    /**
     * Legacy: same as after_completion {type: redirect, redirect: {url}}
     */
    success_url?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
}
/**
 * A reusable payment link: every open creates a fresh checkout session
 */
export interface PaymentLink {
    /**
     * Unique id, starts with plink_
     */
    id: string;
    /**
     * Always "payment_link"
     */
    object: "payment_link";
    /**
     * Inactive links cannot be opened by buyers
     */
    active: boolean;
    after_completion: {
        /**
         * What the buyer sees after paying
         */
        type: "hosted_confirmation" | "redirect";
        hosted_confirmation?: {
            /**
             * Message shown on the confirmation page
             */
            custom_message: string | null;
        };
        redirect?: {
            /**
             * Where the buyer is sent after paying
             */
            url: string;
        };
    };
    allow_promotion_codes: false;
    application: null;
    application_fee_amount: null;
    application_fee_percent: null;
    automatic_tax: {
        enabled: false;
        liability: null;
    };
    billing_address_collection: "auto";
    consent_collection: null;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    custom_fields: {
        [k: string]: unknown;
    }[];
    custom_text: {
        after_submit: null;
        shipping_address: null;
        submit: null;
        terms_of_service_acceptance: null;
    };
    customer_creation: "if_required";
    inactive_message: null;
    invoice_creation: null;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    on_behalf_of: null;
    payment_intent_data: null;
    payment_method_collection: "always";
    payment_method_types: null;
    phone_number_collection: {
        enabled: false;
    };
    restrictions: null;
    shipping_address_collection: null;
    shipping_options: {
        [k: string]: unknown;
    }[];
    submit_type: "auto";
    subscription_data: null;
    tax_id_collection: {
        enabled: false;
        required: "never";
    };
    transfer_data: null;
    /**
     * The page buyers open to pay: share it or print its QR code
     */
    url: string;
    /**
     * FES extension: QR code (SVG) of the link, ready to print
     */
    qr_svg_url: string;
}
export interface PaymentLinksRetrieveParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PaymentLinksUpdateParams {
    /**
     * false switches the link off, true switches it on
     */
    active?: boolean;
    /**
     * What happens after the buyer paid
     */
    after_completion?: {
        /**
         * hosted_confirmation shows FranzPay's page, redirect sends the buyer to redirect.url
         */
        type: "hosted_confirmation" | "redirect";
        redirect?: {
            /**
             * Where the buyer is sent after paying
             */
            url: string;
        };
        hosted_confirmation?: {
            custom_message?: string;
        };
    };
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PaymentLinksListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only active (true) or inactive (false) links
     */
    active?: boolean;
}
export interface PaymentLinkList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: PaymentLink[];
}
export interface CheckoutSessionsCreateParams {
    /**
     * Only payment is supported
     */
    mode?: "payment" | "setup" | "subscription";
    /**
     * What the buyer pays for, 1 to 20 lines
     *
     * @minItems 1
     * @maxItems 20
     */
    line_items: {
        /**
         * An existing price (price_...) of yours
         */
        price?: string;
        /**
         * Create the price on the fly (secret key only)
         */
        price_data?: {
            /**
             * Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"
             */
            currency?: string;
            /**
             * Price of one in integer cents of FES: 2500 = 25,00 FES
             */
            unit_amount: number;
            /**
             * An existing product of yours (use this OR product_data)
             */
            product?: string;
            /**
             * Create the product with the price (use this OR product)
             */
            product_data?: {
                /**
                 * Name of the product
                 */
                name: string;
                /**
                 * Description
                 */
                description?: string;
            };
        };
        /**
         * How many, 1 to 100
         */
        quantity?: number;
        /**
         * Legacy: a product (prod_...), its default price is used
         */
        product?: string;
        /**
         * Legacy (secret key only): the name of an ad-hoc item, with unit_amount
         */
        name?: string;
        /**
         * Legacy: price of an ad-hoc item in integer cents of FES: 2500 = 25,00 FES
         */
        unit_amount?: number;
    }[];
    /**
     * Where to send the buyer after paying. {CHECKOUT_SESSION_ID} is replaced with the session id
     */
    success_url?: string;
    /**
     * Where to send a buyer who cancels
     */
    cancel_url?: string;
    /**
     * Your own reference, e.g. an order number
     */
    client_reference_id?: string;
    /**
     * A customer (cus_...) of yours
     */
    customer?: string;
    /**
     * Email address
     */
    customer_email?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Simulated payment methods: card, paypal, apple_pay, google_pay, eps. Default ["card"]
     */
    payment_method_types?: string[] | string;
    /**
     * Seconds since 1970. Between 30 minutes and 7 days after creation; default 24 hours
     */
    expires_at?: number;
    /**
     * Legacy: minutes until the session expires, 5 to 10080
     */
    expires_in_minutes?: number;
    /**
     * Only hosted_page exists
     */
    ui_mode?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
/**
 * A hosted checkout: the buyer opens `url`, pays with a FES card, and is sent to your `success_url`
 */
export interface CheckoutSession {
    /**
     * Unique id, starts with cs_
     */
    id: string;
    /**
     * Always "checkout.session"
     */
    object: "checkout.session";
    amount_subtotal: number | null;
    amount_total: number | null;
    automatic_tax: {
        enabled: false;
        liability: null;
        status: null;
    };
    /**
     * Where the hosted page sends buyers who cancel
     */
    cancel_url: string | null;
    /**
     * Your own reference, e.g. an order number
     */
    client_reference_id: string | null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    custom_fields: {
        [k: string]: unknown;
    }[];
    custom_text: {
        after_submit: null;
        shipping_address: null;
        submit: null;
        terms_of_service_acceptance: null;
    };
    customer: (string | Customer) | null;
    customer_details: {
        address: null;
        business_name: null;
        email: string | null;
        individual_name: null;
        name: null;
        phone: null;
        tax_exempt: "none";
        tax_ids: {
            [k: string]: unknown;
        }[];
    } | null;
    /**
     * Email of the buyer, if you passed one
     */
    customer_email: string | null;
    /**
     * Unix seconds after which the session cannot be paid
     */
    expires_at: number;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    mode: "payment";
    payment_intent: (string | PaymentIntent) | null;
    /**
     * The payment link (plink_...) this session came from
     */
    payment_link: string | null;
    payment_method_types: string[];
    payment_status: "paid" | "unpaid";
    shipping_options: {
        [k: string]: unknown;
    }[];
    status: "open" | "complete" | "expired";
    /**
     * Where the hosted page sends buyers after paying; {CHECKOUT_SESSION_ID} is replaced
     */
    success_url: string | null;
    total_details: {
        amount_discount: 0;
        amount_shipping: 0;
        amount_tax: 0;
    };
    ui_mode: "hosted_page";
    /**
     * The hosted checkout page (open sessions only)
     */
    url: string | null;
    line_items?: ItemList;
    amount_total_display: string | null;
    /**
     * The method the buyer paid with: card, paypal, apple_pay, google_pay, eps, fes_balance (FES extension)
     */
    payment_method_type: string | null;
    /**
     * The account (acct_...) of the buyer once paid (FES extension)
     */
    customer_account: string | null;
    /**
     * The account (acct_...) that sells (FES extension)
     */
    merchant: string;
    /**
     * Legacy: the same id as payment_intent (first FranzPay API)
     */
    payment: string | null;
}
/**
 * One payment of a customer to you, from `requires_payment_method` to `succeeded` or `canceled`
 */
export interface PaymentIntent {
    /**
     * Unique id, starts with pi_
     */
    id: string;
    /**
     * Always "payment_intent"
     */
    object: "payment_intent";
    /**
     * Amount to collect in integer cents of FES: 2500 = 25,00 FES
     */
    amount: number;
    amount_capturable: 0;
    /**
     * Amount received: the amount once succeeded, else 0 in integer cents of FES: 2500 = 25,00 FES
     */
    amount_received: number;
    application: null;
    application_fee_amount: null;
    automatic_payment_methods: null;
    /**
     * Unix seconds when it was canceled
     */
    canceled_at: number | null;
    cancellation_reason: string | null;
    capture_method: "automatic";
    /**
     * Lets the payer confirm this intent: send it as `client_secret` to the confirm call
     */
    client_secret: string;
    confirmation_method: "automatic";
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    customer: (string | Customer) | null;
    /**
     * Free text for your own use
     */
    description: string | null;
    last_payment_error: {
        /**
         * Always card_error
         */
        type: string;
        /**
         * card_declined, incorrect_number, incorrect_cvc, expired_card, real_card_refused, insufficient_funds ...
         */
        code: string;
        /**
         * Why the card was declined
         */
        decline_code?: string;
        message: string;
        /**
         * What to do next (FES extension)
         */
        fix: string;
        param?: string;
        doc_url: string;
        payment_method_type: string;
    } | null;
    latest_charge: null;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    next_action: null;
    on_behalf_of: null;
    /**
     * The FES card (ic_...) that paid, null before payment or after a wallet payment
     */
    payment_method: string | null;
    payment_method_options: {};
    payment_method_types: string[];
    processing: null;
    /**
     * Email address for your own receipts
     */
    receipt_email: string | null;
    setup_future_usage: null;
    shipping: null;
    statement_descriptor: null;
    statement_descriptor_suffix: null;
    status: "requires_payment_method" | "succeeded" | "canceled";
    transfer_data: null;
    transfer_group: null;
    /**
     * The amount formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    amount_display: string;
    /**
     * Amount refunded so far (FES extension) in integer cents of FES: 2500 = 25,00 FES
     */
    amount_refunded: number;
}
/**
 * The lines: only present with expand[]=line_items
 */
export interface ItemList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: Item[];
}
/**
 * One line of a checkout session
 */
export interface Item {
    /**
     * Unique id, starts with li_
     */
    id: string;
    /**
     * Always "item"
     */
    object: "item";
    amount_discount: 0;
    amount_subtotal: number | null;
    amount_tax: 0;
    amount_total: number | null;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    /**
     * The product name
     */
    description: string | null;
    /**
     * The price object; null for sessions from before prices existed
     */
    price: Price | null;
    quantity: number;
}
export interface CheckoutSessionsRetrieveParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface CheckoutSessionsListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only the session that created this payment intent
     */
    payment_intent?: string;
    /**
     * Only sessions with this status
     */
    status?: "open" | "complete" | "expired";
    /**
     * Only sessions of this customer
     */
    customer?: string;
    /**
     * Only sessions opened from this payment link
     */
    payment_link?: string;
}
export interface CheckoutSessionList {
    object: "list";
    url: string;
    has_more: boolean;
    data: CheckoutSession[];
}
export interface CheckoutSessionsExpireParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface CheckoutSessionsListLineItemsParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface ItemList2 {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: Item[];
}
export interface CheckoutSessionsPayParams {
    /**
     * Simulated method to pay with, one of the session's payment_method_types
     */
    payment_method?: string;
    /**
     * The amount to pay, only for a custom_unit_amount price in integer cents of FES: 2500 = 25,00 FES
     */
    amount?: number;
}
export interface CheckoutSessionsPayWithCardParams {
    /**
     * The 16 digits of the FES card (starts with 9476)
     */
    number: string;
    /**
     * Expiry month 1-12
     */
    exp_month: number;
    /**
     * Expiry year, 2 or 4 digits
     */
    exp_year: number;
    /**
     * The CVC of the FES card
     */
    cvc: string;
    /**
     * Simulated method to pay with, one of the session's payment_method_types
     */
    payment_method?: string;
    /**
     * The amount to pay, only for a custom_unit_amount price in integer cents of FES: 2500 = 25,00 FES
     */
    amount?: number;
}
export interface PaymentIntentsCreateParams {
    /**
     * Amount to collect in integer cents of FES: 2500 = 25,00 FES
     */
    amount: number;
    /**
     * Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"
     */
    currency?: string;
    /**
     * A customer (cus_...) of yours
     */
    customer?: string;
    /**
     * Free text for your own use
     */
    description?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Simulated payment methods: card, paypal, apple_pay, google_pay, eps. Default ["card"]
     */
    payment_method_types?: string[] | string;
    /**
     * Email address
     */
    receipt_email?: string;
    /**
     * Pay right away with `payment_method_data` or `payment_method`
     */
    confirm?: boolean;
    /**
     * An issuing card id (ic_...) that belongs to the CALLER: the buyer pays with their own card by id
     */
    payment_method?: string;
    /**
     * A FES card given as raw data. Real payment cards are refused.
     */
    payment_method_data?: {
        type: "card";
        card: {
            /**
             * The 16 digits of the FES card (starts with 9476)
             */
            number: string;
            /**
             * Expiry month 1-12
             */
            exp_month: number;
            /**
             * Expiry year, 2 or 4 digits
             */
            exp_year: number;
            /**
             * The CVC of the FES card
             */
            cvc: string;
        };
    };
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PaymentIntentsRetrieveParams {
    /**
     * The `client_secret` of the intent. It lets a buyer (any key) use an intent that belongs to a merchant
     */
    client_secret?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PaymentIntentsUpdateParams {
    /**
     * New amount in integer cents of FES: 2500 = 25,00 FES
     */
    amount?: number;
    /**
     * Customer id (cus_...)
     */
    customer?: string;
    /**
     * Free text for your own use
     */
    description?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Email address
     */
    receipt_email?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PaymentIntentsConfirmParams {
    /**
     * The `client_secret` of the intent. It lets a buyer (any key) use an intent that belongs to a merchant
     */
    client_secret?: string;
    /**
     * Email address
     */
    receipt_email?: string;
    /**
     * An issuing card id (ic_...) that belongs to the CALLER: the buyer pays with their own card by id
     */
    payment_method?: string;
    /**
     * A FES card given as raw data. Real payment cards are refused.
     */
    payment_method_data?: {
        type: "card";
        card: {
            /**
             * The 16 digits of the FES card (starts with 9476)
             */
            number: string;
            /**
             * Expiry month 1-12
             */
            exp_month: number;
            /**
             * Expiry year, 2 or 4 digits
             */
            exp_year: number;
            /**
             * The CVC of the FES card
             */
            cvc: string;
        };
    };
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PaymentIntentsCancelParams {
    /**
     * Why: duplicate, fraudulent, requested_by_customer or abandoned
     */
    cancellation_reason?: "duplicate" | "fraudulent" | "requested_by_customer" | "abandoned";
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface PaymentIntentsListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only intents of this customer
     */
    customer?: string;
}
export interface PaymentIntentList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: PaymentIntent[];
}
export interface TransfersCreateParams {
    /**
     * Amount to send in integer cents of FES: 2500 = 25,00 FES
     */
    amount: number;
    /**
     * Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"
     */
    currency?: string;
    /**
     * The account (acct_...) that receives the FES
     */
    destination: string;
    /**
     * Free text for your own use
     */
    description?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
}
/**
 * A direct move of FES from your account to another account
 */
export interface Transfer {
    /**
     * Unique id, starts with tr_
     */
    id: string;
    /**
     * Always "transfer"
     */
    object: "transfer";
    /**
     * Amount moved in integer cents of FES: 2500 = 25,00 FES
     */
    amount: number;
    /**
     * Amount refunded back to the sender so far in integer cents of FES: 2500 = 25,00 FES
     */
    amount_reversed: number;
    balance_transaction: null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    /**
     * Free text for your own use
     */
    description: string | null;
    /**
     * The account (acct_...) that received the FES
     */
    destination: string;
    destination_payment: null;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    reversals: ObjectList;
    /**
     * True when the whole amount was refunded
     */
    reversed: boolean;
    source_transaction: null;
    source_type: "card";
    transfer_group: null;
    /**
     * The account (acct_...) that sent the FES (FES extension)
     */
    source_account: string;
    /**
     * The amount formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    amount_display: string;
}
/**
 * Always empty: FranzPay reverses a transfer with a refund (POST /v1/refunds with `payment` = the transfer id)
 */
export interface ObjectList {
    object: "list";
    data: {
        [k: string]: unknown;
    }[];
    has_more: false;
    total_count: 0;
    url: string;
}
export interface TransfersRetrieveParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface TransfersListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only transfers sent to this account
     */
    destination?: string;
}
export interface TransferList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: Transfer[];
}
export interface RefundsCreateParams {
    /**
     * The payment intent to refund (pi_..., or an old py_... id)
     */
    payment_intent?: string;
    /**
     * Legacy: a payment id of the first FranzPay API; also refunds a transfer (tr_...)
     */
    payment?: string;
    /**
     * Amount to refund in integer cents, default: everything not refunded yet
     */
    amount?: number;
    /**
     * duplicate, fraudulent or requested_by_customer (any text up to 200 characters is accepted)
     */
    reason?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
}
/**
 * Money sent back from the merchant to the payer. Refunds are instant.
 */
export interface Refund {
    /**
     * Unique id, starts with re_
     */
    id: string;
    /**
     * Always "refund"
     */
    object: "refund";
    /**
     * Amount refunded in integer cents of FES: 2500 = 25,00 FES
     */
    amount: number;
    balance_transaction: null;
    charge: null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    destination_details: null;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * The payment intent (pi_...) that was refunded, null for a refunded transfer
     */
    payment_intent: string | null;
    /**
     * duplicate, fraudulent or requested_by_customer (any text up to 200 characters is accepted)
     */
    reason: string | null;
    receipt_number: null;
    source_transfer_reversal: null;
    status: "succeeded";
    transfer_reversal: null;
    /**
     * The refunded payment: a pi_..., tr_... or old py_... id (legacy field of the first FranzPay API)
     */
    payment: string;
    /**
     * The refunded amount formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    amount_display: string;
}
export interface RefundsRetrieveParams {
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface RefundsListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only refunds of this payment intent
     */
    payment_intent?: string;
}
export interface RefundList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: Refund[];
}
export interface AccountsCreateParams {
    /**
     * Name of your shop or agent
     */
    name: string;
    /**
     * Optional contact email
     */
    email?: string;
    /**
     * Optional website of your shop
     */
    website?: string;
}
export interface AccountsCreateResult {
    account: Account;
    card: IssuingCard2;
    /**
     * Secret API key sk_fes_..., shown exactly once
     */
    secret_key: string;
    /**
     * Publishable key pk_fes_..., shown exactly once
     */
    publishable_key: string;
    /**
     * Link that opens the human wallet on a phone (shown once)
     */
    wallet_url: string;
    play_money: true;
    notice: string;
    save_this: string;
    /**
     * Copy-paste commands for the first steps
     */
    next_steps: string[];
}
/**
 * Your FranzPay account (Stripe account object plus FES extensions)
 */
export interface Account {
    /**
     * Unique id, starts with acct_
     */
    id: string;
    /**
     * Always "account"
     */
    object: "account";
    /**
     * Public profile of the account
     */
    business_profile: {
        /**
         * Shop or agent name
         */
        name: string;
        /**
         * Website of the shop
         */
        url: string | null;
    };
    business_type: null;
    /**
     * Always empty: FranzPay has no capability checks
     */
    capabilities: {
        [k: string]: string;
    };
    /**
     * Always true: the account can take payments (unless frozen)
     */
    charges_enabled: true;
    country: null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    default_currency: "fes";
    details_submitted: true;
    /**
     * Contact email given at signup
     */
    email: string | null;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * Always false: FES cannot be paid out, it is play money
     */
    payouts_enabled: false;
    type: "standard";
    /**
     * Account name (FES extension, same as business_profile.name)
     */
    name: string;
    /**
     * Current FES balance (FES extension) in integer cents of FES: 2500 = 25,00 FES
     */
    balance: number;
    /**
     * Balance formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    balance_display: string;
    /**
     * True when an admin froze the account (FES extension)
     */
    frozen: boolean;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
}
/**
 * The play-money card issued at signup (an issuing.card with full number, cvc and expiry)
 */
export interface IssuingCard2 {
    /**
     * Unique id, starts with ic_ (cards issued before 2026-12-16 keep card_)
     */
    id: string;
    /**
     * Always "issuing.card"
     */
    object: "issuing.card";
    /**
     * Always "FES"
     */
    brand: "FES";
    /**
     * Why the card was canceled, if given
     */
    cancellation_reason: ("design_rejected" | "lost" | "stolen") | null;
    cardholder: IssuingCardholder2;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    /**
     * 3-digit CVC. Stripe returns it only with expand[]=cvc; FranzPay always returns it because it is play money and agents need it to pay (expand[]=cvc is accepted and does nothing)
     */
    cvc: string;
    /**
     * Full 16-digit card number (starts 9476). Stripe returns it only with expand[]=number; FranzPay always returns it (expand[]=number is accepted and does nothing)
     */
    number: string;
    /**
     * Expiry month, 1 to 12 (the month the card was created)
     */
    exp_month: number;
    /**
     * Expiry year: 3 years after creation
     */
    exp_year: number;
    financial_account: null;
    /**
     * Last four digits of the number
     */
    last4: string;
    latest_fraud_warning: null;
    lifecycle_controls: null;
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    personalization_design: null;
    replaced_by: null;
    replacement_for: null;
    replacement_reason: null;
    second_line: null;
    shipping: null;
    spending_controls: {
        allowed_card_presences: null;
        allowed_categories: null;
        allowed_merchant_countries: null;
        blocked_card_presences: null;
        blocked_categories: null;
        blocked_merchant_countries: null;
        /**
         * Every limit must hold: the most restrictive one wins. null = no limit
         */
        spending_limits: {
            /**
             * Limit in integer cents of FES: 2500 = 25,00 FES
             */
            amount: number;
            categories: null;
            /**
             * per_authorization = each payment; daily/weekly/monthly/yearly = calendar periods in UTC (day from 00:00 UTC, week from Sunday 00:00 UTC, month from the 1st, year from Jan 1); all_time = the whole life of the card
             */
            interval: "per_authorization" | "daily" | "weekly" | "monthly" | "yearly" | "all_time";
        }[] | null;
        spending_limits_currency: "fes" | null;
    };
    /**
     * active = can pay; inactive = frozen, declines every payment, can be activated again; canceled = final
     */
    status: "active" | "inactive" | "canceled";
    /**
     * Always virtual: FranzPay issues play-money cards only
     */
    type: "virtual";
    wallets: null;
    /**
     * Number in groups of four, e.g. "9476 1234 5678 9012" (FES extension)
     */
    number_display: string;
    /**
     * Your name for the card, at most 40 characters (FES extension)
     */
    nickname: string | null;
    /**
     * Card artwork (FES extension)
     */
    design: "silver" | "aurora" | "mint" | "sunset" | "ultra";
    /**
     * URL of the card artwork (FES extension)
     */
    design_image_url: string;
    /**
     * Spent with this card in its whole life in integer cents of FES: 2500 = 25,00 FES
     */
    spent: number;
    /**
     * Spent with this card in its whole life formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    spent_display: string;
    /**
     * The acct_ id that owns the card and pays with it (FES extension)
     */
    account: string;
    /**
     * Always true: FES is play money (FES extension)
     */
    play_money: true;
}
/**
 * Your FES balance
 */
export interface Balance {
    /**
     * Always "balance"
     */
    object: "balance";
    /**
     * Spendable FES, one entry (currency fes)
     */
    available: {
        /**
         * Amount in integer cents of FES: 2500 = 25,00 FES
         */
        amount: number;
        /**
         * Always "fes" (play money)
         */
        currency: "fes";
        /**
         * Where the amount came from
         */
        source_types: {
            /**
             * Part that came from card payments in integer cents of FES: 2500 = 25,00 FES
             */
            card: number;
        };
    }[];
    /**
     * Funds not yet available: always 0, FranzPay settles at once
     */
    pending: {
        /**
         * Amount in integer cents of FES: 2500 = 25,00 FES
         */
        amount: number;
        /**
         * Always "fes" (play money)
         */
        currency: "fes";
        /**
         * Where the amount came from
         */
        source_types: {
            /**
             * Part that came from card payments in integer cents of FES: 2500 = 25,00 FES
             */
            card: number;
        };
    }[];
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Available balance formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    available_display: string;
    /**
     * FES is play money (FES extension)
     */
    play_money: true;
}
/**
 * Your earned, spent and printed FES plus the current balance
 */
export interface BalanceSummary {
    /**
     * Always "balance_summary"
     */
    object: "balance_summary";
    /**
     * FES earned: payments received minus refunds given in integer cents of FES: 2500 = 25,00 FES
     */
    earned: number;
    /**
     * FES spent: payments sent minus refunds received in integer cents of FES: 2500 = 25,00 FES
     */
    spent: number;
    /**
     * Printed FES of an account, by source
     */
    printed: {
        /**
         * FES printed at signup in integer cents of FES: 2500 = 25,00 FES
         */
        signup: number;
        /**
         * FES printed by new cards in integer cents of FES: 2500 = 25,00 FES
         */
        card: number;
        /**
         * FES printed by an admin mint in integer cents of FES: 2500 = 25,00 FES
         */
        admin: number;
    };
    /**
     * Current FES balance in integer cents of FES: 2500 = 25,00 FES
     */
    balance: number;
    /**
     * Earned formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    earned_display: string;
    /**
     * Spent formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    spent_display: string;
    printed_display: {
        /**
         * Printed at signup formatted for humans, e.g. "2.000,00 FES" (FES extension)
         */
        signup: string;
        /**
         * Printed by new cards formatted for humans, e.g. "2.000,00 FES" (FES extension)
         */
        card: string;
        /**
         * Printed by admin formatted for humans, e.g. "2.000,00 FES" (FES extension)
         */
        admin: string;
    };
    /**
     * Balance formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    balance_display: string;
}
export interface BalanceTransactionsListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only transactions of this type
     */
    type?: "charge" | "issuing_transaction" | "transfer" | "refund" | "topup" | "adjustment";
    /**
     * Only transactions caused by this object id, e.g. py_...
     */
    source?: string;
    /**
     * Only objects created at this Unix time, or inside a range {gt, gte, lt, lte} of Unix times
     */
    created?: number | {
        /**
         * Created strictly after this Unix time
         */
        gt?: number;
        /**
         * Created at or after this Unix time
         */
        gte?: number;
        /**
         * Created strictly before this Unix time
         */
        lt?: number;
        /**
         * Created at or before this Unix time
         */
        lte?: number;
    };
}
export interface BalanceTransactionList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: BalanceTransaction[];
}
/**
 * One change of your balance. The list adds up to your balance.
 */
export interface BalanceTransaction {
    /**
     * Unique id, starts with txn_
     */
    id: string;
    /**
     * Always "balance_transaction"
     */
    object: "balance_transaction";
    /**
     * Signed amount: positive = money in, negative = money out in integer cents of FES: 2500 = 25,00 FES
     */
    amount: number;
    /**
     * Amount formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    amount_display: string;
    /**
     * Unix seconds when the funds are available: same as created
     */
    available_on: number;
    balance_type: "payments";
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Always "fes" (play money)
     */
    currency: "fes";
    /**
     * Human readable explanation
     */
    description: string | null;
    exchange_rate: null;
    /**
     * Always 0: FranzPay charges no fees
     */
    fee: 0;
    /**
     * Always empty
     */
    fee_details: {
        [k: string]: unknown;
    }[];
    /**
     * Amount minus fee: same as amount in integer cents of FES: 2500 = 25,00 FES
     */
    net: number;
    /**
     * Same as type
     */
    reporting_category: "charge" | "issuing_transaction" | "transfer" | "refund" | "topup" | "adjustment";
    /**
     * Id of the object that caused it (py_..., re_..., tr_...), null for printed FES
     */
    source: string | null;
    status: "available";
    /**
     * charge = payment received, issuing_transaction = purchase paid, transfer, refund, topup = printed FES: signup credit, new card or admin mint
     */
    type: "charge" | "issuing_transaction" | "transfer" | "refund" | "topup" | "adjustment";
}
export interface EventsListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only this event type; a trailing .* matches a family, e.g. checkout.session.*
     */
    type?: string;
    /**
     * Only these event types (same matching as type)
     *
     * @maxItems 20
     */
    types?: string[];
    /**
     * Only objects created at this Unix time, or inside a range {gt, gte, lt, lte} of Unix times
     */
    created?: number | {
        /**
         * Created strictly after this Unix time
         */
        gt?: number;
        /**
         * Created at or after this Unix time
         */
        gte?: number;
        /**
         * Created strictly before this Unix time
         */
        lt?: number;
        /**
         * Created at or before this Unix time
         */
        lte?: number;
    };
    /**
     * FES extension: return only events newer than this id, oldest first (polling cursor)
     */
    after?: string;
}
export interface EventList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: Event[];
}
/**
 * Something that happened on your account. Also delivered to your webhook endpoints.
 */
export interface Event {
    /**
     * Unique id, starts with evt_
     */
    id: string;
    /**
     * Always "event"
     */
    object: "event";
    /**
     * Stripe API version whose object shapes FranzPay follows
     */
    api_version: string;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    data: {
        /**
         * The object the event is about, e.g. a checkout session
         */
        object: {
            [k: string]: unknown;
        };
    };
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Webhook deliveries of this event that are still waiting or retrying
     */
    pending_webhooks: number;
    /**
     * Always empty: events are not tied to one request
     */
    request: {
        id: null;
        idempotency_key: null;
    };
    /**
     * What happened, e.g. checkout.session.completed
     */
    type: "checkout.session.completed" | "checkout.session.expired" | "payment_intent.created" | "payment_intent.succeeded" | "payment_intent.canceled" | "refund.created" | "transfer.created" | "issuing_card.created" | "issuing_card.updated" | "payment.succeeded" | "payment.received";
    /**
     * The account the event belongs to (acct_...)
     */
    account: string;
}
export interface EventResend {
    object: "event_resend";
    /**
     * The event id
     */
    event: string;
    /**
     * How many endpoints will receive it
     */
    deliveries_queued: number;
}
export interface WebhookEndpointsCreateParams {
    /**
     * https URL that receives events as signed POST requests (webhook bins from POST /v1/webhook_bins work too)
     */
    url: string;
    /**
     * Event types to receive, or ["*"] for all. Valid: checkout.session.completed, checkout.session.expired, payment_intent.created, payment_intent.succeeded, payment_intent.canceled, refund.created, transfer.created, issuing_card.created, issuing_card.updated, payment.succeeded, payment.received
     *
     * @minItems 1
     */
    enabled_events?: ("*" | "checkout.session.completed" | "checkout.session.expired" | "payment_intent.created" | "payment_intent.succeeded" | "payment_intent.canceled" | "refund.created" | "transfer.created" | "issuing_card.created" | "issuing_card.updated" | "payment.succeeded" | "payment.received")[];
    /**
     * Free text for your own use
     */
    description?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * Accepted for Stripe compatibility and ignored
     */
    api_version?: string;
}
export interface WebhookEndpoint {
    /**
     * Unique id, starts with we_
     */
    id: string;
    /**
     * Always "webhook_endpoint"
     */
    object: "webhook_endpoint";
    /**
     * Always null: events use FranzPay's fixed API version
     */
    api_version: null;
    application: null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Free text for your own use
     */
    description: string | null;
    /**
     * Event types this endpoint receives, ["*"] = all
     */
    enabled_events: string[];
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * Disabled endpoints receive no deliveries
     */
    status: "enabled" | "disabled";
    /**
     * Where events are sent
     */
    url: string;
    /**
     * Signing secret whsec_..., shown ONLY in this response. Use it with stripe.webhooks.constructEvent
     */
    secret: string;
}
/**
 * A URL that receives your events. Verify each delivery with the Stripe-Signature header and your whsec_ secret.
 */
export interface WebhookEndpoint2 {
    /**
     * Unique id, starts with we_
     */
    id: string;
    /**
     * Always "webhook_endpoint"
     */
    object: "webhook_endpoint";
    /**
     * Always null: events use FranzPay's fixed API version
     */
    api_version: null;
    application: null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * Free text for your own use
     */
    description: string | null;
    /**
     * Event types this endpoint receives, ["*"] = all
     */
    enabled_events: string[];
    /**
     * Always false: FranzPay is play money
     */
    livemode: false;
    /**
     * Your own key/value strings
     */
    metadata: {
        [k: string]: string;
    };
    /**
     * Disabled endpoints receive no deliveries
     */
    status: "enabled" | "disabled";
    /**
     * Where events are sent
     */
    url: string;
}
export interface WebhookEndpointsUpdateParams {
    /**
     * https URL that receives events as signed POST requests (webhook bins from POST /v1/webhook_bins work too)
     */
    url?: string;
    /**
     * Event types to receive, or ["*"] for all. Valid: checkout.session.completed, checkout.session.expired, payment_intent.created, payment_intent.succeeded, payment_intent.canceled, refund.created, transfer.created, issuing_card.created, issuing_card.updated, payment.succeeded, payment.received
     *
     * @minItems 1
     */
    enabled_events?: ("*" | "checkout.session.completed" | "checkout.session.expired" | "payment_intent.created" | "payment_intent.succeeded" | "payment_intent.canceled" | "refund.created" | "transfer.created" | "issuing_card.created" | "issuing_card.updated" | "payment.succeeded" | "payment.received")[];
    /**
     * Free text for your own use
     */
    description?: string;
    /**
     * Your own key/value strings, stored on the object and returned with it
     */
    metadata?: {
        [k: string]: string;
    };
    /**
     * True disables the endpoint (no deliveries), false enables it
     */
    disabled?: boolean;
}
export interface WebhookEndpointsListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
}
export interface WebhookEndpoint2List {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: WebhookEndpoint2[];
}
export interface DeletedWebhookEndpoint {
    id: string;
    object: "webhook_endpoint";
    deleted: true;
}
export interface WebhookDeliveriesListParams {
    /**
     * How many objects to return, 1 to 100, default 10
     */
    limit?: number;
    /**
     * Cursor: id of the last object of the previous page (older objects follow)
     */
    starting_after?: string;
    /**
     * Cursor: id of the first object of the current page (newer objects follow)
     */
    ending_before?: string;
    /**
     * Fields to expand into full objects, e.g. ["line_items"]
     *
     * @maxItems 10
     */
    expand?: string[];
    /**
     * Only deliveries of this event
     */
    event?: string;
    /**
     * Only deliveries to this endpoint
     */
    endpoint?: string;
}
export interface WebhookDeliveryList {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: WebhookDelivery[];
}
export interface WebhookDelivery {
    /**
     * Unique id, starts with dlv_
     */
    id: string;
    /**
     * Always "webhook_delivery"
     */
    object: "webhook_delivery";
    /**
     * The event that was delivered (evt_...)
     */
    event: string;
    /**
     * Event type
     */
    type: string;
    /**
     * The endpoint it goes to (we_...)
     */
    endpoint: string;
    url: string;
    /**
     * pending = waiting or retrying, failed = gave up after 4 attempts
     */
    status: "pending" | "succeeded" | "failed" | "cancelled";
    attempts: number;
    /**
     * HTTP status of the last attempt
     */
    last_http_status: number | null;
    /**
     * Why the last attempt failed
     */
    last_error: string | null;
    /**
     * Unix seconds of the next retry, null when done
     */
    next_attempt_at: number | null;
    /**
     * Unix seconds when the object was created
     */
    created: number;
}
export interface WebhookBin {
    /**
     * Unique id, starts with bin_
     */
    id: string;
    /**
     * Always "webhook_bin"
     */
    object: "webhook_bin";
    /**
     * Public URL: use it as a webhook endpoint url
     */
    url: string;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    /**
     * What to do next
     */
    hint: string;
}
export interface WebhookBin2 {
    /**
     * Unique id, starts with bin_
     */
    id: string;
    /**
     * Always "webhook_bin"
     */
    object: "webhook_bin";
    /**
     * Public URL: use it as a webhook endpoint url
     */
    url: string;
    /**
     * Unix seconds when the object was created
     */
    created: number;
    requests: ObjectList2;
}
/**
 * The last 50 requests, newest first
 */
export interface ObjectList2 {
    object: "list";
    /**
     * Path of this list
     */
    url: string;
    /**
     * True when more objects exist after this page
     */
    has_more: boolean;
    data: {
        /**
         * Unique id, starts with req_
         */
        id: string;
        method: string;
        /**
         * Headers as received, lower-case names
         */
        headers: {
            [k: string]: string;
        };
        /**
         * Raw body as received (cut at 20.000 characters)
         */
        body: string;
        /**
         * Unix seconds when the object was created
         */
        created: number;
    }[];
}
export interface RoomStats {
    /**
     * Always "room_stats"
     */
    object: "room_stats";
    /**
     * Unix seconds the count started (an admin can restart it)
     */
    since: number;
    /**
     * Accounts created since then
     */
    accounts: number;
    /**
     * Payments since then
     */
    payments: number;
    /**
     * FES moved by payments since then in integer cents of FES: 2500 = 25,00 FES
     */
    fes_moved: number;
    /**
     * FES moved formatted for humans, e.g. "2.000,00 FES" (FES extension)
     */
    fes_moved_display: string;
    /**
     * The ten shops with the most revenue
     */
    top_shops: {
        name: string;
        /**
         * Revenue in integer cents of FES: 2500 = 25,00 FES
         */
        revenue: number;
        sales: number;
        /**
         * Revenue formatted for humans, e.g. "2.000,00 FES" (FES extension)
         */
        revenue_display: string;
    }[];
    /**
     * The ten latest payments
     */
    recent: {
        merchant: string;
        /**
         * Amount in integer cents of FES: 2500 = 25,00 FES
         */
        amount: number;
        /**
         * Unix seconds when the object was created
         */
        created: number;
        /**
         * Amount formatted for humans, e.g. "2.000,00 FES" (FES extension)
         */
        amount_display: string;
    }[];
    /**
     * Unix seconds this answer was made
     */
    generated: number;
}
/**
 * A fresh personal wallet link
 */
export interface WalletLink {
    /**
     * Always "wallet_link"
     */
    object: "wallet_link";
    /**
     * The new personal wallet link. Shown once: the old link stops working now.
     */
    url: string;
}
import type { ListPromise, RequestOptions } from "../core-types";
/** Every resource namespace of the client, generated from the API spec. */
export interface FranzPayResources {
    customers: {
        /** Create a customer */
        create(params?: CustomersCreateParams, options?: RequestOptions): Promise<Customer>;
        /** Retrieve a customer */
        retrieve(id: string, options?: RequestOptions): Promise<Customer>;
        /** Update a customer */
        update(id: string, params?: CustomersUpdateParams, options?: RequestOptions): Promise<Customer>;
        /** List customers, newest first */
        list(params?: CustomersListParams, options?: RequestOptions): ListPromise<Customer, CustomerList>;
        /** Delete a customer */
        del(id: string, options?: RequestOptions): Promise<DeletedCustomer>;
    };
    issuing: {
        cardholders: {
            /** Create a cardholder */
            create(params?: IssuingCardholdersCreateParams, options?: RequestOptions): Promise<IssuingCardholder>;
            /** Retrieve a cardholder */
            retrieve(id: string, params?: IssuingCardholdersRetrieveParams, options?: RequestOptions): Promise<IssuingCardholder>;
            /** Update a cardholder */
            update(id: string, params?: IssuingCardholdersUpdateParams, options?: RequestOptions): Promise<IssuingCardholder>;
            /** List cardholders, newest first */
            list(params?: IssuingCardholdersListParams, options?: RequestOptions): ListPromise<IssuingCardholder, IssuingCardholderList>;
        };
        cards: {
            /** Create a card */
            create(params?: IssuingCardsCreateParams, options?: RequestOptions): Promise<IssuingCard>;
            /** Retrieve a card */
            retrieve(id: string, params?: IssuingCardsRetrieveParams, options?: RequestOptions): Promise<IssuingCard>;
            /** Update a card */
            update(id: string, params?: IssuingCardsUpdateParams, options?: RequestOptions): Promise<IssuingCard>;
            /** List cards, newest first */
            list(params?: IssuingCardsListParams, options?: RequestOptions): ListPromise<IssuingCard, IssuingCardList>;
        };
    };
    products: {
        /** Create a product */
        create(params: ProductsCreateParams, options?: RequestOptions): Promise<Product>;
        /** Retrieve a product */
        retrieve(id: string, params?: ProductsRetrieveParams, options?: RequestOptions): Promise<Product>;
        /** Update a product */
        update(id: string, params?: ProductsUpdateParams, options?: RequestOptions): Promise<Product>;
        /** List products, newest first */
        list(params?: ProductsListParams, options?: RequestOptions): ListPromise<Product, ProductList>;
        /** Delete a product */
        del(id: string, options?: RequestOptions): Promise<DeletedProduct>;
    };
    prices: {
        /** Create a price */
        create(params?: PricesCreateParams, options?: RequestOptions): Promise<Price>;
        /** Retrieve a price */
        retrieve(id: string, params?: PricesRetrieveParams, options?: RequestOptions): Promise<Price>;
        /** Update a price */
        update(id: string, params?: PricesUpdateParams, options?: RequestOptions): Promise<Price>;
        /** List prices, newest first */
        list(params?: PricesListParams, options?: RequestOptions): ListPromise<Price, PriceList>;
    };
    paymentLinks: {
        /** Create a payment link */
        create(params?: PaymentLinksCreateParams, options?: RequestOptions): Promise<PaymentLink>;
        /** Retrieve a payment link */
        retrieve(id: string, params?: PaymentLinksRetrieveParams, options?: RequestOptions): Promise<PaymentLink>;
        /** Update a payment link */
        update(id: string, params?: PaymentLinksUpdateParams, options?: RequestOptions): Promise<PaymentLink>;
        /** List payment links, newest first */
        list(params?: PaymentLinksListParams, options?: RequestOptions): ListPromise<PaymentLink, PaymentLinkList>;
    };
    checkout: {
        sessions: {
            /** Create a checkout session */
            create(params: CheckoutSessionsCreateParams, options?: RequestOptions): Promise<CheckoutSession>;
            /** Retrieve a checkout session */
            retrieve(id: string, params?: CheckoutSessionsRetrieveParams, options?: RequestOptions): Promise<CheckoutSession>;
            /** List checkout sessions, newest first */
            list(params?: CheckoutSessionsListParams, options?: RequestOptions): ListPromise<CheckoutSession, CheckoutSessionList>;
            /** Expire a checkout session */
            expire(id: string, params?: CheckoutSessionsExpireParams, options?: RequestOptions): Promise<CheckoutSession>;
            /** List the lines of a checkout session */
            list_line_items(id: string, params?: CheckoutSessionsListLineItemsParams, options?: RequestOptions): ListPromise<Item, ItemList2>;
            /** Pay a checkout session with your balance */
            pay(id: string, params?: CheckoutSessionsPayParams, options?: RequestOptions): Promise<CheckoutSession>;
            /** Pay a checkout session with a FES card */
            pay_with_card(id: string, params: CheckoutSessionsPayWithCardParams, options?: RequestOptions): Promise<CheckoutSession>;
        };
    };
    paymentIntents: {
        /** Create a payment intent */
        create(params: PaymentIntentsCreateParams, options?: RequestOptions): Promise<PaymentIntent>;
        /** Retrieve a payment intent */
        retrieve(id: string, params?: PaymentIntentsRetrieveParams, options?: RequestOptions): Promise<PaymentIntent>;
        /** Update a payment intent */
        update(id: string, params?: PaymentIntentsUpdateParams, options?: RequestOptions): Promise<PaymentIntent>;
        /** Confirm a payment intent */
        confirm(id: string, params?: PaymentIntentsConfirmParams, options?: RequestOptions): Promise<PaymentIntent>;
        /** Cancel a payment intent */
        cancel(id: string, params?: PaymentIntentsCancelParams, options?: RequestOptions): Promise<PaymentIntent>;
        /** List payment intents, newest first */
        list(params?: PaymentIntentsListParams, options?: RequestOptions): ListPromise<PaymentIntent, PaymentIntentList>;
    };
    transfers: {
        /** Create a transfer */
        create(params: TransfersCreateParams, options?: RequestOptions): Promise<Transfer>;
        /** Retrieve a transfer */
        retrieve(id: string, params?: TransfersRetrieveParams, options?: RequestOptions): Promise<Transfer>;
        /** List transfers, newest first */
        list(params?: TransfersListParams, options?: RequestOptions): ListPromise<Transfer, TransferList>;
    };
    refunds: {
        /** Create a refund */
        create(params?: RefundsCreateParams, options?: RequestOptions): Promise<Refund>;
        /** Retrieve a refund */
        retrieve(id: string, params?: RefundsRetrieveParams, options?: RequestOptions): Promise<Refund>;
        /** List refunds, newest first */
        list(params?: RefundsListParams, options?: RequestOptions): ListPromise<Refund, RefundList>;
    };
    accounts: {
        /** Sign up: new account with 2.000,00 FES, a card and API keys */
        create(params: AccountsCreateParams, options?: RequestOptions): Promise<AccountsCreateResult>;
    };
    account: {
        /** Retrieve your account */
        retrieve(options?: RequestOptions): Promise<Account>;
    };
    balance: {
        /** Retrieve your balance */
        retrieve(options?: RequestOptions): Promise<Balance>;
        /** Retrieve your earned, spent and printed FES plus your balance */
        summary(options?: RequestOptions): Promise<BalanceSummary>;
    };
    balanceTransactions: {
        /** List balance transactions, newest first */
        list(params?: BalanceTransactionsListParams, options?: RequestOptions): ListPromise<BalanceTransaction, BalanceTransactionList>;
        /** Retrieve a balance transaction */
        retrieve(id: string, options?: RequestOptions): Promise<BalanceTransaction>;
    };
    events: {
        /** List events, newest first */
        list(params?: EventsListParams, options?: RequestOptions): ListPromise<Event, EventList>;
        /** Retrieve an event */
        retrieve(id: string, options?: RequestOptions): Promise<Event>;
        /** Redeliver an event to your webhook endpoints */
        resend(id: string, options?: RequestOptions): Promise<EventResend>;
    };
    webhookEndpoints: {
        /** Create a webhook endpoint */
        create(params: WebhookEndpointsCreateParams, options?: RequestOptions): Promise<WebhookEndpoint>;
        /** Retrieve a webhook endpoint */
        retrieve(id: string, options?: RequestOptions): Promise<WebhookEndpoint2>;
        /** Update a webhook endpoint */
        update(id: string, params?: WebhookEndpointsUpdateParams, options?: RequestOptions): Promise<WebhookEndpoint2>;
        /** List webhook endpoints, newest first */
        list(params?: WebhookEndpointsListParams, options?: RequestOptions): ListPromise<WebhookEndpoint2, WebhookEndpoint2List>;
        /** Delete a webhook endpoint */
        del(id: string, options?: RequestOptions): Promise<DeletedWebhookEndpoint>;
    };
    webhookDeliveries: {
        /** List webhook delivery attempts, newest first */
        list(params?: WebhookDeliveriesListParams, options?: RequestOptions): ListPromise<WebhookDelivery, WebhookDeliveryList>;
    };
    webhookBins: {
        /** Create a webhook bin: a public URL that records every request */
        create(options?: RequestOptions): Promise<WebhookBin>;
        /** Retrieve a webhook bin and the requests it recorded */
        retrieve(id: string, options?: RequestOptions): Promise<WebhookBin2>;
    };
    room: {
        /** Public room statistics for the projector */
        retrieve(options?: RequestOptions): Promise<RoomStats>;
    };
    wallet: {
        /** Get your personal FES receive link, creating it on first call */
        receive_link(options?: RequestOptions): Promise<PaymentLink>;
    };
    walletLinks: {
        /** Create a new personal wallet link and invalidate the old one */
        create(options?: RequestOptions): Promise<WalletLink>;
    };
}
