import type { PageLike, RequestOptions } from "./core-types";
import type { Params } from "./encode";
import { FranzPayError } from "./errors";
import type { OpInfo } from "./generated/ops";
import { listPromise } from "./paging";
import type { Transport } from "./transport";

type Method = (...args: unknown[]) => unknown;
export interface Tree {
  [name: string]: Tree | Method;
}

/** "/v1/customers/{id}" + ["cus_1"] -> "/v1/customers/cus_1" */
const fillPath = (op: OpInfo, ids: readonly unknown[]): string =>
  op.pathParams.reduce((path, name, index) => {
    const value = ids[index];
    if (typeof value !== "string" || value === "") {
      throw new FranzPayError({
        message: `${op.id} needs the ${name} as argument ${index + 1} (a non-empty string).`,
        status: 0,
        type: "invalid_request_error",
        code: "parameter_missing",
        param: name,
        fix: `Call it as ${op.namespace.join(".")}.${op.verb}(${op.pathParams.map((p) => `<${p}>`).join(", ")}, params?).`,
      });
    }
    return path.replace(`{${name}}`, encodeURIComponent(value));
  }, op.path);

const methodFor = (op: OpInfo, transport: Transport): Method => (...args) => {
  try {
    return callOp(op, transport, args);
  } catch (error) {
    return Promise.reject(error);
  }
};

const callOp = (op: OpInfo, transport: Transport, args: readonly unknown[]): unknown => {
  const skip = op.pathParams.length;
  const path = fillPath(op, args.slice(0, skip));
  const paramsAt = op.hasParams ? skip : -1;
  const params = (args[paramsAt] ?? {}) as Params;
  const given = args[op.hasParams ? skip + 1 : skip] as RequestOptions | undefined;
  const options = op.auth === "none" ? { ...given, anonymous: true } : given;
  if (op.paginated) return listPromise((page) => transport.request<PageLike<unknown>>(op.method, path, page, options), params);
  return transport.request(op.method, path, params, options);
};

const branch = (tree: Tree, name: string, opId: string): Tree => {
  const existing = tree[name];
  if (existing === undefined) return (tree[name] = {});
  if (typeof existing === "function") throw new Error(`SDK namespace clash at ${name} (${opId})`);
  return existing;
};

/** Builds `{ customers: { create, ... }, checkout: { sessions: { ... } } }` from the generated ops table. */
export const buildResources = (ops: readonly OpInfo[], transport: Transport): Tree => {
  const root: Tree = {};
  ops.forEach((op) => {
    const node = op.namespace.reduce((tree, name) => branch(tree, name, op.id), root);
    if (node[op.verb] !== undefined) throw new Error(`SDK method clash: ${op.id}`);
    node[op.verb] = methodFor(op, transport);
  });
  return root;
};
