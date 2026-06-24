// ============================================================
// DAY 13 — ES6+ MODERN JAVASCRIPT FEATURES
// JavaScript + Playwright Training
// ============================================================
// HOW TO RUN:
//   node Day13_ES6Plus/ES6_Modern_JavaScript_Features.js
//
// This file uses CommonJS (require/module.exports).
// ES Module syntax (import/export) is shown in comments.
// To run ES Modules: rename to .mjs or set "type":"module"
// in package.json, then use import/export directly.
// ============================================================

"use strict";

console.log("\n════════════════════════════════════════════════");
console.log("  DAY 13 — ES6+ MODERN JAVASCRIPT FEATURES      ");
console.log("════════════════════════════════════════════════");

// ════════════════════════════════════════════════════════════
// SECTION 1 — let & const (Deep Scope Understanding)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  3 ways to declare variables — with very different      │
  │  scoping, hoisting, and mutability rules.               │
  │                                                         │
  │  var   → function-scoped, hoisted (initialized as       │
  │          undefined), can re-declare, can reassign       │
  │  let   → block-scoped, TDZ, cannot re-declare,          │
  │          can reassign                                   │
  │  const → block-scoped, TDZ, cannot re-declare,          │
  │          cannot reassign (but object contents mutable)  │
  └─────────────────────────────────────────────────────────┘

  SCOPE COMPARISON:
  ──────────────────
  var:   function scope — visible anywhere in the function
  let:   block scope    — visible only inside { }
  const: block scope    — visible only inside { }

  HOISTING COMPARISON:
  ─────────────────────
  var:   hoisted AND initialized to undefined
         → accessing before declaration = undefined (no error)
  let:   hoisted BUT NOT initialized (Temporal Dead Zone — TDZ)
         → accessing before declaration = ReferenceError
  const: hoisted BUT NOT initialized (TDZ)
         → accessing before declaration = ReferenceError

  TEMPORAL DEAD ZONE (TDZ):
  ──────────────────────────
  The period between the start of a block and the let/const
  declaration line is the TDZ. The variable EXISTS (hoisted)
  but is UNINITIALIZED — any access throws ReferenceError.

  {
    // ← TDZ starts here for 'x'
    console.log(x); // ReferenceError!
    let x = 5;      // ← TDZ ends, x = 5
  }

  const MUTATION TRAP:
  ─────────────────────
  const means the BINDING (variable reference) cannot change.
  The VALUE it points to CAN change if it's an object/array!
  const arr = [1, 2, 3];
  arr.push(4);       // ✅ allowed — mutating the array
  arr = [1, 2, 3, 4]; // ❌ TypeError — reassigning the binding

  WHY USE const BY DEFAULT?
  ──────────────────────────
  • Communicates intent: "this reference won't be reassigned"
  • Helps catch bugs from accidental reassignment
  • Rule: use const by default, let only when you need to reassign
*/

console.log("\n── Section 1: let & const Deep Scope ──");

// var — function scoped, hoisted
function varScope() {
  console.log("  var before decl:", typeof x); // 'undefined' (not error)
  var x = 10;
  if (true) {
    var x = 20;  // SAME x — re-declares within function scope
    console.log("  var inside if:", x); // 20
  }
  console.log("  var after if:  ", x); // 20 — leaked out of block!
}
varScope();

// let — block scoped
function letScope() {
  let y = 10;
  if (true) {
    let y = 20;  // DIFFERENT y — new block scope
    console.log("  let inside if:", y); // 20
  }
  console.log("  let after if:  ", y); // 10 — NOT affected by inner block
}
letScope();

// TDZ demonstration
function tdz() {
  try {
    console.log(z); // ReferenceError — TDZ
  } catch (e) {
    console.log("  TDZ error:", e.constructor.name, "-", e.message);
  }
  let z = 5;
  console.log("  After let z:", z);
}
tdz();

// var in for-loop (classic bug)
console.log("  var in for-loop (classic closure bug):");
const varFns = [];
for (var i = 0; i < 3; i++) {
  varFns.push(() => i); // all capture the SAME i
}
console.log("  var fns:", varFns.map(f => f())); // [3, 3, 3] ← bug!

// let in for-loop (fix)
const letFns = [];
for (let j = 0; j < 3; j++) {
  letFns.push(() => j); // each iteration has its OWN j
}
console.log("  let fns:", letFns.map(f => f())); // [0, 1, 2] ← correct

// const — binding immutable, object mutable
const config = { env: "dev", port: 3000 };
config.port = 4000;     // ✅ OK — mutating object property
config.debug = true;    // ✅ OK — adding property
// config = {};         // ❌ TypeError — reassigning binding
console.log("  const object (mutated):", config);

const arr = [1, 2, 3];
arr.push(4);           // ✅ OK
arr[0] = 99;           // ✅ OK
// arr = [];            // ❌ TypeError
console.log("  const array (mutated):", arr);

// True immutability needs Object.freeze()
const frozen = Object.freeze({ x: 1, y: 2 });
frozen.x = 99;         // silently ignored in non-strict, error in strict
frozen.z = 5;          // silently ignored
console.log("  Object.freeze:", frozen); // { x:1, y:2 } — unchanged

// ════════════════════════════════════════════════════════════
// SECTION 2 — TEMPLATE LITERALS
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  Template literals use backticks (`) instead of         │
  │  quotes. They support:                                  │
  │  • Interpolation:  ${expression}                        │
  │  • Multi-line strings (real newlines)                   │
  │  • Tagged templates (advanced)                          │
  │  • Nested template literals                             │
  └─────────────────────────────────────────────────────────┘

  TAGGED TEMPLATES:
  ──────────────────
  A tag function is called with the template parts and values:
    tag`Hello ${name}, you are ${age} years old`
    → tag(['Hello ', ', you are ', ' years old'], name, age)

  The tag function can transform the output any way it wants.
  Used in: styled-components, SQL query builders, i18n, XSS prevention.

  RAW STRINGS:
  ─────────────
  String.raw`Line1\nLine2` → 'Line1\\nLine2' (escapes not processed)
  Available inside tag functions as strings.raw
*/

console.log("\n── Section 2: Template Literals ──");

const name = "Animesh";
const role = "trainer";
const score = 98.5;

// Basic interpolation — any expression works
console.log(`  Hello, ${name}! Role: ${role.toUpperCase()}`);
console.log(`  Score: ${score} | Grade: ${score >= 90 ? "A" : "B"}`);
console.log(`  2 + 2 = ${2 + 2} | PI ≈ ${Math.PI.toFixed(4)}`);

// Multi-line string
const multiLine = `Line 1
Line 2
Line 3`;
console.log("  Multi-line:\n" + multiLine.split("\n").map(l => "   " + l).join("\n"));

// Nested template literal
const items = ["Laptop", "Mouse"];
const html = `
  <ul>
    ${items.map((item, i) => `<li>${i + 1}. ${item}</li>`).join("\n    ")}
  </ul>`.trim();
console.log("  Nested template:\n  ", html.replace(/\n/g, "\n  "));

// Tagged template — custom transformation
function highlight(strings, ...values) {
  // strings = array of string pieces, values = interpolated expressions
  return strings.reduce((result, str, i) => {
    const value = values[i - 1];
    return result + `[${value}]` + str;
  });
}
const item = "Laptop";
const price = 999;
console.log("  Tagged:", highlight`Buy ${item} for $${price} today!`);

// SQL-safe tagged template (prevents injection)
function sql(strings, ...values) {
  const query = strings.join("?");
  return { query, params: values };
}
const userId = 42;
const status = "active";
const query = sql`SELECT * FROM users WHERE id = ${userId} AND status = ${status}`;
console.log("  SQL safe:", query);

// String.raw — no escape processing
console.log("  String.raw:", String.raw`C:\Users\${name}\docs`);

// ════════════════════════════════════════════════════════════
// SECTION 3 — ARROW FUNCTIONS (Edge Cases with 'this')
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  Arrow functions differ from regular functions in       │
  │  FOUR critical ways:                                    │
  │  1. No 'this' binding — inherits from outer lexical scope│
  │  2. No 'arguments' object                               │
  │  3. Cannot be used as constructor (no 'new')            │
  │  4. No 'prototype' property                             │
  └─────────────────────────────────────────────────────────┘

  THE 'this' PROBLEM:
  ────────────────────
  Regular function 'this' is determined at CALL TIME (dynamic).
  Arrow function 'this' is determined at DEFINITION TIME (lexical).

  WHEN TO USE ARROW FUNCTIONS:
  ─────────────────────────────
  ✅ Callbacks, array methods (map/filter/reduce)
  ✅ Promise chains, async callbacks
  ✅ Short utility functions
  ✅ When you want to preserve outer 'this'

  WHEN NOT TO USE ARROW FUNCTIONS:
  ──────────────────────────────────
  ❌ Object methods that use 'this'
  ❌ Event handler methods in classes (if you need dynamic 'this')
  ❌ Constructor functions (use class or function)
  ❌ Functions that use 'arguments' object
  ❌ Generator functions (cannot use function* as arrow)
  ❌ Object prototype methods
*/

console.log("\n── Section 3: Arrow Functions & 'this' ──");

// SYNTAX variations
const add = (a, b) => a + b;          // concise body (implicit return)
const double = n => n * 2;             // single param, no parens needed
const greet = () => "Hello!";          // no params — parens required
const makeObj = n => ({ value: n });   // returning object literal needs ()
const multiStep = (a, b) => {          // block body
  const sum = a + b;
  return sum * 2;
};

console.log("  add(3,4):", add(3, 4));
console.log("  double(5):", double(5));
console.log("  makeObj(7):", makeObj(7));
console.log("  multiStep:", multiStep(3, 4));

// 'this' in regular function — dynamic (changes at call time)
const timer = {
  name: "GameTimer",
  count: 0,
  start_WRONG: function () {
    setTimeout(function () {
      this.count++; // 'this' is global/undefined here — NOT the timer object
      // console.log(this.count); // NaN or error
    }, 0);
  },
  start_FIXED_arrow: function () {
    setTimeout(() => {
      this.count++; // Arrow inherits 'this' from start_FIXED_arrow's context
      console.log(`  ${this.name} count: ${this.count}`); // works!
    }, 0);
  },
};
timer.start_FIXED_arrow();

// 'this' in class — arrow method vs regular method
class Counter {
  constructor() {
    this.value = 0;
    // Binding in constructor (old way):
    // this.increment = this.increment.bind(this);
  }
  increment() {
    this.value++; // 'this' depends on how increment() is called
    return this.value;
  }
  // Arrow class field — always bound to instance
  decrement = () => {
    this.value--;
    return this.value;
  };
}

const c = new Counter();
console.log("  counter increment:", c.increment()); // 1
const dec = c.decrement; // detach from object
console.log("  detached decrement:", dec()); // 0 — arrow still has correct 'this'
try {
  const inc = c.increment;
  inc(); // 'this' is undefined in strict mode
} catch (e) {
  console.log("  detached regular fn error:", e.message);
}

// Arrow has no 'arguments' object
function regular() {
  console.log("  regular arguments:", Array.from(arguments));
}
const arrow = (...args) => {
  // arguments would throw ReferenceError — use rest params instead
  console.log("  arrow rest params:", args);
};
regular(1, 2, 3);
arrow(1, 2, 3);

// Arrow cannot be 'new'd
const Foo = () => {};
try {
  new Foo();
} catch (e) {
  console.log("  arrow new error:", e.message);
}

// 'this' gotcha — object literal method with arrow
const obj = {
  name: "Obj",
  // ❌ WRONG — arrow in object literal has no own 'this', gets global/undefined
  greetWrong: () => `Hi from ${obj.name}`, // must reference obj directly
  // ✅ CORRECT — regular method
  greetRight() { return `Hi from ${this.name}`; },
};
console.log("  obj arrow (workaround):", obj.greetWrong());
console.log("  obj method:", obj.greetRight());

// ════════════════════════════════════════════════════════════
// SECTION 4 — DESTRUCTURING (Advanced Patterns)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  Destructuring unpacks values from arrays/objects       │
  │  into individual variables.                             │
  │                                                         │
  │  Array: const [a, b] = [1, 2]                          │
  │  Object: const { x, y } = { x: 1, y: 2 }              │
  └─────────────────────────────────────────────────────────┘

  ARRAY DESTRUCTURING FEATURES:
  ───────────────────────────────
  const [a, b]         = arr          // basic
  const [a, , c]       = arr          // skip elements
  const [a, ...rest]   = arr          // rest element
  const [a = 10]       = []           // default value
  [a, b] = [b, a]                     // swap variables
  const [[a, b], c]    = [[1,2], 3]   // nested

  OBJECT DESTRUCTURING FEATURES:
  ────────────────────────────────
  const { x }          = obj          // basic
  const { x: myX }     = obj          // rename
  const { x = 10 }     = {}           // default
  const { x: myX = 5 } = {}           // rename + default
  const { a, ...rest } = obj          // rest
  const { a: { b } }   = nested       // nested
  function fn({ x, y }) {}            // in parameters (practice requirement)
*/

console.log("\n── Section 4: Destructuring ──");

// ── Array Destructuring ──
const [first, second, ...remaining] = [10, 20, 30, 40, 50];
console.log("  array basic:   ", first, second);
console.log("  array rest:    ", remaining);

// Skip elements
const [, , third] = [1, 2, 3, 4];
console.log("  array skip:    ", third); // 3

// Default values
const [x = 100, y = 200, z = 300] = [1, 2];
console.log("  array defaults:", x, y, z); // 1 2 300

// Swap variables
let p = "Apple", q = "Banana";
[p, q] = [q, p];
console.log("  swap:", p, q); // Banana Apple

// Nested array
const matrix = [[1, 2], [3, 4]];
const [[r1c1, r1c2], [r2c1]] = matrix;
console.log("  nested array:", r1c1, r1c2, r2c1);

// From function return
function getCoords() { return [40.7128, -74.0060]; }
const [lat, lng] = getCoords();
console.log("  from function:", lat, lng);

// ── Object Destructuring ──
const user = { id: 1, name: "Alice", age: 30, city: "NYC", role: "admin" };

// Basic
const { id, name: userName } = user;         // rename 'name' → 'userName'
console.log("  obj basic:    ", id, userName);

// Default values + rename
const { score: userScore = 0, status = "active" } = user; // score not in user → default
console.log("  obj defaults: ", userScore, status);

// Rest
const { id: _id, name: _name, ...userRest } = user;
console.log("  obj rest:     ", userRest);

// Nested object
const config2 = { db: { host: "localhost", port: 5432 }, cache: { ttl: 60 } };
const { db: { host, port }, cache: { ttl } } = config2;
console.log("  nested obj:   ", host, port, ttl);

// ── Practice: Destructuring in function parameters ──
// BEFORE (verbose)
function displayUserOld(user) {
  console.log(`  old: ${user.name} (${user.role}) age ${user.age}`);
}
// AFTER (destructured params)
function displayUser({ name, role, age, city = "Unknown" }) {
  console.log(`  new: ${name} (${role}) age ${age}, city: ${city}`);
}
displayUser(user);
displayUser({ name: "Bob", role: "tester", age: 25 });

// Function with array + object destructuring
function processOrder({ id, items: [first_item, ...otherItems], meta: { total, currency = "USD" } }) {
  console.log(`  order #${id}: first="${first_item}", others=${otherItems.length}, total=${total} ${currency}`);
}
processOrder({
  id: 99,
  items: ["Laptop", "Mouse", "Keyboard"],
  meta: { total: 1299 },
});

// API response destructuring (real-world)
const apiResponse = {
  data: { users: [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }] },
  meta: { total: 2, page: 1 },
  status: 200,
};
const { data: { users: [firstUser, secondUser] }, meta: { total }, status: httpStatus } = apiResponse;
console.log(`  API: ${firstUser.name}, ${secondUser.name} | total: ${total} | status: ${httpStatus}`);

// Mixed array + object destructuring
const records = [
  { id: 1, values: [10, 20, 30] },
  { id: 2, values: [40, 50, 60] },
];
const [{ id: firstId, values: [v1, v2] }, { values: [,, v6] }] = records;
console.log("  mixed:", firstId, v1, v2, v6);

// ════════════════════════════════════════════════════════════
// SECTION 5 — SPREAD & REST OPERATORS (Advanced)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  Both use '...' but in opposite directions:             │
  │                                                         │
  │  SPREAD  — expands an iterable INTO individual items    │
  │            Used in: function calls, array/object literals│
  │                                                         │
  │  REST     — collects multiple items INTO an array/object │
  │            Used in: function parameters, destructuring   │
  └─────────────────────────────────────────────────────────┘

  SPREAD uses:
  ─────────────
  Math.max(...nums)              // function call
  [...arr1, ...arr2]             // array concat
  [...arr]                       // array clone (shallow)
  [...'hello']                   // string to array: ['h','e','l','l','o']
  [...set]                       // Set/Map to array
  { ...obj1, ...obj2 }           // object merge
  { ...obj }                     // object clone (shallow)
  { ...defaults, ...overrides }  // object with overrides

  REST uses:
  ───────────
  function f(...args) {}         // rest params — must be LAST
  const [first, ...rest] = arr   // array destructuring rest
  const { a, ...rest } = obj     // object destructuring rest

  SPREAD vs OBJECT.ASSIGN:
  ─────────────────────────
  { ...a, ...b } ≡ Object.assign({}, a, b)
  Both are SHALLOW copies — nested objects are still references.

  ORDER MATTERS with spread:
  ───────────────────────────
  { ...defaults, color: "red" }   // 'color' OVERRIDES defaults
  { color: "red", ...defaults }   // defaults OVERRIDE 'color'
*/

console.log("\n── Section 5: Spread & Rest ──");

// ── SPREAD ──
// Array spread
const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const combined = [...nums1, 10, ...nums2, 20]; // insert values anywhere
console.log("  arr spread:   ", combined);

// Clone array (shallow)
const original = [1, [2, 3], 4];
const clone = [...original];
clone[0] = 99;
clone[1][0] = 99; // nested still shared!
console.log("  arr clone:    ", clone, "| original[1]:", original[1]); // nested changed

// Spread into function call
console.log("  Math.max:     ", Math.max(...nums1, ...nums2));
function sum3(a, b, c) { return a + b + c; }
const args = [10, 20, 30];
console.log("  spread call:  ", sum3(...args));

// String to array
console.log("  string spread:", [...'hello']);
console.log("  unique chars: ", [...new Set('banana')]);

// Object spread
const defaults = { theme: "light", lang: "en", debug: false };
const userPrefs = { theme: "dark", fontSize: 16 };
const merged = { ...defaults, ...userPrefs }; // userPrefs overrides defaults
console.log("  obj spread:   ", merged);

// Immutable update pattern (React/Redux style)
const state = { count: 0, user: "Alice", active: true };
const newState = { ...state, count: state.count + 1, active: false };
console.log("  immutable upd:", newState);
console.log("  original state:", state); // unchanged!

// ── REST ──
// Rest parameters
function logAll(first, second, ...rest) {
  console.log("  rest params:", first, second, "|", rest);
}
logAll(1, 2, 3, 4, 5);

// Rest in array destructuring
const [head, ...tail] = [10, 20, 30, 40];
console.log("  arr rest:    ", head, tail);

// Rest in object destructuring
const { name: uname, ...profile } = { name: "Alice", age: 30, role: "admin", city: "NYC" };
console.log("  obj rest:    ", uname, profile);

// Advanced: removing a property immutably
function removeKey(obj, key) {
  const { [key]: _, ...without } = obj; // computed property name in destructuring
  return without;
}
const withoutAge = removeKey({ id: 1, name: "Alice", age: 30 }, "age");
console.log("  remove key:  ", withoutAge);

// Converting arguments to array (old way vs spread)
function oldWay() { return Array.from(arguments); }
const newWay = (...args) => args;
console.log("  old args:", oldWay(1, 2, 3));
console.log("  new rest:", newWay(1, 2, 3));

// ════════════════════════════════════════════════════════════
// SECTION 6 — ES MODULES (Default & Named Exports/Imports)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  ES Modules (ESM): import/export keywords               │
  │  CommonJS (CJS):   require()/module.exports             │
  │                                                         │
  │  This file uses CJS. ESM is shown as comments below.    │
  │  To use ESM: .mjs extension OR "type":"module" in       │
  │  package.json.                                          │
  └─────────────────────────────────────────────────────────┘

  ══════════════════════════════════════════════════════════
  NAMED EXPORTS — export multiple values from one file
  ══════════════════════════════════════════════════════════
  // math.mjs
  export const PI = 3.14159;
  export function add(a, b) { return a + b; }
  export class Calculator { ... }

  // Importing named exports:
  import { PI, add, Calculator } from './math.mjs';
  import { add as sum } from './math.mjs';   // rename on import
  import * as Math from './math.mjs';         // import all as namespace

  ══════════════════════════════════════════════════════════
  DEFAULT EXPORT — one default per file
  ══════════════════════════════════════════════════════════
  // logger.mjs
  export default function log(msg) { console.log(msg); }
  // OR
  export default class Logger { ... }

  // Importing default:
  import log from './logger.mjs';      // any name (no braces)
  import myLog from './logger.mjs';    // can rename freely

  ══════════════════════════════════════════════════════════
  COMBINING DEFAULT + NAMED
  ══════════════════════════════════════════════════════════
  // api.mjs
  export default class API { ... }
  export const BASE_URL = 'https://api.example.com';
  export function request(url) { ... }

  // Importing both:
  import API, { BASE_URL, request } from './api.mjs';

  ══════════════════════════════════════════════════════════
  RE-EXPORTING (barrel files)
  ══════════════════════════════════════════════════════════
  // index.mjs — aggregates multiple modules
  export { add, subtract } from './math.mjs';
  export { default as Logger } from './logger.mjs';
  export * from './utils.mjs';

  // Consumer only needs to import from one place:
  import { add, Logger } from './index.mjs';

  ══════════════════════════════════════════════════════════
  DYNAMIC IMPORT (lazy loading) — works in both ESM and CJS
  ══════════════════════════════════════════════════════════
  const module = await import('./heavy-module.mjs');
  module.doSomething();

  Benefits: code splitting, conditional loading, load on demand.

  ══════════════════════════════════════════════════════════
  ESM vs CommonJS KEY DIFFERENCES
  ══════════════════════════════════════════════════════════
  Feature         ESM (import/export)   CJS (require)
  ─────────────   ─────────────────── ──────────────────
  Syntax          import/export       require/module.exports
  Loading         Static (compile)    Dynamic (runtime)
  Tree-shaking    ✅ Yes              ❌ No
  Top-level await ✅ Yes              ❌ No (without flag)
  Circular dep    Handled             Can cause issues
  In Node.js      .mjs or "type"      Default (.js)
  In Browsers     <script type="module"> N/A
*/

console.log("\n── Section 6: ES Modules ──");

// CommonJS equivalent — simulates what ESM modules do:
// math module
const mathModule = (() => {
  const PI = 3.14159;
  function add(a, b)      { return a + b; }
  function subtract(a, b) { return a - b; }
  function multiply(a, b) { return a * b; }
  function divide(a, b) {
    if (b === 0) throw new Error("Division by zero");
    return a / b;
  }
  // ESM equivalent:
  // export { add, subtract, multiply, divide };
  // export const PI = 3.14159;
  return { PI, add, subtract, multiply, divide };
})();

// logger module (default export simulation)
const loggerModule = (() => {
  // ESM: export default class Logger { ... }
  class Logger {
    constructor(prefix) { this.prefix = prefix; }
    log(msg) { console.log(`  [${this.prefix}] ${msg}`); }
    error(msg) { console.log(`  [${this.prefix}:ERROR] ${msg}`); }
  }
  return Logger; // default export
})();

// Using the modules
const { PI, add: mathAdd, subtract } = mathModule;
console.log("  PI:", PI, "| add:", mathAdd(3, 4), "| sub:", subtract(10, 4));

const Logger = loggerModule;
const logger = new Logger("App");
logger.log("Module system working!");

// Dynamic import pattern (simulated)
async function loadModule(name) {
  // In real ESM: const mod = await import('./modules/' + name + '.mjs');
  const modules = {
    math:   mathModule,
    logger: { Logger: loggerModule },
  };
  return modules[name] || null;
}
loadModule("math").then(m => console.log("  dynamic import:", m.PI));

// ── Practice: Module structure for a real project ──
/*
  REAL ES MODULE PROJECT STRUCTURE:
  ─────────────────────────────────
  src/
  ├── utils/
  │   ├── math.mjs          → export const add, subtract, ...
  │   ├── string.mjs        → export function capitalize, trim, ...
  │   └── index.mjs         → export * from './math.mjs'; export * from './string.mjs';
  ├── services/
  │   ├── UserService.mjs   → export default class UserService { ... }
  │   └── ApiService.mjs    → export default class ApiService { ... }
  ├── config.mjs            → export const DB_URL, API_KEY, ...
  └── main.mjs              → import UserService from './services/UserService.mjs';
                               import { add } from './utils/index.mjs';
*/

// ════════════════════════════════════════════════════════════
// SECTION 7 — SYMBOL
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  Symbol is a primitive type (ES6). Every Symbol value   │
  │  is UNIQUE and immutable.                               │
  │                                                         │
  │  const s1 = Symbol('desc');                             │
  │  const s2 = Symbol('desc');                             │
  │  s1 === s2 → FALSE (always unique, even same description)│
  └─────────────────────────────────────────────────────────┘

  USE CASES:
  ───────────
  1. UNIQUE object keys — no accidental overwrite by other code
  2. Constants — guarantees no two constants are ever equal
  3. Well-known Symbols — customize built-in JS behavior
  4. Private-like properties (not truly private, but hidden from enumeration)

  SYMBOL FACTS:
  ─────────────
  • typeof Symbol() === 'symbol'
  • Symbols are NOT auto-converted to strings:
    'Hello ' + Symbol() → TypeError (must use String() or .toString() or .description)
  • Symbols are NOT enumerable in for...in, Object.keys()
  • But ARE included in Object.getOwnPropertySymbols()

  SYMBOL.FOR() — global registry:
  ─────────────────────────────────
  Symbol.for('key') creates OR reuses a symbol from global registry.
  Same 'key' → SAME symbol across files/modules.
  Symbol('key') always creates a NEW unique symbol.
  Symbol.for('key') === Symbol.for('key') → TRUE
  Symbol('key') === Symbol('key') → FALSE

  WELL-KNOWN SYMBOLS (customize JS internals):
  ──────────────────────────────────────────────
  Symbol.iterator      → make object iterable (for...of)
  Symbol.hasInstance   → customize instanceof
  Symbol.toPrimitive   → customize type coercion
  Symbol.toStringTag   → customize Object.prototype.toString
  Symbol.isConcatSpreadable → customize [].concat behavior
  Symbol.species       → override constructor in derived classes
*/

console.log("\n── Section 7: Symbol ──");

// Basic Symbol
const sym1 = Symbol("description");
const sym2 = Symbol("description");
console.log("  sym1 === sym2:", sym1 === sym2); // false — always unique
console.log("  typeof:       ", typeof sym1);
console.log("  description:  ", sym1.description);
console.log("  toString:     ", sym1.toString());

// Symbol as object key (unique, won't collide)
const ID     = Symbol("id");
const SECRET = Symbol("secret");

const user2 = {
  name: "Alice",
  [ID]: 12345,         // computed symbol key
  [SECRET]: "x7y9z",
};
console.log("  name:", user2.name, "| id:", user2[ID]);

// Symbols are hidden from enumeration
console.log("  Object.keys:      ", Object.keys(user2));          // ['name']
console.log("  for...in keys:    ", Object.getOwnPropertyNames(user2)); // ['name']
console.log("  Symbol keys:      ", Object.getOwnPropertySymbols(user2).map(s => s.description));
console.log("  All keys:         ", Reflect.ownKeys(user2));      // name + symbols

// Symbol.for() — global registry (shared across modules)
const s1 = Symbol.for("shared.key");
const s2 = Symbol.for("shared.key");
console.log("  Symbol.for same:", s1 === s2); // true
console.log("  Symbol.keyFor:  ", Symbol.keyFor(s1)); // 'shared.key'
console.log("  Local sym key:  ", Symbol.keyFor(Symbol("local"))); // undefined

// Symbol as enum-like constants
const Direction = Object.freeze({
  UP:    Symbol("UP"),
  DOWN:  Symbol("DOWN"),
  LEFT:  Symbol("LEFT"),
  RIGHT: Symbol("RIGHT"),
});
function move(dir) {
  if (dir === Direction.UP)    return "Moving up";
  if (dir === Direction.DOWN)  return "Moving down";
  if (dir === Direction.LEFT)  return "Moving left";
  if (dir === Direction.RIGHT) return "Moving right";
  return "Unknown direction";
}
console.log("  Symbol enum:", move(Direction.UP));
console.log("  No collision:", Direction.UP === Direction.DOWN); // false

// Well-known Symbol: Symbol.iterator — make object iterable
class Range {
  constructor(start, end) {
    this.start = start;
    this.end   = end;
  }
  [Symbol.iterator]() {          // implement the iterator protocol
    let current = this.start;
    const end   = this.end;
    return {
      next() {
        if (current <= end) {
          return { value: current++, done: false };
        }
        return { value: undefined, done: true };
      },
    };
  }
}

const range = new Range(1, 5);
console.log("  Range for...of:", [...range]);              // spread works too!
for (const n of range) process.stdout.write("  " + n + " ");
console.log("(end)");

// Symbol.toPrimitive — customize type coercion
class Temperature {
  constructor(celsius) { this.celsius = celsius; }
  [Symbol.toPrimitive](hint) {
    if (hint === "number") return this.celsius;
    if (hint === "string") return `${this.celsius}°C`;
    return this.celsius; // default
  }
}
const temp = new Temperature(100);
console.log("  toPrimitive number:", +temp);          // 100
console.log("  toPrimitive string:", `Temp: ${temp}`); // 'Temp: 100°C'
console.log("  toPrimitive add:   ", temp + 0);        // 100

// Symbol.hasInstance — customize instanceof
class EvenNumber {
  static [Symbol.hasInstance](num) {
    return Number.isInteger(num) && num % 2 === 0;
  }
}
console.log("  4 instanceof EvenNumber:", 4 instanceof EvenNumber);  // true
console.log("  5 instanceof EvenNumber:", 5 instanceof EvenNumber);  // false

// ════════════════════════════════════════════════════════════
// SECTION 8 — ITERATORS & GENERATORS (function*)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  ITERATOR PROTOCOL:                                     │
  │  Any object with a next() method that returns           │
  │  { value, done } is an iterator.                        │
  │                                                         │
  │  ITERABLE PROTOCOL:                                     │
  │  Any object with [Symbol.iterator]() that returns an    │
  │  iterator is iterable (usable in for...of, spread, etc.)│
  │                                                         │
  │  GENERATOR: A function that can pause and resume.       │
  │  Uses function* and yield.                              │
  └─────────────────────────────────────────────────────────┘

  GENERATOR BASICS:
  ──────────────────
  function* gen() {
    yield 1;   // pauses, returns { value: 1, done: false }
    yield 2;   // pauses, returns { value: 2, done: false }
    return 3;  // ends,   returns { value: 3, done: true }
    // next() after return → { value: undefined, done: true }
  }
  const g = gen();
  g.next(); // { value: 1, done: false }
  g.next(); // { value: 2, done: false }
  g.next(); // { value: 3, done: true }
  g.next(); // { value: undefined, done: true }

  GENERATOR FEATURES:
  ─────────────────────
  1. yield value       → pause and produce value
  2. yield* iterable   → delegate to another iterable
  3. g.next(input)     → send value INTO the generator
                         (becomes return value of yield expression)
  4. g.return(value)   → forcefully terminate generator
  5. g.throw(error)    → throw error inside generator (catchable)
  6. Generators ARE iterators — they have both next() AND [Symbol.iterator]()

  USE CASES:
  ───────────
  • Lazy sequences (infinite without memory issues)
  • Pagination / cursor-based data fetching
  • State machines
  • Async coordination (before async/await existed)
  • Custom iterables
*/

console.log("\n── Section 8: Iterators & Generators ──");

// Manual iterator (implements protocol without generator)
function makeCounterIterator(start, end) {
  let current = start;
  return {
    next() {
      if (current <= end)
        return { value: current++, done: false };
      return { value: undefined, done: true };
    },
    [Symbol.iterator]() { return this; } // make it iterable too
  };
}
const counter = makeCounterIterator(1, 4);
console.log("  manual iterator:", counter.next(), counter.next(), counter.next());
console.log("  spread iterator:", [...makeCounterIterator(1, 5)]);

// Basic generator
function* simpleGen() {
  console.log("  gen: before first yield");
  yield 10;
  console.log("  gen: between yields");
  yield 20;
  console.log("  gen: before return");
  return 30;
}
const gen = simpleGen();
console.log("  g.next():", gen.next()); // starts execution
console.log("  g.next():", gen.next());
console.log("  g.next():", gen.next()); // done: true, value: 30
console.log("  g.next():", gen.next()); // done: true, value: undefined

// Generator is also iterable (for...of)
function* colors() { yield "red"; yield "green"; yield "blue"; }
console.log("  gen for...of:", [...colors()]);
for (const color of colors()) process.stdout.write("  " + color + " ");
console.log("");

// ── Practice: Generator for Pagination ──
function* paginate(data, pageSize) {
  for (let i = 0; i < data.length; i += pageSize) {
    const page     = Math.floor(i / pageSize) + 1;
    const items    = data.slice(i, i + pageSize);
    const hasMore  = i + pageSize < data.length;
    yield { page, items, hasMore, total: data.length };
  }
}

const allUsers = Array.from({ length: 13 }, (_, i) => `User_${i + 1}`);
const pages = paginate(allUsers, 5);

console.log("\n  Pagination generator:");
for (const p of paginate(allUsers, 5)) {
  console.log(`  Page ${p.page}: [${p.items.join(", ")}] | hasMore: ${p.hasMore}`);
}

// Sending values INTO generator with next(value)
function* dialog() {
  const name = yield "What is your name?";
  const city = yield `Hello ${name}! What city?`;
  return `${name} from ${city}, nice to meet you!`;
}
const chat = dialog();
console.log("\n  Generator dialog:");
console.log(" ", chat.next().value);             // "What is your name?"
console.log(" ", chat.next("Animesh").value);    // "Hello Animesh! What city?"
console.log(" ", chat.next("Hyderabad").value);  // "Animesh from Hyderabad, nice to meet you!"

// yield* — delegate to another iterable
function* concat(...iterables) {
  for (const it of iterables) {
    yield* it; // delegate to each iterable
  }
}
console.log("  yield*:", [...concat([1, 2], [3, 4], [5])]);

// Infinite generator — lazy, no memory issues
function* naturals(start = 1) {
  while (true) yield start++;
}
function take(n, iterable) {
  const result = [];
  for (const val of iterable) {
    result.push(val);
    if (result.length >= n) break; // MUST break, otherwise infinite!
  }
  return result;
}
console.log("  infinite take(5):", take(5, naturals()));
console.log("  evens take(5):   ", take(5, (function* () {
  for (let n = 0; ; n += 2) yield n;
})()));

// Generator as state machine
function* trafficLight() {
  while (true) {
    yield "🔴 RED — Stop";
    yield "🟡 YELLOW — Caution";
    yield "🟢 GREEN — Go";
  }
}
const light = trafficLight();
console.log("  traffic:", light.next().value);
console.log("  traffic:", light.next().value);
console.log("  traffic:", light.next().value);
console.log("  traffic:", light.next().value); // back to RED

// Async Generator (for async data streams)
async function* asyncPaginate(fetchFn, totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    const data = await new Promise(r => setTimeout(() => r({ page, items: [`item_p${page}`] }), 50));
    yield data;
  }
}
(async () => {
  const pages2 = [];
  for await (const p of asyncPaginate(null, 3)) {
    pages2.push(`p${p.page}:${p.items[0]}`);
  }
  console.log("  async gen:", pages2.join(", "));
})();

// ════════════════════════════════════════════════════════════
// SECTION 9 — WeakMap & WeakSet
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  WeakMap  — Map where keys are WEAKLY held objects      │
  │  WeakSet  — Set that WEAKLY holds objects               │
  │                                                         │
  │  "Weakly held" = if the key/value has NO other          │
  │  references, it can be GARBAGE COLLECTED.               │
  └─────────────────────────────────────────────────────────┘

  WeakMap vs Map:
  ────────────────
  Map                        WeakMap
  ─────────────────────────  ──────────────────────────────
  Any value as key           Objects ONLY as keys (no primitives)
  Prevents GC of keys        Keys can be garbage collected
  Iterable (for...of)        NOT iterable (no .entries/.keys/.values)
  .size property             No .size property
  Use for general purpose    Use for private data, caches

  WeakSet vs Set:
  ────────────────
  Set                        WeakSet
  ─────────────────────────  ──────────────────────────────
  Any value                  Objects ONLY
  Prevents GC                Objects can be GC'd
  Iterable                   NOT iterable
  .size property             No .size

  WeakMap API:   .set(obj, val), .get(obj), .has(obj), .delete(obj)
  WeakSet API:   .add(obj), .has(obj), .delete(obj)

  USE CASES:
  ───────────
  WeakMap:
  1. Private data for class instances (before #privateFields)
  2. Caching computed results per object (object disappears → cache clears)
  3. Tracking metadata about DOM elements (element removed → data auto-cleaned)
  4. Memoization cache keyed on object argument

  WeakSet:
  1. Track "visited" objects in a traversal
  2. Mark objects that need special treatment
  3. Detect circular references
  4. Track active objects without preventing GC
*/

console.log("\n── Section 9: WeakMap & WeakSet ──");

// WeakMap — private data pattern
const _private = new WeakMap(); // outside class — truly private

class BankAccount {
  constructor(owner, balance) {
    this.owner = owner;
    _private.set(this, { balance, transactions: [] }); // private data
  }
  deposit(amount) {
    const data = _private.get(this);
    data.balance += amount;
    data.transactions.push({ type: "deposit", amount, date: new Date().toISOString().slice(0,10) });
    return this;
  }
  withdraw(amount) {
    const data = _private.get(this);
    if (amount > data.balance) throw new Error("Insufficient funds");
    data.balance -= amount;
    data.transactions.push({ type: "withdraw", amount });
    return this;
  }
  get balance() { return _private.get(this).balance; }
  get history() { return [..._private.get(this).transactions]; }
}

const account = new BankAccount("Alice", 1000);
account.deposit(500).withdraw(200);
console.log("  balance:", account.balance);          // 1300
console.log("  history:", account.history.length, "transactions");
console.log("  private via WeakMap, not on instance:", account._private); // undefined

// WeakMap as cache (auto-cleans when object is GC'd)
const computedCache = new WeakMap();
function expensiveCompute(obj) {
  if (computedCache.has(obj)) {
    return computedCache.get(obj); // cached
  }
  const result = { sum: Object.values(obj).reduce((a, b) => a + b, 0) };
  computedCache.set(obj, result);
  return result;
}
const data1 = { a: 1, b: 2, c: 3 };
console.log("  cache 1st call:", expensiveCompute(data1));
console.log("  cache 2nd call:", expensiveCompute(data1)); // from cache

// WeakSet — track visited objects (circular reference detection)
function deepClone(obj, seen = new WeakSet()) {
  if (obj === null || typeof obj !== "object") return obj;
  if (seen.has(obj)) return "[Circular]"; // detect circular ref
  seen.add(obj);
  if (Array.isArray(obj)) return obj.map(item => deepClone(item, seen));
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, deepClone(v, seen)])
  );
}

const circular = { a: 1, b: { c: 2 } };
circular.b.self = circular; // circular reference!
const cloned = deepClone(circular);
console.log("  deep clone circular:", JSON.stringify(cloned));

// WeakSet — mark processed items
const processed = new WeakSet();
function process_item(item) {
  if (processed.has(item)) { return "already processed"; }
  processed.add(item);
  return "processed: " + item.name;
}
const task1 = { name: "task1" };
console.log("  WeakSet:", process_item(task1));
console.log("  WeakSet:", process_item(task1)); // already processed

// ════════════════════════════════════════════════════════════
// SECTION 10 — PROXY & REFLECT
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  PROXY wraps an object and INTERCEPTS operations on it. │
  │  REFLECT provides methods to perform the intercepted    │
  │  operations in their default way.                       │
  │                                                         │
  │  const proxy = new Proxy(target, handler);              │
  │  handler = object with TRAPS (intercept methods)        │
  └─────────────────────────────────────────────────────────┘

  COMMON PROXY TRAPS:
  ─────────────────────
  get(target, prop, receiver)      → intercept property READ
  set(target, prop, value, receiver) → intercept property WRITE
  has(target, prop)                → intercept 'in' operator
  deleteProperty(target, prop)     → intercept 'delete'
  apply(target, thisArg, args)     → intercept function CALL
  construct(target, args)          → intercept 'new'
  ownKeys(target)                  → intercept Object.keys(), etc.
  getPrototypeOf(target)           → intercept Object.getPrototypeOf()

  REFLECT API:
  ─────────────
  Reflect has the same methods as Proxy traps.
  Inside a trap, use Reflect.xxx() to perform the default behavior.
  Reflect.get(target, prop, receiver)  // default get
  Reflect.set(target, prop, value)     // default set
  Reflect.has(target, prop)            // default has
  Reflect.ownKeys(target)              // default ownKeys
  Reflect.apply(fn, thisArg, args)     // call function

  USE CASES:
  ───────────
  1. Validation / Input sanitization (intercept set)
  2. Logging / debugging (intercept get/set)
  3. Readonly objects (block set)
  4. Default values (intercept get)
  5. Observable objects (for reactive frameworks — Vue 3 uses Proxy)
  6. Memoization caches
  7. API mock objects
*/

console.log("\n── Section 10: Proxy & Reflect ──");

// USE CASE 1: Validation proxy
function createValidatedUser(defaults = {}) {
  const validators = {
    name:  v => typeof v === "string" && v.length >= 2,
    age:   v => typeof v === "number" && v >= 0 && v <= 150,
    email: v => typeof v === "string" && v.includes("@"),
  };
  return new Proxy({ ...defaults }, {
    set(target, prop, value) {
      if (prop in validators && !validators[prop](value)) {
        throw new TypeError(`Invalid value for '${prop}': ${JSON.stringify(value)}`);
      }
      return Reflect.set(target, prop, value); // default behavior
    },
  });
}
const validUser = createValidatedUser({ name: "Alice", age: 25, email: "a@b.com" });
validUser.name = "Bob";    // ✅
validUser.age  = 30;       // ✅
console.log("  proxy valid:", validUser.name, validUser.age);
try {
  validUser.age = -5;      // ❌ validation fails
} catch (e) {
  console.log("  proxy validation:", e.message);
}
try {
  validUser.email = "bad"; // ❌ no @
} catch (e) {
  console.log("  proxy email:     ", e.message);
}

// USE CASE 2: Default values (no undefined)
function withDefaults(target, defaults) {
  return new Proxy(target, {
    get(obj, prop) {
      return Reflect.has(obj, prop) ? Reflect.get(obj, prop) : defaults[prop];
    },
  });
}
const settings = withDefaults(
  { theme: "dark" },
  { theme: "light", lang: "en", fontSize: 16, debug: false }
);
console.log("  defaults get theme:", settings.theme);    // "dark" (from object)
console.log("  defaults get lang: ", settings.lang);     // "en" (from defaults)
console.log("  defaults get debug:", settings.debug);    // false (from defaults)

// USE CASE 3: Readonly object
function readonly(target) {
  return new Proxy(target, {
    set(obj, prop, value) {
      throw new TypeError(`Cannot assign to readonly property '${prop}'`);
    },
    deleteProperty(obj, prop) {
      throw new TypeError(`Cannot delete readonly property '${prop}'`);
    },
  });
}
const frozenConfig = readonly({ API_URL: "https://api.example.com", VERSION: "1.0" });
console.log("  readonly read:", frozenConfig.API_URL);
try { frozenConfig.VERSION = "2.0"; } catch (e) { console.log("  readonly set:", e.message); }
try { delete frozenConfig.API_URL; } catch (e) { console.log("  readonly del:", e.message); }

// USE CASE 4: Logging/debugging proxy
function createLoggedObject(target, name = "obj") {
  return new Proxy(target, {
    get(obj, prop) {
      const val = Reflect.get(obj, prop);
      console.log(`  [LOG] ${name}.${String(prop)} → ${JSON.stringify(val)}`);
      return val;
    },
    set(obj, prop, value) {
      console.log(`  [LOG] ${name}.${String(prop)} = ${JSON.stringify(value)}`);
      return Reflect.set(obj, prop, value);
    },
  });
}
const logged = createLoggedObject({ x: 1, y: 2 }, "point");
logged.x;           // triggers get log
logged.x = 99;      // triggers set log

// USE CASE 5: function proxy (intercept calls)
function traceable(fn) {
  return new Proxy(fn, {
    apply(target, thisArg, args) {
      console.log(`  [TRACE] ${target.name}(${args.join(", ")})`);
      const result = Reflect.apply(target, thisArg, args);
      console.log(`  [TRACE] → ${result}`);
      return result;
    },
  });
}
const tracedAdd = traceable(function add(a, b) { return a + b; });
tracedAdd(3, 4);

// Reflect standalone (mirrors Object methods but more consistent)
const obj2 = { a: 1, b: 2 };
console.log("  Reflect.has:     ", Reflect.has(obj2, "a"));           // true
console.log("  Reflect.ownKeys: ", Reflect.ownKeys(obj2));            // ['a', 'b']
Reflect.set(obj2, "c", 3);
console.log("  Reflect.get:     ", Reflect.get(obj2, "c"));           // 3
Reflect.deleteProperty(obj2, "a");
console.log("  after delete:    ", obj2);                              // { b:2, c:3 }

// ════════════════════════════════════════════════════════════
// SECTION 11 — NULLISH COALESCING (??) & OPTIONAL CHAINING (?.)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  NULLISH COALESCING (??)  [ES2020]                      │
  │  Returns RIGHT side only if LEFT is null or undefined.  │
  │                                                         │
  │  OPTIONAL CHAINING (?.)  [ES2020]                       │
  │  Short-circuits to undefined if left side is null/undef.│
  └─────────────────────────────────────────────────────────┘

  ?? vs ||:
  ──────────
  ||  returns right side if left is ANY FALSY value:
      (false, 0, '', null, undefined, NaN)
  ??  returns right side ONLY if left is null or undefined
      0 ?? 10   → 0   (0 is NOT nullish)
      0 || 10   → 10  (0 IS falsy)
      '' ?? 'x' → ''  ('' is NOT nullish)
      '' || 'x' → 'x' ('' IS falsy)
      ← Important when 0 or '' are valid values!

  OPTIONAL CHAINING FORMS:
  ─────────────────────────
  obj?.prop           → property access
  obj?.['prop']       → bracket access
  obj?.method()       → method call
  arr?.[0]            → array element
  fn?.()              → function call (only if fn is not null/undefined)

  All return undefined (not throw) if left side is null/undefined.

  COMBINING ?? and ?.:
  ─────────────────────
  user?.address?.city ?? "Unknown"
  → if user is null: undefined
  → if user.address is null: undefined
  → if city is null/undefined: "Unknown"
  → otherwise: actual city value

  NULLISH ASSIGNMENT (??=) [ES2021]:
  ────────────────────────────────────
  x ??= defaultValue  ≡  x = x ?? defaultValue
  Only assigns if x is null or undefined.

  LOGICAL OR ASSIGNMENT (||=) and AND ASSIGNMENT (&&=):
  ───────────────────────────────────────────────────────
  x ||= val  → assigns if x is falsy
  x &&= val  → assigns if x is truthy
*/

console.log("\n── Section 11: Nullish Coalescing & Optional Chaining ──");

// ?? vs || — key difference
const a = 0, b = "", c = false, d = null, e = undefined;

console.log("  0  ?? 'def':", a ?? "default");   // 0   — 0 is not nullish
console.log("  0  || 'def':", a || "default");   // "default" — 0 is falsy
console.log("  '' ?? 'def':", b ?? "default");   // ""  — '' is not nullish
console.log("  '' || 'def':", b || "default");   // "default" — '' is falsy
console.log("  null ?? 'd':", d ?? "default");   // "default" — null IS nullish
console.log("  undefined??:", e ?? "default");   // "default" — undefined IS nullish

// Real-world: user settings
function getPageSize(userConfig) {
  // ❌ WRONG with || — pageSize:0 would use default (0 is falsy)
  const wrongSize = userConfig.pageSize || 10;
  // ✅ CORRECT with ?? — 0 is valid page size
  const rightSize = userConfig.pageSize ?? 10;
  return { wrongSize, rightSize };
}
console.log("  pageSize=0:  ", getPageSize({ pageSize: 0 }));
console.log("  pageSize=undef:", getPageSize({}));

// Optional chaining
const users = [
  { id: 1, name: "Alice", address: { city: "NYC", zip: "10001" }, roles: ["admin"] },
  { id: 2, name: "Bob",   address: null,                           roles: [] },
  null,
];

users.forEach((u, i) => {
  const city  = u?.address?.city ?? "No city";
  const zip   = u?.address?.zip  ?? "No zip";
  const role  = u?.roles?.[0]    ?? "No role";
  console.log(`  user[${i}]: ${u?.name ?? "null"} | ${city} | ${role}`);
});

// Optional method call
class Formatter {
  format(val) { return `[${val}]`; }
}
const fmt1 = new Formatter();
const fmt2 = null;
console.log("  opt method call:", fmt1?.format("hello")); // "[hello]"
console.log("  null method:    ", fmt2?.format("hello")); // undefined — no error!

// Optional function call
const maybeFn = null;
const result = maybeFn?.("arg") ?? "fn not available";
console.log("  opt fn call:    ", result);

// Deep nested optional chaining
const response = {
  data: {
    users: [
      { profile: { avatar: { url: "https://example.com/avatar.jpg" } } }
    ]
  }
};
const avatarUrl = response?.data?.users?.[0]?.profile?.avatar?.url ?? "/default-avatar.png";
const missingUrl = response?.data?.users?.[5]?.profile?.avatar?.url ?? "/default-avatar.png";
console.log("  deep opt chain:", avatarUrl.split("/").pop());
console.log("  missing chain: ", missingUrl);

// Nullish assignment operators (ES2021)
let config3 = { debug: null, timeout: 0, name: "" };
config3.debug   ??= true;   // assigns — debug is null
config3.timeout ??= 5000;   // SKIPS — timeout is 0 (not nullish)
config3.name    ??= "App";  // SKIPS — name is '' (not nullish)
config3.name    ||= "App";  // assigns — name is '' (falsy)
console.log("  ??= config:", config3);

// ════════════════════════════════════════════════════════════
// REAL-WORLD SCENARIOS
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  REAL-WORLD SCENARIOS");
console.log("════════════════════════════════════════════════");

// SCENARIO 1: Modern API response handler (uses everything)
console.log("\n── Scenario 1: API response processing ──");

async function processAPIResponse(rawResponse) {
  // Destructuring with defaults + optional chaining
  const {
    data: { users = [], meta: { total = 0, page = 1 } = {} } = {},
    status = 200,
    error = null,
  } = rawResponse ?? {};

  if (error) throw new Error(error);
  if (status !== 200) throw new Error(`HTTP ${status}`);

  // Transform using spread + rest + symbols + generators
  const [PROCESSED] = [Symbol("PROCESSED")]; // mark processed batches

  const result = users.map(({ id, name, address, roles: [primaryRole = "viewer", ...otherRoles] }) => ({
    id,
    displayName: name?.trim() ?? "Anonymous",
    city: address?.city ?? "Unknown",
    primaryRole,
    extraRoles: otherRoles.length,
    [PROCESSED]: true, // symbol key
  }));

  return { users: result, total, page };
}

const mockResponse = {
  status: 200,
  data: {
    users: [
      { id: 1, name: "Alice", address: { city: "NYC" }, roles: ["admin", "user"] },
      { id: 2, name: "Bob",   address: null,             roles: [] },
    ],
    meta: { total: 2, page: 1 },
  },
};
processAPIResponse(mockResponse).then(r => {
  console.log("  processed:", r.users.map(u =>
    `${u.displayName}(${u.city}, ${u.primaryRole})`).join(" | ")
  );
});

// SCENARIO 2: Config builder with Proxy + WeakMap
console.log("\n── Scenario 2: Config builder ──");

function createConfig(initial = {}) {
  const history = [];
  return new Proxy({ ...initial }, {
    set(target, prop, value) {
      if (value !== null && value !== undefined) {
        history.push({ prop, from: target[prop], to: value, at: Date.now() });
      }
      return Reflect.set(target, prop, value);
    },
    get(target, prop) {
      if (prop === "_history") return [...history];
      return Reflect.get(target, prop) ?? `[missing:${String(prop)}]`;
    },
  });
}
const appConfig = createConfig({ env: "dev", port: 3000 });
appConfig.port    = 4000;
appConfig.debug   = true;
appConfig.version = "2.0";
console.log("  config port:   ", appConfig.port);
console.log("  config missing:", appConfig.database); // "[missing:database]"
console.log("  config history:", appConfig._history.length, "changes");

// SCENARIO 3: Playwright test data builder (uses destructuring + spread)
console.log("\n── Scenario 3: Playwright test data ──");

function createTestUser(overrides = {}) {
  const defaults = {
    username: "testuser",
    password: "Test@123",
    email:    "test@example.com",
    role:     "user",
    isActive: true,
  };
  return { ...defaults, ...overrides };
}

// Generate multiple test users with generators
function* testUserGenerator(count, rolePattern = ["user", "admin", "viewer"]) {
  for (let i = 0; i < count; i++) {
    yield createTestUser({
      username: `user_${i + 1}`,
      email:    `user${i + 1}@test.com`,
      role:     rolePattern[i % rolePattern.length],
    });
  }
}

const testUsers = [...testUserGenerator(5)];
console.log("  test users:");
testUsers.forEach(({ username, role, email }) =>
  console.log(`  - ${username} (${role}): ${email}`)
);

/*
  In Playwright tests, you'd use these patterns like:
  
  test("login with admin", async ({ page }) => {
    const { username, password } = createTestUser({ role: "admin" });
    await page.fill('[data-testid="username"]', username);
    await page.fill('[data-testid="password"]', password);
    await page.click('[data-testid="submit"]');
  });
  
  test.each([...testUserGenerator(3)])("user %s can login", async ({ username, password }, { page }) => {
    // ...
  });
*/

// ════════════════════════════════════════════════════════════
// CODING CHALLENGES
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  CODING CHALLENGES");
console.log("════════════════════════════════════════════════");

// ── CHALLENGE 1: Deep object update (immutable) using spread ──
console.log("\n── Challenge 1: Immutable deep update ──");

function deepUpdate(obj, path, value) {
  const keys = path.split(".");
  if (keys.length === 1) {
    return { ...obj, [keys[0]]: value };
  }
  return {
    ...obj,
    [keys[0]]: deepUpdate(obj[keys[0]] ?? {}, keys.slice(1).join("."), value),
  };
}
const original2 = { user: { name: "Alice", address: { city: "NYC", zip: "10001" } }, active: true };
const updated   = deepUpdate(original2, "user.address.city", "Boston");
console.log("  original city:", original2.user.address.city); // NYC (unchanged)
console.log("  updated city: ", updated.user.address.city);   // Boston
console.log("  same user ref:", original2.user === updated.user); // false (new objects)

// ── CHALLENGE 2: Observable object using Proxy ──
console.log("\n── Challenge 2: Observable with Proxy ──");

function observable(target) {
  const listeners = new Map(); // prop → Set of callbacks
  function on(prop, cb) {
    if (!listeners.has(prop)) listeners.set(prop, new Set());
    listeners.get(prop).add(cb);
    return () => listeners.get(prop).delete(cb); // returns unsubscribe fn
  }
  const proxy = new Proxy(target, {
    set(obj, prop, value) {
      const old = obj[prop];
      const result = Reflect.set(obj, prop, value);
      if (old !== value && listeners.has(prop)) {
        listeners.get(prop).forEach(cb => cb(value, old, prop));
      }
      return result;
    },
  });
  return { proxy, on };
}

const { proxy: state2, on } = observable({ count: 0, theme: "light" });
const unsub = on("count", (newVal, oldVal) =>
  console.log(`  count changed: ${oldVal} → ${newVal}`)
);
state2.count = 1;  // triggers listener
state2.count = 2;  // triggers listener
unsub();           // unsubscribe
state2.count = 3;  // no listener now
console.log("  final count:", state2.count); // 3

// ── CHALLENGE 3: Generator pipeline (lazy transformation) ──
console.log("\n── Challenge 3: Generator pipeline ──");

function* map_gen(iterable, fn) {
  for (const val of iterable) yield fn(val);
}
function* filter_gen(iterable, pred) {
  for (const val of iterable) if (pred(val)) yield val;
}
function* take_gen(iterable, n) {
  let count = 0;
  for (const val of iterable) {
    if (count++ >= n) return;
    yield val;
  }
}
function* naturals2(start = 1) {
  while (true) yield start++;
}

// Lazy pipeline: take 5 even squares from naturals
const pipeline = take_gen(
  filter_gen(
    map_gen(naturals2(), n => n * n),  // squares: 1,4,9,16,25,...
    n => n % 2 === 0                    // even squares: 4,16,36,64,...
  ),
  5
);
console.log("  lazy pipeline:", [...pipeline]); // [4, 16, 36, 64, 100]

// ── CHALLENGE 4: Implement structuredClone with WeakSet (circular safe) ──
console.log("\n── Challenge 4: Deep clone with circular ref ──");

function myStructuredClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== "object") return value;
  if (seen.has(value)) return seen.get(value); // circular ref → return placeholder

  if (Array.isArray(value)) {
    const clone = [];
    seen.set(value, clone);
    for (const item of value) clone.push(myStructuredClone(item, seen));
    return clone;
  }

  const clone = {};
  seen.set(value, clone);
  for (const [key, val] of Object.entries(value)) {
    clone[key] = myStructuredClone(val, seen);
  }
  return clone;
}

const obj3 = { a: 1, b: { c: [1, 2, 3], d: { e: 5 } } };
obj3.b.self = obj3; // circular!
const c2 = myStructuredClone(obj3);
console.log("  clone.a:", c2.a);
console.log("  clone.b.c:", c2.b.c);
console.log("  circular handled:", typeof c2.b.self); // object (placeholder)
c2.a = 99;
console.log("  original unchanged:", obj3.a); // 1

// ── CHALLENGE 5: Typed event emitter using Symbols ──
console.log("\n── Challenge 5: Typed event emitter with Symbols ──");

const EVENTS = Object.freeze({
  USER_CREATED:   Symbol("USER_CREATED"),
  USER_DELETED:   Symbol("USER_DELETED"),
  ORDER_PLACED:   Symbol("ORDER_PLACED"),
});

class TypedEventEmitter {
  #listeners = new Map();
  on(event, handler) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, []);
    this.#listeners.get(event).push(handler);
    return this;
  }
  emit(event, data) {
    (this.#listeners.get(event) ?? []).forEach(h => h(data));
    return this;
  }
  off(event, handler) {
    const handlers = this.#listeners.get(event) ?? [];
    this.#listeners.set(event, handlers.filter(h => h !== handler));
    return this;
  }
}

const emitter = new TypedEventEmitter();
emitter.on(EVENTS.USER_CREATED, ({ id, name }) =>
  console.log(`  event: user created — ${name} (id:${id})`)
);
emitter.on(EVENTS.ORDER_PLACED, ({ orderId, item }) =>
  console.log(`  event: order #${orderId} — ${item}`)
);
emitter.emit(EVENTS.USER_CREATED, { id: 1, name: "Alice" });
emitter.emit(EVENTS.ORDER_PLACED, { orderId: 101, item: "Laptop" });
// No handler for USER_DELETED — silently ignored

// ── CHALLENGE 6: Tagged template for safe HTML ──
console.log("\n── Challenge 6: XSS-safe HTML tagged template ──");

function html(strings, ...values) {
  function escape(val) {
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  return strings.reduce((result, str, i) => {
    const safeVal = i > 0 ? escape(values[i - 1]) : "";
    return result + safeVal + str;
  });
}

const userInput = '<script>alert("XSS")</script>';
const safeName  = 'Alice & "Bob"';
const template  = html`<div class="user">Hello, ${safeName}! Input: ${userInput}</div>`;
console.log("  safe HTML:", template);

// ── CHALLENGE 7: Config object with Proxy + ?? + ?. ──
console.log("\n── Challenge 7: Layered config with Proxy ──");

function layeredConfig(...layers) {
  // Layers: later layers take precedence
  // Reads from last layer that has the key, falls back through layers
  return new Proxy({}, {
    get(_, prop) {
      for (let i = layers.length - 1; i >= 0; i--) {
        const val = layers[i]?.[prop];
        if (val !== undefined && val !== null) return val;
      }
      return undefined;
    },
    has(_, prop) {
      return layers.some(layer => prop in (layer ?? {}));
    },
    ownKeys(_) {
      return [...new Set(layers.flatMap(l => Object.keys(l ?? {})))];
    },
  });
}

const baseConfig    = { env: "development", port: 3000, debug: false, timeout: 5000 };
const stageOverrides = { env: "staging",    debug: true                               };
const userOverrides  = { port: 8080                                                   };

const layered = layeredConfig(baseConfig, stageOverrides, userOverrides);
console.log("  env:    ", layered.env);     // "staging" (from stageOverrides)
console.log("  port:   ", layered.port);    // 8080 (from userOverrides)
console.log("  debug:  ", layered.debug);   // true (from stageOverrides)
console.log("  timeout:", layered.timeout); // 5000 (from baseConfig)
console.log("  missing:", layered.missing); // undefined

// ════════════════════════════════════════════════════════════
// TOP 20 INTERVIEW QUESTIONS
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  TOP 20 INTERVIEW QUESTIONS");
console.log("════════════════════════════════════════════════");

const interviewQA = [
  {
    q: "1. What is the Temporal Dead Zone (TDZ)?",
    a: `TDZ is the period between the start of a block scope and the declaration
   of a let/const variable. The variable is HOISTED (JS knows it exists) but
   NOT INITIALIZED. Accessing it throws a ReferenceError.
   var avoids TDZ — it's initialized to undefined during hoisting.
   let/const: if (true) { console.log(x); let x=5; } → ReferenceError`,
  },
  {
    q: "2. What is the difference between ?? and || operators?",
    a: `|| (Logical OR): returns right side if left is ANY FALSY value
         (false, 0, '', null, undefined, NaN)
   ?? (Nullish Coalescing): returns right side ONLY if left is null or undefined
   
   Critical difference:
     0 ?? 10  → 0   (0 is NOT nullish — valid value!)
     0 || 10  → 10  (0 IS falsy — bug if 0 is intended!)
   Use ?? when 0, false, or '' are valid values you want to preserve.`,
  },
  {
    q: "3. What are the 4 key differences between arrow functions and regular functions?",
    a: `1. NO 'this' binding — arrow inherits 'this' from surrounding lexical scope
         Regular: 'this' determined at CALL TIME (dynamic)
         Arrow: 'this' determined at DEFINITION TIME (lexical)
   2. NO 'arguments' object — use rest parameters (...args) instead
   3. Cannot be used as CONSTRUCTOR — 'new ArrowFn()' throws TypeError
   4. No 'prototype' property — arrow functions have no .prototype`,
  },
  {
    q: "4. What is the difference between named and default exports in ES Modules?",
    a: `Named export:  export const x = 1; export function foo() {}
                  Can have MANY named exports per file.
                  Import: import { x, foo } from './file.mjs'
                  Must use exact name (or rename with 'as')
   
   Default export: export default function() {}
                   Only ONE default per file.
                   Import: import anything from './file.mjs' (any name, no braces)
   
   Both in same file: import myDefault, { namedExport } from './file.mjs'`,
  },
  {
    q: "5. What makes Symbol useful? What is Symbol.iterator?",
    a: `Symbol creates UNIQUE, guaranteed-non-colliding values.
   Use cases:
   • Unique object keys (won't be accidentally overwritten by other code)
   • Enum-like constants (Direction.UP !== Direction.DOWN guaranteed)
   • Private-like hidden properties (not in Object.keys/for...in)
   • Well-known symbols to customize built-in behavior
   
   Symbol.iterator: a well-known symbol. When you add [Symbol.iterator]() 
   to an object, that object becomes iterable (usable in for...of, spread,
   destructuring, Array.from()). Arrays, Strings, Maps, Sets all have it.`,
  },
  {
    q: "6. What is a Generator function? How does yield work?",
    a: `Generator = function that can PAUSE (yield) and RESUME execution.
   Declared with function* and uses yield to pause.
   
   function* gen() { yield 1; yield 2; return 3; }
   const g = gen();
   g.next() → { value:1, done:false } — runs to first yield, pauses
   g.next() → { value:2, done:false } — resumes, runs to second yield
   g.next() → { value:3, done:true  } — resumes, hits return, done
   g.next() → { value:undefined, done:true } — after completion
   
   Generators are lazy — values computed only when .next() is called.
   Perfect for: infinite sequences, pagination, state machines.`,
  },
  {
    q: "7. What is the difference between WeakMap and Map?",
    a: `Map                          WeakMap
   ──────────────────────────   ──────────────────────────────
   Keys: any type               Keys: OBJECTS only (no primitives)
   Prevents GC of key           Keys can be GARBAGE COLLECTED
   Iterable (for...of)          NOT iterable (no .entries, .keys, .values)
   Has .size property           No .size property
   Use for general data         Use for: private object data, DOM metadata,
                                caches tied to object lifetime
   When object key is GC'd: Map still holds it; WeakMap lets it go.`,
  },
  {
    q: "8. What is the Iterator Protocol?",
    a: `An ITERATOR must have a next() method that returns { value, done }.
     • done: false → more values available, value: current value
     • done: true  → iteration complete, value: return value (often undefined)
   
   An ITERABLE must have [Symbol.iterator]() that returns an iterator.
   
   Built-in iterables: Array, String, Map, Set, Generator.
   Built-in consumers: for...of, spread (...), destructuring, Array.from().
   
   You can make any object iterable by adding [Symbol.iterator]() method.`,
  },
  {
    q: "9. What does 'yield*' do in a generator?",
    a: `yield* delegates iteration to another iterable or generator.
   
   function* abc() { yield* ['a', 'b', 'c']; yield 'd'; }
   [...abc()] → ['a', 'b', 'c', 'd']
   
   It yields each value from the inner iterable, then continues.
   Equivalent to: for (const val of iterable) { yield val; }
   
   Useful for: composing generators, flattening nested generators,
   recursive generators (like tree traversal).`,
  },
  {
    q: "10. How does Proxy differ from Object.defineProperty()?",
    a: `Object.defineProperty: modifies a SPECIFIC property on an object.
     Intercepts only get/set for that one property.
     Cannot intercept: 'in' operator, delete, Object.keys, new, etc.
   
   Proxy: wraps the ENTIRE object and can intercept ALL operations.
     Traps: get, set, has(in), deleteProperty, ownKeys, apply, construct, etc.
     More powerful, more flexible.
     Used by: Vue 3 reactivity, MobX, validation libraries.
   
   Performance: Object.defineProperty is faster; Proxy has proxy overhead.`,
  },
  {
    q: "11. What is destructuring with default values and renaming?",
    a: `Combined syntax:
   const { name: myName = 'Anonymous' } = user;
   ← takes 'name' from user, calls it 'myName' locally,
     uses 'Anonymous' if name is undefined.
   
   Array:
   const [a = 1, b = 2] = [10]; // a=10 (from array), b=2 (default)
   
   In function parameters:
   function fn({ name = 'Guest', role: userRole = 'viewer' } = {}) { ... }
   The '= {}' default prevents errors when called with no argument.`,
  },
  {
    q: "12. What is the difference between spread in arrays vs objects?",
    a: `Array spread [...arr]: uses Symbol.iterator, works on ANY iterable
     (strings, Maps, Sets, generators, etc.)
     [...'hello'] → ['h','e','l','l','o']
     [...new Set([1,2,2,3])] → [1,2,3]
   
   Object spread {...obj}: copies own enumerable properties (not prototype).
     Shallow copy only — nested objects are still references.
     Order matters: { ...defaults, ...overrides } — overrides wins.
     
   Spread is NOT deep clone — use structuredClone() or custom deep clone.`,
  },
  {
    q: "13. What is optional chaining and when was it introduced?",
    a: `Optional chaining (?.) was introduced in ES2020.
   It short-circuits to undefined (instead of throwing TypeError) when
   the left side is null or undefined.
   
   obj?.prop        → undefined if obj is null/undefined
   obj?.method()    → undefined if obj is null/undefined
   arr?.[0]         → undefined if arr is null/undefined
   fn?.()           → undefined if fn is null/undefined
   
   Combine with ??:
   user?.address?.city ?? "Unknown"
   → gracefully handles null users, null addresses, and null cities.`,
  },
  {
    q: "14. What is the difference between Symbol() and Symbol.for()?",
    a: `Symbol()     — creates a NEW unique symbol every call.
                   Symbol('x') === Symbol('x') → FALSE
                   Private to the module/scope that created it.
   
   Symbol.for() — looks up global Symbol registry by key.
                 Creates if not found, reuses if found.
                 Symbol.for('x') === Symbol.for('x') → TRUE
                 Shared across all files and modules.
   
   Symbol.keyFor(sym) — returns the key used in Symbol.for(), 
   or undefined if the symbol wasn't registered globally.`,
  },
  {
    q: "15. What are Well-known Symbols?",
    a: `Well-known Symbols let you customize built-in JavaScript behavior:
   Symbol.iterator      → make object iterable (for...of, spread)
   Symbol.toPrimitive   → customize type coercion (+, template literals)
   Symbol.hasInstance   → customize instanceof behavior
   Symbol.toStringTag   → customize Object.prototype.toString output
   Symbol.asyncIterator → async iteration (for await...of)
   Symbol.isConcatSpreadable → customize [].concat behavior
   Symbol.species       → override constructor in derived classes
   
   Usage: class MyClass { [Symbol.iterator]() { ... } }`,
  },
  {
    q: "16. How does ES module loading differ from CommonJS?",
    a: `CommonJS (require):
   • Dynamic — resolved at RUNTIME
   • Synchronous — blocks until file is loaded
   • Can require inside conditions/functions
   • Exports can be modified after loading
   • module.exports is the actual export value
   
   ES Modules (import):
   • Static — resolved at PARSE TIME (compile-time analysis)
   • Asynchronous — non-blocking (browser-friendly)
   • Must be at top-level (cannot import inside if blocks)
   • Supports tree-shaking (unused exports removed)
   • Live bindings — changes to export seen by importers
   • Supports top-level await`,
  },
  {
    q: "17. What is 'yield* otherGenerator' used for?",
    a: `yield* delegates to another iterable and yields each of its values.
   Used for: recursive generators, composing generators, flattening.
   
   function* flatten(arr) {
     for (const item of arr) {
       if (Array.isArray(item)) yield* flatten(item); // recursive
       else yield item;
     }
   }
   [...flatten([1, [2, [3, 4]], 5])] → [1, 2, 3, 4, 5]
   
   yield* also passes through the return value of the inner generator
   as the result of the yield* expression.`,
  },
  {
    q: "18. How can Proxy be used for input validation?",
    a: `new Proxy(target, {
     set(obj, prop, value) {
       if (prop === 'age' && (value < 0 || value > 150)) {
         throw new RangeError('age must be 0-150');
       }
       return Reflect.set(obj, prop, value); // default behavior
     }
   });
   
   Best practices:
   • Always call Reflect.set/get to maintain default behavior
   • throw errors for invalid data (rather than silently ignoring)
   • Use for: form models, API request/response objects, config validation`,
  },
  {
    q: "19. What is the difference between rest parameters and the arguments object?",
    a: `arguments object:
   • Available in regular functions (NOT arrow functions)
   • Array-LIKE but NOT a real array (no .map, .filter, etc.)
   • Contains ALL arguments including named ones
   • Use: Array.from(arguments) to convert
   
   Rest parameters (...args):
   • Works in ALL functions including arrow functions
   • A REAL array — has all array methods
   • Collects only REMAINING (unnamed) arguments
   • Must be the LAST parameter
   • Preferred in modern code — use rest over arguments always`,
  },
  {
    q: "20. How is WeakSet used to detect circular references?",
    a: `function deepClone(obj, seen = new WeakSet()) {
     if (typeof obj !== 'object' || !obj) return obj;
     if (seen.has(obj)) return '[Circular]'; // already visited!
     seen.add(obj);                          // mark as visited
     // ... clone properties, passing 'seen' to recursive calls
   }
   
   WeakSet is perfect because:
   • We track OBJECTS (not primitives) — WeakSet requires objects
   • When cloning finishes, 'seen' goes out of scope and GC cleans up
   • No manual cleanup needed — WeakSet's GC-friendly nature handles it`,
  },
];

interviewQA.forEach(({ q, a }) => {
  console.log(`\n  Q: ${q}`);
  console.log(`  A: ${a}`);
});

// ════════════════════════════════════════════════════════════
// ONE-WORD / SHORT ANSWER MASTER LIST
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  ONE-WORD & SHORT ANSWER MASTER LIST");
console.log("════════════════════════════════════════════════");

const oneWordList = [
  // let/const
  ["What is TDZ?",                                                      "Temporal Dead Zone — hoisted but uninitialized"],
  ["Does var have TDZ?",                                                "no — initialized to undefined during hoisting"],
  ["Can const binding be reassigned?",                                  "no — TypeError"],
  ["Can const object properties be changed?",                           "yes — binding is immutable, not the value"],
  ["Which loop variable keyword fixes the closure-in-loop bug?",        "let (each iteration has its own scope)"],
  ["What function makes an object truly immutable?",                    "Object.freeze()"],

  // Template Literals
  ["What type of quotes do template literals use?",                     "backticks (`)"],
  ["What is a tagged template?",                                        "a function called with template strings and values"],
  ["What does String.raw do?",                                          "returns string with escape sequences unprocessed"],

  // Arrow Functions
  ["Arrow function's 'this' is determined at what time?",               "definition time (lexical)"],
  ["Regular function's 'this' is determined at what time?",             "call time (dynamic)"],
  ["Does an arrow function have 'arguments' object?",                   "no — use rest params"],
  ["Can you use 'new' with an arrow function?",                         "no — TypeError"],
  ["Do arrow functions have a 'prototype' property?",                   "no"],
  ["Arrow functions in object literals: what is 'this'?",               "outer lexical this (NOT the object)"],

  // Destructuring
  ["Syntax to rename during object destructuring?",                     "{ prop: newName }"],
  ["Syntax for default value in destructuring?",                        "{ prop = default }"],
  ["Syntax to skip array element in destructuring?",                    "const [, second] = arr"],
  ["Where MUST rest element appear in destructuring?",                  "last position"],

  // Spread & Rest
  ["Does spread do deep clone?",                                        "no — shallow copy only"],
  ["Spread on a string: [...'hi'] gives?",                              "['h', 'i']"],
  ["Where must rest parameter appear?",                                 "last parameter position"],
  ["Object spread: { ...a, ...b } — which wins if same key?",          "b (rightmost spread wins)"],

  // ES Modules
  ["How many default exports can one module have?",                     "one"],
  ["Keyword to import all named exports as namespace?",                 "import * as name"],
  ["Does ESM support tree-shaking?",                                    "yes — unused exports removed at build time"],
  ["Does CommonJS support top-level await?",                            "no"],
  ["What is a barrel file?",                                            "index.mjs that re-exports from multiple modules"],

  // Symbol
  ["Are two Symbols with same description equal?",                      "no — always unique"],
  ["What typeof returns for Symbol?",                                   "'symbol'"],
  ["Are Symbols enumerable in Object.keys()?",                         "no — hidden from standard enumeration"],
  ["How to retrieve Symbol keys of an object?",                         "Object.getOwnPropertySymbols()"],
  ["Symbol to make an object iterable?",                                "Symbol.iterator"],
  ["Symbol to customize type coercion?",                                "Symbol.toPrimitive"],
  ["Symbol.for('x') === Symbol.for('x')?",                             "true (global registry)"],

  // Generators
  ["Keyword to declare a generator function?",                         "function* (asterisk after function)"],
  ["What does 'yield' do in a generator?",                              "pauses and produces a value"],
  ["What does generator.next() return?",                                "{ value, done }"],
  ["What is done:true in generator?",                                   "iteration is complete"],
  ["What does yield* do?",                                              "delegates to another iterable"],
  ["How to send value INTO a generator?",                               "g.next(value) — becomes yield expression result"],
  ["Are generators lazy?",                                              "yes — values computed only when requested"],

  // WeakMap/WeakSet
  ["Can WeakMap keys be primitives?",                                   "no — objects only"],
  ["Is WeakMap iterable?",                                              "no"],
  ["Does WeakMap have .size?",                                          "no"],
  ["When does a WeakMap entry get garbage collected?",                  "when no other reference to the key object exists"],
  ["WeakSet use case for circular reference?",                          "track visited objects during deep traversal"],

  // Proxy/Reflect
  ["First arg to new Proxy()?",                                        "target object"],
  ["Second arg to new Proxy()?",                                       "handler (object with traps)"],
  ["What Reflect method performs default set behavior?",               "Reflect.set(target, prop, value)"],
  ["Which trap intercepts the 'in' operator?",                         "has(target, prop)"],
  ["Which trap intercepts function calls?",                             "apply(target, thisArg, args)"],

  // ?? and ?.
  ["What does ?. return when left side is null?",                      "undefined (no error thrown)"],
  ["What does ??= do?",                                                "assigns only if current value is null or undefined"],
  ["Does ?. work with method calls?",                                   "yes — obj?.method() returns undefined if obj is null"],
];

oneWordList.forEach(([q, a]) =>
  console.log(`  Q: ${q}\n  A: ${a}\n`)
);

// ════════════════════════════════════════════════════════════
// 25 MCQs
// ════════════════════════════════════════════════════════════
console.log("════════════════════════════════════════════════");
console.log("  25 MCQs");
console.log("════════════════════════════════════════════════");

const mcqs = [
  {
    n: 1,
    q: "What does 'console.log(x); let x = 5;' produce?",
    o: ["A) undefined", "B) 5", "C) ReferenceError (TDZ)", "D) null"],
    ans: "C",
    exp: "let is hoisted but NOT initialized — accessing before declaration is in TDZ → ReferenceError.",
  },
  {
    n: 2,
    q: "What is the output: const arr=[]; arr.push(1); arr=[1,2];?",
    o: ["A) arr=[1,2]", "B) arr=[1]", "C) TypeError: Assignment to constant variable", "D) SyntaxError"],
    ans: "C",
    exp: "arr.push(1) is fine (mutating). arr=[1,2] is TypeError (reassigning the const binding).",
  },
  {
    n: 3,
    q: "0 ?? 'default' evaluates to?",
    o: ["A) 'default'", "B) 0", "C) null", "D) undefined"],
    ans: "B",
    exp: "?? only returns right side if left is null or undefined. 0 is NOT nullish, so 0 is returned.",
  },
  {
    n: 4,
    q: "What does [...'ES6'] produce?",
    o: ["A) ['ES6']", "B) ['E','S','6']", "C) 'E','S','6'", "D) TypeError"],
    ans: "B",
    exp: "Strings are iterable — spread iterates over each character.",
  },
  {
    n: 5,
    q: "Arrow function inside object: const obj = { x:1, getX: () => this.x }; obj.getX() returns?",
    o: ["A) 1", "B) undefined", "C) obj", "D) TypeError"],
    ans: "B",
    exp: "Arrow in object literal has NO own 'this'. It inherits from outer scope (global/module), not the object. this.x = undefined.",
  },
  {
    n: 6,
    q: "What does function* gen() { yield 1; yield 2; } produce for [...gen()]?",
    o: ["A) Error", "B) [undefined, undefined]", "C) [1, 2]", "D) generator object"],
    ans: "C",
    exp: "Generators are iterable. Spread collects all yielded values: [1, 2].",
  },
  {
    n: 7,
    q: "Symbol('x') === Symbol('x') is?",
    o: ["A) true", "B) false", "C) TypeError", "D) depends on context"],
    ans: "B",
    exp: "Every Symbol() call creates a UNIQUE value. Same description does NOT make them equal.",
  },
  {
    n: 8,
    q: "const [a, , b] = [1, 2, 3, 4]; What are a and b?",
    o: ["A) a=1, b=2", "B) a=1, b=3", "C) a=2, b=4", "D) a=1, b=undefined"],
    ans: "B",
    exp: "Skipping with comma: a=1 (index 0), skip index 1 (=2), b=3 (index 2).",
  },
  {
    n: 9,
    q: "WeakMap keys must be?",
    o: ["A) Strings", "B) Numbers", "C) Objects", "D) Any type"],
    ans: "C",
    exp: "WeakMap only accepts objects as keys. Primitive keys throw TypeError. This allows garbage collection of keys.",
  },
  {
    n: 10,
    q: "What does new Proxy(target, { get(t, p) { return 42; } }).anyProp return?",
    o: ["A) undefined", "B) the actual value", "C) 42", "D) TypeError"],
    ans: "C",
    exp: "The get trap intercepts ALL property reads and returns 42 regardless of which property is accessed.",
  },
  {
    n: 11,
    q: "const { a: b = 5 } = { a: null }; What is b?",
    o: ["A) null", "B) 5", "C) undefined", "D) ReferenceError"],
    ans: "A",
    exp: "Default value only applies when the value is UNDEFINED. null is explicitly set, so b = null.",
  },
  {
    n: 12,
    q: "function* gen() { return yield 1; } const g = gen(); What is g.next().value?",
    o: ["A) undefined", "B) 1", "C) generator", "D) { value:1, done:false }"],
    ans: "B",
    exp: "First g.next() runs to the yield — pauses and returns value:1, done:false. The 'return' hasn't been reached yet.",
  },
  {
    n: 13,
    q: "import * as utils from './utils.mjs'; — what does 'utils' contain?",
    o: [
      "A) The default export",
      "B) An object with all named exports as properties",
      "C) An array of all exports",
      "D) The module's source code",
    ],
    ans: "B",
    exp: "'import * as ns' creates a namespace object where each named export is a property. utils.add(), utils.PI, etc.",
  },
  {
    n: 14,
    q: "const [first, ...rest] = [1,2,3,4]; What is rest?",
    o: ["A) [2,3,4]", "B) 2,3,4", "C) [1,2,3]", "D) 4"],
    ans: "A",
    exp: "rest collects ALL remaining elements after the first into a new array: [2,3,4].",
  },
  {
    n: 15,
    q: "What does Symbol.iterator do?",
    o: [
      "A) Creates a new Symbol",
      "B) Makes an object iterable when used as a method key",
      "C) Iterates over symbol properties",
      "D) Converts object to array",
    ],
    ans: "B",
    exp: "Adding [Symbol.iterator]() method to an object makes it iterable — usable in for...of, spread, destructuring.",
  },
  {
    n: 16,
    q: "const obj = { a: 1 }; const { a, ...rest } = obj; What is rest?",
    o: ["A) { a:1 }", "B) {}", "C) undefined", "D) { a:undefined }"],
    ans: "B",
    exp: "Rest collects ALL remaining own enumerable properties. After extracting 'a', no properties remain: {}.",
  },
  {
    n: 17,
    q: "Which tag function receives: tag`Hello ${name}!` ?",
    o: [
      "A) tag('Hello ', name, '!')",
      "B) tag(['Hello ', '!'], name)",
      "C) tag(name)",
      "D) tag`Hello ${name}!`",
    ],
    ans: "B",
    exp: "Tag function receives: (strings, ...values). strings=['Hello ','!'], values=[name].",
  },
  {
    n: 18,
    q: "Does WeakMap have a .size property or iteration methods?",
    o: [
      "A) Yes — both .size and iteration",
      "B) Only .size, no iteration",
      "C) Only iteration, no .size",
      "D) Neither — no .size and not iterable",
    ],
    ans: "D",
    exp: "WeakMap has NO .size and is NOT iterable (no .keys(), .values(), .entries(), forEach). By design, to allow GC.",
  },
  {
    n: 19,
    q: "user?.address?.city ?? 'Unknown' — if user is null, what is returned?",
    o: ["A) TypeError", "B) null", "C) 'Unknown'", "D) undefined"],
    ans: "C",
    exp: "user?.address → undefined (user is null). undefined?.city → undefined. undefined ?? 'Unknown' → 'Unknown'.",
  },
  {
    n: 20,
    q: "What is yield* in a generator?",
    o: [
      "A) Yields the next value twice",
      "B) Delegates iteration to another iterable",
      "C) Yields an array of all values",
      "D) Yields a Promise",
    ],
    ans: "B",
    exp: "yield* iterates over another iterable/generator, yielding each of its values to the outer generator's consumer.",
  },
  {
    n: 21,
    q: "const a = { x:1 }; const b = { ...a }; b.x = 99; What is a.x?",
    o: ["A) 99 (changed)", "B) 1 (unchanged — spread is shallow copy)", "C) undefined", "D) TypeError"],
    ans: "B",
    exp: "Spread creates a shallow copy. b.x and a.x are independent primitives. Changing b.x doesn't affect a.x.",
  },
  {
    n: 22,
    q: "const a = { n:{v:1} }; const b = {...a}; b.n.v = 99; What is a.n.v?",
    o: ["A) 1", "B) 99 (changed — nested obj is shared!)", "C) undefined", "D) TypeError"],
    ans: "B",
    exp: "Spread is SHALLOW. b.n and a.n point to the SAME nested object. Changing b.n.v affects a.n.v.",
  },
  {
    n: 23,
    q: "Which Proxy trap intercepts the 'in' operator (e.g., 'name' in obj)?",
    o: ["A) get trap", "B) set trap", "C) has trap", "D) ownKeys trap"],
    ans: "C",
    exp: "The 'has' trap is called when the 'in' operator is used: has(target, prop).",
  },
  {
    n: 24,
    q: "What does { ...defaults, color: 'red' } produce if defaults = { color: 'blue', size: 'M' }?",
    o: [
      "A) { color: 'blue', size: 'M' }",
      "B) { color: 'red', size: 'M' }",
      "C) { color: ['blue','red'], size: 'M' }",
      "D) { size: 'M' }",
    ],
    ans: "B",
    exp: "Later properties override earlier ones. color: 'red' comes AFTER ...defaults, so it overrides color:'blue'.",
  },
  {
    n: 25,
    q: "What is the 'var in for-loop closure bug' and how does let fix it?",
    o: [
      "A) var creates too many closures; let creates fewer",
      "B) var loop closures all capture the same final i; let creates a new i per iteration",
      "C) var and let behave identically in for loops",
      "D) let prevents closures from forming",
    ],
    ans: "B",
    exp: "var is function-scoped: all closures share ONE i that equals 3 after loop. let is block-scoped: each iteration has its own i binding.",
  },
];

mcqs.forEach(({ n, q, o, ans, exp }) => {
  console.log(`\n  MCQ ${n}: ${q}`);
  o.forEach(opt => console.log(`    ${opt}`));
  console.log(`  ✅ Answer: ${ans}  |  ${exp}`);
});

// ════════════════════════════════════════════════════════════
// KEY TAKEAWAYS
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  KEY TAKEAWAYS — DAY 13");
console.log("════════════════════════════════════════════════");

console.log(`
  🔑 1.  const by default, let when you need to reassign, never var.
  🔑 2.  TDZ: let/const are hoisted but uninitialized → ReferenceError before declaration.
  🔑 3.  const does NOT prevent mutation — Object.freeze() does.
  🔑 4.  Arrow: 'this' is LEXICAL (definition time). Regular: 'this' is DYNAMIC (call time).
  🔑 5.  Arrow functions have NO: own 'this', 'arguments', 'prototype', 'new' capability.
  🔑 6.  ?? only triggers on null/undefined. || triggers on ANY falsy (0, '', false too).
  🔑 7.  Destructuring default applies only for undefined, NOT for null.
  🔑 8.  Object spread is SHALLOW — nested objects are still shared references.
  🔑 9.  Named exports (many per file) vs Default export (one per file). Different import syntax.
  🔑 10. Symbol() always creates a UNIQUE value. Symbol.for('key') reuses from global registry.
  🔑 11. Add [Symbol.iterator]() to any object to make it iterable (for...of, spread, destructuring).
  🔑 12. Generator function* pauses at yield, resumes on .next(). Perfect for lazy sequences, pagination.
  🔑 13. WeakMap/WeakSet: objects only, no iteration, no .size, GC-friendly — use for private data/caches.
  🔑 14. Proxy wraps an object and intercepts ALL operations via traps. Always use Reflect.xxx() for defaults.
  🔑 15. Optional chaining (?.) and Nullish coalescing (??) are essential for safe deep object access.
`);

console.log("════════════════════════════════════════════════");
console.log("  Day 13 complete!");
console.log("  Run: node Day13_ES6Plus/ES6_Modern_JavaScript_Features.js");
console.log("  Next: Day 14 — Object-Oriented Programming (OOP)");
console.log("════════════════════════════════════════════════\n");
