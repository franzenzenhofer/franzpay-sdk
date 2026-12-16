import type { ListPromise, PageLike } from "./core-types";
import type { Params } from "./encode";
type FetchPage<P> = (params: Params) => Promise<P>;
/** The first page as a promise that can also be iterated across all pages. */
export declare const listPromise: <T, P extends PageLike<T>>(fetchPage: FetchPage<P>, params: Params) => ListPromise<T, P>;
export {};
