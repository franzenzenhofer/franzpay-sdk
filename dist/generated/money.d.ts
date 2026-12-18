/** All amounts are integer cents of FES (Franz Enzenhofer Silver). 2500 = 25,00 FES. Play money. */
export declare const CURRENCY = "fes";
export declare const SIGNUP_CREDIT_CENTS = 200000;
/** A non-signup card prints this much new FES into the account (the signup card itself prints nothing extra). */
export declare const CARD_PRINT_CENTS = 200000;
export declare const MAX_PAYMENT_CENTS = 1000000;
/** German formatting: 200000 -> "2.000,00 FES". */
export declare const formatFes: (cents: number) => string;
/** Integer cents -> a plain editable amount, e.g. 1250 -> "12,50" (no currency, no grouping). */
export declare const formatFesAmount: (cents: number) => string;
/** "50", "12,50", "12.50" or "1.000,00" (FES units) -> integer cents; undefined when the text is no amount. */
export declare const tryParseFes: (text: string) => number | undefined;
/** Like tryParseFes, but throws a RangeError for text that is no FES amount. */
export declare const parseFes: (text: string) => number;
