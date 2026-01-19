import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MAX_METRICS } from "../constants";
import { addMetric, getMetricsStats } from "./metrics";

describe("Metrics", () => {
  // Helper function to clear metrics by overflowing
  const clearMetrics = () => {
    for (let i = 0; i < MAX_METRICS + 1; i++) {
      addMetric(`clear-${i}`, 100);
    }
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.clearAllTimers();
    clearMetrics();
  });

  describe("getMetricsStats", () => {
    it("should return stats with recent metrics", () => {
      const stats = getMetricsStats(0);
      expect(stats.count).toBeGreaterThan(0);
      expect(stats.average).toBeGreaterThan(0);
      expect(stats.min).toBeGreaterThan(0);
      expect(stats.max).toBeGreaterThan(0);
    });

    it("should calculate correct statistics for a single metric", () => {
      clearMetrics();
      addMetric("test-request-1", 2000); // 2 seconds in milliseconds

      const stats = getMetricsStats();
      const testMetric = stats.recent.find((m) => m.requestId === "test-request-1");

      expect(testMetric).toBeDefined();
      expect(testMetric?.duration).toBe(2); // Converted to seconds
    });

    it("should calculate correct statistics for multiple metrics", () => {
      clearMetrics();
      addMetric("test-1", 1000); // 1 second
      addMetric("test-2", 2000); // 2 seconds
      addMetric("test-3", 3000); // 3 seconds

      const stats = getMetricsStats();
      const testMetrics = stats.recent.filter((m) => m.requestId.startsWith("test-"));

      expect(testMetrics).toHaveLength(3);
      expect(testMetrics.map((m) => m.duration)).toEqual(expect.arrayContaining([1, 2, 3]));
    });

    it("should convert milliseconds to seconds in duration", () => {
      clearMetrics();
      addMetric("test-conversion", 5500); // 5.5 seconds in milliseconds

      const stats = getMetricsStats();
      const testMetric = stats.recent.find((m) => m.requestId === "test-conversion");

      expect(testMetric?.duration).toBe(5.5);
    });

    it("should limit recent metrics to specified count", () => {
      clearMetrics();
      for (let i = 0; i < 10; i++) {
        addMetric(`test-limit-${i}`, 1000 + i * 100);
      }

      const stats = getMetricsStats(5);
      expect(stats.recent.length).toBeLessThanOrEqual(5);
    });

    it("should return most recent metrics sorted by timestamp", () => {
      clearMetrics();
      addMetric("oldest", 1000);
      addMetric("middle", 2000);
      addMetric("newest", 3000);

      const stats = getMetricsStats(2);
      const recent = stats.recent.filter((m) =>
        ["oldest", "middle", "newest"].includes(m.requestId),
      );

      // Should get the 2 most recent metrics
      if (recent.length >= 2) {
        expect(recent[0].requestId).toBe("newest");
        expect(recent[1].requestId).toBe("middle");
      }
    });
  });

  describe("addMetric", () => {
    beforeEach(() => {
      // Ensure we start with a clean slate
      vi.useFakeTimers();
      const mockTime = 1697365200000; // Fixed timestamp
      vi.setSystemTime(mockTime);
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("should add a metric with correct properties", () => {
      clearMetrics();

      const requestId = "test-request";
      const duration = 1500;
      const beforeTime = Date.now();

      addMetric(requestId, duration);

      const stats = getMetricsStats();
      const recentMetrics = stats.recent;
      const addedMetric = recentMetrics.find((m) => m.requestId === requestId);

      expect(addedMetric).toBeDefined();
      expect(addedMetric?.requestId).toBe(requestId);
      expect(addedMetric?.duration).toBe(duration / 1000); // Converted to seconds in stats
      expect(addedMetric?.measuredAt).toBeDefined();
      expect(new Date(addedMetric!.measuredAt).getTime()).toBeGreaterThanOrEqual(beforeTime);
    });

    it("should maintain metrics array size limit", () => {
      clearMetrics();
      for (let i = 0; i < MAX_METRICS + 5; i++) {
        addMetric(`test-limit-${i}`, 1000);
      }

      const stats = getMetricsStats();
      expect(stats.count).toBeLessThanOrEqual(MAX_METRICS);
    });

    it("should remove oldest metric when exceeding MAX_METRICS", () => {
      clearMetrics();
      addMetric("first-metric", 1000);

      for (let i = 0; i < MAX_METRICS; i++) {
        addMetric(`filler-${i}`, 1000);
      }

      const stats = getMetricsStats();
      const firstMetric = stats.recent.find((m) => m.requestId === "first-metric");
      expect(firstMetric).toBeUndefined();
    });
  });

  describe("edge cases", () => {
    it("should handle zero duration metrics", () => {
      clearMetrics();
      addMetric("zero-duration", 0);

      const stats = getMetricsStats();
      const zeroMetric = stats.recent.find((m) => m.requestId === "zero-duration");

      expect(zeroMetric?.duration).toBe(0);
      expect(stats.min).toBe(0);
    });

    it("should handle very large duration metrics", () => {
      clearMetrics();
      const largeDuration = 999999999;
      addMetric("large-duration", largeDuration);

      const stats = getMetricsStats();
      const largeMetric = stats.recent.find((m) => m.requestId === "large-duration");

      expect(largeMetric?.duration).toBe(largeDuration / 1000);
    });

    it("should handle empty request IDs", () => {
      clearMetrics();
      addMetric("", 1000);

      const stats = getMetricsStats();
      const emptyIdMetric = stats.recent.find((m) => m.requestId === "");

      expect(emptyIdMetric).toBeDefined();
      expect(emptyIdMetric?.requestId).toBe("");
    });
  });
});
