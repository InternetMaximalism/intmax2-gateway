import { describe, expect, it } from "vitest";
import { countSchema, getMetricsValidation } from "./metrics.validation";

describe("Metrics Validation", () => {
  describe("countSchema", () => {
    it("should accept valid integer within range", () => {
      const result = countSchema.parse(50);
      expect(result).toBe(50);
    });

    it("should accept minimum value of 1", () => {
      const result = countSchema.parse(1);
      expect(result).toBe(1);
    });

    it("should accept maximum value of 100", () => {
      const result = countSchema.parse(100);
      expect(result).toBe(100);
    });

    it("should use default value of 30 when undefined", () => {
      const result = countSchema.parse(undefined);
      expect(result).toBe(30);
    });

    it("should preprocess string numbers to integers", () => {
      const result = countSchema.parse("25");
      expect(result).toBe(25);
    });

    it("should reject values less than 1", () => {
      expect(() => countSchema.parse(0)).toThrow("count must be at least 1");
    });

    it("should reject values greater than 100", () => {
      expect(() => countSchema.parse(101)).toThrow("count must be 100 or less");
    });
  });

  describe("getMetricsValidation", () => {
    it("should accept valid object with count", () => {
      const result = getMetricsValidation.parse({ count: 25 });
      expect(result).toEqual({ count: 25 });
    });

    it("should accept empty object and apply default count", () => {
      const result = getMetricsValidation.parse({});
      expect(result).toEqual({ count: 30 });
    });

    it("should preprocess string count values", () => {
      const result = getMetricsValidation.parse({ count: "15" });
      expect(result).toEqual({ count: 15 });
    });

    it("should reject object with invalid count", () => {
      expect(() => getMetricsValidation.parse({ count: 0 })).toThrow("count must be at least 1");
      expect(() => getMetricsValidation.parse({ count: 101 })).toThrow("count must be 100 or less");
    });

    it("should reject additional properties due to strictObject", () => {
      expect(() =>
        getMetricsValidation.parse({
          count: 25,
          extraProperty: "value",
        }),
      ).toThrow();
    });
  });
});
