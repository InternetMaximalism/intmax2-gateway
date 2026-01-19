import type { Context } from "hono";
import * as rpcService from "../services/rpc.service";

export const proxy = async (c: Context) => {
  return rpcService.proxy(c);
};
