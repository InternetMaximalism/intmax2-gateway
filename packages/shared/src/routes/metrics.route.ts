import { Hono } from "hono";
import * as metricsController from "../controllers/metrics.controller";
import { apiKeyMiddleware } from "../middlewares";

export const metricsRoute = new Hono();

metricsRoute.get("/", apiKeyMiddleware, metricsController.getMetrics);
