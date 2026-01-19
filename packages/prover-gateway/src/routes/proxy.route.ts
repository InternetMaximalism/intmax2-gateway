import { config } from "@intmax2-gateway/shared";
import { Hono } from "hono";
import { proxyMiddleware } from "../middlewares/proxy.middleware";

export const proxyRoute = new Hono();

proxyRoute.use("*", proxyMiddleware(config.PROXY_URL));
