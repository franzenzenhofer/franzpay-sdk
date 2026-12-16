export { formatFes } from "./generated/money";
/**
 * FES units -> integer cents. `fes("25,00")` and `fes(25)` both give 2500; `fes("1.000,50")` gives 100050.
 * Throws a RangeError for text or numbers that are no amount (more than 2 decimals, NaN, negative).
 */
export declare const fes: (amount: string | number) => number;
