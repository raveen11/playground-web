import { truncateText, formatCurrency, capitalizeWords } from "./formatters";

/**
 * =========================================================================
 * ARCHETYPE 1: PURE UTILITY & HELPER FUNCTION TESTING
 * =========================================================================
 * Rules:
 * 1. Test happy path (standard input).
 * 2. Test edge cases (empty strings, zero, negative numbers, undefined/null).
 * 3. Test boundary values (length === maxLength, length === maxLength + 1).
 */

describe("Pure Utility: formatters", () => {
  describe("truncateText", () => {
    it("should return the exact text if length is less than or equal to maxLength", () => {
      expect(truncateText("Hello", 10)).toBe("Hello");
      expect(truncateText("Hello", 5)).toBe("Hello");
    });

    it("should truncate text and append ellipsis when exceeding maxLength", () => {
      const result = truncateText("Multiplayer Kanban Board", 11);
      expect(result).toBe("Multiplayer...");
    });

    it("should handle edge cases like empty string and negative length", () => {
      expect(truncateText("", 5)).toBe("");
      expect(truncateText("Kanban", 0)).toBe("");
      expect(truncateText("Kanban", -3)).toBe("");
    });
  });

  describe("formatCurrency", () => {
    it("should correctly format positive amounts in USD", () => {
      expect(formatCurrency(1250.5)).toBe("$1,250.50");
      expect(formatCurrency(0)).toBe("$0.00");
    });

    it("should return $0.00 fallback for NaN or Infinity", () => {
      expect(formatCurrency(NaN)).toBe("$0.00");
      expect(formatCurrency(Infinity)).toBe("$0.00");
    });
  });

  describe("capitalizeWords", () => {
    it("should capitalize each word and lowercase the rest", () => {
      expect(capitalizeWords("react testing LIBRARY")).toBe("React Testing Library");
    });

    it("should handle extra spaces and empty strings cleanly", () => {
      expect(capitalizeWords("   hello   world  ")).toBe("Hello World");
      expect(capitalizeWords("")).toBe("");
    });
  });
});
