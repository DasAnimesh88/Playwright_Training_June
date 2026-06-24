"use strict";

/**
 * Practice 2 — Unit Tests: String Utility Functions
 * ===================================================
 * Run: npx jest stringUtils --verbose
 * Setup (once): npm install  (inside Day19_Debugging_Testing/)
 */

const {
  capitalize,
  truncate,
  countWords,
  isPalindrome,
  reverseWords,
  camelToSnake,
  toCamelCase,
  countOccurrences,
  center,
  isBlank,
} = require("./stringUtils");

// ─────────────────────────────────────────────────────────────
describe("capitalize()", () => {
  it("capitalizes the first letter of each word", () => {
    expect(capitalize("hello world")).toBe("Hello World");
  });

  it("lowercases letters other than the first", () => {
    expect(capitalize("hELLO wORLD")).toBe("Hello World");
  });

  it("handles a single word", () => {
    expect(capitalize("javascript")).toBe("Javascript");
  });

  it("handles a single character", () => {
    expect(capitalize("a")).toBe("A");
  });

  it("handles an empty string", () => {
    expect(capitalize("")).toBe("");
  });

  it("handles a string that is already correct", () => {
    expect(capitalize("Hello World")).toBe("Hello World");
  });

  it("throws TypeError for a number", () => {
    expect(() => capitalize(123)).toThrow(TypeError);
  });

  it("throws TypeError for null", () => {
    expect(() => capitalize(null)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("truncate()", () => {
  it("returns original string when within the limit", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("returns original string at exact length", () => {
    expect(truncate("hello", 5)).toBe("hello");
  });

  it("truncates and appends '...' when over limit", () => {
    expect(truncate("Hello, World!", 5)).toBe("Hello...");
  });

  it("handles maxLen of 0 (returns just '...')", () => {
    expect(truncate("hello", 0)).toBe("...");
  });

  it("handles empty string input", () => {
    expect(truncate("", 5)).toBe("");
  });

  it("handles a long string with a short maxLen", () => {
    expect(truncate("abcdefghij", 3)).toBe("abc...");
  });

  it("throws TypeError for non-string input", () => {
    expect(() => truncate(42, 5)).toThrow(TypeError);
  });

  it("throws RangeError for negative maxLen", () => {
    expect(() => truncate("hello", -1)).toThrow(RangeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("countWords()", () => {
  it("counts words separated by single spaces", () => {
    expect(countWords("Hello beautiful world")).toBe(3);
  });

  it("counts a single word", () => {
    expect(countWords("hello")).toBe(1);
  });

  it("handles multiple spaces between words", () => {
    expect(countWords("one   two   three")).toBe(3);
  });

  it("handles leading and trailing spaces", () => {
    expect(countWords("  hello world  ")).toBe(2);
  });

  it("handles tabs and newlines", () => {
    expect(countWords("one\ttwo\nthree")).toBe(3);
  });

  it("returns 0 for an empty string", () => {
    expect(countWords("")).toBe(0);
  });

  it("returns 0 for a whitespace-only string", () => {
    expect(countWords("   ")).toBe(0);
  });

  it("throws TypeError for a non-string", () => {
    expect(() => countWords(42)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("isPalindrome()", () => {
  it("returns true for a simple palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  it("is case-insensitive", () => {
    expect(isPalindrome("Racecar")).toBe(true);
    expect(isPalindrome("Level")).toBe(true);
  });

  it("ignores spaces and punctuation", () => {
    expect(isPalindrome("A man a plan a canal Panama")).toBe(true);
    expect(isPalindrome("Was it a car or a cat I saw?")).toBe(true);
  });

  it("returns false for a non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
    expect(isPalindrome("world")).toBe(false);
  });

  it("handles a single character (always a palindrome)", () => {
    expect(isPalindrome("a")).toBe(true);
  });

  it("handles an empty string (empty is palindrome)", () => {
    expect(isPalindrome("")).toBe(true);
  });

  it("handles numeric strings", () => {
    expect(isPalindrome("12321")).toBe(true);
    expect(isPalindrome("12345")).toBe(false);
  });

  it("throws TypeError for a non-string", () => {
    expect(() => isPalindrome(123)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("reverseWords()", () => {
  it("reverses word order in a two-word string", () => {
    expect(reverseWords("Hello World")).toBe("World Hello");
  });

  it("reverses word order in a three-word string", () => {
    expect(reverseWords("one two three")).toBe("three two one");
  });

  it("trims leading and trailing spaces", () => {
    expect(reverseWords("  hello world  ")).toBe("world hello");
  });

  it("collapses multiple spaces between words", () => {
    expect(reverseWords("one   two   three")).toBe("three two one");
  });

  it("leaves a single word unchanged", () => {
    expect(reverseWords("hello")).toBe("hello");
  });

  it("throws TypeError for null", () => {
    expect(() => reverseWords(null)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("camelToSnake()", () => {
  it("converts camelCase to snake_case", () => {
    expect(camelToSnake("myVariableName")).toBe("my_variable_name");
  });

  it("handles a single lowercase word (no change)", () => {
    expect(camelToSnake("hello")).toBe("hello");
  });

  it("handles a string starting with uppercase", () => {
    expect(camelToSnake("MyVariable")).toBe("my_variable");
  });

  it("handles consecutive uppercase letters (acronyms)", () => {
    expect(camelToSnake("parseHTML")).toBe("parse_h_t_m_l");
  });

  it("throws TypeError for a non-string", () => {
    expect(() => camelToSnake(42)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("toCamelCase()", () => {
  it("converts hyphen-case to camelCase", () => {
    expect(toCamelCase("my-variable-name")).toBe("myVariableName");
  });

  it("converts snake_case to camelCase", () => {
    expect(toCamelCase("my_variable_name")).toBe("myVariableName");
  });

  it("handles mixed separators", () => {
    expect(toCamelCase("one-two_three")).toBe("oneTwoThree");
  });

  it("handles a single word (no separators)", () => {
    expect(toCamelCase("hello")).toBe("hello");
  });

  it("lowercases input before converting", () => {
    expect(toCamelCase("MY-VARIABLE")).toBe("myVariable");
  });

  it("throws TypeError for null", () => {
    expect(() => toCamelCase(null)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("countOccurrences()", () => {
  it("counts single-character occurrences", () => {
    expect(countOccurrences("hello world", "l")).toBe(3);
  });

  it("returns 0 when the substring is not found", () => {
    expect(countOccurrences("hello", "z")).toBe(0);
  });

  it("returns 0 for an empty substring", () => {
    expect(countOccurrences("hello", "")).toBe(0);
  });

  it("counts multi-character substrings (non-overlapping)", () => {
    expect(countOccurrences("banana", "an")).toBe(2);
  });

  it("is case-sensitive", () => {
    expect(countOccurrences("Hello hello HELLO", "hello")).toBe(1);
  });

  it("counts full-string match as 1", () => {
    expect(countOccurrences("abc", "abc")).toBe(1);
  });

  it("counts repeated patterns", () => {
    expect(countOccurrences("aaa", "aa")).toBe(1); // non-overlapping
  });

  it("throws TypeError when first arg is not a string", () => {
    expect(() => countOccurrences(123, "a")).toThrow(TypeError);
  });

  it("throws TypeError when second arg is not a string", () => {
    expect(() => countOccurrences("hello", 123)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("center()", () => {
  it("centers a string within the given width using spaces", () => {
    expect(center("hi", 6)).toBe("  hi  ");
  });

  it("returns original when string is already at width", () => {
    expect(center("hello", 5)).toBe("hello");
  });

  it("returns original when string is wider than target width", () => {
    expect(center("hello", 3)).toBe("hello");
  });

  it("uses a custom pad character", () => {
    expect(center("hi", 6, "-")).toBe("--hi--");
  });

  it("puts extra padding on the right side for odd total padding", () => {
    // width=7, str=2: totalPad=5, left=2, right=3
    expect(center("hi", 7)).toBe("  hi   ");
  });
});

// ─────────────────────────────────────────────────────────────
describe("isBlank()", () => {
  it("returns true for an empty string", () => {
    expect(isBlank("")).toBe(true);
  });

  it("returns true for a whitespace-only string", () => {
    expect(isBlank("   ")).toBe(true);
  });

  it("returns true for a tab/newline-only string", () => {
    expect(isBlank("\t\n")).toBe(true);
  });

  it("returns true for null", () => {
    expect(isBlank(null)).toBe(true);
  });

  it("returns true for undefined", () => {
    expect(isBlank(undefined)).toBe(true);
  });

  it("returns false for a non-empty string", () => {
    expect(isBlank("hello")).toBe(false);
  });

  it("returns false for a string with non-space content", () => {
    expect(isBlank("  a  ")).toBe(false);
  });
});
