export type Params = Record<string, unknown>;

const isPlainObject = (value: unknown): value is Params =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const collect = (key: string, value: unknown, out: [string, string][]): void => {
  if (value === undefined || value === null) return;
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

/** Stripe style bracket encoding: `{ expand: ["a"], metadata: { k: "v" } }` -> `expand[]=a&metadata[k]=v`. */
export const encodeQuery = (params: Params): string => {
  const pairs: [string, string][] = [];
  Object.entries(params).forEach(([key, value]) => collect(key, value, pairs));
  return pairs.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`).join("&");
};
