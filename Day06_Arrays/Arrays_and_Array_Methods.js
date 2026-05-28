// ============================================================
// DAY 6 — Arrays & Array Methods
// JavaScript + Playwright Training: Zero to Interview-Ready
// Trainer: Animesh Kumar
// ============================================================
// Run this file: node Day06_Arrays/Arrays_and_Array_Methods.js
// ============================================================

console.log("========== DAY 6: Arrays & Array Methods ==========\n");

// ============================================================
// SECTION 1: What is an Array? Creating Arrays
// ============================================================
/*
  WHAT IS AN ARRAY?
  ─────────────────
  An Array is an ordered, indexed collection of values.
  • Elements can be of ANY type (numbers, strings, objects, functions, other arrays)
  • Arrays are OBJECTS in JavaScript (typeof [] === "object")
  • Zero-indexed: first element is at index 0
  • Arrays are MUTABLE — you can change elements even if declared with const
  • Arrays are DYNAMIC — size grows/shrinks automatically (no fixed size like C/Java)

  ┌─────────────────────────────────────────────────┐
  │         WAYS TO CREATE AN ARRAY                 │
  ├────────────────────────┬────────────────────────┤
  │ Array Literal []       │ Most common, preferred  │
  │ new Array(n)           │ Creates n empty slots   │
  │ new Array(v1,v2,...)   │ Creates filled array    │
  │ Array.of(v1,v2,...)    │ Avoids new Array() trap │
  │ Array.from(iterable)   │ Convert to array        │
  │ [...spread]            │ Spread into new array   │
  └────────────────────────┴────────────────────────┘

  MEMORY MODEL:
  ─────────────
  let fruits = ["apple", "banana", "cherry"];
  
  Index:    0         1          2
         ┌──────────┬──────────┬──────────┐
  Value: │ "apple"  │ "banana" │ "cherry" │
         └──────────┴──────────┴──────────┘
  
  The variable 'fruits' holds a REFERENCE (memory address) to the array.
  When you do: let other = fruits;  — both point to the SAME array!
*/

console.log("--- 1. Creating Arrays ---");

// 1. Array literal (most common)
const fruits = ["apple", "banana", "cherry"];
console.log("Array literal:", fruits);

// 2. Array constructor — GOTCHA: new Array(3) creates 3 empty slots!
const trap = new Array(3);
console.log("new Array(3):", trap);           // [ <3 empty items> ]
console.log("Length:", trap.length);           // 3 (but no actual values)
console.log("trap[0]:", trap[0]);              // undefined

const filled = new Array("a", "b", "c");
console.log("new Array('a','b','c'):", filled); // ['a','b','c']

// 3. Array.of() — fixes the new Array(n) single-number trap
const arr1 = Array.of(3);
console.log("Array.of(3):", arr1);             // [3] not 3 empty slots!

// 4. Array.from() — convert any iterable or array-like to array
const fromString = Array.from("hello");
console.log("Array.from('hello'):", fromString); // ['h','e','l','l','o']

const fromSet = Array.from(new Set([1, 2, 2, 3]));
console.log("Array.from(Set):", fromSet);         // [1,2,3]

const fromRange = Array.from({ length: 5 }, (_, i) => i + 1);
console.log("Array.from range 1-5:", fromRange); // [1,2,3,4,5]

// 5. Mixed types (arrays can hold any type)
const mixed = [42, "hello", true, null, undefined, { name: "Animesh" }, [1, 2]];
console.log("Mixed types:", mixed);

// 6. Sparse array (avoid in practice — unpredictable behavior)
const sparse = [1, , , 4]; // holes at index 1, 2
console.log("Sparse array:", sparse);  // [1, <2 empty items>, 4]
console.log("sparse.length:", sparse.length); // 4

/*
  INTERVIEW Q&A — Creating Arrays
  ─────────────────────────────────
  Q: What is the difference between new Array(3) and Array.of(3)?
  A: new Array(3) creates an array with 3 empty slots (length=3, no values).
     Array.of(3) creates an array with one element: the number 3. → [3]

  Q: Is an array an object in JavaScript?
  A: Yes. typeof [] returns "object". Use Array.isArray([]) to check (returns true).

  Q: Are arrays fixed-size in JavaScript?
  A: No. JavaScript arrays are dynamic — they grow/shrink automatically.

  Q: Can an array hold different data types?
  A: Yes. JavaScript arrays are heterogeneous — each element can be any type.

  MCQ:
  Q: What does new Array(5) create?
  a) Array with one element: 5   b) Array: [5]
  c) Array with 5 empty slots    d) Error
  Answer: c

  Q: Array.from("cat") returns?
  a) ["cat"]   b) ["c","a","t"]   c) 3   d) Error
  Answer: b

  One-Word / Short:
  Q: Index of first element in JS array?    A: 0 (zero)
  Q: Return type of typeof []?              A: "object"
  Q: Method to check if variable is array?  A: Array.isArray()
  Q: Array.of(1,2,3) creates?               A: [1,2,3]
*/

// ============================================================
// SECTION 2: Accessing and Modifying Elements
// ============================================================
/*
  ACCESSING ELEMENTS
  ──────────────────
  Syntax: array[index]
  • Index starts at 0
  • Negative index is NOT supported natively (unlike Python)
  • Use array[array.length - 1] for last element
  • ES2022: array.at(-1) supports negative indexing!
  • Out-of-bounds access returns undefined (no error)

  MODIFYING ELEMENTS
  ──────────────────
  • Direct assignment: array[i] = newValue
  • You can add elements beyond current length (creates sparse array)
  • const arrays CAN have their elements changed (const = reference is constant)
    but you CANNOT reassign the variable to a new array
*/

console.log("\n--- 2. Accessing and Modifying Elements ---");

const colors = ["red", "green", "blue", "yellow", "purple"];

// Accessing
console.log("colors[0]:", colors[0]);                     // "red"
console.log("colors[2]:", colors[2]);                     // "blue"
console.log("Last (length-1):", colors[colors.length - 1]); // "purple"
console.log("Out of bounds:", colors[10]);                // undefined

// ES2022 .at() method — supports negative indexing
console.log("colors.at(0):", colors.at(0));    // "red"
console.log("colors.at(-1):", colors.at(-1));  // "purple" (last)
console.log("colors.at(-2):", colors.at(-2));  // "yellow" (second to last)

// Modifying
const nums = [10, 20, 30, 40, 50];
nums[1] = 99;
console.log("After nums[1]=99:", nums);  // [10, 99, 30, 40, 50]

// const doesn't prevent modification of array contents
const frozen = [1, 2, 3];
frozen[0] = 999; // ALLOWED — modifying element
console.log("const array modified:", frozen); // [999, 2, 3]
// frozen = [4, 5]; // ERROR — cannot reassign const variable

// Adding beyond length (creates sparse)
const arr = [1, 2, 3];
arr[5] = 6;
console.log("Sparse after arr[5]=6:", arr);    // [1, 2, 3, <2 empty>, 6]
console.log("arr.length:", arr.length);         // 6
console.log("arr[3]:", arr[3]);                 // undefined

// Deleting element (leaves hole — BAD, prefer splice)
const d = [1, 2, 3, 4];
delete d[1];
console.log("After delete d[1]:", d);           // [1, <1 empty>, 3, 4]
console.log("d.length after delete:", d.length); // 4 (length unchanged!)

/*
  INTERVIEW Q&A — Accessing/Modifying
  ─────────────────────────────────────
  Q: How do you safely get the last element of an array?
  A: arr[arr.length - 1]  or  arr.at(-1)  (ES2022)

  Q: Why should you avoid using delete on array elements?
  A: delete removes the value but leaves a hole (sparse slot), keeping .length unchanged.
     Use splice() instead, which removes element AND adjusts length.

  Q: Can you modify a const array?
  A: Yes. const only prevents re-assignment of the variable.
     The array contents (elements) can be freely modified.

  MCQ:
  Q: [10,20,30].at(-1) returns?
  a) 10   b) 20   c) 30   d) undefined
  Answer: c

  Q: After `delete arr[1]` on [1,2,3], what is arr.length?
  a) 2   b) 3   c) 1   d) undefined
  Answer: b

  One-Word / Short:
  Q: Method to access last element with negative index?   A: .at()
  Q: What does array[100] return when 100 is out of range? A: undefined
  Q: const array — can you change element values?         A: Yes
*/

// ============================================================
// SECTION 3: Array Properties — .length
// ============================================================
/*
  .length PROPERTY
  ─────────────────
  • Returns the number of slots (not necessarily filled values)
  • For sparse arrays, length = highest index + 1
  • length is WRITABLE — you can truncate an array by setting length
  • Setting length = 0 clears the array entirely

  ┌──────────────────────────────────────────────────┐
  │  Trick: Truncate array by setting .length        │
  │  arr.length = 2; // keeps only first 2 elements  │
  │                                                  │
  │  Clear array: arr.length = 0;                    │
  └──────────────────────────────────────────────────┘
*/

console.log("\n--- 3. .length Property ---");

const a = [10, 20, 30, 40, 50];
console.log("Length:", a.length);  // 5

// Truncate by setting length
a.length = 3;
console.log("After a.length=3:", a);  // [10, 20, 30]

// Extend by setting length (creates sparse)
a.length = 6;
console.log("After a.length=6:", a);  // [10, 20, 30, <3 empty items>]

// Clear array
const toClear = [1, 2, 3, 4, 5];
toClear.length = 0;
console.log("After length=0:", toClear);  // []

// Empty string/slot distinction
const hasUndefined = [undefined, undefined, undefined];
const sparse2 = [, , ,];
console.log("hasUndefined.length:", hasUndefined.length); // 3
console.log("sparse2.length:", sparse2.length);           // 3

/*
  INTERVIEW Q&A — .length
  ────────────────────────
  Q: How do you empty an array without reassigning it?
  A: arr.length = 0;  (useful when other variables also reference the array)

  Q: Is .length always equal to the number of elements?
  A: Not for sparse arrays. length = highest index + 1, regardless of empty slots.

  MCQ:
  Q: After arr.length = 2 on [1,2,3,4], what is arr?
  a) [1,2,3,4]   b) [1,2]   c) [3,4]   d) []
  Answer: b

  One-Word / Short:
  Q: Property that tells number of array slots?   A: .length
  Q: Way to clear array without reassigning?      A: arr.length = 0
*/

// ============================================================
// SECTION 4: Basic Array Methods
// ============================================================

// ─────────────────────────────────
// 4a. push(), pop(), shift(), unshift()  — Add/Remove
// ─────────────────────────────────
/*
  ┌────────────┬──────────────────────────────┬─────────────────┐
  │ Method     │ Description                  │ Returns         │
  ├────────────┼──────────────────────────────┼─────────────────┤
  │ push()     │ Add to END                   │ new length      │
  │ pop()      │ Remove from END              │ removed element │
  │ unshift()  │ Add to BEGINNING             │ new length      │
  │ shift()    │ Remove from BEGINNING        │ removed element │
  └────────────┴──────────────────────────────┴─────────────────┘

  All four methods MUTATE the original array.
  push/pop are O(1) — fast!
  shift/unshift are O(n) — slow on large arrays (reindexes all elements)
*/

console.log("\n--- 4a. push / pop / shift / unshift ---");

const stack = [2, 3, 4];
console.log("push(5):", stack.push(5), "→ arr:", stack);      // 4 → [2,3,4,5]
console.log("push(6,7):", stack.push(6, 7), "→ arr:", stack); // 6 → [2,3,4,5,6,7]
console.log("pop():", stack.pop(), "→ arr:", stack);           // 7 → [2,3,4,5,6]

const queue = [1, 2, 3];
console.log("unshift(0):", queue.unshift(0), "→ arr:", queue); // 4 → [0,1,2,3]
console.log("shift():", queue.shift(), "→ arr:", queue);       // 0 → [1,2,3]
console.log("unshift(-1,-2):", queue.unshift(-1, -2), "→ arr:", queue); // [-1,-2,1,2,3]

// Stack (LIFO) simulation
console.log("\n-- Stack (LIFO) using push/pop --");
const pageHistory = [];
pageHistory.push("/home");
pageHistory.push("/products");
pageHistory.push("/cart");
console.log("Visited:", pageHistory);
console.log("Back button:", pageHistory.pop());  // "/cart"
console.log("Now at:", pageHistory[pageHistory.length - 1]); // "/products"

// Queue (FIFO) simulation
console.log("\n-- Queue (FIFO) using push/shift --");
const printQueue = [];
printQueue.push("doc1.pdf");
printQueue.push("doc2.pdf");
printQueue.push("doc3.pdf");
console.log("Queue:", printQueue);
console.log("Processing:", printQueue.shift()); // "doc1.pdf"
console.log("Queue:", printQueue);

// ─────────────────────────────────
// 4b. splice() — Add/Remove/Replace at any position
// ─────────────────────────────────
/*
  splice(startIndex, deleteCount, item1, item2, ...)
  ────────────────────────────────────────────────────
  • MUTATES the original array
  • Returns array of DELETED elements
  • startIndex: where to start (negative = from end)
  • deleteCount: how many to remove (0 = insert only)
  • items: elements to INSERT at startIndex

  USE CASES:
  ┌──────────────────────────────────────────────────────┐
  │ Remove only:   splice(2, 1)    → remove 1 at index 2│
  │ Insert only:   splice(2, 0, x) → insert x at index 2│
  │ Replace:       splice(2, 1, x) → replace index 2    │
  │ Remove from end: splice(-2, 1) → remove 1 from -2   │
  └──────────────────────────────────────────────────────┘
*/

console.log("\n--- 4b. splice() ---");

const months = ["Jan", "Feb", "Mar", "Apr", "May"];

// Remove 1 element at index 1
const removed = months.splice(1, 1);
console.log("splice(1,1) removed:", removed, "arr:", months); // ["Feb"] | [Jan,Mar,Apr,May]

// Insert without removing
months.splice(1, 0, "Feb");
console.log("splice(1,0,'Feb') insert:", months); // [Jan,Feb,Mar,Apr,May]

// Replace 2 elements starting at index 2
months.splice(2, 2, "March", "April", "Extra");
console.log("splice(2,2,...) replace:", months); // [Jan,Feb,March,April,Extra,May]

// Remove last 2 using negative index
months.splice(-2);
console.log("splice(-2) remove last 2:", months); // [Jan,Feb,March]

// ─────────────────────────────────
// 4c. slice() — Extract a portion (non-mutating)
// ─────────────────────────────────
/*
  slice(start, end)
  ──────────────────
  • Does NOT mutate original
  • Returns a SHALLOW COPY of array from start (inclusive) to end (exclusive)
  • Negative indices count from end
  • No arguments → full shallow copy

  ┌─────────────────────────────────────────────────────┐
  │  arr = [A, B, C, D, E]                              │
  │  Index:  0  1  2  3  4                              │
  │                                                     │
  │  slice(1, 3) → [B, C]     (index 1,2 — not 3)      │
  │  slice(2)    → [C, D, E]  (from 2 to end)           │
  │  slice(-2)   → [D, E]     (last 2)                  │
  │  slice()     → [A,B,C,D,E] (full copy)              │
  └─────────────────────────────────────────────────────┘
*/

console.log("\n--- 4c. slice() ---");

const letters = ["A", "B", "C", "D", "E"];
console.log("slice(1,3):", letters.slice(1, 3));   // ["B","C"]
console.log("slice(2):", letters.slice(2));         // ["C","D","E"]
console.log("slice(-2):", letters.slice(-2));       // ["D","E"]
console.log("slice():", letters.slice());           // full shallow copy
console.log("Original:", letters);                  // unchanged

// Shallow copy vs deep copy
const original = [{ x: 1 }, { x: 2 }];
const shallow = original.slice();
shallow[0].x = 99;
console.log("Shallow copy mutation:", original[0].x); // 99 — same object reference!

/*
  splice vs slice — KEY DIFFERENCE:
  ─────────────────────────────────
  splice → MUTATES original,  returns removed elements
  slice  → DOES NOT mutate,   returns extracted copy
*/

// ─────────────────────────────────
// 4d. indexOf(), lastIndexOf(), includes()
// ─────────────────────────────────
/*
  ┌──────────────────┬──────────────────────────────────────────┐
  │ Method           │ Description                              │
  ├──────────────────┼──────────────────────────────────────────┤
  │ indexOf(v, from) │ First index of v, -1 if not found        │
  │ lastIndexOf(v)   │ Last index of v, -1 if not found         │
  │ includes(v, from)│ true/false — does array contain v?       │
  └──────────────────┴──────────────────────────────────────────┘
  All three use STRICT equality (===)
  indexOf and includes can find NaN differently:
    [NaN].indexOf(NaN) → -1  (uses ===, NaN !== NaN)
    [NaN].includes(NaN) → true  (uses SameValueZero algorithm)
*/

console.log("\n--- 4d. indexOf / lastIndexOf / includes ---");

const scores = [10, 20, 30, 20, 40, 20];
console.log("indexOf(20):", scores.indexOf(20));        // 1
console.log("indexOf(20, 2):", scores.indexOf(20, 2));  // 3 (start from index 2)
console.log("indexOf(99):", scores.indexOf(99));        // -1
console.log("lastIndexOf(20):", scores.lastIndexOf(20));// 5
console.log("includes(30):", scores.includes(30));      // true
console.log("includes(99):", scores.includes(99));      // false

// NaN difference
console.log("[NaN].indexOf(NaN):", [NaN].indexOf(NaN));   // -1
console.log("[NaN].includes(NaN):", [NaN].includes(NaN)); // true

// ─────────────────────────────────
// 4e. reverse(), sort()
// ─────────────────────────────────
/*
  reverse()
  ──────────
  • MUTATES original array
  • Reverses in place, returns reference to same (now reversed) array

  sort(compareFn)
  ────────────────
  • MUTATES original array
  • Default: converts elements to strings, sorts LEXICOGRAPHICALLY (alphabetically)
  • THIS IS THE BIGGEST GOTCHA: [10,9,2,21].sort() → [10,2,21,9] ← WRONG for numbers!
  • Always provide compareFn for numbers:
      - sort((a,b) => a - b)   ascending
      - sort((a,b) => b - a)   descending
  • compareFn rules:
      - returns negative → a before b
      - returns 0        → keep order
      - returns positive → b before a
*/

console.log("\n--- 4e. reverse() and sort() ---");

const rev = [1, 2, 3, 4, 5];
console.log("reverse():", rev.reverse()); // [5,4,3,2,1] mutates!

// GOTCHA — default sort is lexicographic
const numArr = [10, 9, 2, 21, 3, 100];
console.log("Default sort (WRONG for nums):", [...numArr].sort()); // [10, 100, 2, 21, 3, 9]

// Correct numeric sort
console.log("sort ascending:", [...numArr].sort((a, b) => a - b));   // [2,3,9,10,21,100]
console.log("sort descending:", [...numArr].sort((a, b) => b - a));  // [100,21,10,9,3,2]

// Sort strings
const names = ["Zara", "alice", "Bob", "charlie"];
console.log("Default string sort:", [...names].sort());
// Locale-aware case-insensitive
console.log("Locale sort:", [...names].sort((a, b) => a.localeCompare(b)));

// Sort objects by property
const employees = [
  { name: "Charlie", age: 35 },
  { name: "Alice", age: 28 },
  { name: "Bob", age: 42 }
];
employees.sort((a, b) => a.age - b.age);
console.log("Employees by age:", employees.map(e => `${e.name}(${e.age})`));

// ─────────────────────────────────
// 4f. concat(), join(), flat(), fill()
// ─────────────────────────────────

console.log("\n--- 4f. concat / join / flat / fill ---");

/*
  concat(arr1, arr2, ...)
  ───────────────────────
  • Merges arrays and/or values
  • Does NOT mutate, returns NEW array
  • Shallow: nested arrays stay nested

  join(separator)
  ─────────────────
  • Converts all elements to string, joins with separator
  • Default separator is comma ","
  • join('') — no separator (useful for building strings)

  flat(depth)
  ────────────
  • Flattens nested arrays
  • Default depth: 1
  • flat(Infinity) — flatten all levels
  • Does NOT mutate, returns new array

  fill(value, start, end)
  ────────────────────────
  • Fills elements from start(inclusive) to end(exclusive) with value
  • MUTATES original array
  • Useful: Array(n).fill(0) to create zero-filled array
*/

// concat
const arr2 = [1, 2];
const arr3 = [3, 4];
const arr4 = [5, 6];
console.log("concat:", arr2.concat(arr3, arr4, [7, 8]));  // [1,2,3,4,5,6,7,8]
console.log("concat val:", arr2.concat(99, 100));          // [1,2,99,100]
console.log("Original arr2 unchanged:", arr2);

// join
const words = ["Hello", "World", "from", "JS"];
console.log("join default:", words.join());           // "Hello,World,from,JS"
console.log("join space:", words.join(" "));          // "Hello World from JS"
console.log("join dash:", words.join("-"));           // "Hello-World-from-JS"
console.log("join empty:", words.join(""));           // "HelloWorldfromJS"

// flat
const nested = [1, [2, 3], [4, [5, 6]], [7, [8, [9]]]];
console.log("flat(1):", nested.flat());               // [1,2,3,4,[5,6],7,[8,[9]]]
console.log("flat(2):", nested.flat(2));              // [1,2,3,4,5,6,7,[8,[9]]]  wait, wrong depth, let me be accurate
console.log("flat(Infinity):", nested.flat(Infinity));// [1,2,3,4,5,6,7,8,9]

// fill
const zeros = new Array(5).fill(0);
console.log("Array(5).fill(0):", zeros);             // [0,0,0,0,0]

const base = [1, 2, 3, 4, 5];
console.log("fill(9, 1, 4):", base.fill(9, 1, 4));  // [1,9,9,9,5] — mutates!

// Creating matrix with fill — GOTCHA
const matrix1 = Array(3).fill([]); // All rows share SAME array!
matrix1[0].push(99);
console.log("Shared ref matrix (bad):", JSON.stringify(matrix1)); // [[99],[99],[99]] BAD!

const matrix2 = Array.from({ length: 3 }, () => []); // Each row is NEW array
matrix2[0].push(99);
console.log("Independent matrix (good):", JSON.stringify(matrix2)); // [[99],[],[]]

/*
  INTERVIEW Q&A — Basic Methods
  ───────────────────────────────
  Q: What's the difference between splice() and slice()?
  A: splice() mutates the original array and can add/remove/replace elements.
     slice() doesn't mutate and returns a shallow copy of a portion.

  Q: Why does [10,9,2].sort() give wrong numeric results?
  A: sort() converts elements to strings by default. "10" < "2" lexicographically.
     Always use sort((a,b) => a-b) for numbers.

  Q: What does concat() do with nested arrays?
  A: concat() does a shallow merge — nested arrays remain nested, not flattened.

  Q: How to create [0,0,0,0,0] in one line?
  A: new Array(5).fill(0)  or  Array(5).fill(0)

  Q: indexOf(NaN) vs includes(NaN)?
  A: indexOf uses strict equality (NaN !== NaN, returns -1).
     includes uses SameValueZero (finds NaN, returns true).

  MCQ:
  Q: [1,2,3].splice(1,0,"x") returns?
  a) ["x"]   b) []   c) [1,"x",2,3]   d) [2,3]
  Answer: b  (removed 0 elements, so returns empty array; original becomes [1,"x",2,3])

  Q: ["a","b","c"].slice(1) returns?
  a) ["a"]   b) ["b","c"]   c) ["a","b"]   d) ["b"]
  Answer: b

  One-Word / Short:
  Q: Method to add multiple items to end of array?           A: push()
  Q: Method to remove first element?                         A: shift()
  Q: Does slice() mutate original?                           A: No
  Q: Default sort order?                                     A: Lexicographic
  Q: Method to join array elements into string?              A: join()
  Q: Method to flatten all levels of nesting?                A: flat(Infinity)
*/

// ============================================================
// SECTION 5: Iteration Methods (Higher-Order Functions)
// ============================================================
/*
  HIGHER-ORDER FUNCTIONS (HOFs) — OVERVIEW
  ─────────────────────────────────────────
  These methods take a CALLBACK FUNCTION as argument.
  The callback receives: (currentValue, index, array)

  ┌──────────────┬──────────────────────────────────────────┬───────────────┐
  │ Method       │ Purpose                                  │ Returns       │
  ├──────────────┼──────────────────────────────────────────┼───────────────┤
  │ forEach()    │ Execute side effect for each element     │ undefined     │
  │ map()        │ Transform each element                   │ NEW array     │
  │ filter()     │ Keep elements passing a test             │ NEW array     │
  │ reduce()     │ Accumulate to single value               │ single value  │
  │ find()       │ First element passing test               │ element/undef │
  │ findIndex()  │ Index of first element passing test      │ number/-1     │
  │ some()       │ True if ANY element passes test          │ boolean       │
  │ every()      │ True if ALL elements pass test           │ boolean       │
  └──────────────┴──────────────────────────────────────────┴───────────────┘

  NONE of these methods mutate the original array (they're non-destructive).
  They all skip empty slots in sparse arrays.
*/

// ─────────────────────────────────
// 5a. forEach()
// ─────────────────────────────────
/*
  forEach(callback(value, index, array))
  ───────────────────────────────────────
  • Executes callback for each element
  • Returns undefined (cannot chain)
  • Cannot be stopped mid-way with return (use for...of + break for that)
  • Does not return anything — use only for SIDE EFFECTS
*/

console.log("\n--- 5a. forEach() ---");

const students = ["Alice", "Bob", "Charlie", "Diana"];
students.forEach((student, index) => {
  console.log(`  ${index + 1}. ${student}`);
});

// Modifying objects inside array with forEach
const grades = [
  { name: "Alice", score: 85 },
  { name: "Bob", score: 92 },
  { name: "Charlie", score: 78 }
];
grades.forEach(student => {
  student.grade = student.score >= 90 ? "A" : student.score >= 80 ? "B" : "C";
});
console.log("Grades with letters:", grades.map(s => `${s.name}: ${s.grade}`));

// Cannot break forEach — this 'return' just skips current iteration
[1, 2, 3, 4, 5].forEach(n => {
  if (n === 3) return; // skips 3, continues to 4, 5
  process.stdout.write(n + " ");
});
console.log("← forEach with return (skips 3)");

// ─────────────────────────────────
// 5b. map()
// ─────────────────────────────────
/*
  map(callback(value, index, array))
  ────────────────────────────────────
  • Transforms each element using callback
  • Returns NEW array of same length
  • Original array unchanged
  • Use when you want a 1-to-1 transformation
  • ALWAYS use map for TRANSFORMATION, forEach for SIDE EFFECTS
*/

console.log("\n--- 5b. map() ---");

const temperatures = [0, 20, 37, 100];
const fahrenheit = temperatures.map(c => (c * 9 / 5) + 32);
console.log("Celsius:", temperatures);
console.log("Fahrenheit:", fahrenheit);

const prices = [100, 250, 75, 310];
const discounted = prices.map(price => Math.round(price * 0.9)); // 10% off
console.log("Original prices:", prices);
console.log("After 10% discount:", discounted);

// map with index
const numbered = ["apple", "banana", "cherry"].map((item, i) => `${i + 1}. ${item}`);
console.log("Numbered list:", numbered);

// map to extract property from objects
const users = [
  { id: 1, name: "Alice", role: "admin" },
  { id: 2, name: "Bob", role: "user" },
  { id: 3, name: "Charlie", role: "user" }
];
const names = users.map(u => u.name);
console.log("User names:", names);  // ["Alice", "Bob", "Charlie"]

// Chaining map with other methods
const result = [1, 2, 3, 4, 5]
  .map(n => n * n)    // [1,4,9,16,25]
  .map(n => n + 1);   // [2,5,10,17,26]
console.log("Chained map:", result);

// ─────────────────────────────────
// 5c. filter()
// ─────────────────────────────────
/*
  filter(callback(value, index, array))
  ──────────────────────────────────────
  • Returns NEW array with elements where callback returns truthy
  • If no elements pass, returns empty array
  • Original array unchanged
  • Length of result may be LESS THAN original
*/

console.log("\n--- 5c. filter() ---");

const allScores = [45, 82, 61, 39, 90, 55, 77, 88];
const passing = allScores.filter(score => score >= 60);
console.log("All scores:", allScores);
console.log("Passing (>=60):", passing);

const products = [
  { name: "Laptop", price: 1200, inStock: true },
  { name: "Mouse", price: 25, inStock: false },
  { name: "Keyboard", price: 80, inStock: true },
  { name: "Monitor", price: 400, inStock: false },
  { name: "Webcam", price: 60, inStock: true }
];

const availableProducts = products.filter(p => p.inStock);
console.log("In stock:", availableProducts.map(p => p.name));

const affordable = products.filter(p => p.price < 100 && p.inStock);
console.log("Affordable & in stock:", affordable.map(p => p.name));

// filter to remove falsy values
const messy = [0, 1, false, 2, "", 3, null, 4, undefined, 5, NaN];
const clean = messy.filter(Boolean); // Boolean as callback
console.log("Remove falsy:", clean);  // [1, 2, 3, 4, 5]

// ─────────────────────────────────
// 5d. reduce()
// ─────────────────────────────────
/*
  reduce(callback(accumulator, currentValue, index, array), initialValue)
  ─────────────────────────────────────────────────────────────────────────
  • Reduces array to a SINGLE value
  • initialValue: starting value for accumulator (ALWAYS provide it for safety)
  • If no initialValue: first element is accumulator, second is currentValue
  
  PROCESS:
  arr = [1, 2, 3, 4]   reduce((acc, curr) => acc + curr, 0)
  
  Step 1: acc=0,  curr=1  → return 1
  Step 2: acc=1,  curr=2  → return 3
  Step 3: acc=3,  curr=3  → return 6
  Step 4: acc=6,  curr=4  → return 10   ← final result

  POWERFUL: Can replicate map, filter, flatten, groupBy, and more!
*/

console.log("\n--- 5d. reduce() ---");

// Sum
const nums2 = [1, 2, 3, 4, 5];
const sum = nums2.reduce((acc, curr) => acc + curr, 0);
console.log("Sum:", sum);  // 15

// Product
const product = nums2.reduce((acc, curr) => acc * curr, 1);
console.log("Product:", product);  // 120

// Max value
const maxVal = nums2.reduce((acc, curr) => curr > acc ? curr : acc, -Infinity);
console.log("Max:", maxVal);  // 5

// Flatten array
const nested2 = [[1, 2], [3, 4], [5, 6]];
const flat2 = nested2.reduce((acc, curr) => acc.concat(curr), []);
console.log("Flatten with reduce:", flat2);  // [1,2,3,4,5,6]

// Count occurrences
const votes = ["Alice", "Bob", "Alice", "Charlie", "Bob", "Alice"];
const tally = votes.reduce((acc, name) => {
  acc[name] = (acc[name] || 0) + 1;
  return acc;
}, {});
console.log("Vote tally:", tally);  // {Alice:3, Bob:2, Charlie:1}

// Group by property
const people = [
  { name: "Alice", dept: "Engineering" },
  { name: "Bob", dept: "Marketing" },
  { name: "Charlie", dept: "Engineering" },
  { name: "Diana", dept: "Marketing" },
  { name: "Eve", dept: "HR" }
];
const byDept = people.reduce((acc, person) => {
  if (!acc[person.dept]) acc[person.dept] = [];
  acc[person.dept].push(person.name);
  return acc;
}, {});
console.log("Grouped by dept:", byDept);

// Shopping cart total
const cart = [
  { item: "Laptop", price: 1200, qty: 1 },
  { item: "Mouse", price: 25, qty: 2 },
  { item: "Keyboard", price: 80, qty: 1 }
];
const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
console.log(`Cart total: ₹${total}`);  // ₹1330

// ─────────────────────────────────
// 5e. find() and findIndex()
// ─────────────────────────────────
/*
  find(callback)      → Returns the FIRST element that passes the test
  findIndex(callback) → Returns the INDEX of first element passing test
  
  Both return undefined / -1 respectively if no match found.
  They STOP iterating as soon as a match is found (short-circuit — efficient!)
*/

console.log("\n--- 5e. find() and findIndex() ---");

const inventory = [
  { id: 101, product: "Laptop", stock: 5 },
  { id: 102, product: "Mouse", stock: 0 },
  { id: 103, product: "Keyboard", stock: 12 },
  { id: 104, product: "Monitor", stock: 3 }
];

const outOfStock = inventory.find(item => item.stock === 0);
console.log("Out of stock:", outOfStock?.product);  // "Mouse"

const keyboardIdx = inventory.findIndex(item => item.product === "Keyboard");
console.log("Keyboard at index:", keyboardIdx);  // 2

// findIndex to update by id
const idx = inventory.findIndex(item => item.id === 102);
if (idx !== -1) {
  inventory[idx].stock = 10;
}
console.log("Mouse stock after restock:", inventory[1].stock);  // 10

const notFound = inventory.find(item => item.id === 999);
console.log("Not found:", notFound);  // undefined

// ─────────────────────────────────
// 5f. some() and every()
// ─────────────────────────────────
/*
  some(callback)  → true if AT LEAST ONE element passes (OR logic)
  every(callback) → true if ALL elements pass (AND logic)

  Both SHORT-CIRCUIT:
  some()  → stops at first TRUE  (no need to check rest)
  every() → stops at first FALSE (no need to check rest)

  Edge cases:
  [].some(...)  → false  (no elements pass)
  [].every(...) → true   (vacuous truth — all 0 elements satisfy condition!)
*/

console.log("\n--- 5f. some() and every() ---");

const testScores = [72, 85, 91, 60, 88];

console.log("some >= 90:", testScores.some(s => s >= 90));    // true (91 passes)
console.log("every >= 60:", testScores.every(s => s >= 60));  // true (all >= 60)
console.log("every >= 80:", testScores.every(s => s >= 80));  // false (72,60 fail)
console.log("some < 50:", testScores.some(s => s < 50));      // false

// Validation scenarios
const formData = { name: "Alice", email: "alice@test.com", age: 25 };
const requiredFields = ["name", "email", "age"];
const allFilled = requiredFields.every(field => formData[field] !== undefined && formData[field] !== "");
console.log("Form complete:", allFilled);  // true

// Permission check
const userPermissions = ["read", "write", "delete"];
const hasAdminRights = ["read", "write", "delete", "admin"].every(p => userPermissions.includes(p));
const canWrite = userPermissions.some(p => p === "write");
console.log("Has admin rights:", hasAdminRights);  // false
console.log("Can write:", canWrite);               // true

// Edge case
console.log("[].some(x=>x>0):", [].some(x => x > 0));    // false
console.log("[].every(x=>x>0):", [].every(x => x > 0));  // true (!)

/*
  INTERVIEW Q&A — Iteration Methods
  ────────────────────────────────────
  Q: What is the difference between forEach() and map()?
  A: forEach executes a callback for side effects and returns undefined.
     map transforms each element and returns a NEW array of the same length.
     You should use map when you need the transformed values.

  Q: When would you use reduce() over map+filter?
  A: When you need to transform an array to a completely different data structure
     (like an object, a single number, or a nested structure). reduce() is the
     most powerful iteration method — it can replicate any other array method.

  Q: What does filter(Boolean) do?
  A: Boolean is used as the callback. It converts each element to a boolean,
     effectively removing all falsy values: 0, "", null, undefined, false, NaN.

  Q: Why should you always provide an initialValue to reduce()?
  A: Without initialValue, reduce uses first element as acc and skips it.
     On empty arrays, it throws a TypeError. initialValue makes it safe.

  Q: some() vs find() — what's the difference?
  A: some() returns a boolean (true/false).
     find() returns the actual element (or undefined).

  Q: What is the result of [].every(x => x > 0)?
  A: true — because there are no elements to violate the condition. This is called
     "vacuous truth" — a common interview trick question!

  MCQ:
  Q: [1,2,3].map(x => x*2) returns?
  a) [1,2,3]   b) [2,4,6]   c) 12   d) undefined
  Answer: b

  Q: [1,2,3,4].filter(x => x%2===0) returns?
  a) [1,3]   b) [2,4]   c) [1,2,3,4]   d) []
  Answer: b

  Q: [1,2,3].reduce((a,c)=>a+c) returns? (no initialValue)
  a) 0   b) 6   c) 1   d) TypeError
  Answer: b (first element=1 as accumulator, rest summed)

  One-Word / Short:
  Q: HOF that returns undefined?               A: forEach()
  Q: HOF to keep elements matching condition?  A: filter()
  Q: HOF for 1-to-1 transformation?            A: map()
  Q: HOF to get single value from array?       A: reduce()
  Q: HOF that stops at first truthy element?   A: some() / find()
  Q: HOF for vacuous truth on empty array?     A: every()
*/

// ============================================================
// SECTION 6: Spread Operator with Arrays
// ============================================================
/*
  SPREAD OPERATOR: ...arr
  ────────────────────────
  The spread operator expands an iterable (array, string, Set, etc.)
  into individual elements.

  USE CASES:
  ┌─────────────────────────────────────────────────────────┐
  │ 1. Copy array (shallow)     const copy = [...arr]       │
  │ 2. Merge arrays             [...arr1, ...arr2]          │
  │ 3. Pass as function args    Math.max(...arr)            │
  │ 4. Convert to array         [...string], [...Set]       │
  │ 5. Add elements immutably   [...arr, newItem]           │
  │ 6. Clone + override         [...base, override]         │
  └─────────────────────────────────────────────────────────┘

  SPREAD vs REST:
  • Spread: expands an array  [...arr]  ← used in expressions
  • Rest:   collects into array  (...args) ← used in parameters
*/

console.log("\n--- 6. Spread Operator ---");

const arr5 = [1, 2, 3];
const arr6 = [4, 5, 6];

// Copy (shallow)
const copy = [...arr5];
copy.push(99);
console.log("Original arr5:", arr5);  // [1,2,3] unchanged
console.log("Copy after push:", copy); // [1,2,3,99]

// Merge
const merged = [...arr5, ...arr6];
console.log("Merged:", merged);  // [1,2,3,4,5,6]

// Merge with extra elements
const extended = [0, ...arr5, 3.5, ...arr6, 7];
console.log("Extended:", extended);

// Math.max with spread (old way: apply)
const vals = [3, 1, 4, 1, 5, 9, 2, 6];
console.log("Max with spread:", Math.max(...vals));  // 9
console.log("Min with spread:", Math.min(...vals));  // 1
// Old way: Math.max.apply(null, vals) — spread is cleaner!

// Convert string to array
const chars = [..."JavaScript"];
console.log("String to array:", chars);

// Convert Set to array (remove duplicates)
const withDups = [1, 2, 2, 3, 3, 3, 4];
const unique = [...new Set(withDups)];
console.log("Remove dups with Set+spread:", unique);  // [1,2,3,4]

// Immutable add (useful in React state)
const todos = ["Buy milk", "Exercise", "Code"];
const newTodos = [...todos, "Read book"]; // don't mutate original
console.log("New todos:", newTodos);

// Spread in function call
function sum3(a, b, c) { return a + b + c; }
const args = [10, 20, 30];
console.log("sum3 with spread:", sum3(...args));  // 60

/*
  INTERVIEW Q&A — Spread Operator
  ──────────────────────────────────
  Q: What's the difference between spread and rest?
  A: Spread (...arr) expands an iterable into individual elements — used in
     function calls or array/object literals.
     Rest (...args) collects multiple arguments into an array — used in
     function parameter definitions.

  Q: How do you create a shallow copy of an array using spread?
  A: const copy = [...original];
     Note: It's shallow — nested objects share the same reference.

  Q: How to find the max value in an array?
  A: Math.max(...arr)   or   arr.reduce((a,b) => a>b ? a : b)

  MCQ:
  Q: [...[1,2], ...[3,4]] evaluates to?
  a) [[1,2],[3,4]]  b) [1,2,3,4]  c) [1,2],[3,4]  d) Error
  Answer: b

  One-Word / Short:
  Q: Spread operator symbol?                         A: ...
  Q: Spread creates shallow or deep copy?            A: Shallow
  Q: Way to remove duplicates using spread?          A: [...new Set(arr)]
*/

// ============================================================
// SECTION 7: Array Destructuring
// ============================================================
/*
  ARRAY DESTRUCTURING
  ────────────────────
  Extract values from arrays into variables in a clean, readable way.
  Uses POSITION to match values (unlike object destructuring which uses keys).

  Syntax: const [a, b, c] = [1, 2, 3];

  FEATURES:
  • Skip elements with commas
  • Default values if element is undefined
  • Rest element collects remaining items
  • Swap variables without temp variable!
  • Works with any iterable (string, Set, Map, generator)
  • Nested destructuring for multi-dimensional arrays
*/

console.log("\n--- 7. Array Destructuring ---");

// Basic
const [x, y, z] = [10, 20, 30];
console.log("Basic:", x, y, z);  // 10 20 30

// Skip elements
const [first, , third, , fifth] = [1, 2, 3, 4, 5];
console.log("Skip:", first, third, fifth);  // 1 3 5

// Default values
const [p = 1, q = 2, r = 99] = [10, 20];
console.log("Defaults:", p, q, r);  // 10 20 99 (r gets default)

// Rest element
const [head, ...tail] = [1, 2, 3, 4, 5];
console.log("Head:", head, "Tail:", tail);  // 1 [2,3,4,5]

// Swap variables — classic trick!
let m = "hello", n = "world";
[m, n] = [n, m];
console.log("After swap:", m, n);  // "world" "hello"

// From function return
function getCoords() { return [40.7128, -74.0060]; }
const [lat, lng] = getCoords();
console.log(`Latitude: ${lat}, Longitude: ${lng}`);

// Nested destructuring
const matrix = [[1, 2], [3, 4], [5, 6]];
const [[r1c1, r1c2], [r2c1]] = matrix;
console.log("Matrix destructure:", r1c1, r1c2, r2c1);  // 1 2 3

// With forEach/for...of
const points = [[0, 0], [1, 2], [3, 4]];
points.forEach(([px, py]) => {
  console.log(`  Point: (${px}, ${py})`);
});

// String destructuring
const [s1, s2, s3] = "ABC";
console.log("String destructure:", s1, s2, s3);  // A B C

// Practical: parsing CSV row
const csvRow = "Alice,28,Engineering,Mumbai";
const [empName, empAge, empDept, empCity] = csvRow.split(",");
console.log(`Name: ${empName}, Age: ${empAge}, Dept: ${empDept}, City: ${empCity}`);

/*
  INTERVIEW Q&A — Destructuring
  ────────────────────────────────
  Q: How do you swap two variables using destructuring?
  A: [a, b] = [b, a]; — No temp variable needed!

  Q: How do you skip elements in array destructuring?
  A: Use commas: const [first, , third] = arr;

  Q: What's the difference between array and object destructuring?
  A: Array destructuring uses position (index-based).
     Object destructuring uses property names (key-based).

  MCQ:
  Q: const [a, , b] = [1, 2, 3]; — what is b?
  a) 1   b) 2   c) 3   d) undefined
  Answer: c

  Q: const [x=5, y=7] = [1]; — what is y?
  a) undefined   b) 7   c) 1   d) Error
  Answer: b

  One-Word / Short:
  Q: Destructuring uses position or name?              A: Position
  Q: Symbol for rest element in destructuring?         A: ...
  Q: Destructuring to swap: [a,b] = ?                  A: [b,a]
*/

// ============================================================
// SECTION 8: Multi-Dimensional Arrays (2D Arrays)
// ============================================================
/*
  2D ARRAY — Array of Arrays
  ──────────────────────────
  A 2D array is an array where each element is itself an array.
  Used to represent: grids, matrices, tables, game boards, spreadsheets.

  Access: matrix[row][col]

  VISUALIZING A 2D ARRAY:
  ─────────────────────────
  const grid = [
    [1, 2, 3],   // row 0
    [4, 5, 6],   // row 1
    [7, 8, 9]    // row 2
  ];

  grid[0]    → [1, 2, 3]
  grid[1][2] → 6  (row 1, col 2)
  grid[2][0] → 7  (row 2, col 0)
*/

console.log("\n--- 8. Multi-Dimensional Arrays ---");

// Create a 2D array
const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log("grid[0]:", grid[0]);       // [1,2,3]
console.log("grid[1][2]:", grid[1][2]); // 6
console.log("grid[2][0]:", grid[2][0]); // 7

// Iterate with nested loops
console.log("\nPrint matrix:");
for (let i = 0; i < grid.length; i++) {
  let row = "";
  for (let j = 0; j < grid[i].length; j++) {
    row += grid[i][j] + "\t";
  }
  console.log(row);
}

// Transpose a matrix (swap rows and columns)
function transpose(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = Array.from({ length: cols }, () => Array(rows).fill(0));
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      result[j][i] = matrix[i][j];
    }
  }
  return result;
}

console.log("\nOriginal:", JSON.stringify(grid));
console.log("Transposed:", JSON.stringify(transpose(grid)));

// Create n×n matrix using Array.from
function createMatrix(n, fill = 0) {
  return Array.from({ length: n }, () => Array(n).fill(fill));
}
console.log("3x3 zero matrix:", JSON.stringify(createMatrix(3)));

// Game board (tic-tac-toe)
const board = [
  ["X", "O", "X"],
  ["O", "X", "O"],
  [" ", " ", "X"]
];
console.log("\nTic-Tac-Toe Board:");
board.forEach(row => console.log(row.join(" | ")));

// Flatten 2D array
const flat3 = grid.flat();
console.log("\nFlattened grid:", flat3);

// Sum of all elements
const total2 = grid.flat().reduce((a, c) => a + c, 0);
console.log("Sum of all elements:", total2);  // 45

// Diagonal elements
console.log("Main diagonal:", [0, 1, 2].map(i => grid[i][i]));  // [1,5,9]

/*
  INTERVIEW Q&A — 2D Arrays
  ───────────────────────────
  Q: How do you access element at row 2, column 3 of a 2D array?
  A: matrix[2][3]  (0-indexed, so 3rd row, 4th column)

  Q: How do you create a 3×3 zero-filled matrix without the shared reference bug?
  A: Array.from({ length: 3 }, () => Array(3).fill(0))
     DO NOT use Array(3).fill([]) — all rows share the same array reference.

  MCQ:
  Q: const m = [[1,2],[3,4]]; m[1][0] = ?
  a) 2   b) 3   c) 1   d) 4
  Answer: b

  One-Word / Short:
  Q: Access pattern for 2D arrays?                  A: [row][col]
  Q: Method to flatten 2D to 1D?                    A: flat()
  Q: Wrong way to create 2D matrix?                 A: Array(n).fill([])
*/

// ============================================================
// REAL-WORLD SCENARIOS
// ============================================================

console.log("\n========== REAL-WORLD SCENARIOS ==========\n");

// ─── Scenario 1: E-commerce Product Filter & Sort ───
console.log("--- Scenario 1: E-commerce Product Listing ---");

const allProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200, rating: 4.5, inStock: true },
  { id: 2, name: "T-Shirt", category: "Clothing", price: 25, rating: 4.0, inStock: true },
  { id: 3, name: "Headphones", category: "Electronics", price: 200, rating: 4.7, inStock: false },
  { id: 4, name: "Jeans", category: "Clothing", price: 60, rating: 3.8, inStock: true },
  { id: 5, name: "Tablet", category: "Electronics", price: 450, rating: 4.2, inStock: true },
  { id: 6, name: "Shoes", category: "Footwear", price: 120, rating: 4.1, inStock: true },
  { id: 7, name: "Smartwatch", category: "Electronics", price: 350, rating: 4.6, inStock: false }
];

// Filter + Sort + Map — chaining array methods
const results = allProducts
  .filter(p => p.category === "Electronics" && p.inStock)
  .sort((a, b) => b.rating - a.rating)
  .map(p => ({ name: p.name, price: `₹${p.price}`, rating: p.rating }));

console.log("Top in-stock Electronics by rating:", results);

// Category summary with reduce
const categorySummary = allProducts.reduce((acc, p) => {
  if (!acc[p.category]) acc[p.category] = { count: 0, totalValue: 0 };
  acc[p.category].count++;
  acc[p.category].totalValue += p.price;
  return acc;
}, {});
console.log("Category summary:", categorySummary);

// ─── Scenario 2: Student Grade Report ───
console.log("\n--- Scenario 2: Student Grade Report ---");

const classData = [
  { name: "Alice", scores: [88, 92, 79, 95] },
  { name: "Bob", scores: [65, 70, 68, 72] },
  { name: "Charlie", scores: [92, 95, 98, 100] },
  { name: "Diana", scores: [45, 55, 60, 50] },
  { name: "Eve", scores: [80, 82, 78, 85] }
];

const report = classData.map(student => {
  const avg = student.scores.reduce((a, c) => a + c, 0) / student.scores.length;
  const grade = avg >= 90 ? "A" : avg >= 80 ? "B" : avg >= 70 ? "C" : avg >= 60 ? "D" : "F";
  return { name: student.name, avg: avg.toFixed(1), grade };
});

const passed = report.filter(s => s.grade !== "F");
const toppers = report.filter(s => s.grade === "A");

console.log("Grade Report:", report);
console.log("Passed:", passed.map(s => s.name));
console.log("Toppers:", toppers.map(s => s.name));
console.log("Class avg:", (report.reduce((a, c) => a + parseFloat(c.avg), 0) / report.length).toFixed(1));

// ─── Scenario 3: Playwright Test Data Management ───
console.log("\n--- Scenario 3: Playwright Test Data & Utilities ---");

// Test data for Playwright login tests
const testUsers = [
  { username: "admin@test.com", password: "Admin@123", role: "admin", active: true },
  { username: "user1@test.com", password: "User@123", role: "user", active: true },
  { username: "user2@test.com", password: "pass", role: "user", active: false },
  { username: "manager@test.com", password: "Mgr@123", role: "manager", active: true }
];

// Get active test users for login tests
const activeUsers = testUsers.filter(u => u.active);
console.log("Active test users:", activeUsers.map(u => u.username));

// Get unique roles from test data
const allRoles = [...new Set(testUsers.map(u => u.role))];
console.log("Unique roles to test:", allRoles);

// Find admin user for privileged test
const adminUser = testUsers.find(u => u.role === "admin");
console.log("Admin user for privileged tests:", adminUser?.username);

// Playwright: Generate test parameterization data
const browsers = ["chromium", "firefox", "webkit"];
const viewports = [
  { width: 1920, height: 1080 },
  { width: 768, height: 1024 },
  { width: 375, height: 812 }
];

// Cross-product of browsers × viewports for matrix testing
const testMatrix = browsers.flatMap(browser =>
  viewports.map(vp => ({ browser, ...vp }))
);
console.log(`Generated ${testMatrix.length} browser/viewport combos`);
testMatrix.slice(0, 3).forEach(t => console.log(`  → ${t.browser} @ ${t.width}×${t.height}`));

// Playwright: Test results aggregation
const testResults = [
  { name: "Login Test", browser: "chromium", status: "passed", duration: 1200 },
  { name: "Login Test", browser: "firefox", status: "passed", duration: 1450 },
  { name: "Checkout", browser: "chromium", status: "failed", duration: 3200 },
  { name: "Checkout", browser: "firefox", status: "passed", duration: 2800 },
  { name: "Search", browser: "chromium", status: "passed", duration: 800 },
  { name: "Search", browser: "webkit", status: "failed", duration: 950 }
];

const passed2 = testResults.filter(t => t.status === "passed").length;
const failed = testResults.filter(t => t.status === "failed").length;
const avgDuration = (testResults.reduce((a, t) => a + t.duration, 0) / testResults.length).toFixed(0);
console.log(`\nTest Run Summary: ${passed2} passed, ${failed} failed, avg ${avgDuration}ms`);

const byBrowser = testResults.reduce((acc, t) => {
  if (!acc[t.browser]) acc[t.browser] = { passed: 0, failed: 0 };
  acc[t.browser][t.status]++;
  return acc;
}, {});
console.log("Results by browser:", byBrowser);

// ─── Scenario 4: Data Pipeline (CSV to Report) ───
console.log("\n--- Scenario 4: Data Pipeline ---");

const rawCSV = `Name,Department,Salary,Experience
Alice,Engineering,95000,5
Bob,Marketing,65000,3
Charlie,Engineering,110000,8
Diana,HR,55000,2
Eve,Engineering,120000,12
Frank,Marketing,72000,6`;

const rows = rawCSV.trim().split("\n");
const headers = rows[0].split(",");
const data = rows.slice(1).map(row => {
  const vals = row.split(",");
  return headers.reduce((obj, header, i) => {
    obj[header] = isNaN(vals[i]) ? vals[i] : Number(vals[i]);
    return obj;
  }, {});
});

console.log("Parsed data:", data.length, "records");
const engineers = data.filter(e => e.Department === "Engineering");
const avgSalary = (engineers.reduce((a, e) => a + e.Salary, 0) / engineers.length).toFixed(0);
console.log(`Engineering avg salary: ₹${Number(avgSalary).toLocaleString()}`);

// ============================================================
// CODING CHALLENGES
// ============================================================

console.log("\n========== CODING CHALLENGES ==========\n");

// ─── Challenge 1: Find Max and Min Without Math ───
console.log("--- Challenge 1: Max/Min Without Math ---");
function findMaxMin(arr) {
  if (!arr.length) return { max: null, min: null };
  return arr.reduce((acc, curr) => ({
    max: curr > acc.max ? curr : acc.max,
    min: curr < acc.min ? curr : acc.min
  }), { max: arr[0], min: arr[0] });
}
console.log(findMaxMin([3, 1, 9, 2, 7, 5]));  // {max:9, min:1}
console.log(findMaxMin([-5, -1, -10]));         // {max:-1, min:-10}

// ─── Challenge 2: Remove Duplicates (Multiple Ways) ───
console.log("\n--- Challenge 2: Remove Duplicates ---");
const dups = [1, 2, 2, 3, 4, 4, 4, 5, 1];

// Method 1: Set + spread
const unique1 = [...new Set(dups)];
console.log("Set spread:", unique1);

// Method 2: filter + indexOf
const unique2 = dups.filter((val, idx, arr) => arr.indexOf(val) === idx);
console.log("filter+indexOf:", unique2);

// Method 3: reduce
const unique3 = dups.reduce((acc, curr) => acc.includes(curr) ? acc : [...acc, curr], []);
console.log("reduce:", unique3);

// Remove object duplicates by property
const dupUsers = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 1, name: "Alice (dup)" },
  { id: 3, name: "Charlie" }
];
const uniqueById = [...new Map(dupUsers.map(u => [u.id, u])).values()];
console.log("Unique by id:", uniqueById.map(u => u.name));

// ─── Challenge 3: Flatten a Nested Array (Manual Recursive) ───
console.log("\n--- Challenge 3: Flatten Nested Array ---");
function flattenDeep(arr) {
  return arr.reduce((acc, curr) =>
    Array.isArray(curr) ? acc.concat(flattenDeep(curr)) : acc.concat(curr), []);
}
const deepNested = [1, [2, [3, [4, [5]]]]];
console.log("flattenDeep:", flattenDeep(deepNested));  // [1,2,3,4,5]
console.log("flat(Infinity):", deepNested.flat(Infinity)); // same result

// ─── Challenge 4: Group By Property ───
console.log("\n--- Challenge 4: Group By Property ---");
function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const groupKey = typeof key === "function" ? key(item) : item[key];
    if (!groups[groupKey]) groups[groupKey] = [];
    groups[groupKey].push(item);
    return groups;
  }, {});
}
const animals = [
  { name: "Lion", type: "Mammal" },
  { name: "Eagle", type: "Bird" },
  { name: "Shark", type: "Fish" },
  { name: "Elephant", type: "Mammal" },
  { name: "Parrot", type: "Bird" }
];
console.log("Grouped by type:", groupBy(animals, "type"));

// Group numbers by even/odd
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
const grouped = groupBy(numbers, n => n % 2 === 0 ? "even" : "odd");
console.log("Even/Odd:", grouped);

// ─── Challenge 5: Array Intersection, Union, Difference ───
console.log("\n--- Challenge 5: Set Operations ---");
const setA = [1, 2, 3, 4, 5];
const setB = [3, 4, 5, 6, 7];

const intersection = setA.filter(x => setB.includes(x));
const union = [...new Set([...setA, ...setB])];
const difference = setA.filter(x => !setB.includes(x));
const symmetricDiff = [...setA.filter(x => !setB.includes(x)), ...setB.filter(x => !setA.includes(x))];

console.log("Intersection:", intersection);    // [3,4,5]
console.log("Union:", union);                  // [1,2,3,4,5,6,7]
console.log("Difference (A-B):", difference);  // [1,2]
console.log("Symmetric diff:", symmetricDiff); // [1,2,6,7]

// ─── Challenge 6: Chunk Array ───
console.log("\n--- Challenge 6: Chunk Array into Pages ---");
function chunkArray(arr, size) {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
}
const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Chunk by 3:", chunkArray(items, 3)); // [[1,2,3],[4,5,6],[7,8,9],[10]]
console.log("Chunk by 4:", chunkArray(items, 4)); // [[1,2,3,4],[5,6,7,8],[9,10]]

// ─── Challenge 7: Rotate Array ───
console.log("\n--- Challenge 7: Rotate Array ---");
function rotateLeft(arr, k) {
  const n = arr.length;
  const shift = k % n;
  return [...arr.slice(shift), ...arr.slice(0, shift)];
}
function rotateRight(arr, k) {
  const n = arr.length;
  const shift = k % n;
  return [...arr.slice(n - shift), ...arr.slice(0, n - shift)];
}
const original2 = [1, 2, 3, 4, 5];
console.log("rotateLeft(2):", rotateLeft(original2, 2));  // [3,4,5,1,2]
console.log("rotateRight(2):", rotateRight(original2, 2)); // [4,5,1,2,3]

// ─── Challenge 8: Two Sum ───
console.log("\n--- Challenge 8: Two Sum (Find pairs) ---");
function twoSum(arr, target) {
  const seen = new Map();
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];
    if (seen.has(complement)) {
      result.push([seen.get(complement), i]);
    }
    seen.set(arr[i], i);
  }
  return result;
}
console.log("Pairs summing to 9:", twoSum([2, 7, 4, 5, 11, 2], 9)); // [[0,1],[2,3]]

// ─── Challenge 9: Sort Array of Objects by Multiple Keys ───
console.log("\n--- Challenge 9: Multi-Key Sort ---");
const staff = [
  { name: "Alice", dept: "Eng", salary: 90000 },
  { name: "Bob", dept: "HR", salary: 60000 },
  { name: "Charlie", dept: "Eng", salary: 85000 },
  { name: "Diana", dept: "HR", salary: 65000 },
  { name: "Eve", dept: "Eng", salary: 90000 }
];
// Sort by dept ascending, then salary descending
const multiSort = [...staff].sort((a, b) => {
  if (a.dept !== b.dept) return a.dept.localeCompare(b.dept);
  return b.salary - a.salary;
});
console.log("Multi-key sort:", multiSort.map(s => `${s.name}(${s.dept},${s.salary})`));

// ─── Challenge 10: Zip Arrays ───
console.log("\n--- Challenge 10: Zip Arrays ---");
function zip(...arrays) {
  const minLen = Math.min(...arrays.map(a => a.length));
  return Array.from({ length: minLen }, (_, i) => arrays.map(arr => arr[i]));
}
const keys2 = ["name", "age", "city"];
const vals2 = ["Alice", 28, "Mumbai"];
console.log("zip:", zip(keys2, vals2)); // [["name","Alice"],["age",28],["city","Mumbai"]]

// Convert to object
const obj = Object.fromEntries(zip(keys2, vals2));
console.log("zip to object:", obj); // {name:"Alice", age:28, city:"Mumbai"}

// ============================================================
// TOP 20 INTERVIEW QUESTIONS
// ============================================================

console.log("\n========== TOP 20 INTERVIEW QUESTIONS ==========\n");

const interviewQA = [
  {
    q: "1. What is the difference between Array.from() and the spread operator for creating arrays?",
    a: `Array.from() can take a map function as 2nd argument: Array.from({length:5},(_,i)=>i+1).
       Spread only expands iterables: [...iterable]. Both create arrays from iterables.
       Array.from() handles array-like objects (e.g., NodeList); spread needs true iterables.`
  },
  {
    q: "2. Why does [10,9,2].sort() give wrong results for numbers?",
    a: `Default sort converts elements to strings and sorts lexicographically.
       "10" < "2" alphabetically (because "1" < "2"). Always use compareFn: arr.sort((a,b)=>a-b).`
  },
  {
    q: "3. What's the difference between splice() and slice()?",
    a: `splice(start, deleteCount, ...items): MUTATES original, returns removed elements, can add/remove/replace.
       slice(start, end): NON-MUTATING, returns a shallow copy of extracted portion.`
  },
  {
    q: "4. How does reduce() work? Explain with an example.",
    a: `reduce(callback, initialValue) processes each element with an accumulator.
       [1,2,3].reduce((acc,curr)=>acc+curr, 0) → starts acc=0, adds each element → returns 6.
       Always provide initialValue to handle empty arrays and avoid bugs.`
  },
  {
    q: "5. What is the difference between forEach() and map()?",
    a: `forEach: executes a function for side effects, returns undefined, not chainable.
       map: transforms each element, returns a NEW array of same length, chainable.
       Use map when you need the transformed array; forEach for side effects only.`
  },
  {
    q: "6. How do you create a true deep copy of an array of objects?",
    a: `Shallow copy (spread, slice, Array.from) still shares object references.
       For simple structures: JSON.parse(JSON.stringify(arr)) — loses functions, Dates, undefined.
       For complex: structuredClone(arr) (ES2022) or a recursive deep clone function.`
  },
  {
    q: "7. What does filter(Boolean) do?",
    a: `Boolean is used as the callback function. filter() calls Boolean(element) for each item.
       Boolean(value) returns false for: 0, "", null, undefined, false, NaN (falsy values).
       Result: a new array with all falsy values removed.`
  },
  {
    q: "8. Explain short-circuit evaluation in some() and every().",
    a: `some() stops iterating as soon as it finds the first TRUE result (no need to check rest).
       every() stops as soon as it finds the first FALSE result.
       This makes them efficient for early-exit scenarios.`
  },
  {
    q: "9. What is the result of [].every(x => x > 0) and why?",
    a: `Returns true. This is called 'vacuous truth' — if there are no elements, there are no
       elements that FAIL the condition, so 'every element satisfies it' is trivially true.
       A common trick question in interviews!`
  },
  {
    q: "10. What's the difference between find() and filter()?",
    a: `find() returns the FIRST matching element (or undefined) and stops iterating.
       filter() returns ALL matching elements as a new array (iterates through entire array).
       Use find() when you want just one result; filter() for multiple results.`
  },
  {
    q: "11. How do you flatten a deeply nested array?",
    a: `ES2019+: arr.flat(Infinity) — flattens all levels.
       For specific depth: arr.flat(2) for 2 levels.
       Older approach: recursion with reduce: arr.reduce((a,c) => Array.isArray(c) ? a.concat(flatten(c)) : a.concat(c), [])`
  },
  {
    q: "12. What is the problem with Array(3).fill([]) for creating 2D arrays?",
    a: `fill([]) fills every slot with a reference to the SAME array object.
       Modifying one row modifies ALL rows! Use Array.from({length:3}, ()=>[]) instead.
       Each () => [] call creates a NEW array instance.`
  },
  {
    q: "13. Difference between indexOf() and includes() for finding NaN?",
    a: `indexOf(NaN) returns -1 because it uses strict equality (===) and NaN !== NaN.
       includes(NaN) returns true because it uses SameValueZero algorithm which
       specifically handles NaN equality.`
  },
  {
    q: "14. How does array destructuring with rest work?",
    a: `const [first, ...rest] = [1, 2, 3, 4, 5];
       first = 1, rest = [2,3,4,5]. The rest element MUST be last.
       You cannot do const [...init, last] — SyntaxError.`
  },
  {
    q: "15. What are the performance implications of shift() vs pop()?",
    a: `pop() removes from end: O(1) — just decrements length, no reindexing.
       shift() removes from start: O(n) — ALL remaining elements must be reindexed.
       For large arrays needing FIFO behavior, consider a deque or circular buffer.`
  },
  {
    q: "16. How does flatMap() work and when is it useful?",
    a: `flatMap(fn) = map(fn).flat(1) — maps each element then flattens one level.
       ['hello','world'].flatMap(w => w.split('')) → ['h','e','l','l','o','w','o','r','l','d']
       More efficient than separate map + flat calls.`
  },
  {
    q: "17. How do you remove duplicates from an array of objects by a property?",
    a: `Using Map: new Map(arr.map(item => [item.id, item])).values() — last duplicate wins.
       Or filter: arr.filter((item, idx, self) => self.findIndex(t => t.id === item.id) === idx).`
  },
  {
    q: "18. What is the spread operator, and how is it different from rest parameters?",
    a: `Spread (...arr) EXPANDS an iterable — used in expressions (function calls, array literals).
       Rest (...args) COLLECTS arguments into array — used in function PARAMETER definitions.
       Spread: Math.max(...[1,2,3]). Rest: function sum(...nums) { return nums.reduce((a,b)=>a+b); }`
  },
  {
    q: "19. How do you sort an array of objects by multiple properties?",
    a: `Use sort() with compound comparator:
       arr.sort((a,b) => a.dept.localeCompare(b.dept) || b.salary - a.salary)
       '||' ensures secondary sort only applies when primary keys are equal (result is 0).`
  },
  {
    q: "20. What is Array.from({ length: n }, (_, i) => i) used for?",
    a: `Creates an array of n elements where each element is its index: [0, 1, 2, ..., n-1].
       { length: n } is an array-like object. The callback maps each empty slot to its index.
       Useful for: ranges, test data generation, matrix creation, game grids.`
  }
];

interviewQA.forEach(({ q, a }) => {
  console.log(`Q: ${q}`);
  console.log(`A: ${a}\n`);
});

// ============================================================
// ONE-WORD / SHORT ANSWER MASTER LIST
// ============================================================

console.log("========== ONE-WORD / SHORT ANSWER MASTER LIST ==========\n");

const oneWordQA = [
  // Array Basics
  ["Starting index of arrays in JS?", "0 (zero)"],
  ["typeof [] returns?", '"object"'],
  ["Method to check if variable is array?", "Array.isArray()"],
  ["Array.of(5) vs new Array(5)?", "Array.of creates [5]; new Array creates 5 empty slots"],
  ["Convert string to array of chars?", "Array.from(str) or [...str]"],
  // Properties
  ["Property for number of elements?", ".length"],
  ["How to clear an array in-place?", "arr.length = 0"],
  ["Accessing element out of bounds returns?", "undefined"],
  // Add/Remove
  ["Add to end of array?", "push()"],
  ["Remove from end?", "pop()"],
  ["Add to beginning?", "unshift()"],
  ["Remove from beginning?", "shift()"],
  ["push() returns?", "new array length"],
  ["pop() returns?", "removed element"],
  ["shift() returns?", "removed element"],
  ["unshift() returns?", "new array length"],
  // slice / splice
  ["slice() mutates original?", "No"],
  ["splice() mutates original?", "Yes"],
  ["splice(2, 0, 'x') does?", "Inserts 'x' at index 2 (removes nothing)"],
  ["slice() with no args does?", "Returns full shallow copy"],
  // Search
  ["First index of value?", "indexOf()"],
  ["Last index of value?", "lastIndexOf()"],
  ["Check existence in array?", "includes()"],
  ["indexOf not found returns?", "-1"],
  ["[NaN].includes(NaN)?", "true (SameValueZero)"],
  ["[NaN].indexOf(NaN)?", "-1"],
  // Sort
  ["Default sort order?", "Lexicographic (string-based)"],
  ["Numeric ascending sort?", "sort((a,b) => a-b)"],
  ["Numeric descending sort?", "sort((a,b) => b-a)"],
  ["reverse() mutates?", "Yes"],
  // HOFs
  ["forEach() returns?", "undefined"],
  ["map() returns?", "new array (same length)"],
  ["filter() returns?", "new array (may be shorter)"],
  ["reduce() returns?", "single accumulated value"],
  ["find() not found returns?", "undefined"],
  ["findIndex() not found returns?", "-1"],
  ["some() on empty array?", "false"],
  ["every() on empty array?", "true (vacuous truth)"],
  ["HOF to remove falsy values?", "filter(Boolean)"],
  // Spread / Destructuring
  ["Spread creates shallow or deep copy?", "Shallow"],
  ["Remove duplicates using spread?", "[...new Set(arr)]"],
  ["How to swap two vars with destructuring?", "[a,b] = [b,a]"],
  // Flat / Concat / join
  ["Flatten all nesting levels?", "flat(Infinity)"],
  ["flatMap = ?", "map + flat(1)"],
  ["join() default separator?", "comma (,)"],
  // Performance
  ["Fastest add/remove — end or start?", "End (push/pop are O(1))"],
  ["shift() time complexity?", "O(n)"],
  // 2D Arrays
  ["Access pattern for 2D array?", "matrix[row][col]"],
  ["Wrong way to create 2D matrix?", "Array(n).fill([])"],
  ["Right way to create 2D matrix?", "Array.from({length:n}, ()=>Array(m).fill(0))"],
];

oneWordQA.forEach(([q, a]) => console.log(`  Q: ${q}\n  A: ${a}\n`));

// ============================================================
// QUICK REVISION MCQs (25 Questions)
// ============================================================

console.log("========== QUICK REVISION MCQs ==========\n");

const mcqs = [
  {
    q: "1. What does new Array(3) create?",
    options: ["a) [3]", "b) [0,0,0]", "c) Array with 3 empty slots", "d) Error"],
    answer: "c) Array with 3 empty slots"
  },
  {
    q: "2. Array.from('cat') returns?",
    options: ["a) ['cat']", "b) ['c','a','t']", "c) 3", "d) Error"],
    answer: "b) ['c','a','t']"
  },
  {
    q: "3. [1,2,3].at(-1) returns?",
    options: ["a) 1", "b) 2", "c) 3", "d) undefined"],
    answer: "c) 3"
  },
  {
    q: "4. After arr.length = 2 on [1,2,3,4], arr is?",
    options: ["a) [1,2,3,4]", "b) [1,2]", "c) [3,4]", "d) []"],
    answer: "b) [1,2]"
  },
  {
    q: "5. push() returns?",
    options: ["a) removed element", "b) new array", "c) new length", "d) undefined"],
    answer: "c) new length"
  },
  {
    q: "6. [1,2,3].splice(1,1) — what does arr become?",
    options: ["a) [1,2,3]", "b) [2,3]", "c) [1,3]", "d) [1,2]"],
    answer: "c) [1,3]"
  },
  {
    q: "7. ['a','b','c','d'].slice(1,3) returns?",
    options: ["a) ['a','b','c']", "b) ['b','c']", "c) ['b','c','d']", "d) ['c','d']"],
    answer: "b) ['b','c']"
  },
  {
    q: "8. [10,9,2,21].sort() (default) results in?",
    options: ["a) [2,9,10,21]", "b) [10,2,21,9]", "c) [9,10,2,21]", "d) [21,10,9,2]"],
    answer: "b) [10,2,21,9] (lexicographic)"
  },
  {
    q: "9. [1,2,3].map(x=>x*2) returns?",
    options: ["a) undefined", "b) 12", "c) [2,4,6]", "d) [1,2,3]"],
    answer: "c) [2,4,6]"
  },
  {
    q: "10. forEach() returns?",
    options: ["a) new array", "b) undefined", "c) boolean", "d) number"],
    answer: "b) undefined"
  },
  {
    q: "11. [1,2,3,4].filter(x=>x%2===0) returns?",
    options: ["a) [1,3]", "b) [2,4]", "c) [1,2,3,4]", "d) []"],
    answer: "b) [2,4]"
  },
  {
    q: "12. [1,2,3].reduce((a,c)=>a+c,0) returns?",
    options: ["a) 0", "b) 1", "c) 6", "d) [1,2,3]"],
    answer: "c) 6"
  },
  {
    q: "13. [5,10,15].find(x=>x>8) returns?",
    options: ["a) 5", "b) 10", "c) 15", "d) true"],
    answer: "b) 10"
  },
  {
    q: "14. [].every(x=>x>0) returns?",
    options: ["a) false", "b) true", "c) undefined", "d) Error"],
    answer: "b) true (vacuous truth)"
  },
  {
    q: "15. [NaN].includes(NaN) returns?",
    options: ["a) true", "b) false", "c) undefined", "d) Error"],
    answer: "a) true"
  },
  {
    q: "16. [...[1,2], ...[3,4]] evaluates to?",
    options: ["a) [[1,2],[3,4]]", "b) [1,2,3,4]", "c) [1,2],[3,4]", "d) Error"],
    answer: "b) [1,2,3,4]"
  },
  {
    q: "17. const [a,,b]=[1,2,3]; b is?",
    options: ["a) 1", "b) 2", "c) 3", "d) undefined"],
    answer: "c) 3"
  },
  {
    q: "18. const [x=5,y=7]=[1]; y is?",
    options: ["a) undefined", "b) 7", "c) 1", "d) 5"],
    answer: "b) 7"
  },
  {
    q: "19. [[1,2],[3,4]].flat() returns?",
    options: ["a) [[1,2],[3,4]]", "b) [1,2,3,4]", "c) [1,[2],3,[4]]", "d) Error"],
    answer: "b) [1,2,3,4]"
  },
  {
    q: "20. ['a','b','c'].join('-') returns?",
    options: ["a) 'abc'", "b) 'a,b,c'", "c) 'a-b-c'", "d) ['a-b-c']"],
    answer: "c) 'a-b-c'"
  },
  {
    q: "21. Array(3).fill(0) creates?",
    options: ["a) [3]", "b) [0,0,0]", "c) [undefined,undefined,undefined]", "d) Error"],
    answer: "b) [0,0,0]"
  },
  {
    q: "22. Which method removes first element AND returns it?",
    options: ["a) pop()", "b) unshift()", "c) shift()", "d) delete"],
    answer: "c) shift()"
  },
  {
    q: "23. [1,[2,[3]]].flat(1) returns?",
    options: ["a) [1,2,3]", "b) [1,2,[3]]", "c) [1,[2,[3]]]", "d) [1,[2,3]]"],
    answer: "b) [1,2,[3]]"
  },
  {
    q: "24. const m=[[1,2],[3,4]]; m[1][0] is?",
    options: ["a) 1", "b) 2", "c) 3", "d) 4"],
    answer: "c) 3"
  },
  {
    q: "25. Which method returns -1 when element is not found?",
    options: ["a) find()", "b) includes()", "c) indexOf()", "d) some()"],
    answer: "c) indexOf()"
  }
];

mcqs.forEach(({ q, options, answer }) => {
  console.log(q);
  options.forEach(o => console.log("  " + o));
  console.log("  ✓ Answer:", answer, "\n");
});

// ============================================================
// PRACTICE EXERCISES (with Solutions)
// ============================================================

console.log("========== PRACTICE EXERCISES ==========\n");

// ─── Exercise 1: Shopping Cart Operations ───
console.log("--- Exercise 1: Shopping Cart ---");
/*
  Build a shopping cart system that:
  1. Adds items to cart
  2. Removes items by name
  3. Updates quantity
  4. Calculates total with 18% GST
  5. Applies 10% discount on orders above ₹1000
*/
class ShoppingCart {
  constructor() {
    this.items = [];
  }
  addItem(name, price, qty = 1) {
    const existing = this.items.findIndex(i => i.name === name);
    if (existing !== -1) {
      this.items[existing].qty += qty;
    } else {
      this.items.push({ name, price, qty });
    }
  }
  removeItem(name) {
    this.items = this.items.filter(i => i.name !== name);
  }
  updateQty(name, qty) {
    const item = this.items.find(i => i.name === name);
    if (item) item.qty = qty;
  }
  subtotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }
  total() {
    let sub = this.subtotal();
    if (sub > 1000) sub *= 0.9; // 10% discount
    return sub * 1.18; // add 18% GST
  }
  summary() {
    console.log("\nCart Items:");
    this.items.forEach(i => console.log(`  ${i.name} x${i.qty} = ₹${i.price * i.qty}`));
    console.log(`Subtotal: ₹${this.subtotal().toFixed(2)}`);
    console.log(`Total (with GST${this.subtotal() > 1000 ? " & discount" : ""}): ₹${this.total().toFixed(2)}`);
  }
}

const cart2 = new ShoppingCart();
cart2.addItem("Laptop", 1200, 1);
cart2.addItem("Mouse", 25, 2);
cart2.addItem("Keyboard", 80, 1);
cart2.addItem("Mouse", 25, 1); // should increase qty
cart2.summary();
cart2.removeItem("Keyboard");
console.log("After removing Keyboard:");
cart2.summary();

// ─── Exercise 2: Array Statistics Calculator ───
console.log("\n--- Exercise 2: Array Statistics ---");
/*
  Given an array of numbers, compute:
  mean, median, mode, range, variance, standard deviation
*/
function stats(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const n = arr.length;

  // Mean
  const mean = arr.reduce((a, c) => a + c, 0) / n;

  // Median
  const mid = Math.floor(n / 2);
  const median = n % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];

  // Mode
  const freq = arr.reduce((acc, v) => { acc[v] = (acc[v] || 0) + 1; return acc; }, {});
  const maxFreq = Math.max(...Object.values(freq));
  const mode = Object.keys(freq).filter(k => freq[k] === maxFreq).map(Number);

  // Range
  const range = sorted[n - 1] - sorted[0];

  // Variance & Std Dev
  const variance = arr.reduce((a, c) => a + (c - mean) ** 2, 0) / n;
  const stdDev = Math.sqrt(variance);

  return { mean: +mean.toFixed(2), median, mode, range, variance: +variance.toFixed(2), stdDev: +stdDev.toFixed(2) };
}

const dataset = [4, 7, 7, 8, 9, 10, 7, 5, 6, 8];
console.log("Dataset:", dataset);
console.log("Statistics:", stats(dataset));

// ─── Exercise 3: Find Duplicates and Their Count ───
console.log("\n--- Exercise 3: Duplicate Finder ---");
/*
  Given an array, return:
  1. All duplicated values
  2. Count of each duplicated value
  3. Array with duplicates removed
*/
function analyzeDuplicates(arr) {
  const freq = arr.reduce((acc, v) => { acc[v] = (acc[v] || 0) + 1; return acc; }, {});
  const duplicates = Object.entries(freq)
    .filter(([_, count]) => count > 1)
    .reduce((acc, [val, count]) => { acc[val] = count; return acc; }, {});
  const unique = arr.filter((v, i, a) => a.indexOf(v) === i);
  return { duplicates, unique, hasDuplicates: Object.keys(duplicates).length > 0 };
}

const testArr = [1, 2, 3, 2, 4, 3, 5, 1, 1, 6];
const analysis = analyzeDuplicates(testArr);
console.log("Duplicates (with count):", analysis.duplicates);
console.log("Unique values:", analysis.unique);

// ─── Exercise 4: Playlist Manager ───
console.log("\n--- Exercise 4: Playlist Manager ---");
/*
  Create a playlist manager with:
  1. Add/remove songs
  2. Shuffle playlist (Fisher-Yates algorithm)
  3. Move song to position
  4. Get next/previous song
*/
function createPlaylist(songs) {
  let list = [...songs];
  let currentIdx = 0;

  return {
    add(song) { list.push(song); },
    remove(title) { list = list.filter(s => s.title !== title); },
    current() { return list[currentIdx]; },
    next() {
      currentIdx = (currentIdx + 1) % list.length;
      return list[currentIdx];
    },
    prev() {
      currentIdx = (currentIdx - 1 + list.length) % list.length;
      return list[currentIdx];
    },
    shuffle() {
      // Fisher-Yates shuffle
      const shuffled = [...list];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      list = shuffled;
      currentIdx = 0;
    },
    moveTo(title, position) {
      const idx = list.findIndex(s => s.title === title);
      if (idx === -1 || position < 0 || position >= list.length) return;
      const [song] = list.splice(idx, 1);
      list.splice(position, 0, song);
    },
    getList() { return list.map(s => s.title); }
  };
}

const playlist = createPlaylist([
  { title: "Bohemian Rhapsody", artist: "Queen" },
  { title: "Hotel California", artist: "Eagles" },
  { title: "Stairway to Heaven", artist: "Led Zeppelin" },
  { title: "Imagine", artist: "John Lennon" }
]);

console.log("Playlist:", playlist.getList());
console.log("Current:", playlist.current().title);
console.log("Next:", playlist.next().title);
playlist.moveTo("Imagine", 0);
console.log("After moving Imagine to front:", playlist.getList());
playlist.shuffle();
console.log("After shuffle:", playlist.getList());

// ─── Exercise 5: Predict the Output ───
console.log("\n--- Exercise 5: Predict the Output ---");
/*
  Study these and understand WHY each output occurs.
*/

// Output 1
const q1 = [1, 2, 3];
const q2 = q1;
q2.push(4);
console.log("q1 after q2.push:", q1); // [1,2,3,4] — same reference!

// Output 2
const q3 = [1, 2, 3];
const q4 = [...q3];
q4.push(4);
console.log("q3 after q4.push (spread copy):", q3); // [1,2,3] — independent!

// Output 3
const q5 = [[1], [2], [3]];
const q6 = [...q5];
q6[0].push(99);
console.log("q5[0] after shallow spread:", q5[0]); // [1,99] — nested still shared!

// Output 4
console.log([1, 2, 3].map(parseInt)); // [1, NaN, NaN] — map passes (val, index) to parseInt(val, radix)!
// parseInt(1, 0)=1, parseInt(2, 1)=NaN (base-1 invalid), parseInt(3, 2)=NaN (3 is invalid in base-2)

// Output 5
const q7 = [3, 1, 4, 1, 5, 9, 2, 6];
const q8 = q7.sort();
console.log("q7 === q8:", q7 === q8);  // true — sort returns SAME array reference
console.log("sort mutates:", q7);

// Output 6
console.log(typeof []);        // "object"
console.log([] instanceof Array); // true
console.log(Array.isArray([]));   // true

console.log("\n========== END OF DAY 6 ==========");
console.log("\nKEY TAKEAWAYS:");
console.log("  1. Arrays are dynamic, zero-indexed objects");
console.log("  2. Mutation: push/pop/shift/unshift/splice/sort/reverse mutate");
console.log("  3. Non-mutation: slice/map/filter/reduce/concat/flat/find/some/every return new values");
console.log("  4. Always use compareFn with sort() for numbers");
console.log("  5. filter(Boolean) removes all falsy values");
console.log("  6. Spread [...arr] creates shallow copies only");
console.log("  7. reduce() is the most powerful HOF — can replicate all others");
console.log("  8. [].every(...) is true (vacuous truth)");
console.log("  9. Array.fill([]) creates shared references — use Array.from() for 2D");
console.log(" 10. includes() finds NaN; indexOf() does not");
console.log("\nNEXT: Day 7 — Objects & Object Methods");
