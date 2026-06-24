"use strict";

/**
 * Practice 3 — Unit Tests: Array Utility Functions
 * ==================================================
 * Run: npx jest arrayUtils --verbose
 * Setup (once): npm install  (inside Day19_Debugging_Testing/)
 */

const {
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
} = require("./arrayUtils");

// ─────────────────────────────────────────────────────────────
describe("flatten()", () => {
  it("flattens one level of nesting by default", () => {
    expect(flatten([1, [2, 3], [4]])).toEqual([1, 2, 3, 4]);
  });

  it("flattens deeply nested arrays (Infinity depth)", () => {
    expect(flatten([1, [2, [3, [4, [5]]]]])).toEqual([1, 2, 3, 4, 5]);
  });

  it("flattens to a specified depth", () => {
    expect(flatten([1, [2, [3, [4]]]], 2)).toEqual([1, 2, 3, [4]]);
  });

  it("depth of 1 flattens only the outermost level", () => {
    expect(flatten([[1, 2], [3, [4, 5]]], 1)).toEqual([1, 2, 3, [4, 5]]);
  });

  it("returns an empty array for empty input", () => {
    expect(flatten([])).toEqual([]);
  });

  it("returns a flat array unchanged", () => {
    expect(flatten([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it("throws TypeError for non-array input", () => {
    expect(() => flatten("not an array")).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("unique()", () => {
  it("removes duplicate numbers", () => {
    expect(unique([1, 2, 2, 3, 1, 4])).toEqual([1, 2, 3, 4]);
  });

  it("removes duplicate strings", () => {
    expect(unique(["a", "b", "a", "c"])).toEqual(["a", "b", "c"]);
  });

  it("preserves the order of first occurrence", () => {
    expect(unique([3, 1, 2, 1, 3])).toEqual([3, 1, 2]);
  });

  it("returns the same array if there are no duplicates", () => {
    expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it("handles an empty array", () => {
    expect(unique([])).toEqual([]);
  });

  it("handles mixed types", () => {
    expect(unique([1, "1", 1, "1"])).toEqual([1, "1"]);
  });

  it("throws TypeError for non-array input", () => {
    expect(() => unique("not an array")).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("chunk()", () => {
  it("splits an array into equal-sized chunks", () => {
    expect(chunk([1, 2, 3, 4, 5, 6], 2)).toEqual([[1, 2], [3, 4], [5, 6]]);
  });

  it("makes the last chunk smaller when uneven", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it("handles chunk size equal to array length (one chunk)", () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  it("handles chunk size larger than array length", () => {
    expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
  });

  it("handles chunk size of 1 (each element is its own chunk)", () => {
    expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
  });

  it("returns an empty array for empty input", () => {
    expect(chunk([], 3)).toEqual([]);
  });

  it("throws TypeError for non-array input", () => {
    expect(() => chunk("not an array", 2)).toThrow(TypeError);
  });

  it("throws RangeError for size of 0", () => {
    expect(() => chunk([1, 2], 0)).toThrow(RangeError);
  });

  it("throws RangeError for a negative size", () => {
    expect(() => chunk([1, 2], -1)).toThrow(RangeError);
  });

  it("throws RangeError for a non-integer size", () => {
    expect(() => chunk([1, 2], 1.5)).toThrow(RangeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("groupBy()", () => {
  const employees = [
    { name: "Alice", dept: "Engineering" },
    { name: "Bob",   dept: "Marketing"   },
    { name: "Carol", dept: "Engineering" },
    { name: "Dave",  dept: "Marketing"   },
    { name: "Eve",   dept: "Engineering" },
  ];

  it("groups objects by a string property", () => {
    const result = groupBy(employees, "dept");
    expect(result["Engineering"]).toHaveLength(3);
    expect(result["Marketing"]).toHaveLength(2);
  });

  it("includes correct objects in each group", () => {
    const result = groupBy(employees, "dept");
    expect(result["Engineering"].map(e => e.name)).toEqual(["Alice", "Carol", "Eve"]);
  });

  it("groups objects by a numeric property (coerced to string key)", () => {
    const items = [{ v: 1 }, { v: 2 }, { v: 1 }];
    const result = groupBy(items, "v");
    expect(result["1"]).toHaveLength(2);
    expect(result["2"]).toHaveLength(1);
  });

  it("groups items with missing key under 'undefined'", () => {
    const mixed = [{ name: "Alice" }, { name: "Bob", dept: "HR" }];
    const result = groupBy(mixed, "dept");
    expect(result["undefined"]).toHaveLength(1);
    expect(result["HR"]).toHaveLength(1);
  });

  it("returns an empty object for an empty array", () => {
    expect(groupBy([], "key")).toEqual({});
  });

  it("throws TypeError for non-array input", () => {
    expect(() => groupBy("not an array", "key")).toThrow(TypeError);
  });

  it("throws TypeError for a non-string key", () => {
    expect(() => groupBy([], 123)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("sortBy()", () => {
  const people = [
    { name: "Charlie", age: 25 },
    { name: "Alice",   age: 30 },
    { name: "Bob",     age: 20 },
  ];

  it("sorts by a string property ascending", () => {
    const sorted = sortBy(people, "name");
    expect(sorted.map(p => p.name)).toEqual(["Alice", "Bob", "Charlie"]);
  });

  it("sorts by a numeric property ascending", () => {
    const sorted = sortBy(people, "age");
    expect(sorted.map(p => p.age)).toEqual([20, 25, 30]);
  });

  it("sorts by a numeric property descending", () => {
    const sorted = sortBy(people, "age", "desc");
    expect(sorted.map(p => p.age)).toEqual([30, 25, 20]);
  });

  it("does NOT mutate the original array", () => {
    const originalFirst = people[0].name;
    sortBy(people, "name");
    expect(people[0].name).toBe(originalFirst); // unchanged
  });

  it("returns an empty array for empty input", () => {
    expect(sortBy([], "name")).toEqual([]);
  });

  it("throws TypeError for non-array input", () => {
    expect(() => sortBy("not an array", "name")).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("sum()", () => {
  it("returns the sum of positive numbers", () => {
    expect(sum([1, 2, 3, 4, 5])).toBe(15);
  });

  it("returns 0 for an empty array", () => {
    expect(sum([])).toBe(0);
  });

  it("handles negative numbers", () => {
    expect(sum([-1, -2, -3])).toBe(-6);
  });

  it("handles mixed positive and negative numbers", () => {
    expect(sum([-5, 10, -3, 8])).toBe(10);
  });

  it("handles a single element", () => {
    expect(sum([42])).toBe(42);
  });

  it("handles floating-point numbers", () => {
    expect(sum([0.1, 0.2, 0.7])).toBeCloseTo(1.0);
  });

  it("throws TypeError for non-array input", () => {
    expect(() => sum("not an array")).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("average()", () => {
  it("calculates the average of integers", () => {
    expect(average([10, 20, 30])).toBe(20);
  });

  it("returns 0 for an empty array", () => {
    expect(average([])).toBe(0);
  });

  it("handles a single element", () => {
    expect(average([7])).toBe(7);
  });

  it("returns a fractional result", () => {
    expect(average([1, 2])).toBe(1.5);
  });

  it("handles negative numbers", () => {
    expect(average([-10, 0, 10])).toBe(0);
  });

  it("throws TypeError for non-array input", () => {
    expect(() => average(null)).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("zip()", () => {
  it("zips two arrays of equal length", () => {
    expect(zip([1, 2, 3], ["a", "b", "c"]))
      .toEqual([[1, "a"], [2, "b"], [3, "c"]]);
  });

  it("stops at the shorter array length", () => {
    expect(zip([1, 2, 3], ["a", "b"]))
      .toEqual([[1, "a"], [2, "b"]]);
  });

  it("returns an empty array when both inputs are empty", () => {
    expect(zip([], [])).toEqual([]);
  });

  it("returns an empty array when one input is empty", () => {
    expect(zip([1, 2], [])).toEqual([]);
    expect(zip([], [1, 2])).toEqual([]);
  });

  it("handles arrays of objects", () => {
    const result = zip([{ a: 1 }], [{ b: 2 }]);
    expect(result).toEqual([[{ a: 1 }, { b: 2 }]]);
  });

  it("throws TypeError when first argument is not an array", () => {
    expect(() => zip("not", [1, 2])).toThrow(TypeError);
  });

  it("throws TypeError when second argument is not an array", () => {
    expect(() => zip([1, 2], "not")).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("difference()", () => {
  it("returns elements in arr1 not in arr2", () => {
    expect(difference([1, 2, 3, 4], [2, 4])).toEqual([1, 3]);
  });

  it("returns an empty array when all elements are in arr2", () => {
    expect(difference([1, 2], [1, 2, 3])).toEqual([]);
  });

  it("returns arr1 unchanged when there is no overlap", () => {
    expect(difference([1, 2], [3, 4])).toEqual([1, 2]);
  });

  it("handles empty arr1", () => {
    expect(difference([], [1, 2])).toEqual([]);
  });

  it("returns arr1 unchanged when arr2 is empty", () => {
    expect(difference([1, 2, 3], [])).toEqual([1, 2, 3]);
  });

  it("works with strings", () => {
    expect(difference(["a", "b", "c"], ["b"])).toEqual(["a", "c"]);
  });

  it("throws TypeError for non-array input", () => {
    expect(() => difference("not", [1])).toThrow(TypeError);
    expect(() => difference([1], "not")).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("intersection()", () => {
  it("returns elements common to both arrays", () => {
    expect(intersection([1, 2, 3, 4], [2, 4, 6])).toEqual([2, 4]);
  });

  it("returns an empty array when there is no overlap", () => {
    expect(intersection([1, 2], [3, 4])).toEqual([]);
  });

  it("deduplicates results", () => {
    expect(intersection([1, 1, 2], [1, 2, 2])).toEqual([1, 2]);
  });

  it("handles empty arr1", () => {
    expect(intersection([], [1, 2])).toEqual([]);
  });

  it("handles empty arr2", () => {
    expect(intersection([1, 2], [])).toEqual([]);
  });

  it("works with strings", () => {
    expect(intersection(["a", "b", "c"], ["b", "c", "d"])).toEqual(["b", "c"]);
  });

  it("throws TypeError for non-array input", () => {
    expect(() => intersection("not", [1])).toThrow(TypeError);
    expect(() => intersection([1], "not")).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("max()", () => {
  it("returns the maximum value", () => {
    expect(max([3, 1, 4, 1, 5, 9, 2, 6])).toBe(9);
  });

  it("handles a single-element array", () => {
    expect(max([42])).toBe(42);
  });

  it("handles all negative numbers", () => {
    expect(max([-3, -1, -7, -2])).toBe(-1);
  });

  it("handles all the same value", () => {
    expect(max([5, 5, 5])).toBe(5);
  });

  it("handles the maximum at the first position", () => {
    expect(max([9, 1, 2, 3])).toBe(9);
  });

  it("throws TypeError for an empty array", () => {
    expect(() => max([])).toThrow(TypeError);
  });

  it("throws TypeError for a non-array", () => {
    expect(() => max("not an array")).toThrow(TypeError);
  });
});

// ─────────────────────────────────────────────────────────────
describe("min()", () => {
  it("returns the minimum value", () => {
    expect(min([3, 1, 4, 1, 5, 9, 2, 6])).toBe(1);
  });

  it("handles a single-element array", () => {
    expect(min([42])).toBe(42);
  });

  it("handles all negative numbers", () => {
    expect(min([-3, -1, -7, -2])).toBe(-7);
  });

  it("handles all the same value", () => {
    expect(min([5, 5, 5])).toBe(5);
  });

  it("handles the minimum at the last position", () => {
    expect(min([9, 5, 3, 1])).toBe(1);
  });

  it("throws TypeError for an empty array", () => {
    expect(() => min([])).toThrow(TypeError);
  });

  it("throws TypeError for a non-array", () => {
    expect(() => min("not an array")).toThrow(TypeError);
  });
});
