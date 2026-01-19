import { Hono } from "hono";
import * as rpcController from "../controllers/rpc.controller";

export const rpcRoute = new Hono();

rpcRoute.post("/", rpcController.proxy);
