import { MAX_METRICS } from "../constants";
import type { Metrics } from "../types";

const metrics: Array<Metrics> = [];

export const getMetricsStats = (count: number = MAX_METRICS) => {
  if (metrics.length === 0) {
    return {
      count: 0,
      average: 0,
      min: 0,
      max: 0,
      recent: [],
    };
  }

  const durationsInSeconds = metrics.map((m) => m.duration / 1000);
  const sum = durationsInSeconds.reduce((a, b) => a + b, 0);
  const avg = sum / durationsInSeconds.length;
  const min = Math.min(...durationsInSeconds);
  const max = Math.max(...durationsInSeconds);

  const recent = [...metrics]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, count)
    .map((m) => ({
      requestId: m.requestId,
      duration: m.duration / 1000,
      measuredAt: new Date(m.timestamp).toISOString(),
    }));

  return {
    count: metrics.length,
    average: avg,
    min,
    max,
    recent,
  };
};

export const addMetric = (requestId: string, duration: number) => {
  metrics.push({
    requestId,
    duration,
    timestamp: Date.now(),
  });

  if (metrics.length > MAX_METRICS) {
    metrics.shift();
  }
};
