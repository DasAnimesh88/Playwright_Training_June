"use strict";

/**
 * DAY 15 - Functional Programming Concepts
 * ==========================================
 * Topics:
 *   1. What is Functional Programming?
 *   2. Pure Functions
 *   3. Immutability
 *   4. First-Class Functions
 *   5. Higher-Order Functions (deep dive)
 *   6. Function Composition
 *   7. Currying
 *   8. Partial Application
 *   9. map(), filter(), reduce() — advanced patterns
 *  10. Avoiding side effects
 *
 * Run: node Functional_Programming_Concepts.js
 */

// ============================================================
// TOPIC 1: WHAT IS FUNCTIONAL PROGRAMMING?
// ============================================================
console.log("\n========== TOPIC 1: WHAT IS FUNCTIONAL PROGRAMMING? ==========\n");

/*
 * Functional Programming (FP) is a programming PARADIGM that treats
 * computation as the evaluation of mathematical functions and avoids
 * changing state and mutable data.
 *
 * CORE PRINCIPLES:
 *   1. Pure Functions       — no side effects, same input → same output
 *   2. Immutability         — don't mutate data; create new values
 *   3. First-Class Functions— functions are values (pass, return, store)
 *   4. Higher-Order Functions — functions that take/return functions
 *   5. Function Composition — combine small functions into larger ones
 *   6. Declarative Style    — describe WHAT to do, not HOW
 *
 * IMPERATIVE vs DECLARATIVE:
 */

// Imperative — HOW (step by step)
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const imperativeResult = [];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    imperativeResult.push(numbers[i] * numbers[i]);
  }
}
console.log("Imperative (even squares):", imperativeResult);

// Declarative — WHAT (using FP)
const declarativeResult = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * n);
console.log("Declarative (even squares):", declarativeResult);

/*
 * OOP vs FP:
 * ┌──────────────────┬──────────────────────┬────────────────────────┐
 * │ Aspect           │ OOP                  │ FP                     │
 * ├──────────────────┼──────────────────────┼────────────────────────┤
 * │ Unit of code     │ Object / Class       │ Function               │
 * │ State            │ Mutable (encapsulated│ Immutable              │
 * │ Reuse via        │ Inheritance          │ Composition            │
 * │ Side effects     │ Common               │ Avoided                │
 * │ Examples         │ Java, C++, Python    │ Haskell, Elm, Clojure  │
 * │ JS support       │ Yes (classes)        │ Yes (first-class fns)  │
 * └──────────────────┴──────────────────────┴────────────────────────┘
 * JavaScript is multi-paradigm: you can mix OOP and FP freely.
 */

console.log("FP key idea: functions in → functions out, no surprises.");


// ============================================================
// TOPIC 2: PURE FUNCTIONS
// ============================================================
console.log("\n========== TOPIC 2: PURE FUNCTIONS ==========\n");

/*
 * A PURE FUNCTION:
 *   1. Given the same input, ALWAYS returns the same output.
 *   2. Produces NO side effects (no mutations, no I/O, no globals).
 *
 * Benefits:
 *   ✓ Easy to test (just check inputs and outputs)
 *   ✓ Easy to reason about
 *   ✓ Safe to memoize / cache
 *   ✓ Safe to run in parallel (no shared state)
 */

// ── IMPURE functions ──────────────────────────────────────────
let tax = 0.1; // external state

function calcPriceImpure(price) {
  return price + price * tax;  // reads external variable — IMPURE
}

function addToCartImpure(cart, item) {
  cart.push(item);   // mutates the argument — IMPURE
  return cart;
}

// ── PURE equivalents ─────────────────────────────────────────
function calcPrice(price, taxRate) {    // all inputs are parameters — PURE
  return price + price * taxRate;
}

function addToCart(cart, item) {        // returns new array — PURE
  return [...cart, item];
}

// Demonstration
const cart1 = ["apple", "bread"];
const cart2 = addToCart(cart1, "milk");

console.log("Original cart (unchanged):", cart1);  // ["apple", "bread"]
console.log("New cart:                 ", cart2);  // ["apple", "bread", "milk"]

// Pure function: always same result for same input
console.log("calcPrice(100, 0.1):", calcPrice(100, 0.1)); // always 110
console.log("calcPrice(100, 0.1):", calcPrice(100, 0.1)); // always 110

// ── Identifying impure functions ─────────────────────────────
/*
 * A function is IMPURE if it:
 *   • Reads/writes global or outer-scope variables
 *   • Mutates an argument (object, array)
 *   • Calls Math.random(), Date.now() — non-deterministic
 *   • Performs I/O: console.log, fetch, fs.writeFile
 *   • Throws exceptions (technically a side effect)
 *
 * NOTE: console.log() is a side effect. In real FP code we often
 * isolate logging to the edges ("impure shell, pure core").
 */

console.log("Pure functions: same input → same output, no surprises.");


// ============================================================
// TOPIC 3: IMMUTABILITY
// ============================================================
console.log("\n========== TOPIC 3: IMMUTABILITY ==========\n");

/*
 * Immutability means NEVER changing existing data.
 * Instead of modifying an object/array, create a NEW one with changes.
 *
 * Why immutability?
 *   ✓ Prevents accidental shared-state bugs
 *   ✓ Makes change tracking trivial (old vs new reference)
 *   ✓ Enables undo/redo, time-travel debugging (Redux)
 *   ✓ Makes functions predictable and pure
 */

// ── Object.freeze() — shallow immutability ───────────────────
const config = Object.freeze({
  host: "localhost",
  port: 3000,
  db: { name: "mydb", pool: 5 },   // nested object is NOT frozen!
});

config.port = 9999;          // silently ignored in strict mode → throws in "use strict"
console.log("config.port after attempted mutation:", config.port); // still 3000

// Object.freeze is SHALLOW — nested objects can still be mutated:
config.db.pool = 100;
console.log("config.db.pool (nested, still mutable):", config.db.pool); // 100

// ── Deep freeze ───────────────────────────────────────────────
function deepFreeze(obj) {
  Object.getOwnPropertyNames(obj).forEach(name => {
    const value = obj[name];
    if (value && typeof value === "object") deepFreeze(value);
  });
  return Object.freeze(obj);
}

const frozenConfig = deepFreeze({
  host: "localhost",
  port: 3000,
  db: { name: "mydb", pool: 5 },
});

// frozenConfig.db.pool = 999;  // would throw TypeError in strict mode
console.log("frozenConfig.db.pool (deep frozen):", frozenConfig.db.pool); // 5

// ── Immutable update patterns ─────────────────────────────────

// Objects — spread to create new object with updates
const user = { name: "Alice", age: 30, role: "user" };
const updatedUser = { ...user, age: 31, role: "admin" };  // new object
console.log("Original user:", user);           // age: 30, role: "user"
console.log("Updated user: ", updatedUser);    // age: 31, role: "admin"

// Nested objects — spread at every level you need to change
const state = { user: { name: "Bob", prefs: { theme: "light" } }, count: 0 };
const newState = {
  ...state,
  user: {
    ...state.user,
    prefs: { ...state.user.prefs, theme: "dark" },
  },
};
console.log("Original theme:", state.user.prefs.theme);   // light
console.log("New state theme:", newState.user.prefs.theme); // dark

// Arrays — use non-mutating alternatives
const fruits = ["apple", "banana", "cherry"];

// ADD — spread instead of push/unshift
const withMango   = [...fruits, "mango"];          // append
const withKiwi    = ["kiwi", ...fruits];           // prepend
// REMOVE — filter instead of splice
const withoutBanana = fruits.filter(f => f !== "banana");
// UPDATE — map instead of direct assignment
const uppercased  = fruits.map(f => f.toUpperCase());
// SORT — copy first to avoid mutating original
const sorted      = [...fruits].sort();

console.log("Original fruits:", fruits);            // unchanged
console.log("With mango:      ", withMango);
console.log("Without banana:  ", withoutBanana);
console.log("Uppercased:      ", uppercased);

// ── const ≠ immutable ─────────────────────────────────────────
/*
 * IMPORTANT: `const` prevents REASSIGNMENT, not mutation.
 *   const arr = [1, 2, 3];
 *   arr.push(4);      // ← this works! `arr` still points to same array
 *   arr = [1, 2, 3, 4]; // ← this throws (reassignment prevented)
 *
 * For true immutability use: Object.freeze() / deepFreeze()
 * For production apps: consider Immer.js (produces immutable updates)
 */
console.log("Immutability: create new data, never modify in place.");


// ============================================================
// TOPIC 4: FIRST-CLASS FUNCTIONS
// ============================================================
console.log("\n========== TOPIC 4: FIRST-CLASS FUNCTIONS ==========\n");

/*
 * In JavaScript, functions are FIRST-CLASS CITIZENS — they can be:
 *   • Assigned to variables
 *   • Stored in arrays or objects
 *   • Passed as arguments to other functions
 *   • Returned from other functions
 *   • Created anonymously at runtime
 *
 * This is what makes Higher-Order Functions, Currying, and Composition possible.
 */

// 4.1 — Assign function to a variable
const greet = function(name) { return `Hello, ${name}!`; };
const greetArrow = name => `Hi, ${name}!`;
console.log(greet("Alice"));       // Hello, Alice!
console.log(greetArrow("Bob"));    // Hi, Bob!

// 4.2 — Store functions in a data structure
const mathOps = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
  mul: (a, b) => a * b,
  div: (a, b) => a / b,
};
console.log("5 + 3 =", mathOps.add(5, 3));
console.log("5 * 3 =", mathOps.mul(5, 3));

// Functions stored in an array (strategy list)
const validators = [
  str => str.length >= 6         || "Too short (min 6 chars)",
  str => /[A-Z]/.test(str)       || "Must contain uppercase",
  str => /[0-9]/.test(str)       || "Must contain a digit",
];
function validate(password) {
  const errors = validators
    .map(fn => fn(password))
    .filter(result => result !== true);
  return errors.length === 0 ? "Valid" : errors;
}
console.log("validate('abc'):",    validate("abc"));
console.log("validate('SecureP4'):", validate("SecureP4"));

// 4.3 — Pass function as argument (callback)
function applyTwice(fn, value) {
  return fn(fn(value));
}
const double  = x => x * 2;
const addTen  = x => x + 10;
console.log("applyTwice(double, 5):", applyTwice(double, 5));   // 20
console.log("applyTwice(addTen, 5):", applyTwice(addTen, 5));   // 25

// 4.4 — Return function from function
function multiplier(factor) {
  return n => n * factor;    // returns a new function
}
const triple  = multiplier(3);
const times10 = multiplier(10);
console.log("triple(7):",  triple(7));   // 21
console.log("times10(7):", times10(7));  // 70

// 4.5 — Functions as replaceable strategies (Strategy Pattern in FP style)
function processItems(items, strategy) {
  return strategy(items);
}
const sortAsc  = items => [...items].sort((a, b) => a - b);
const sortDesc = items => [...items].sort((a, b) => b - a);
const evens    = items => items.filter(n => n % 2 === 0);

const data = [5, 3, 8, 1, 9, 2, 7];
console.log("Sort asc:", processItems(data, sortAsc));
console.log("Sort desc:", processItems(data, sortDesc));
console.log("Evens only:", processItems(data, evens));

console.log("First-class functions: treat functions like any other value.");


// ============================================================
// TOPIC 5: HIGHER-ORDER FUNCTIONS (HOF) — DEEP DIVE
// ============================================================
console.log("\n========== TOPIC 5: HIGHER-ORDER FUNCTIONS ==========\n");

/*
 * A HIGHER-ORDER FUNCTION either:
 *   a) Takes one or more functions as arguments, OR
 *   b) Returns a function as its result (or both)
 *
 * Built-in HOFs: map, filter, reduce, forEach, find, sort, some, every
 * Custom HOFs: memoize, debounce, throttle, once, retry, ...
 */

// ── 5.1  once() — function that can only be called once ──────
function once(fn) {
  let called = false;
  let result;
  return function(...args) {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}
const initDB = once(() => {
  console.log("  DB initialized!");
  return { connected: true };
});
console.log("once() demo:");
console.log("  Call 1:", initDB());  // DB initialized! → {connected: true}
console.log("  Call 2:", initDB());  // silent → {connected: true}
console.log("  Call 3:", initDB());  // silent → {connected: true}

// ── 5.2  memoize() — cache previous results ──────────────────
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const slowFibonacci = n => n <= 1 ? n : slowFibonacci(n - 1) + slowFibonacci(n - 2);

console.time("fib(35) without memoize");
console.log("fib(35):", slowFibonacci(35));
console.timeEnd("fib(35) without memoize");

// Memoized version (note: for recursive benefit, reassign to same name)
const fib = memoize(function(n) {
  return n <= 1 ? n : fib(n - 1) + fib(n - 2);
});
console.time("fib(35) with memoize");
console.log("fib(35):", fib(35));
console.timeEnd("fib(35) with memoize");

// ── 5.3  repeat() — run a function N times ────────────────────
function repeat(n, fn) {
  return Array.from({ length: n }, (_, i) => fn(i));
}
console.log("repeat(5, i => i*i):", repeat(5, i => i * i)); // [0,1,4,9,16]

// ── 5.4  HOFs for function transformation ─────────────────────
// negate — flip a predicate
function negate(predicate) {
  return (...args) => !predicate(...args);
}
const isEven = n => n % 2 === 0;
const isOdd  = negate(isEven);
console.log("[1..8] odd numbers:", [1,2,3,4,5,6,7,8].filter(isOdd));

// flip — swap first two arguments
function flip(fn) {
  return (a, b, ...rest) => fn(b, a, ...rest);
}
const subtract = (a, b) => a - b;
const subtractFlipped = flip(subtract);
console.log("subtract(10, 3)       :", subtract(10, 3));        // 7
console.log("subtractFlipped(10, 3):", subtractFlipped(10, 3)); // -7

// ── 5.5  Practical HOF: retry() ───────────────────────────────
function retry(fn, maxAttempts, delayMs = 0) {
  return async function(...args) {
    let lastError;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn(...args);
      } catch (err) {
        lastError = err;
        if (attempt < maxAttempts && delayMs > 0) {
          await new Promise(r => setTimeout(r, delayMs));
        }
      }
    }
    throw new Error(`Failed after ${maxAttempts} attempts: ${lastError.message}`);
  };
}

// Demo retry (simulate a flaky function)
let callCount = 0;
const flakyOp = async () => {
  callCount++;
  if (callCount < 3) throw new Error("Network error");
  return "Success!";
};
const reliableOp = retry(flakyOp, 5);
reliableOp().then(result => console.log("retry() result:", result)); // Success!

console.log("HOFs: functions that take or return other functions.");


// ============================================================
// TOPIC 6: FUNCTION COMPOSITION
// ============================================================
console.log("\n========== TOPIC 6: FUNCTION COMPOSITION ==========\n");

/*
 * Function Composition: combine multiple functions so the output of
 * one becomes the input of the next.
 *
 * Math notation:  (f ∘ g)(x) = f(g(x))
 *
 * compose(f, g, h)(x) = f(g(h(x)))  — right to left (math convention)
 * pipe(f, g, h)(x)    = h(g(f(x)))  — left to right (natural reading)
 */

// ── 6.1  compose() — right-to-left ───────────────────────────
function compose(...fns) {
  return function(x) {
    return fns.reduceRight((acc, fn) => fn(acc), x);
  };
}

// ── 6.2  pipe() — left-to-right (more readable) ───────────────
function pipe(...fns) {
  return function(x) {
    return fns.reduce((acc, fn) => fn(acc), x);
  };
}

// Small, pure, single-purpose functions:
const trim         = str => str.trim();
const toLowerCase  = str => str.toLowerCase();
const removeSpaces = str => str.replace(/\s+/g, "-");
const addPrefix    = str => `post-${str}`;
const truncateSlug = str => str.slice(0, 50);

// Compose a URL slug generator from primitives:
const toSlug = pipe(trim, toLowerCase, removeSpaces, truncateSlug, addPrefix);

console.log(toSlug("  Hello World  "));   // "post-hello-world"
console.log(toSlug("  Functional Programming in JavaScript 2025  "));

// ── 6.3  Compose vs Pipe ──────────────────────────────────────
const addOne   = x => x + 1;
const timesTwo = x => x * 2;
const square   = x => x * x;

// pipe: addOne first, then timesTwo, then square
// pipe(addOne, timesTwo, square)(3) = square(timesTwo(addOne(3))) = square(8) = 64
const piped   = pipe(addOne, timesTwo, square);
// compose: square first, then timesTwo, then addOne
// compose(addOne, timesTwo, square)(3) = addOne(timesTwo(square(3))) = addOne(18) = 19
const composed = compose(addOne, timesTwo, square);

console.log("pipe(addOne, timesTwo, square)(3)   :", piped(3));    // 64
console.log("compose(addOne, timesTwo, square)(3):", composed(3));  // 19

// ── 6.4  Async composition (pipe with promises) ───────────────
function pipeAsync(...fns) {
  return function(x) {
    return fns.reduce((acc, fn) => acc.then(fn), Promise.resolve(x));
  };
}

const fetchUser     = id => Promise.resolve({ id, name: "Alice", deptId: 42 });
const fetchDept     = user => Promise.resolve({ ...user, dept: "Engineering" });
const formatProfile = user => `${user.name} — ${user.dept} (ID: ${user.id})`;

const getProfile = pipeAsync(fetchUser, fetchDept, formatProfile);
getProfile(7).then(profile => console.log("Async pipe result:", profile));
// → "Alice — Engineering (ID: 7)"

// ── 6.5  Point-free style ─────────────────────────────────────
/*
 * Point-free (tacit) programming: define functions without mentioning
 * their arguments explicitly. Achieved through composition and currying.
 */
const words     = str => str.split(" ");
const countWords = arr => arr.length;

// With argument (not point-free):
const wordCount = str => countWords(words(str));

// Point-free (no `str` in definition):
const wordCountPF = pipe(words, countWords);

console.log("wordCount('hello world foo'):", wordCount("hello world foo"));    // 3
console.log("wordCountPF (point-free):    ", wordCountPF("hello world foo")); // 3

console.log("Composition: small functions → powerful pipelines.");


// ============================================================
// TOPIC 7: CURRYING
// ============================================================
console.log("\n========== TOPIC 7: CURRYING ==========\n");

/*
 * CURRYING transforms a function that takes MULTIPLE arguments into
 * a sequence of functions, each taking ONE argument.
 *
 *   add(a, b, c)  →  add(a)(b)(c)
 *
 * Benefits:
 *   ✓ Create specialized functions by pre-filling some arguments
 *   ✓ Works perfectly with compose/pipe
 *   ✓ Enables point-free programming
 */

// ── 7.1  Manual curry ─────────────────────────────────────────
function addCurried(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}
console.log("addCurried(1)(2)(3):", addCurried(1)(2)(3)); // 6

const add1 = addCurried(1);        // partially applied
const add1and2 = add1(2);          // partially applied further
console.log("add1and2(10):", add1and2(10));  // 13

// ── 7.2  Generic curry() — any arity, supports partial application ──
function curry(fn) {
  const arity = fn.length;   // number of expected arguments
  return function curried(...args) {
    if (args.length >= arity) {
      return fn(...args);    // enough args — call the function
    }
    // Not enough args — return a function waiting for more
    return function(...moreArgs) {
      return curried(...args, ...moreArgs);
    };
  };
}

// Examples:
const add = curry((a, b, c) => a + b + c);
console.log("curry — add(1)(2)(3)  :", add(1)(2)(3));        // 6
console.log("curry — add(1, 2)(3)  :", add(1, 2)(3));        // 6
console.log("curry — add(1)(2, 3)  :", add(1)(2, 3));        // 6
console.log("curry — add(1, 2, 3)  :", add(1, 2, 3));        // 6

// ── 7.3  Practical curried utilities ──────────────────────────
const multiply = curry((a, b) => a * b);
const double2  = multiply(2);
const triple2  = multiply(3);
const times100 = multiply(100);

console.log("[1,2,3,4,5].map(double2) :", [1,2,3,4,5].map(double2));  // [2,4,6,8,10]
console.log("[1,2,3].map(triple2)     :", [1,2,3].map(triple2));       // [3,6,9]

const clamp = curry((min, max, value) => Math.min(Math.max(value, min), max));
const clamp0to100 = clamp(0)(100);
const clampScore  = clamp(0)(10);

console.log("[−5, 50, 110].map(clamp0to100):", [-5, 50, 110].map(clamp0to100));
console.log("[−1, 7, 12].map(clampScore)   :", [-1, 7, 12].map(clampScore));

// Curried filter/map helpers — compose perfectly with pipe()
const filter = curry((predicate, arr) => arr.filter(predicate));
const map    = curry((transform, arr) => arr.map(transform));
const reduce = curry((fn, initial, arr) => arr.reduce(fn, initial));

const isPositive      = n => n > 0;
const filterPositive  = filter(isPositive);
const doubleAll       = map(x => x * 2);
const sumAll          = reduce((acc, n) => acc + n, 0);

const processNumbers = pipe(filterPositive, doubleAll, sumAll);
console.log("processNumbers([-1,2,-3,4,5]):", processNumbers([-1, 2, -3, 4, 5])); // 22

// ── 7.4  Currying with compose/pipe ───────────────────────────
const prop   = curry((key, obj) => obj[key]);
const propEq = curry((key, val, obj) => obj[key] === val);

const users = [
  { name: "Alice", role: "admin",  age: 30 },
  { name: "Bob",   role: "user",   age: 25 },
  { name: "Carol", role: "admin",  age: 35 },
  { name: "Dave",  role: "user",   age: 22 },
];

const getName    = prop("name");
const isAdmin    = propEq("role", "admin");
const getAdmins  = filter(isAdmin);
const getNames   = map(getName);

const adminNames = pipe(getAdmins, getNames)(users);
console.log("Admin names:", adminNames);  // ["Alice", "Carol"]

console.log("Currying: pre-fill arguments, create specialized functions.");


// ============================================================
// TOPIC 8: PARTIAL APPLICATION
// ============================================================
console.log("\n========== TOPIC 8: PARTIAL APPLICATION ==========\n");

/*
 * PARTIAL APPLICATION: pre-fill SOME (not necessarily one-at-a-time)
 * arguments to create a new, more specific function.
 *
 * Currying vs Partial Application:
 *   Currying   — always produces unary (one-argument) functions one at a time
 *   Partial    — can pre-fill any number of arguments at once
 *
 * Both enable specialization; partial application is more flexible
 * when you want to pre-fill multiple arguments in one shot.
 */

// ── 8.1  partial() implementation ────────────────────────────
function partial(fn, ...presetArgs) {
  return function(...laterArgs) {
    return fn(...presetArgs, ...laterArgs);
  };
}

// Example: log(level, timestamp, message)
function log(level, timestamp, message) {
  return `[${level}] ${timestamp} — ${message}`;
}

const logError = partial(log, "ERROR");          // preset level
const logInfo  = partial(log, "INFO");

// Still need timestamp and message:
const logErrorNow = partial(logError, new Date().toISOString()); // preset timestamp too

console.log(logErrorNow("Database connection failed"));
console.log(logInfo(new Date().toISOString(), "Server started"));

// ── 8.2  Using Function.prototype.bind for partial application ─
function power(base, exponent) {
  return Math.pow(base, exponent);
}
const square2 = power.bind(null, 2);  // base fixed at 2 — but wait, that's wrong
// Actually bind sets `this` then arguments left-to-right:
// power.bind(null, base=2) → power(2, exponent)  ← fixes base, not exponent
const squareOf = exponent => base => Math.pow(base, exponent);
const cubeRoot  = partial(power, undefined);  // not ideal with bind

// Better: use partial or curry
const square3 = base => power(base, 2);  // or curry(power)(2) for exponent
const cube    = base => power(base, 3);
console.log("[2,3,4,5].map(square3):", [2,3,4,5].map(square3)); // [4,9,16,25]
console.log("[2,3,4].map(cube):     ", [2,3,4].map(cube));      // [8,27,64]

// ── 8.3  Partial vs curry in practice ────────────────────────
function formatDate(locale, options, date) {
  return new Intl.DateTimeFormat(locale, options).format(date);
}

// Partial: pre-fill locale and options at once
const formatUS   = partial(formatDate, "en-US", { year: "numeric", month: "long", day: "numeric" });
const formatShort = partial(formatDate, "en-GB", { month: "short", year: "2-digit" });

const now = new Date("2025-03-15");
console.log("US format:    ", formatUS(now));
console.log("Short format: ", formatShort(now));

// ── 8.4  Real-world: pre-configured API callers ───────────────
function apiCall(baseURL, method, endpoint, data) {
  // In real code this would use fetch():
  return { url: `${baseURL}${endpoint}`, method, data };
}

const apiGet  = partial(apiCall, "https://api.example.com", "GET");
const apiPost = partial(apiCall, "https://api.example.com", "POST");

console.log("GET  /users:", apiGet("/users", null));
console.log("POST /users:", apiPost("/users", { name: "Eve" }));

console.log("Partial application: pre-fill arguments, get a specialized function.");


// ============================================================
// TOPIC 9: map() / filter() / reduce() — ADVANCED PATTERNS
// ============================================================
console.log("\n========== TOPIC 9: ADVANCED map/filter/reduce ==========\n");

const employees = [
  { name: "Alice",   dept: "Engineering", salary: 95000, skills: ["JS","Python","SQL"] },
  { name: "Bob",     dept: "Marketing",   salary: 62000, skills: ["SEO","Analytics"]   },
  { name: "Carol",   dept: "Engineering", salary: 105000, skills: ["JS","Go","AWS"]    },
  { name: "Dave",    dept: "Marketing",   salary: 58000, skills: ["Design","SEO"]      },
  { name: "Eve",     dept: "Engineering", salary: 88000, skills: ["Python","ML","SQL"] },
  { name: "Frank",   dept: "HR",          salary: 52000, skills: ["Hiring","Training"] },
];

// ── 9.1  Chained map + filter + reduce ───────────────────────
// Total salary bill for Engineering department:
const engSalaryTotal = employees
  .filter(e => e.dept === "Engineering")
  .map(e => e.salary)
  .reduce((sum, s) => sum + s, 0);
console.log("Engineering total salary: $" + engSalaryTotal.toLocaleString());

// ── 9.2  groupBy with reduce ──────────────────────────────────
const byDept = employees.reduce((groups, emp) => {
  const key = emp.dept;
  return { ...groups, [key]: [...(groups[key] || []), emp] };
}, {});
console.log("Departments:", Object.keys(byDept));
console.log("Engineering count:", byDept.Engineering.length);

// ── 9.3  Running totals / scan equivalent ────────────────────
const monthlySales = [12000, 15000, 9500, 18000, 22000, 11000];
const runningTotals = monthlySales.reduce((acc, sale) => {
  const lastTotal = acc.length > 0 ? acc[acc.length - 1] : 0;
  return [...acc, lastTotal + sale];
}, []);
console.log("Monthly sales:   ", monthlySales);
console.log("Running totals:  ", runningTotals);

// ── 9.4  flatMap — map then flatten one level ─────────────────
// Extract all unique skills across all employees:
const allSkills  = employees.flatMap(e => e.skills);
const uniqueSkills = [...new Set(allSkills)];
console.log("All unique skills:", uniqueSkills);

// flatMap to generate multiple items per input:
const pairs = [1, 2, 3].flatMap(n => [n, n * n]);
console.log("Pairs (n, n²):", pairs); // [1,1,2,4,3,9]

// ── 9.5  reduce to build a lookup map ─────────────────────────
const salaryMap = employees.reduce((map, emp) => {
  map[emp.name] = emp.salary;
  return map;
}, {});
console.log("Alice's salary:", salaryMap.Alice);
console.log("Carol's salary:", salaryMap.Carol);

// ── 9.6  Transducer-style: compose transformations efficiently ─
// Problem: transforming LARGE arrays with chained map/filter creates
// intermediate arrays at each step. Compose transformations into one pass.
function transduce(arr, ...fns) {
  // Simple version: reduce with composed checks, no intermediate arrays
  const [firstFilter, ...rest] = fns;
  return arr.reduce((acc, item) => {
    // apply all transformations in sequence in a single pass
    let current = item;
    for (const fn of fns) {
      current = fn(current);
      if (current === null) return acc;  // null signals "skip this item"
    }
    acc.push(current);
    return acc;
  }, []);
}

// More practical: single-pass equivalents
const result = employees.reduce((acc, emp) => {
  if (emp.dept !== "Engineering") return acc;   // filter
  if (emp.salary < 90000) return acc;           // second filter
  acc.push({ name: emp.name, salary: emp.salary }); // map/project
  return acc;
}, []);
console.log("Senior Engineers (>90k):", result);

// ── 9.7  Zip two arrays using reduce ──────────────────────────
function zip(arr1, arr2) {
  return arr1.reduce((pairs, item, i) => {
    if (i < arr2.length) pairs.push([item, arr2[i]]);
    return pairs;
  }, []);
}
const keys   = ["name", "age", "city"];
const vals   = ["Alice", 30, "NYC"];
const zipped = zip(keys, vals);
console.log("Zipped:", zipped);
// [["name","Alice"], ["age",30], ["city","NYC"]]
const obj = Object.fromEntries(zipped);
console.log("From zipped:", obj); // { name: "Alice", age: 30, city: "NYC" }

// ── 9.8  Partition — split array into two groups ──────────────
function partition(arr, predicate) {
  return arr.reduce(([pass, fail], item) =>
    predicate(item) ? [[...pass, item], fail] : [pass, [...fail, item]],
    [[], []]
  );
}
const [highEarners, others] = partition(employees, e => e.salary >= 80000);
console.log("High earners (≥80k):", highEarners.map(e => e.name));
console.log("Others:             ", others.map(e => e.name));

console.log("Advanced patterns: powerful data transformations with map/filter/reduce.");


// ============================================================
// TOPIC 10: AVOIDING SIDE EFFECTS
// ============================================================
console.log("\n========== TOPIC 10: AVOIDING SIDE EFFECTS ==========\n");

/*
 * A SIDE EFFECT is any observable change outside a function's scope:
 *   • Modifying a global/outer variable
 *   • Mutating a function argument
 *   • Writing to the file system, database, or network
 *   • Logging to the console
 *   • Throwing an exception
 *   • Reading from input (Date.now, Math.random, user input)
 *
 * STRATEGY: "Functional Core, Imperative Shell"
 *   • Keep all business logic in PURE functions (functional core)
 *   • Isolate side effects at the EDGES (input/output layer)
 *
 *   ┌──────────────────────────────────────────┐
 *   │          Imperative Shell                 │
 *   │  (I/O: read files, fetch APIs, log, DB)   │
 *   │   ┌─────────────────────────────────┐     │
 *   │   │      Functional Core             │     │
 *   │   │  (pure transforms, business      │     │
 *   │   │   logic, validations)            │     │
 *   │   └─────────────────────────────────┘     │
 *   └──────────────────────────────────────────┘
 */

// ── BAD: side effects tangled with business logic ─────────────
let totalRevenue = 0;  // global state

function processSaleImpure(amount) {
  totalRevenue += amount;      // side effect: mutates global
  console.log(`Sale: $${amount}, total: $${totalRevenue}`); // side effect: I/O
  return totalRevenue;
}

// ── GOOD: pure core + isolated side effects ───────────────────
// Pure core — no side effects:
function applyDiscount(price, discountRate) {
  return price * (1 - discountRate);
}

function calculateTax(price, taxRate) {
  return price * taxRate;
}

function calculateLineTotal(price, quantity, discountRate, taxRate) {
  const discounted = applyDiscount(price, discountRate);
  const tax        = calculateTax(discounted, taxRate);
  return { subtotal: discounted * quantity, tax: tax * quantity };
}

function calculateOrderTotal(lines) {
  return lines.reduce((acc, line) => ({
    subtotal: acc.subtotal + line.subtotal,
    tax:      acc.tax      + line.tax,
    total:    acc.total    + line.subtotal + line.tax,
  }), { subtotal: 0, tax: 0, total: 0 });
}

// Impure shell — side effects happen here only:
function processOrder(orderItems) {
  // PURE calculations (functional core):
  const lines  = orderItems.map(item =>
    calculateLineTotal(item.price, item.quantity, item.discount, 0.08)
  );
  const totals = calculateOrderTotal(lines);  // all pure

  // IMPURE output (imperative shell — isolated here):
  console.log(`  Subtotal: $${totals.subtotal.toFixed(2)}`);
  console.log(`  Tax:      $${totals.tax.toFixed(2)}`);
  console.log(`  Total:    $${totals.total.toFixed(2)}`);
  return totals;
}

const orderItems = [
  { name: "Widget", price: 25.00, quantity: 4, discount: 0.1 },
  { name: "Gadget", price: 49.99, quantity: 2, discount: 0.0 },
];
console.log("Order summary:");
processOrder(orderItems);

// ── Techniques for managing side effects ──────────────────────
// 1. Return new values instead of mutating arguments
const addItem = (cart, item) => [...cart, item];          // pure
const removeItem = (cart, id) => cart.filter(i => i.id !== id); // pure

// 2. Use closures to encapsulate state instead of globals
function createCounter(initial = 0) {
  let count = initial;  // encapsulated, not a global
  return {
    increment: () => ++count,
    decrement: () => --count,
    reset:     () => { count = initial; },
    value:     () => count,
  };
}
const counter = createCounter(10);
counter.increment();
counter.increment();
counter.decrement();
console.log("Counter value:", counter.value()); // 11

// 3. Separate data transformation from I/O
function formatReport(employees) {  // PURE
  return employees
    .filter(e => e.salary > 80000)
    .map(e => `  ${e.name.padEnd(8)} | ${e.dept.padEnd(12)} | $${e.salary.toLocaleString()}`)
    .join("\n");
}
// Only the actual printing is impure:
const report = formatReport(employees);  // pure
console.log("High earner report:\n" + report); // impure (console.log)

console.log("Side effects: isolate them at the edges, keep the core pure.");


// ============================================================
// PRACTICE 1: IMPLEMENT curry() FROM SCRATCH
// ============================================================
console.log("\n========== PRACTICE 1: curry() FROM SCRATCH ==========\n");

/*
 * Tasks:
 *   1. Build a basic curry() that supports any-arity functions
 *   2. Add placeholder (_) support for argument gaps
 *   3. Demonstrate with real-world examples
 */

// ── P1-A: Full curry() with placeholder support ───────────────
const _ = curry.placeholder = Symbol("placeholder");

function curryFull(fn) {
  const arity = fn.length;

  return function curried(...args) {
    // Count non-placeholder arguments
    const filled = args.filter(a => a !== _).length;
    if (filled >= arity && !args.includes(_)) {
      return fn(...args);
    }

    // Return a function that merges new args into placeholder slots
    return function(...nextArgs) {
      const merged = [];
      let nextIdx = 0;

      for (const arg of args) {
        if (arg === _ && nextIdx < nextArgs.length) {
          merged.push(nextArgs[nextIdx++]);
        } else {
          merged.push(arg);
        }
      }
      // Append any remaining nextArgs after all placeholders are filled
      while (nextIdx < nextArgs.length) merged.push(nextArgs[nextIdx++]);

      return curried(...merged);
    };
  };
}

// Testing the full curry
const P = _;  // alias for readability

const addThree = curryFull((a, b, c) => `${a} + ${b} + ${c} = ${a + b + c}`);

console.log("All at once:     ", addThree(1, 2, 3));          // 1+2+3=6
console.log("One by one:      ", addThree(1)(2)(3));          // 1+2+3=6
console.log("Two then one:    ", addThree(1, 2)(3));          // 1+2+3=6
console.log("Placeholder mid: ", addThree(1, P, 3)(2));       // 1+2+3=6
console.log("Placeholder start:", addThree(P, 2, 3)(1));      // 1+2+3=6

// Real-world: curried data operations
const filterBy = curryFull((key, value, arr) => arr.filter(item => item[key] === value));
const sortByKey = curryFull((key, order, arr) =>
  [...arr].sort((a, b) => order === "asc"
    ? (a[key] > b[key] ? 1 : -1)
    : (a[key] < b[key] ? 1 : -1))
);
const project  = curryFull((keys, arr) => arr.map(item =>
  keys.reduce((acc, k) => ({ ...acc, [k]: item[k] }), {})
));

const engineers    = filterBy("dept", "Engineering");
const sortByName   = sortByKey("name", "asc");
const nameAndSalary = project(["name", "salary"]);

const engineerReport = pipe(engineers, sortByName, nameAndSalary)(employees);
console.log("\nEngineers (sorted, projected):");
engineerReport.forEach(e => console.log(`  ${e.name}: $${e.salary.toLocaleString()}`));

// ── P1-B: curry with auto-detection of variadic functions ─────
// Variadic functions (rest params) have .length === 0
// Wrap them with an explicit arity:
function curryN(n, fn) {
  return curry((...args) => fn(...args.slice(0, n)));
}
const sumN    = (...nums) => nums.reduce((a, b) => a + b, 0);
const sum3    = curryN(3, sumN);
console.log("\nsum3(1)(2)(3):", sum3(1)(2)(3)); // 6
console.log("sum3(10, 20)(30):", sum3(10, 20)(30)); // 60


// ============================================================
// PRACTICE 2: FUNCTION COMPOSITION PIPELINE
// ============================================================
console.log("\n========== PRACTICE 2: COMPOSITION PIPELINE ==========\n");

/*
 * Tasks:
 *   1. Text processing pipeline
 *   2. E-commerce order pipeline
 *   3. Validator factory using composition
 *   4. Async data pipeline
 */

// ── P2-A: Text Processing Pipeline ───────────────────────────
const sanitize = pipe(
  str => str.trim(),
  str => str.replace(/\s+/g, " "),
  str => str.replace(/[<>]/g, ""),   // strip HTML injection attempts
  str => str.replace(/&/g, "&amp;"),
  str => str.replace(/"/g, "&quot;"),
);

const toTitleCase = str =>
  str.replace(/\w\S*/g, word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());

const generateSlug = pipe(
  str => str.trim().toLowerCase(),
  str => str.replace(/[^\w\s-]/g, ""),
  str => str.replace(/[\s_]+/g, "-"),
  str => str.replace(/-+/g, "-"),
  str => str.slice(0, 60),
);

console.log("sanitize('  Hello <World>  '):", sanitize('  Hello <World>  '));
console.log("toTitleCase('hello world'):   ", toTitleCase("hello world"));
console.log("generateSlug('  My  Blog Post!! 2025  '):", generateSlug("  My  Blog Post!! 2025  "));

// ── P2-B: E-Commerce Order Pipeline ──────────────────────────
const applyDiscounts = order => ({
  ...order,
  items: order.items.map(item => ({
    ...item,
    price: item.isVIP ? item.price * 0.85 : item.price,
  })),
});

const calculateSubtotals = order => ({
  ...order,
  items: order.items.map(item => ({
    ...item,
    subtotal: +(item.price * item.qty).toFixed(2),
  })),
});

const applyOrderDiscount = order => {
  const subtotal = order.items.reduce((s, i) => s + i.subtotal, 0);
  const discount = subtotal > 200 ? 0.1 : 0;
  return { ...order, subtotal, discount, discountAmount: +(subtotal * discount).toFixed(2) };
};

const addTaxAndTotal = order => {
  const taxable = order.subtotal - order.discountAmount;
  const tax     = +(taxable * 0.08).toFixed(2);
  const total   = +(taxable + tax).toFixed(2);
  return { ...order, tax, total };
};

const addOrderMeta = order => ({
  ...order,
  orderId: `ORD-${Date.now()}`,
  status: "pending",
  createdAt: new Date().toISOString(),
});

const processOrder2 = pipe(
  applyDiscounts,
  calculateSubtotals,
  applyOrderDiscount,
  addTaxAndTotal,
  addOrderMeta,
);

const rawOrder = {
  customerId: "CUST-123",
  isVIP: true,
  items: [
    { sku: "A1", name: "Widget", price: 50.00, qty: 3 },
    { sku: "B2", name: "Gadget", price: 120.00, qty: 1 },
  ],
};

const processedOrder = processOrder2(rawOrder);
console.log("\nProcessed Order:");
console.log(`  Order ID: ${processedOrder.orderId}`);
console.log(`  Subtotal: $${processedOrder.subtotal}`);
console.log(`  Discount: $${processedOrder.discountAmount} (${processedOrder.discount * 100}%)`);
console.log(`  Tax:      $${processedOrder.tax}`);
console.log(`  Total:    $${processedOrder.total}`);

// ── P2-C: Validator Factory using Composition ─────────────────
function createValidator(...rules) {
  return function validate(value) {
    const errors = rules
      .map(rule => rule(value))
      .filter(result => result !== null);
    return {
      valid: errors.length === 0,
      errors,
      value,
    };
  };
}

// Individual rules — pure functions returning error message or null
const required      = val => (val == null || val === "") ? "Field is required" : null;
const minLength     = n  => val => val.length < n  ? `Minimum ${n} characters` : null;
const maxLength     = n  => val => val.length > n  ? `Maximum ${n} characters` : null;
const hasUppercase  = val => /[A-Z]/.test(val)  ? null : "Must contain uppercase letter";
const hasNumber     = val => /[0-9]/.test(val)  ? null : "Must contain a number";
const hasSpecial    = val => /[^a-zA-Z0-9]/.test(val) ? null : "Must contain special character";
const isEmail       = val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? null : "Invalid email format";

const validatePassword = createValidator(
  required,
  minLength(8),
  maxLength(64),
  hasUppercase,
  hasNumber,
  hasSpecial,
);

const validateEmail = createValidator(required, isEmail);

console.log("\nValidator results:");
console.log("password 'abc':", validatePassword("abc"));
console.log("password 'Secure@123':", validatePassword("Secure@123"));
console.log("email 'notanemail':", validateEmail("notanemail"));
console.log("email 'user@test.com':", validateEmail("user@test.com"));


// ============================================================
// PRACTICE 3: REWRITE IMPERATIVE → FUNCTIONAL STYLE
// ============================================================
console.log("\n========== PRACTICE 3: IMPERATIVE → FUNCTIONAL ==========\n");

const students = [
  { name: "Alice", scores: [88, 92, 79, 95, 84] },
  { name: "Bob",   scores: [70, 65, 72, 68, 75] },
  { name: "Carol", scores: [95, 98, 92, 97, 99] },
  { name: "Dave",  scores: [55, 60, 58, 52, 62] },
  { name: "Eve",   scores: [80, 85, 88, 82, 79] },
];

// ── P3-A: Student averages ────────────────────────────────────

// IMPERATIVE version:
const imperative_averages = [];
for (let i = 0; i < students.length; i++) {
  let sum = 0;
  for (let j = 0; j < students[i].scores.length; j++) {
    sum += students[i].scores[j];
  }
  const avg = sum / students[i].scores.length;
  imperative_averages.push({ name: students[i].name, avg: Math.round(avg) });
}

// FUNCTIONAL version:
const avg = scores => scores.reduce((a, b) => a + b, 0) / scores.length;
const toAverageRecord = student => ({ name: student.name, avg: Math.round(avg(student.scores)) });
const functional_averages = students.map(toAverageRecord);

console.log("Student averages (functional):");
functional_averages.forEach(s => console.log(`  ${s.name}: ${s.avg}`));

// ── P3-B: Grade assignment ────────────────────────────────────

// IMPERATIVE:
const imperative_graded = [];
for (const student of functional_averages) {
  let grade;
  if (student.avg >= 90) grade = "A";
  else if (student.avg >= 80) grade = "B";
  else if (student.avg >= 70) grade = "C";
  else if (student.avg >= 60) grade = "D";
  else grade = "F";
  imperative_graded.push({ ...student, grade });
}

// FUNCTIONAL:
const gradeScale = [
  { min: 90, grade: "A" },
  { min: 80, grade: "B" },
  { min: 70, grade: "C" },
  { min: 60, grade: "D" },
  { min:  0, grade: "F" },
];

const assignGrade = avg =>
  (gradeScale.find(g => avg >= g.min) || gradeScale[gradeScale.length - 1]).grade;

const withGrades = students =>
  students
    .map(toAverageRecord)
    .map(s => ({ ...s, grade: assignGrade(s.avg) }));

console.log("\nStudents with grades (functional):");
withGrades(students).forEach(s => console.log(`  ${s.name}: ${s.avg} → ${s.grade}`));

// ── P3-C: Stats report ────────────────────────────────────────

// IMPERATIVE:
function imperativeStats(students) {
  let highest = -Infinity;
  let lowest  =  Infinity;
  let total   = 0;
  let aCount  = 0;
  for (const s of students) {
    const a = Math.round(avg(s.scores));
    if (a > highest) highest = a;
    if (a < lowest)  lowest  = a;
    total += a;
    if (a >= 90) aCount++;
  }
  return { highest, lowest, classAvg: Math.round(total / students.length), aCount };
}

// FUNCTIONAL:
function functionalStats(students) {
  const averages = students.map(s => Math.round(avg(s.scores)));
  return {
    highest:  Math.max(...averages),
    lowest:   Math.min(...averages),
    classAvg: Math.round(averages.reduce((a, b) => a + b, 0) / averages.length),
    aCount:   averages.filter(a => a >= 90).length,
  };
}

const stats = functionalStats(students);
console.log("\nClass stats (functional):");
console.log(`  Highest avg:   ${stats.highest}`);
console.log(`  Lowest avg:    ${stats.lowest}`);
console.log(`  Class average: ${stats.classAvg}`);
console.log(`  A students:    ${stats.aCount}`);

// ── P3-D: Shopping cart total ─────────────────────────────────

// IMPERATIVE:
function imperativeCartTotal(cart) {
  let total = 0;
  for (const item of cart) {
    let price = item.price;
    if (item.discount) price = price * (1 - item.discount);
    total += price * item.quantity;
  }
  return Math.round(total * 100) / 100;
}

// FUNCTIONAL:
const effectivePrice = item =>
  item.discount ? item.price * (1 - item.discount) : item.price;
const lineTotal = item => effectivePrice(item) * item.quantity;
const cartTotal = cart => +cart.reduce((sum, item) => sum + lineTotal(item), 0).toFixed(2);

const cart = [
  { name: "Laptop Stand", price: 34.99, quantity: 2, discount: 0.1 },
  { name: "Keyboard",     price: 89.99, quantity: 1, discount: 0   },
  { name: "Mouse",        price: 45.00, quantity: 1, discount: 0.2 },
];

console.log("\nCart total (imperative):", imperativeCartTotal(cart));
console.log("Cart total (functional):", cartTotal(cart));
console.log("Both match:", imperativeCartTotal(cart) === cartTotal(cart));

console.log("\n==========================================");
console.log(" Day 15 — Functional Programming — Complete!");
console.log("==========================================\n");
