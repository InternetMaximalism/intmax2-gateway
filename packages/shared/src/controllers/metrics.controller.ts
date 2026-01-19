import type { Context, TypedResponse } from "hono";
import * as metricsService from "../services/metrics.service";
import { getMetricsValidation } from "../validations/metrics.validation";

export const getMetrics = async (c: Context): Promise<TypedResponse> => {
  const paramsQuery = c.req.query();
  const parsedQuery = await getMetricsValidation.parseAsync(paramsQuery);
  const result = metricsService.getMetrics(parsedQuery);
  return c.json(result);
};
