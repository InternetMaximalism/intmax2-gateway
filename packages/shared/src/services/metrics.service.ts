import { MAX_METRICS } from "../constants";
import { getMetricsStats } from "../lib/metrics";
import type { GetMetricsValidationType } from "../validations/metrics.validation";

export const getMetrics = ({ count }: GetMetricsValidationType) => {
  const metrics = getMetricsStats(count ?? MAX_METRICS);

  return {
    metrics,
  };
};
