import { describe, expect, it } from "vitest";
import { getSecureRandomString } from "./utils";

describe("Utils", () => {
  describe("getSecureRandomString", () => {
    it("should generate a random string of default length", () => {
      const result = getSecureRandomString();

      expect(typeof result).toBe("string");
      expect(result.length).toBe(32); // 16 bytes = 32 hex characters
    });

    it("should generate a random string of specified length", () => {
      const length = 8;
      const result = getSecureRandomString(length);

      expect(typeof result).toBe("string");
      expect(result.length).toBe(16); // 8 bytes = 16 hex characters
    });

    it("should generate different strings on multiple calls", () => {
      const result1 = getSecureRandomString();
      const result2 = getSecureRandomString();

      expect(result1).not.toBe(result2);
    });

    it("should only contain hexadecimal characters", () => {
      const result = getSecureRandomString();

      expect(result).toMatch(/^[0-9a-f]+$/);
    });
  });
});
