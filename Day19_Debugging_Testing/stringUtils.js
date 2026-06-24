"use strict";

/**
 * String Utility Functions
 * ========================
 * Practice 2 — imported and tested in stringUtils.test.js
 * Run tests: npx jest stringUtils --verbose
 */

/**
 * Capitalizes the first letter of every word; lowercases the rest.
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  if (typeof str !== "string") throw new TypeError("Input must be a string");
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

/**
 * Truncates a string to maxLen characters, appending "..." if truncated.
 * @param {string} str
 * @param {number} maxLen
 * @returns {string}
 */
function truncate(str, maxLen) {
  if (typeof str !== "string") throw new TypeError("Input must be a string");
  if (typeof maxLen !== "number" || maxLen < 0)
    throw new RangeError("maxLen must be a non-negative number");
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen) + "...";
}

/**
 * Counts the number of words in a string (splits on whitespace runs).
 * @param {string} str
 * @returns {number}
 */
function countWords(str) {
  if (typeof str !== "string") throw new TypeError("Input must be a string");
  const trimmed = str.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Returns true if the string is a palindrome
 * (case-insensitive, ignores non-alphanumeric characters).
 * @param {string} str
 * @returns {boolean}
 */
function isPalindrome(str) {
  if (typeof str !== "string") throw new TypeError("Input must be a string");
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}

/**
 * Reverses the order of words in a string.
 * Handles multiple/leading/trailing spaces.
 * @param {string} str
 * @returns {string}
 */
function reverseWords(str) {
  if (typeof str !== "string") throw new TypeError("Input must be a string");
  return str.trim().split(/\s+/).reverse().join(" ");
}

/**
 * Converts camelCase to snake_case.
 * e.g. "myVariableName" → "my_variable_name"
 * @param {string} str
 * @returns {string}
 */
function camelToSnake(str) {
  if (typeof str !== "string") throw new TypeError("Input must be a string");
  return str
    .replace(/([A-Z])/g, "_$1")
    .toLowerCase()
    .replace(/^_/, "");  // remove leading underscore if input started with capital
}

/**
 * Converts hyphen-case or snake_case to camelCase.
 * e.g. "my-variable-name" or "my_variable_name" → "myVariableName"
 * @param {string} str
 * @returns {string}
 */
function toCamelCase(str) {
  if (typeof str !== "string") throw new TypeError("Input must be a string");
  return str
    .toLowerCase()
    .replace(/[-_]([a-z])/g, (_, char) => char.toUpperCase());
}

/**
 * Counts non-overlapping occurrences of a substring within a string.
 * @param {string} str
 * @param {string} sub
 * @returns {number}
 */
function countOccurrences(str, sub) {
  if (typeof str !== "string" || typeof sub !== "string")
    throw new TypeError("Both arguments must be strings");
  if (sub === "") return 0;
  let count = 0;
  let index = 0;
  while ((index = str.indexOf(sub, index)) !== -1) {
    count++;
    index += sub.length;  // advance past matched portion (non-overlapping)
  }
  return count;
}

/**
 * Pads a string to a given width, centered with padChar.
 * Extra padding goes to the right side when total padding is odd.
 * @param {string} str
 * @param {number} width
 * @param {string} [padChar=" "]
 * @returns {string}
 */
function center(str, width, padChar = " ") {
  if (typeof str !== "string") throw new TypeError("Input must be a string");
  if (str.length >= width) return str;
  const totalPad = width - str.length;
  const leftPad  = Math.floor(totalPad / 2);
  const rightPad = totalPad - leftPad;
  return padChar.repeat(leftPad) + str + padChar.repeat(rightPad);
}

/**
 * Returns true if the value is null, undefined, or a whitespace-only string.
 * @param {any} str
 * @returns {boolean}
 */
function isBlank(str) {
  return str == null || String(str).trim() === "";
}

module.exports = {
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
};
