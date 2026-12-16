import { parseFes } from "./generated/money";

export { formatFes } from "./generated/money";

const CENTS_PER_FES = 100;
const FLOAT_TOLERANCE = 1e-6;

/**
 * FES units -> integer cents. `fes("25,00")` and `fes(25)` both give 2500; `fes("1.000,50")` gives 100050.
 * Throws a RangeError for text or numbers that are no amount (more than 2 decimals, NaN, negative).
 */
export const fes = (amount: string | number): number => {
  if (typeof amount === "string") return parseFes(amount);
  const cents = amount * CENTS_PER_FES;
  const rounded = Math.round(cents);
  if (!Number.isFinite(amount) || amount < 0 || Math.abs(cents - rounded) > FLOAT_TOLERANCE) {
    throw new RangeError(`Not a FES amount: ${String(amount)} (use a non-negative number with at most 2 decimals).`);
  }
  return rounded;
};
