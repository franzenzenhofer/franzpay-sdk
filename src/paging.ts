import type { ListPromise, PageLike } from "./core-types";
import type { Params } from "./encode";
import { FranzPayError } from "./errors";

type FetchPage<P> = (params: Params) => Promise<P>;

const lastId = <T>(item: T): string => {
  const id = (item as { id?: unknown } | null)?.id;
  if (typeof id === "string") return id;
  throw new FranzPayError({ message: "Cannot page: a list item has no string id.", status: 0, code: "paging_failed" });
};

async function* walk<T, P extends PageLike<T>>(first: Promise<P>, fetchPage: FetchPage<P>, params: Params): AsyncGenerator<T, void, undefined> {
  let page = await first;
  for (;;) {
    yield* page.data;
    const last = page.data.at(-1);
    if (!page.has_more || last === undefined) return;
    page = await fetchPage({ ...params, starting_after: lastId(last) });
  }
}

const toArray = async <T>(iterator: AsyncGenerator<T, void, undefined>, limit: number): Promise<T[]> => {
  const items: T[] = [];
  for await (const item of iterator) {
    items.push(item);
    if (items.length >= limit) break;
  }
  return items;
};

/** The first page as a promise that can also be iterated across all pages. */
export const listPromise = <T, P extends PageLike<T>>(fetchPage: FetchPage<P>, params: Params): ListPromise<T, P> => {
  const first = fetchPage(params);
  const iterate = (): AsyncGenerator<T, void, undefined> => walk<T, P>(first, fetchPage, params);
  return Object.assign(first, {
    [Symbol.asyncIterator]: iterate,
    autoPagingIterate: iterate,
    autoPagingToArray: (options: { readonly limit: number }) => toArray(iterate(), options.limit),
  });
};
