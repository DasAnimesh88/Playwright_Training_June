"use strict";

/**
 * Array Utility Functions
 * =======================
 * Practice 3 — imported and tested in arrayUtils.test.js
 * Run tests: npx jest arrayUtils --verbose
 */

/**
 * Flattens a nested array to the specified depth (default: Infinity).
 * @param {any[]} arr
 * @param {number} [depth=Infinity]
 * @returns {any[]}
 */
function flatten(arr, depth = Infinity) {
  if (!Array.isArray(arr)) throw new TypeError("Input must be an array");
  return arr.flat(depth);
}

/**
 * Returns a new array with duplicate values removed,
 * preserving the order of first occurrence.
 * @param {any[]} arr
 * @returns {any[]}
 */
function unique(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Input must be an array");
  return [...new Set(arr)];
}

/**
 * Splits an array into consecutive chunks of the given size.
 * The last chunk may be smaller if the array doesn't divide evenly.
 * @param {any[]} arr
 * @param {number} size
 * @returns {any[][]}
 */
function chunk(arr, size) {
  if (!Array.isArray(arr)) throw new TypeError("Input must be an array");
  if (!Number.isInteger(size) || size <= 0)
    throw new RangeError("size must be a positive integer");
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/**
 * Groups an array of objects by the value of a given key.
 * Objects with a missing key are grouped under the string "undefined".
 * @param {Object[]} arr
 * @param {string} key
 * @returns {Object.<string, Object[]>}
 */
function groupBy(arr, key) {
  if (!Array.isArray(arr)) throw new TypeError("Input must be an array");
  if (typeof key !== "string") throw new TypeError("key must be a string");
  return arr.reduce((groups, item) => {
    const groupKey = String(item[key] ?? "undefined");
    if (!groups[groupKey]) groups[groupKey] = [];
    groups[groupKey].push(item);
    return groups;
  }, {});
}

/**
 * Returns a NEW sorted array of objects by a property key.
 * Does NOT mutate the original array.
 * @param {Object[]} arr
 * @param {string} key
 * @param {"asc"|"desc"} [order="asc"]
 * @returns {Object[]}
 */
function sortBy(arr, key, order = "asc") {
  if (!Array.isArray(arr)) throw new TypeError("Input must be an array");
  return [...arr].sort((a, b) => {
    if (a[key] < b[key]) return order === "asc" ? -1 : 1;
    if (a[key] > b[key]) return order === "asc" ?  1 : -1;
    return 0;
  });
}

/**
 * Returns the sum of all numbers in an array.
 * @param {number[]} arr
 * @returns {number}
 */
function sum(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Input must be an array");
  return arr.reduce((total, n) => total + n, 0);
}

/**
 * Returns the arithmetic mean (average) of all numbers.
 * Returns 0 for an empty array.
 * @param {number[]} arr
 * @returns {number}
 */
function average(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Input must be an array");
  if (arr.length === 0) return 0;
  return sum(arr) / arr.length;
}

/**
 * Combines two arrays into an array of [a, b] pairs.
 * Length equals the shorter array (excess elements are ignored).
 * @param {any[]} arr1
 * @param {any[]} arr2
 * @returns {Array<[any, any]>}
 */
function zip(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2))
    throw new TypeError("Both inputs must be arrays");
  const len = Math.min(arr1.length, arr2.length);
  return Array.from({ length: len }, (_, i) => [arr1[i], arr2[i]]);
}

/**
 * Returns elements present in arr1 but NOT in arr2.
 * @param {any[]} arr1
 * @param {any[]} arr2
 * @returns {any[]}
 */
function difference(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2))
    throw new TypeError("Both inputs must be arrays");
  const set2 = new Set(arr2);
  return arr1.filter(item => !set2.has(item));
}

/**
 * Returns elements present in BOTH arrays (deduplicated).
 * @param {any[]} arr1
 * @param {any[]} arr2
 * @returns {any[]}
 */
function intersection(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2))
    throw new TypeError("Both inputs must be arrays");
  const set2 = new Set(arr2);
  return [...new Set(arr1.filter(item => set2.has(item)))];
}

/**
 * Returns the maximum value in an array without using Math.max.
 * @param {number[]} arr  — must be non-empty
 * @returns {number}
 */
function max(arr) {
  if (!Array.isArray(arr) || arr.length === 0)
    throw new TypeError("Input must be a non-empty array");
  return arr.reduce((m, n) => (n > m ? n : m), arr[0]);
}

/**
 * Returns the minimum value in an array without using Math.min.
 * @param {number[]} arr  — must be non-empty
 * @returns {number}
 */
function min(arr) {
  if (!Array.isArray(arr) || arr.length === 0)
    throw new TypeError("Input must be a non-empty array");
  return arr.reduce((m, n) => (n < m ? n : m), arr[0]);
}

module.exports = {
  flatten,
  unique,
  chunk,
  groupBy,
  sortBy,
  sum,
  average,
  zip,
  difference,
  intersection,
  max,
  min,
};
