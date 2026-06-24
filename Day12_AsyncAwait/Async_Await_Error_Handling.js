// ============================================================
// DAY 12 — ASYNC/AWAIT & ERROR HANDLING
// JavaScript + Playwright Training
// ============================================================
// HOW TO RUN:
//   node Day12_AsyncAwait/Async_Await_Error_Handling.js
//
// fetch() REQUIRES Node.js 18+
// Check your version: node --version
// All other code works on Node.js 14+
// ============================================================

"use strict";

// ════════════════════════════════════════════════════════════
// SECTION 1 — async FUNCTIONS
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  An async function is a function that ALWAYS returns    │
  │  a Promise, no matter what you return inside it.        │
  │                                                         │
  │  Declaring:                                             │
  │    async function foo() { ... }                         │
  │    const foo = async () => { ... }                      │
  │    const obj = { async method() { ... } }               │
  │    class A { async method() { ... } }                   │
  └─────────────────────────────────────────────────────────┘

  RETURN BEHAVIOR:
  ─────────────────
  return 42          → Promise.resolve(42)  (fulfilled with 42)
  return             → Promise.resolve(undefined)
  throw new Error()  → Promise.reject(error) (rejected)
  return aPromise    → That promise (not double-wrapped)

  WHY async FUNCTIONS EXIST:
  ───────────────────────────
  They allow you to write async code that LOOKS synchronous.
  Instead of chaining .then(), you write sequential statements
  and use 'await' to pause execution until a Promise settles.

  IMPORTANT: The async function body runs SYNCHRONOUSLY until
  the first 'await'. After that, the rest is a microtask.
*/

console.log("\n════════════════════════════════════════════════");
console.log("  DAY 12 — ASYNC/AWAIT & ERROR HANDLING          ");
console.log("════════════════════════════════════════════════");

console.log("\n── Section 1: async functions ──");

// async function ALWAYS returns a Promise
async function getValue() { return 42; }
async function getString() { return "hello"; }
async function getNothing() { /* no return */ }
async function throwIt() { throw new Error("boom"); }

getValue().then(v => console.log("  async return 42   → Promise:", v));
getString().then(v => console.log("  async return str  → Promise:", v));
getNothing().then(v => console.log("  async no return   → Promise:", v));
throwIt().catch(e => console.log("  async throw       → rejected:", e.message));

// async arrow function
const fetchData = async (id) => {
  return { id, name: "Alice" };
};
fetchData(1).then(u => console.log("  async arrow fn result:", u));

// async class method
class UserService {
  async getUser(id) {
    return { id, name: "Bob", role: "admin" };
  }
}
new UserService().getUser(5).then(u => console.log("  async class method:", u.name));

// Execution order: sync runs first, then async body continues as microtask
console.log("  [1] Before async call");
async function asyncOrder() {
  console.log("  [2] Inside async fn — sync until first await");
  return "done";
}
asyncOrder().then(v => console.log("  [4] .then() from async fn:", v));
console.log("  [3] After async call (before .then fires)");
// Order: 1 → 2 → 3 → 4

// ════════════════════════════════════════════════════════════
// SECTION 2 — await KEYWORD
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  'await' pauses execution of the async function         │
  │  until the awaited Promise settles.                     │
  │                                                         │
  │  const result = await somePromise;                      │
  │  // result = resolved value                             │
  │  // if rejected → throws the rejection reason           │
  └─────────────────────────────────────────────────────────┘

  RULES:
  ───────
  1. Can ONLY be used inside an async function (or module top-level)
  2. await pauses ONLY the current async function — not the whole program
  3. Other code outside the async function continues to run
  4. await works on any "thenable" (Promise or thenable object)
  5. await on a non-Promise value → wraps in Promise.resolve() first

  WHAT 'await' ACTUALLY DOES:
  ────────────────────────────
  const data = await fetch('/api/users');
  // ↑ is syntactic sugar for:
  fetch('/api/users').then(data => {
    // rest of the function continues here
  });

  The function "pauses" at the await, but doesn't block the event loop.
  Other async tasks (timers, other awaits) can run during this pause.

  await vs .then() COMPARISON:
  ──────────────────────────────
  ❌ Promise chain style:
    fetchUser(1)
      .then(user => fetchOrders(user.id))
      .then(orders => processOrders(orders))
      .then(result => console.log(result))
      .catch(err => console.error(err));

  ✅ async/await style:
    async function loadDashboard() {
      try {
        const user   = await fetchUser(1);
        const orders = await fetchOrders(user.id);
        const result = await processOrders(orders);
        console.log(result);
      } catch (err) {
        console.error(err);
      }
    }

  TOP-LEVEL AWAIT (ES2022 modules only):
  ────────────────────────────────────────
  // In .mjs files or with "type": "module" in package.json:
  const data = await fetch('/api/data'); // no async wrapper needed
  // NOT available in CommonJS (.js with require())
*/

console.log("\n── Section 2: await keyword ──");

// Helper: returns a Promise after delay
function delay(ms, value) {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, msg) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(msg)), ms));
}

// Basic await usage
async function basicAwait() {
  console.log("  basicAwait: starting");
  const result = await delay(100, "resolved value");
  console.log("  basicAwait: got:", result); // paused here for 100ms
  const num    = await Promise.resolve(99);
  console.log("  basicAwait: num:", num);
  const plain  = await 42;    // await on non-Promise → wraps in Promise.resolve(42)
  console.log("  basicAwait: plain await:", plain);
}
basicAwait();

// await doesn't block OTHER code
async function demonstrate_nonblocking() {
  console.log("  [A] non-blocking start");
  await delay(200, null); // pauses THIS function, not everything else
  console.log("  [D] non-blocking end (after 200ms pause)");
}
demonstrate_nonblocking();
console.log("  [B] This runs WHILE demonstrate_nonblocking is paused");
setTimeout(() => console.log("  [C] setTimeout also runs during await"), 50);
// Order: A → B → C → D

// await for rejection — caught by try/catch
async function awaitRejection() {
  try {
    const value = await failAfter(150, "API call failed");
    console.log("  won't reach here");
  } catch (err) {
    console.log("  ✅ await rejection caught:", err.message);
  }
}
awaitRejection();

// ════════════════════════════════════════════════════════════
// SECTION 3 — async/await WITH PROMISES
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  async/await is 100% built ON TOP of Promises.          │
  │  You can mix them freely:                               │
  │    • await a Promise                                    │
  │    • return a Promise from async function               │
  │    • call async function with .then()                   │
  └─────────────────────────────────────────────────────────┘

  CONVERSION TABLE: Promise chains → async/await
  ────────────────────────────────────────────────
  Promise chain                    │ async/await
  ─────────────────────────────    │ ─────────────────────────────────
  .then(v => { ... })              │ const v = await promise;
  .catch(e => { ... })             │ try { } catch(e) { }
  .finally(() => { ... })          │ try { } finally { }
  return p1.then(() => p2)         │ await p1; return await p2;
  Promise.all([p1, p2])            │ const [r1, r2] = await Promise.all([p1, p2])
  Promise.race([p1, p2])           │ const r = await Promise.race([p1, p2])

  SEQUENTIAL vs PARALLEL with async/await:
  ──────────────────────────────────────────
  ❌ SEQUENTIAL (one by one — SLOW):
    const r1 = await fetch('/api/1');  // waits for this
    const r2 = await fetch('/api/2');  // THEN starts this
    const r3 = await fetch('/api/3');  // THEN starts this
    // Total time: 1s + 1s + 1s = 3s

  ✅ PARALLEL (all at once — FAST):
    const [r1, r2, r3] = await Promise.all([
      fetch('/api/1'),
      fetch('/api/2'),
      fetch('/api/3'),
    ]);
    // Total time: ~1s (all run simultaneously)

  ⚠️ COMMON MISTAKE — await in loop:
    for (const id of ids) {
      const data = await fetchUser(id); // SEQUENTIAL! One at a time
    }
  ✅ CORRECT parallel loop:
    const results = await Promise.all(ids.map(id => fetchUser(id)));
*/

console.log("\n── Section 3: async/await with Promises ──");

// Simulate async operations
function fetchUser(id) {
  return delay(150, { id, name: `User_${id}`, role: id === 1 ? "admin" : "user" });
}
function fetchOrders(userId) {
  return delay(100, [{ id: 101, userId, product: "Laptop" }, { id: 102, userId, product: "Mouse" }]);
}
function fetchPermissions(role) {
  return delay(80, role === "admin" ? ["read", "write", "delete"] : ["read"]);
}

// REWRITE Day 11's Promise chain → async/await (Practice requirement)
console.log("  Practice: Rewriting Promise chain as async/await:");

// ❌ OLD Promise chain style (Day 11)
function loadDashboardPromiseChain(userId) {
  return fetchUser(userId)
    .then(user => {
      return fetchOrders(user.id)
        .then(orders => ({ user, orders })); // nesting to carry 'user' forward
    })
    .then(({ user, orders }) => {
      return fetchPermissions(user.role)
        .then(perms => ({ user, orders, perms }));
    })
    .then(({ user, orders, perms }) => {
      console.log(`  [chain] ${user.name} | ${orders.length} orders | perms: ${perms.join(", ")}`);
    });
}

// ✅ NEW async/await style — cleaner, flat, readable
async function loadDashboardAsync(userId) {
  const user   = await fetchUser(userId);
  const orders = await fetchOrders(user.id);
  const perms  = await fetchPermissions(user.role);
  console.log(`  [await] ${user.name} | ${orders.length} orders | perms: ${perms.join(", ")}`);
  return { user, orders, perms }; // return data for further use
}

loadDashboardPromiseChain(1);
loadDashboardAsync(1);

// Sequential vs Parallel timing demo
async function compareTimings() {
  // SEQUENTIAL
  let start = Date.now();
  const u1 = await fetchUser(1);
  const u2 = await fetchUser(2);
  const u3 = await fetchUser(3);
  console.log(`  Sequential: ${Date.now() - start}ms (should be ~450ms)`);

  // PARALLEL with Promise.all
  start = Date.now();
  const [a, b, c] = await Promise.all([fetchUser(4), fetchUser(5), fetchUser(6)]);
  console.log(`  Parallel:   ${Date.now() - start}ms (should be ~150ms)`);
}
setTimeout(() => compareTimings(), 400);

// Mixing async/await with .then()
const userPromise = loadDashboardAsync(2)
  .then(data => console.log("  .then() after async fn — user:", data.user.name))
  .catch(err => console.log("  error:", err.message));

// ════════════════════════════════════════════════════════════
// SECTION 4 — try...catch...finally
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  try   — code that might throw an error                 │
  │  catch  — handles the error                             │
  │  finally — always runs (cleanup)                        │
  └─────────────────────────────────────────────────────────┘

  SYNTAX VARIATIONS:
  ───────────────────
  try { ... } catch(e) { ... }           // most common
  try { ... } finally { ... }            // cleanup without error handling
  try { ... } catch(e) { ... } finally { ... }  // full form

  IMPORTANT RULES:
  ─────────────────
  1. catch(e) receives the thrown value (can be Error, string, number, anything)
  2. finally ALWAYS runs — even if try returns or catch returns
  3. If try returns a value AND finally returns a value, FINALLY wins
  4. If try throws AND finally returns, the throw is SUPPRESSED (dangerous!)
  5. You can re-throw errors: catch(e) { if (canHandle(e)) fix(); else throw e; }
  6. Optional catch binding (ES2019): catch { ... } (no (e) required if unused)

  FINALLY TRAP:
  ──────────────
  function example() {
    try { return 1; } finally { return 2; }  // returns 2! finally overrides
  }
  → Always avoid returning from finally.

  NESTED try/catch:
  ──────────────────
  try {
    try { throw new Error("inner"); }
    catch(e) { console.log("inner caught"); throw e; } // re-throw to outer
  } catch(e) { console.log("outer caught:", e.message); }
*/

console.log("\n── Section 4: try...catch...finally ──");

// Basic try/catch
function divide(a, b) {
  try {
    if (b === 0) throw new Error("Division by zero");
    return a / b;
  } catch (e) {
    console.log("  caught:", e.message);
    return null;
  }
}
console.log("  10/2 =", divide(10, 2));
console.log("  10/0 =", divide(10, 0));

// try/catch/finally
function withCleanup() {
  let resource = "opened";
  try {
    console.log("  resource:", resource);
    throw new Error("Something went wrong");
  } catch (e) {
    console.log("  catch:", e.message);
  } finally {
    resource = "closed";
    console.log("  finally: resource", resource); // ALWAYS runs
  }
}
withCleanup();

// finally always runs — even with return
function finallyWithReturn() {
  try {
    return "from try";
  } finally {
    console.log("  finally runs even when try returns");
    // DON'T return here — would suppress try's return value
  }
}
console.log("  result:", finallyWithReturn()); // "from try"

// try/catch in async function
async function asyncTryCatch() {
  try {
    const result = await failAfter(100, "Async operation failed");
    console.log("  won't reach");
  } catch (e) {
    console.log("  async try/catch caught:", e.message);
  } finally {
    console.log("  async finally: hide loading spinner");
  }
}
asyncTryCatch();

// Catching different error types
async function catchTyped() {
  try {
    null.property; // TypeError
  } catch (e) {
    if (e instanceof TypeError)    console.log("  TypeError caught:", e.message);
    else if (e instanceof RangeError) console.log("  RangeError caught:", e.message);
    else throw e; // re-throw unknown errors
  }
}
catchTyped();

// Optional catch binding (ES2019)
function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch { // no (e) — unused
    return null;
  }
}
console.log("  safeParse valid:   ", safeParse('{"a":1}'));
console.log("  safeParse invalid: ", safeParse("not json"));

// ════════════════════════════════════════════════════════════
// SECTION 5 — THROWING CUSTOM ERRORS
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  You can throw ANY value: throw 'string', throw 42,     │
  │  but BEST PRACTICE is to throw Error objects so you get │
  │  a .stack trace.                                        │
  │                                                         │
  │  throw new Error('message');        // base Error       │
  │  throw new TypeError('...');        // built-in type    │
  │  throw new CustomError('...');      // your own class   │
  └─────────────────────────────────────────────────────────┘

  CREATING CUSTOM ERROR CLASSES:
  ────────────────────────────────
  class ValidationError extends Error {
    constructor(message, field) {
      super(message);         // sets this.message
      this.name = 'ValidationError';  // override name!
      this.field = field;     // custom property
    }
  }

  WHY SET this.name?
  ─────────────────
  Without it, e.name = 'Error' (from base class).
  Setting it: e.name = 'ValidationError' — useful for logging & filtering.

  ERROR CAUSE (ES2022):
  ──────────────────────
  new Error('High level message', { cause: originalError })
  // error.cause = originalError
  // Allows wrapping errors while preserving the original

  THROW ANYTHING — BUT DON'T:
  ─────────────────────────────
  throw "some string";    // DON'T — no stack trace
  throw 42;               // DON'T — confusing
  throw { msg: "oops" };  // DON'T — no stack trace
  throw new Error("...");  // DO — proper Error object with stack
*/

console.log("\n── Section 5: Custom Errors ──");

// Custom Error classes
class AppError extends Error {
  constructor(message, code, statusCode = 500) {
    super(message);
    this.name      = "AppError";
    this.code      = code;
    this.statusCode = statusCode;
    // Fix the prototype chain for instanceof to work correctly
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

class ValidationError extends AppError {
  constructor(message, field) {
    super(message, "VALIDATION_ERROR", 400);
    this.name  = "ValidationError";
    this.field = field;
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

class NotFoundError extends AppError {
  constructor(resource, id) {
    super(`${resource} with id ${id} not found`, "NOT_FOUND", 404);
    this.name     = "NotFoundError";
    this.resource = resource;
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

class NetworkError extends AppError {
  constructor(message, url) {
    super(message, "NETWORK_ERROR", 503);
    this.name = "NetworkError";
    this.url  = url;
    Object.setPrototypeOf(this, NetworkError.prototype);
  }
}

// Using custom errors
function validateUser(user) {
  if (!user.name || user.name.trim() === "") {
    throw new ValidationError("Name is required", "name");
  }
  if (!user.email || !user.email.includes("@")) {
    throw new ValidationError("Email is invalid", "email");
  }
  if (!user.age || user.age < 0 || user.age > 150) {
    throw new ValidationError("Age must be 0-150", "age");
  }
  return true;
}

// Test custom errors
try {
  validateUser({ name: "Alice", email: "not-an-email", age: 25 });
} catch (e) {
  if (e instanceof ValidationError) {
    console.log(`  ValidationError: ${e.message} (field: ${e.field}, code: ${e.code})`);
  }
}

try {
  throw new NotFoundError("User", 42);
} catch (e) {
  console.log(`  NotFoundError: ${e.message} (status: ${e.statusCode})`);
  console.log(`  instanceof NotFoundError: ${e instanceof NotFoundError}`);
  console.log(`  instanceof AppError:      ${e instanceof AppError}`);
  console.log(`  instanceof Error:         ${e instanceof Error}`);
}

// Error cause (ES2022)
async function fetchWithCause() {
  try {
    throw new Error("Database connection refused");
  } catch (dbError) {
    // Wrap with context while preserving original
    throw new AppError("Failed to load user dashboard", "DB_ERROR", 500);
    // In real code: new Error('...', { cause: dbError })
    // error.cause = dbError
  }
}

// Re-throwing pattern — handle what you can, re-throw the rest
function processRequest(data) {
  try {
    validateUser(data);
    return { success: true };
  } catch (e) {
    if (e instanceof ValidationError) {
      return { success: false, error: e.message, field: e.field };
    }
    throw e; // ← re-throw unknown errors — don't swallow them!
  }
}
console.log("  processRequest bad email:", processRequest({ name: "X", email: "bad", age: 25 }));
console.log("  processRequest good:     ", processRequest({ name: "Alice", email: "a@b.com", age: 25 }));

// ════════════════════════════════════════════════════════════
// SECTION 6 — BUILT-IN ERROR TYPES
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  JavaScript has 7 built-in Error types:                 │
  │                                                         │
  │  Error         — base type                              │
  │  SyntaxError   — invalid JS syntax                      │
  │  ReferenceError — undefined variable                    │
  │  TypeError     — wrong type operation                   │
  │  RangeError    — value out of valid range               │
  │  URIError      — invalid URI in encode/decode           │
  │  EvalError     — error in eval() (legacy, rare)         │
  │  AggregateError — multiple errors (Promise.any)         │
  └─────────────────────────────────────────────────────────┘

  WHEN EACH OCCURS:
  ──────────────────
  SyntaxError:
    JSON.parse("not json")       // ← throws SyntaxError
    // const x = {;             // ← SyntaxError at parse time (can't be caught)
    eval("let = 5")              // ← SyntaxError from eval (can be caught)

  ReferenceError:
    console.log(undeclaredVar)   // ReferenceError: undeclaredVar is not defined
    // Note: typeof undeclaredVar → 'undefined' (NO error)

  TypeError:
    null.property                // TypeError: Cannot read properties of null
    undefined()                  // TypeError: undefined is not a function
    (42).toUpperCase()           // TypeError: is not a function
    const x = 1; x = 2;         // TypeError: Assignment to constant variable

  RangeError:
    new Array(-1)                // RangeError: Invalid array length
    (1.234).toFixed(200)         // RangeError: toFixed() digits out of range
    function f() { return f(); } // RangeError: Maximum call stack size exceeded (recursion)

  URIError:
    decodeURIComponent('%')      // URIError: URI malformed

  AggregateError:
    Promise.any([p1, p2]) when all reject → AggregateError with .errors array
*/

console.log("\n── Section 6: Built-in Error Types ──");

// SyntaxError — from JSON.parse
try {
  JSON.parse("{ bad json }");
} catch (e) {
  console.log(`  SyntaxError: ${e.name} — ${e.message.slice(0, 50)}`);
}

// ReferenceError
try {
  const value = undeclaredVariable; // eslint-disable-line no-undef
} catch (e) {
  console.log(`  ReferenceError: ${e.name} — ${e.message}`);
}

// TypeError
try {
  null.someProperty;
} catch (e) {
  console.log(`  TypeError: ${e.name} — ${e.message}`);
}

try {
  const fn = undefined;
  fn(); // not a function
} catch (e) {
  console.log(`  TypeError: ${e.name} — ${e.message}`);
}

// RangeError
try {
  new Array(-1);
} catch (e) {
  console.log(`  RangeError: ${e.name} — ${e.message}`);
}

try {
  const n = 1.5;
  n.toFixed(200); // max is 100
} catch (e) {
  console.log(`  RangeError: ${e.name} — ${e.message}`);
}

// Maximum call stack (stack overflow)
try {
  function infiniteRecursion() { return infiniteRecursion(); }
  infiniteRecursion();
} catch (e) {
  console.log(`  Stack overflow: ${e.name} — ${e.message.slice(0, 45)}`);
}

// URIError
try {
  decodeURIComponent("%");
} catch (e) {
  console.log(`  URIError: ${e.name} — ${e.message}`);
}

// Using error type in switch
function handleError(e) {
  switch (e.constructor) {
    case TypeError:      return `Type issue: ${e.message}`;
    case RangeError:     return `Range issue: ${e.message}`;
    case SyntaxError:    return `Syntax issue: ${e.message}`;
    case ValidationError:return `Validation: ${e.message} (field: ${e.field})`;
    default:             return `Unknown error: ${e.message}`;
  }
}

console.log("  handleError(TypeError):", handleError(new TypeError("bad type")));
console.log("  handleError(ValidationError):", handleError(new ValidationError("bad", "email")));

// ════════════════════════════════════════════════════════════
// SECTION 7 — ERROR OBJECT PROPERTIES
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  Every Error object has these properties:               │
  │                                                         │
  │  error.name     → string: 'Error', 'TypeError', etc.   │
  │  error.message  → human-readable description            │
  │  error.stack    → string: error + stack trace           │
  │  error.cause    → (ES2022) the original/wrapped error   │
  └─────────────────────────────────────────────────────────┘

  error.stack FORMAT:
  ────────────────────
  Error: Something went wrong
      at functionName (file.js:10:15)
      at callerFunction (file.js:25:5)
      at Object.<anonymous> (file.js:30:1)
      at Module._compile (internal/modules/cjs/loader.js:...)
      ...

  The first line = error.name + ': ' + error.message
  Remaining lines = call frames (function name, file, line:col)

  error.cause (ES2022):
  ──────────────────────
  try {
    await db.query('...');
  } catch (dbError) {
    throw new Error('Failed to load data', { cause: dbError });
    // new error wraps the original; error.cause = dbError
  }

  // Accessing:
  catch (e) {
    console.log(e.message);       // 'Failed to load data'
    console.log(e.cause.message); // original db error message
  }
*/

console.log("\n── Section 7: Error object properties ──");

const err = new Error("Something went wrong");

console.log("  error.name:    ", err.name);      // 'Error'
console.log("  error.message: ", err.message);   // 'Something went wrong'
console.log("  error.stack (first 2 lines):");
err.stack.split("\n").slice(0, 2).forEach(line => console.log("   ", line));

// Custom error properties
const valErr = new ValidationError("Email is invalid", "email");
console.log("\n  custom error.name:    ", valErr.name);    // 'ValidationError'
console.log("  custom error.message: ", valErr.message);  // 'Email is invalid'
console.log("  custom error.field:   ", valErr.field);    // 'email'
console.log("  custom error.code:    ", valErr.code);     // 'VALIDATION_ERROR'

// Error.cause (ES2022)
const dbError   = new Error("Connection timeout");
const appError  = new Error("Failed to fetch user", { cause: dbError });
console.log("\n  error.cause.message:", appError.cause?.message); // 'Connection timeout'

// Inspecting error.stack programmatically
function parseStackTrace(stack) {
  return stack.split("\n")
    .slice(1) // skip first line (error message)
    .map(line => line.trim())
    .filter(line => line.startsWith("at "))
    .map(line => {
      const match = line.match(/at (.+) \((.+):(\d+):(\d+)\)/) ||
                    line.match(/at (.+):(\d+):(\d+)/);
      return match ? { fn: match[1], loc: match[2] || "unknown" } : { raw: line };
    });
}

const frames = parseStackTrace(err.stack);
console.log("\n  parsed stack frames (first 3):");
frames.slice(0, 3).forEach((f, i) => console.log(`   [${i}] ${f.fn || f.raw}`));

// ════════════════════════════════════════════════════════════
// SECTION 8 — HANDLING ERRORS IN ASYNC FUNCTIONS
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  5 PATTERNS for async error handling:                   │
  │                                                         │
  │  1. try/catch inside async function       (recommended) │
  │  2. .catch() on the call site             (also fine)   │
  │  3. Wrapper/Helper function               (DRY pattern) │
  │  4. Global handler                        (safety net)  │
  │  5. Result tuple pattern                  (Go-style)    │
  └─────────────────────────────────────────────────────────┘

  PATTERN 1: try/catch inside async (most common)
  ─────────────────────────────────────────────────
  async function loadData() {
    try {
      const data = await fetch('/api/data');
      return await data.json();
    } catch (err) {
      console.error('Load failed:', err);
      return null; // or throw, or return default
    }
  }

  PATTERN 2: .catch() at call site
  ──────────────────────────────────
  async function loadData() {
    const data = await fetch('/api/data');  // if this rejects, propagates up
    return data.json();
  }
  loadData().catch(err => console.error('Caller handles error:', err));

  PATTERN 3: Result Tuple (Go-style) — avoids try/catch everywhere
  ─────────────────────────────────────────────────────────────────
  async function safe(promise) {
    try {
      const data = await promise;
      return [null, data];       // [error, result]
    } catch (err) {
      return [err, null];
    }
  }
  const [err, user] = await safe(fetchUser(1));
  if (err) { handleError(err); return; }
  console.log(user.name);

  PATTERN 4: Global unhandled rejection handler
  ────────────────────────────────────────────────
  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection:', reason);
    process.exit(1); // or graceful shutdown
  });
  // In browser:
  window.addEventListener('unhandledrejection', e => {
    console.error('Unhandled promise rejection:', e.reason);
  });

  COMMON MISTAKES:
  ─────────────────
  ❌ Swallowing errors:
     async function bad() {
       try { await fetch(...); } catch(e) {} // silent failure!
     }
  
  ❌ Missing await → unhandled rejection:
     async function bad2() {
       fetchUser(1); // Promise returned but NOT awaited — errors silently lost!
     }
  
  ❌ Mixing .catch() and try/catch badly:
     try {
       await fetchUser(1).catch(e => null); // .catch() eats the error
       // try/catch never fires because .catch() already handled it
     } catch(e) { ... } // never reached
*/

console.log("\n── Section 8: Error handling patterns ──");

// PATTERN 1: try/catch inside async
async function fetchUserSafe(id) {
  try {
    if (id <= 0) throw new RangeError("id must be positive");
    const user = await delay(100, { id, name: `User_${id}` });
    console.log("  Pattern 1: got user:", user.name);
    return user;
  } catch (e) {
    if (e instanceof RangeError) {
      console.log("  Pattern 1: invalid id:", e.message);
      return null;
    }
    throw e; // re-throw unexpected errors
  } finally {
    console.log("  Pattern 1: cleanup (always)");
  }
}
fetchUserSafe(1);
fetchUserSafe(-1);

// PATTERN 2: .catch() at call site
async function fetchUserRaw(id) {
  const user = await delay(100, { id, name: `User_${id}` });
  if (id === 0) throw new Error("User 0 not found");
  return user;
}
fetchUserRaw(2).then(u => console.log("  Pattern 2: success:", u.name));
fetchUserRaw(0).catch(e => console.log("  Pattern 2: catch at call site:", e.message));

// PATTERN 3: Result Tuple (Go-style) ★★ very clean
async function safe(promise) {
  try {
    const data = await promise;
    return [null, data];
  } catch (err) {
    return [err, null];
  }
}

async function useResultTuple() {
  const [err1, user1] = await safe(delay(100, { name: "Alice" }));
  if (!err1) console.log("  Pattern 3 success: got", user1.name);

  const [err2, user2] = await safe(failAfter(100, "not found"));
  if (err2) console.log("  Pattern 3 error:  ", err2.message);
}
useResultTuple();

// PATTERN 4: Global handler (set once at app entry point)
process.on("unhandledRejection", (reason) => {
  // In production: log to error service, then graceful shutdown
  console.log("  [GLOBAL] Unhandled rejection caught:", reason?.message || reason);
});
// Trigger it:
setTimeout(() => {
  const silentRejection = Promise.reject(new Error("I have no .catch()!"));
  // Node.js will call our unhandledRejection handler
}, 500);

// Multiple awaits with different error strategies
async function loginFlow(credentials) {
  // Step 1: validate (sync throw)
  try { validateUser(credentials); }
  catch (e) {
    if (e instanceof ValidationError)
      return { ok: false, step: "validate", error: e.message, field: e.field };
    throw e;
  }

  // Step 2: authenticate (async)
  const [authErr, session] = await safe(delay(100, { token: "jwt_xyz", userId: 1 }));
  if (authErr) return { ok: false, step: "auth", error: authErr.message };

  // Step 3: load profile
  const [profileErr, profile] = await safe(delay(80, { name: "Alice" }));
  if (profileErr) return { ok: false, step: "profile", error: profileErr.message };

  return { ok: true, session, profile };
}

loginFlow({ name: "Alice", email: "alice@test.com", age: 25 })
  .then(r => console.log("  loginFlow success:", r.ok, r.profile?.name));

loginFlow({ name: "", email: "alice@test.com", age: 25 })
  .then(r => console.log("  loginFlow failure:", r.step, r.error));

// ════════════════════════════════════════════════════════════
// SECTION 9 — CHAINING WITH async/await
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  async/await handles chaining with sequential code.     │
  │  For parallel, combine with Promise.all/race/any.       │
  └─────────────────────────────────────────────────────────┘

  PATTERNS:
  ──────────
  1. Sequential chain — each step depends on previous
  2. Parallel with Promise.all — independent steps
  3. Fan-out then fan-in — start parallel, collect results
  4. Conditional chains — await based on condition
  5. Loop chains — await inside for...of

  ASYNC/AWAIT + FOR...OF (sequential loop):
  ───────────────────────────────────────────
  for (const id of ids) {
    const data = await fetchUser(id); // one at a time
    process(data);
  }

  ASYNC/AWAIT + PROMISE.ALL (parallel loop):
  ────────────────────────────────────────────
  const results = await Promise.all(ids.map(id => fetchUser(id)));
  results.forEach(process);

  AVOID async INSIDE forEach/map:
  ─────────────────────────────────
  // ❌ forEach doesn't wait for async callbacks:
  ids.forEach(async id => {
    const data = await fetchUser(id); // fires all concurrently, forEach returns void
    process(data); // uncertain order, unhandled errors
  });
  // ✅ Use for...of for sequential OR Promise.all(ids.map()) for parallel
*/

console.log("\n── Section 9: Chaining with async/await ──");

// Pattern 1: Sequential chain
async function sequentialChain() {
  console.log("  Sequential chain starting...");
  const user     = await fetchUser(1);
  const orders   = await fetchOrders(user.id);        // needs user.id
  const perms    = await fetchPermissions(user.role);  // needs user.role
  console.log(`  Sequential: ${user.name}, ${orders.length} orders, perms: [${perms}]`);
}
sequentialChain();

// Pattern 2: Parallel (independent operations)
async function parallelChain() {
  console.log("  Parallel chain starting...");
  // These don't depend on each other → run simultaneously
  const [user, config, flags] = await Promise.all([
    delay(150, { name: "Alice" }),
    delay(100, { theme: "dark" }),
    delay(80, ["feature_x", "feature_y"]),
  ]);
  console.log(`  Parallel: user=${user.name}, theme=${config.theme}, flags=${flags.join("|")}`);
}
parallelChain();

// Pattern 3: Fan-out then fan-in (mixed)
async function fanOutFanIn() {
  // Step 1: sequential — need user first
  const user = await fetchUser(1);
  // Step 2: fan-out — fetch orders AND perms in parallel
  const [orders, perms] = await Promise.all([
    fetchOrders(user.id),
    fetchPermissions(user.role),
  ]);
  // Step 3: merge results
  return { user, orders, perms };
}
fanOutFanIn().then(r =>
  console.log(`  Fan-out: ${r.user.name} | ${r.orders.length} orders | [${r.perms}]`)
);

// Pattern 4: Conditional chain
async function conditionalChain(userId, includeOrders = true) {
  const user = await fetchUser(userId);
  if (!includeOrders) return { user };       // early return
  const orders = await fetchOrders(user.id); // only if needed
  return { user, orders };
}
conditionalChain(1, false).then(r => console.log("  Conditional (no orders):", r.user.name));
conditionalChain(1, true).then(r => console.log("  Conditional (with orders):", r.orders.length));

// Pattern 5: Sequential loop with for...of
async function sequentialLoop(ids) {
  const results = [];
  for (const id of ids) {
    const user = await fetchUser(id); // ONE at a time
    results.push(user.name);
  }
  console.log("  Sequential loop results:", results.join(", "));
}
sequentialLoop([1, 2, 3]);

// Pattern 6: Parallel loop with Promise.all + map
async function parallelLoop(ids) {
  const users = await Promise.all(ids.map(id => fetchUser(id)));
  console.log("  Parallel loop results:", users.map(u => u.name).join(", "));
}
parallelLoop([1, 2, 3]);

// ════════════════════════════════════════════════════════════
// SECTION 10 — fetch() API (Practice requirement)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  fetch() is the modern browser/Node.js(18+) API for     │
  │  making HTTP requests. Returns a Promise.               │
  └─────────────────────────────────────────────────────────┘

  BASIC USAGE:
  ─────────────
  const response = await fetch(url, options);
  // response.ok = true if status 200-299
  // response.status = HTTP status code (200, 404, etc.)
  // response.json() → Promise<object>
  // response.text() → Promise<string>

  IMPORTANT: fetch() does NOT reject on HTTP errors (404, 500)!
  It only rejects on NETWORK failures (no internet, DNS failure).
  You MUST check response.ok or response.status manually.

  FETCH SYNTAX:
  ──────────────
  // GET
  const res = await fetch('https://api.example.com/users');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();

  // POST
  const res = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Alice' }),
  });

  // With Authorization
  const res = await fetch('/api/protected', {
    headers: { Authorization: `Bearer ${token}` },
  });
*/

console.log("\n── Section 10: fetch() API ──");

// ── SIMULATED fetch (since we may not have network access) ──
// This mirrors the EXACT fetch() API surface for learning purposes
function createMockFetch() {
  const mockData = {
    "https://jsonplaceholder.typicode.com/users/1":
      { id: 1, name: "Leanne Graham", email: "Sincere@april.biz", phone: "1-770-736-0988",
        address: { city: "Gwenborough" }, company: { name: "Romaguera-Crona" } },
    "https://jsonplaceholder.typicode.com/posts?userId=1":
      [{ id: 1, userId: 1, title: "sunt aut facere", body: "quia et suscipit..." },
       { id: 2, userId: 1, title: "qui est esse",    body: "est rerum tempore..." }],
    "https://jsonplaceholder.typicode.com/users/999":  null, // simulate 404
    "https://jsonplaceholder.typicode.com/todos/1":
      { id: 1, userId: 1, title: "delectus aut autem", completed: false },
  };

  return function mockFetch(url) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (url === "NETWORK_FAIL") {
          reject(new TypeError("Failed to fetch (network error)")); return;
        }
        const data = mockData[url];
        if (data === undefined) {
          reject(new Error(`No mock for ${url}`)); return;
        }
        // Mirrors real fetch() Response API
        const status = data === null ? 404 : 200;
        resolve({
          ok:     status >= 200 && status < 300,
          status,
          url,
          json:   () => Promise.resolve(data === null ? { error: "Not Found" } : data),
          text:   () => Promise.resolve(JSON.stringify(data)),
          headers: { get: (h) => h === "Content-Type" ? "application/json" : null },
        });
      }, 150);
    });
  };
}

// Replace global fetch with mock (for Node.js without real fetch)
const fetch = typeof globalThis.fetch === "function"
  ? globalThis.fetch   // Node.js 18+ real fetch
  : createMockFetch(); // our simulation

// ── PRACTICE 2: Fetch data from a public API ──
// Standard fetch wrapper with error handling
async function apiFetch(url, options = {}) {
  const response = await fetch(url, options);
  // fetch DOES NOT throw on HTTP errors! Must check response.ok
  if (!response.ok) {
    throw new AppError(
      `HTTP Error ${response.status} for ${url}`,
      `HTTP_${response.status}`,
      response.status
    );
  }
  return response.json(); // returns Promise
}

// GET single user
async function getUser(id) {
  console.log(`\n  [fetch] GET /users/${id}`);
  try {
    const user = await apiFetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    console.log(`  ✅ User: ${user.name} | ${user.email} | ${user.address.city}`);
    return user;
  } catch (e) {
    console.log(`  ❌ getUser error: [${e.code}] ${e.message}`);
    return null;
  }
}

// GET posts for a user
async function getUserPosts(userId) {
  console.log(`\n  [fetch] GET /posts?userId=${userId}`);
  try {
    const posts = await apiFetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    console.log(`  ✅ Found ${posts.length} posts:`);
    posts.forEach(p => console.log(`     - "${p.title}"`));
    return posts;
  } catch (e) {
    console.log(`  ❌ getUserPosts error:`, e.message);
    return [];
  }
}

// ── PRACTICE 3: Handle API errors gracefully ──
async function handleAPIErrors() {
  console.log("\n  --- Error Handling Scenarios ---");

  // Scenario A: 404 Not Found
  console.log("\n  A) 404 Not Found:");
  const missing = await apiFetch("https://jsonplaceholder.typicode.com/users/999")
    .catch(e => {
      console.log(`  ❌ 404 handled: ${e.message} (status: ${e.statusCode})`);
      return null;
    });

  // Scenario B: Network failure
  console.log("\n  B) Network failure:");
  try {
    await fetch("NETWORK_FAIL");
  } catch (e) {
    console.log(`  ❌ Network error: ${e.message}`);
    // Retry logic, offline mode, etc.
  }

  // Scenario C: Parallel requests with some failures
  console.log("\n  C) Parallel requests — some fail:");
  const results = await Promise.allSettled([
    apiFetch("https://jsonplaceholder.typicode.com/users/1"),
    apiFetch("https://jsonplaceholder.typicode.com/users/999"),  // 404
    apiFetch("https://jsonplaceholder.typicode.com/todos/1"),
  ]);
  results.forEach((r, i) => {
    if (r.status === "fulfilled")
      console.log(`  [${i}] ✅ fulfilled: ${r.value.name || r.value.title}`);
    else
      console.log(`  [${i}] ❌ rejected:  ${r.reason.message}`);
  });
}

// Full dashboard load — combining all fetch patterns
async function loadUserDashboard(userId) {
  console.log(`\n  --- Loading dashboard for user ${userId} ---`);
  try {
    // Step 1: Fetch user
    const user = await apiFetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    console.log(`  ✅ Loaded: ${user.name} (${user.company.name})`);

    // Step 2: Fetch posts in parallel with todos
    const [posts, todo] = await Promise.all([
      apiFetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
      apiFetch(`https://jsonplaceholder.typicode.com/todos/1`),
    ]);
    console.log(`  ✅ ${posts.length} posts, todo: "${todo.title}" (done: ${todo.completed})`);

    return { user, posts, todo };
  } catch (e) {
    console.log("  ❌ Dashboard failed:", e.message);
    return null;
  }
}

// Run all fetch demos (delayed to not interfere with earlier demos)
setTimeout(async () => {
  await getUser(1);
  await getUserPosts(1);
  await handleAPIErrors();
  await loadUserDashboard(1);
}, 700);

// ════════════════════════════════════════════════════════════
// CODING CHALLENGES
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  CODING CHALLENGES");
console.log("════════════════════════════════════════════════");

// ── CHALLENGE 1: Rewrite Promise chain → async/await (Practice) ──
console.log("\n── Challenge 1: Promise chain → async/await rewrite ──");

// BEFORE (Day 11 Promise chain)
function loginPipeline_BEFORE(credentials) {
  return Promise.resolve(credentials)
    .then(creds => delay(100, { token: "jwt_" + creds.username, userId: 42 }))
    .then(session => delay(80, { ...session, profile: { name: creds.username, tier: "pro" } }))
    .then(data => delay(60, { ...data, permissions: ["read", "write"] }))
    .then(final => {
      console.log("  BEFORE: chain result:", final.profile.name, final.permissions.join(", "));
      return final;
    })
    .catch(e => console.log("  BEFORE: error:", e.message));
}
// Won't work because `creds` is out of scope — common chain scoping bug!

// AFTER (async/await — clean and no scoping issue)
async function loginPipeline_AFTER(credentials) {
  try {
    const session     = await delay(100, { token: `jwt_${credentials.username}`, userId: 42 });
    const profile     = { name: credentials.username, tier: "pro" }; // sync
    const permissions = await delay(60, ["read", "write"]);
    const result = { session, profile, permissions };
    console.log("  AFTER: result:", result.profile.name, result.permissions.join(", "));
    return result;
  } catch (e) {
    console.log("  AFTER: error:", e.message);
    return null;
  }
}
loginPipeline_AFTER({ username: "Animesh", password: "secret" });

// ── CHALLENGE 2: asyncRetry with exponential backoff ──
console.log("\n── Challenge 2: asyncRetry with exponential backoff ──");

async function asyncRetry(fn, { retries = 3, baseDelay = 100, factor = 2 } = {}) {
  let attempt = 0;
  while (attempt <= retries) {
    try {
      return await fn(attempt);
    } catch (e) {
      if (attempt === retries) throw e; // last attempt — re-throw
      const waitMs = baseDelay * Math.pow(factor, attempt);
      console.log(`  Retry attempt ${attempt + 1}: waiting ${waitMs}ms (error: ${e.message})`);
      await delay(waitMs);
      attempt++;
    }
  }
}

let retryCount = 0;
asyncRetry(
  async (attempt) => {
    retryCount++;
    if (retryCount < 3) throw new NetworkError("Server busy", "/api/data");
    return { data: "success on attempt " + retryCount };
  },
  { retries: 3, baseDelay: 50, factor: 2 }
).then(r => console.log("  ✅ asyncRetry succeeded:", r.data))
 .catch(e => console.log("  ❌ asyncRetry all failed:", e.message));

// ── CHALLENGE 3: async queue processor ──
console.log("\n── Challenge 3: Async queue processor ──");

async function processQueue(items, processor, concurrency = 2) {
  const results = [];
  for (let i = 0; i < items.length; i += concurrency) {
    const batch = items.slice(i, i + concurrency);
    const batchResults = await Promise.all(batch.map(processor));
    results.push(...batchResults);
    console.log(`  Batch ${Math.floor(i / concurrency) + 1} done:`, batchResults.map(r => r.id));
  }
  return results;
}

const userIds = [1, 2, 3, 4, 5, 6];
processQueue(userIds, id => delay(100, { id, name: `User_${id}` }), 3)
  .then(all => console.log("  Queue processed:", all.length, "users"));

// ── CHALLENGE 4: Custom async iterator ──
console.log("\n── Challenge 4: Async pagination ──");

async function* fetchPages(baseUrl, totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    // await inside generator
    const data = await delay(80, {
      page,
      items: [`item_${page}_1`, `item_${page}_2`],
      hasMore: page < totalPages,
    });
    yield data;
  }
}

async function consumePages() {
  let totalItems = 0;
  for await (const page of fetchPages("/api/items", 3)) {
    totalItems += page.items.length;
    console.log(`  Page ${page.page}: ${page.items.join(", ")} | hasMore: ${page.hasMore}`);
  }
  console.log("  Total items:", totalItems);
}
consumePages();

// ── CHALLENGE 5: Implement async timeout wrapper ──
console.log("\n── Challenge 5: withTimeout async wrapper ──");

async function withTimeout(promise, ms, message = `Timed out after ${ms}ms`) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error(message)), ms)
  );
  return Promise.race([promise, timeout]);
}

// Test: fast operation (succeeds)
withTimeout(delay(100, "fast result"), 500)
  .then(r => console.log("  ✅ withTimeout fast:", r));

// Test: slow operation (times out)
withTimeout(delay(1000, "too slow"), 300, "Custom timeout message")
  .then(r => console.log("  ✅ won't print"))
  .catch(e => console.log("  ⏱ withTimeout timed out:", e.message));

// ── CHALLENGE 6: Centralized error handler / Error boundary ──
console.log("\n── Challenge 6: Error boundary wrapper ──");

function withErrorBoundary(fn, { fallback = null, onError = null } = {}) {
  return async function (...args) {
    try {
      return await fn(...args);
    } catch (e) {
      if (onError) onError(e, fn.name, args);
      return typeof fallback === "function" ? fallback(e) : fallback;
    }
  };
}

const safeGetUser = withErrorBoundary(
  async (id) => {
    if (id < 0) throw new RangeError("ID must be positive");
    return await delay(80, { id, name: `User_${id}` });
  },
  {
    fallback: (e) => ({ error: true, message: e.message }),
    onError: (e, fn, args) => console.log(`  [ErrorBoundary] ${fn || "fn"} failed: ${e.message}`),
  }
);

safeGetUser(5).then(r => console.log("  Boundary success:", r.name));
safeGetUser(-1).then(r => console.log("  Boundary fallback:", r));

// ── CHALLENGE 7: Type-safe error checker ──
console.log("\n── Challenge 7: Error type checking utilities ──");

function isErrorType(e, ...types) {
  return types.some(T => e instanceof T);
}

function assertNever(x) {
  throw new Error(`Unexpected value: ${JSON.stringify(x)}`);
}

async function handleTypedErrors(fn) {
  try {
    return await fn();
  } catch (e) {
    if (isErrorType(e, ValidationError)) {
      console.log(`  [Typed] Validation: ${e.message} | field: ${e.field}`);
    } else if (isErrorType(e, NotFoundError)) {
      console.log(`  [Typed] NotFound: ${e.message} | status: ${e.statusCode}`);
    } else if (isErrorType(e, NetworkError)) {
      console.log(`  [Typed] Network: ${e.message} | url: ${e.url}`);
    } else if (isErrorType(e, TypeError, RangeError)) {
      console.log(`  [Typed] JS built-in ${e.name}: ${e.message}`);
    } else {
      console.log(`  [Typed] Unknown error: ${e.constructor.name}: ${e.message}`);
      throw e; // re-throw truly unknown errors
    }
  }
}

handleTypedErrors(() => { throw new ValidationError("Required", "email"); });
handleTypedErrors(() => { throw new NotFoundError("User", 99); });
handleTypedErrors(() => { throw new TypeError("Cannot read null"); });

// ════════════════════════════════════════════════════════════
// TOP 20 INTERVIEW QUESTIONS
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  TOP 20 INTERVIEW QUESTIONS");
console.log("════════════════════════════════════════════════");

const interviewQA = [
  {
    q: "1. What does an async function ALWAYS return?",
    a: `A Promise — always, no matter what you return inside it.
   return 42         → Promise.resolve(42)
   return undefined  → Promise.resolve(undefined)
   throw new Error() → Promise.reject(error)
   return aPromise   → that same Promise (no double-wrapping)`,
  },
  {
    q: "2. What does 'await' do?",
    a: `await pauses the execution of the current async function until the awaited
   Promise settles. It then returns the resolved value, or throws the rejection reason.
   It does NOT block the entire JavaScript engine — other code, timers, and other async
   functions continue to run while this function is paused.`,
  },
  {
    q: "3. Where can you use 'await'?",
    a: `1. Inside async functions (most common).
   2. At the top level of ES Modules (.mjs or package.json "type":"module") — top-level await.
   Using await outside an async function in CommonJS is a SyntaxError.
   You CANNOT use await in regular (non-async) functions, even if called from async.`,
  },
  {
    q: "4. What is the difference between async/await and Promises?",
    a: `They are the SAME THING — async/await is syntactic sugar over Promises.
   async/await compiles to Promise chains under the hood.
   Differences (style):
   • async/await: reads like synchronous code, easier to debug, better stack traces
   • Promises: useful for .then() chaining, Promise.all/race/any, event handlers
   You can mix them: await a Promise, call an async function with .then()`,
  },
  {
    q: "5. What does fetch() return and how do you handle HTTP errors?",
    a: `fetch() returns a Promise that resolves to a Response object.
   CRITICAL: fetch() does NOT reject on HTTP errors (404, 500).
   It only rejects on NETWORK failures (DNS, no internet).
   You MUST manually check response.ok or response.status:
     if (!response.ok) throw new Error('HTTP ' + response.status);
   Then call response.json() to parse the body (also returns a Promise).`,
  },
  {
    q: "6. What happens if you don't catch errors in an async function?",
    a: `The async function returns a rejected Promise.
   If the caller doesn't .catch() it or try/catch it with await,
   it becomes an 'unhandled promise rejection'.
   In Node.js 15+: unhandled rejections crash the process.
   In browsers: fires 'unhandledrejection' event on window.
   Always handle errors in async functions — either inside with try/catch
   or at the call site with .catch().`,
  },
  {
    q: "7. What is the difference between Error.message and Error.stack?",
    a: `error.message — just the description string passed to the Error constructor.
   error.stack   — a multi-line string containing the error message PLUS
                   the call stack trace (function names, file names, line/col numbers).
   error.name    — the error type: 'Error', 'TypeError', 'ValidationError', etc.
   The stack trace is only available if the error was created with new Error().
   Throwing a plain string ('throw "oops"') gives NO stack trace.`,
  },
  {
    q: "8. How do you create a custom Error class?",
    a: `class ValidationError extends Error {
     constructor(message, field) {
       super(message);                     // sets this.message
       this.name = 'ValidationError';     // MUST override — default is 'Error'
       this.field = field;                // custom property
       Object.setPrototypeOf(this, ValidationError.prototype); // fix instanceof
     }
   }
   Always: 1) call super(message), 2) set this.name, 3) setPrototypeOf for instanceof.`,
  },
  {
    q: "9. Does 'finally' run even if try returns or catch rethrows?",
    a: `YES — finally ALWAYS runs regardless of: normal return, thrown error, or
   early return from try or catch.
   TRAPS:
   • If finally returns a value → overrides try's return value (avoid!)
   • If finally returns and try threw → throw is SUPPRESSED (dangerous!)
   • If finally throws → the original error is lost, only finally's error propagates
   Best practice: never return or throw in finally. Use it only for cleanup.`,
  },
  {
    q: "10. What is the difference between TypeError and ReferenceError?",
    a: `TypeError    — operation on wrong type:
                   null.property, undefined(), (42).toUpperCase()
                   'const x=1; x=2' — assignment to constant
   ReferenceError — variable doesn't exist:
                   console.log(undeclaredVar) — not defined
                   Note: typeof undeclaredVar === 'undefined' — NO error
   Common interview trap: let x; console.log(x) → undefined (NO error)
                          console.log(x) before let x → ReferenceError (TDZ)`,
  },
  {
    q: "11. What causes a RangeError?",
    a: `When a value is outside the allowed range:
   • new Array(-1)          — invalid array length
   • (1.5).toFixed(200)     — digits out of range (max 100)
   • Maximum call stack size exceeded — too-deep recursion (stack overflow)
   • new Date(NaN)          — invalid date
   • String.fromCharCode(Infinity) — code point out of range`,
  },
  {
    q: "12. Is it safe to use await inside a forEach loop?",
    a: `NO — forEach ignores the Promise returned by async callbacks.
   It fires all async callbacks concurrently and doesn't wait for them.
   Error handling also fails — .catch() on forEach won't work.
   
   USE INSTEAD:
   • for...of loop: runs SEQUENTIALLY
     for (const item of items) { await process(item); }
   • Promise.all + map: runs in PARALLEL
     await Promise.all(items.map(item => process(item)));`,
  },
  {
    q: "13. How do you run multiple async operations in parallel with async/await?",
    a: `Use Promise.all() with await:
   const [r1, r2, r3] = await Promise.all([fetch(url1), fetch(url2), fetch(url3)]);
   
   ❌ WRONG (sequential — one starts after previous finishes):
     const r1 = await fetch(url1);  // 1s
     const r2 = await fetch(url2);  // 1s — total 3s
     const r3 = await fetch(url3);  // 1s
   
   ✅ CORRECT (parallel — all start simultaneously):
     const [r1, r2, r3] = await Promise.all([...]);  // ~1s total`,
  },
  {
    q: "14. What is 're-throwing' an error and why is it important?",
    a: `Re-throwing means catching an error and throwing it again:
   catch(e) {
     if (e instanceof ValidationError) return defaultValue; // handle it
     throw e; // re-throw everything else — don't swallow unknown errors!
   }
   
   WHY: Silently swallowing all errors hides bugs. Only catch errors you can
   meaningfully handle. Unknown errors should bubble up to a higher-level handler.`,
  },
  {
    q: "15. What is error.cause and when was it introduced?",
    a: `Error cause was introduced in ES2022 (Node.js 16.9+).
   new Error('High level message', { cause: originalError })
   Allows you to chain errors — wrap a low-level error with context:
     try { await db.query(); }
     catch(dbErr) { throw new Error('User fetch failed', { cause: dbErr }); }
   Access: error.cause → the original error.
   Useful for debugging multi-layer applications.`,
  },
  {
    q: "16. What is the 'result tuple' (Go-style) error handling pattern?",
    a: `Instead of try/catch everywhere, wrap each async call:
   async function safe(promise) {
     try { return [null, await promise]; }
     catch(e) { return [e, null]; }
   }
   const [err, user] = await safe(fetchUser(id));
   if (err) { handleError(err); return; }
   // user is guaranteed to be valid here
   
   Benefits: avoids nesting, explicit error checking, reads like Go/Rust error handling.`,
  },
  {
    q: "17. What happens when you await a non-Promise value?",
    a: `The value is wrapped in Promise.resolve() first, then immediately resolved.
   const x = await 42;       // x = 42 (same as await Promise.resolve(42))
   const y = await "hello";  // y = "hello"
   const z = await null;     // z = null
   This is safe but unnecessary. Only await values you know are Promises.`,
  },
  {
    q: "18. How does async/await work with Playwright?",
    a: `ALL Playwright actions return Promises — you MUST await them:
   await page.goto('https://example.com');
   await page.fill('#username', 'Alice');
   await page.click('#submit');
   const title = await page.title();
   
   Playwright test functions are async:
   test('login', async ({ page }) => { ... });
   
   Errors in awaited calls are catchable with try/catch:
   try { await page.click('#maybe-exists'); }
   catch(e) { console.log('Element not found:', e.message); }`,
  },
  {
    q: "19. What are the built-in JS Error types and when do they occur?",
    a: `SyntaxError   — invalid syntax in JSON.parse, eval, or parsed JS
   ReferenceError — accessing undeclared variable
   TypeError      — wrong type: null.prop, undefined(), const reassign
   RangeError     — out of valid range: new Array(-1), stack overflow
   URIError       — malformed URI: decodeURIComponent('%')
   EvalError      — legacy eval error (rarely seen today)
   AggregateError — all promises rejected in Promise.any()`,
  },
  {
    q: "20. What is the difference between throw and return in error handling?",
    a: `throw — signals an ERROR condition. Transfers control to nearest catch.
           Rejected Promises propagate like throws in async code.
   return — signals a NORMAL completion (even with an error object as value).
           Returns to the caller normally — no error propagation.
   
   Common mistake:
   catch(e) { return new Error('wrapped'); } // WRONG — returns Error as value, not thrown!
   catch(e) { throw new Error('wrapped'); }  // CORRECT — propagates as error`,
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
  // async functions
  ["What does every async function return?",                            "a Promise"],
  ["What does 'return 42' inside an async function return?",           "Promise.resolve(42)"],
  ["What does 'throw new Error()' inside async function return?",      "Promise.reject(error)"],
  ["Can you await inside a regular (non-async) function?",             "no — SyntaxError"],

  // await
  ["What does await do to an async function's execution?",             "pauses it (without blocking)"],
  ["Does await block the entire JavaScript engine?",                   "no — only pauses the current async fn"],
  ["What does await return on a fulfilled Promise?",                   "the resolved value"],
  ["What does await do on a rejected Promise?",                        "throws the rejection reason"],
  ["What does await do on a non-Promise value?",                       "wraps in Promise.resolve(), returns it"],
  ["Where can top-level await be used?",                               "ES Modules only"],

  // try/catch/finally
  ["What block handles thrown errors?",                                "catch"],
  ["What block always runs regardless of success or failure?",         "finally"],
  ["If finally returns a value, does it override try's return?",       "yes — avoid this!"],
  ["Can try exist without catch if finally is present?",               "yes"],
  ["What is optional catch binding?",                                  "catch {} — no (e) needed (ES2019)"],

  // Error types
  ["Error when accessing an undeclared variable?",                     "ReferenceError"],
  ["Error when calling null.property?",                                "TypeError"],
  ["Error from JSON.parse on invalid JSON?",                           "SyntaxError"],
  ["Error from new Array(-1)?",                                        "RangeError"],
  ["Error from too-deep recursion?",                                   "RangeError (stack overflow)"],
  ["Error from Promise.any() when all reject?",                        "AggregateError"],
  ["Error from decodeURIComponent('%')?",                              "URIError"],
  ["Does typeof undeclaredVar throw an error?",                        "no — returns 'undefined'"],

  // Error object
  ["Property holding error description?",                              "message"],
  ["Property holding call stack trace?",                               "stack"],
  ["Property holding error type name?",                                "name"],
  ["ES2022 property holding original wrapped error?",                  "cause"],
  ["What error.name value does a custom Error have by default?",       "'Error' — must override in constructor"],

  // Custom Errors
  ["Method call needed to extend Error for instanceof?",               "Object.setPrototypeOf(this, XxxError.prototype)"],
  ["First thing to call in custom Error constructor?",                 "super(message)"],

  // fetch
  ["Does fetch() reject on 404?",                                      "no — only on network failure"],
  ["Property to check for HTTP success (200-299)?",                    "response.ok"],
  ["Method to parse JSON response body?",                              "response.json() — returns a Promise"],
  ["HTTP method for creating resources?",                              "POST"],
  ["Which Node.js version added native fetch()?",                      "18"],

  // async/await patterns
  ["Safest way to run N independent async ops at once?",               "Promise.all(arr.map(fn))"],
  ["Does forEach wait for async callbacks?",                           "no — use for...of or Promise.all"],
  ["Pattern that returns [error, result] tuple?",                      "result tuple / safe() / Go-style"],
  ["Pattern that adds try/catch around any async fn?",                 "error boundary"],
  ["Term for catching and throwing again?",                            "re-throwing"],
  ["Keyword to use with all Playwright actions?",                      "await"],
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
    q: "What does 'async function foo() { return 42; }' return when called?",
    o: ["A) 42", "B) Promise<42>", "C) undefined", "D) Promise<undefined>"],
    ans: "B",
    exp: "Every async function ALWAYS returns a Promise. return 42 → Promise.resolve(42).",
  },
  {
    n: 2,
    q: "What error type is thrown by: null.property?",
    o: ["A) ReferenceError", "B) SyntaxError", "C) TypeError", "D) NullError"],
    ans: "C",
    exp: "Accessing a property on null or undefined causes a TypeError ('Cannot read properties of null').",
  },
  {
    n: 3,
    q: "fetch('/api/data') returns a 404 response. What happens?",
    o: [
      "A) Throws a NetworkError",
      "B) Promise rejects automatically",
      "C) Promise resolves with the Response object (ok: false)",
      "D) Returns null",
    ],
    ans: "C",
    exp: "fetch() only rejects on NETWORK failures. HTTP 404/500 resolves normally — you must check response.ok!",
  },
  {
    n: 4,
    q: "What does 'finally' run if the try block returns a value?",
    o: [
      "A) Only if no error was thrown",
      "B) Always — even when try returns",
      "C) Only when catch runs",
      "D) It doesn't run if try succeeds",
    ],
    ans: "B",
    exp: "finally ALWAYS runs — even if try returns, throws, or has a return statement. That's its purpose.",
  },
  {
    n: 5,
    q: "What is wrong with: ids.forEach(async id => { const data = await fetch(id); process(data); })?",
    o: [
      "A) await can't be inside forEach",
      "B) forEach doesn't wait for async callbacks — errors are unhandled",
      "C) fetch can't be awaited",
      "D) Nothing is wrong",
    ],
    ans: "B",
    exp: "forEach ignores returned Promises. Use for...of for sequential or Promise.all(ids.map(...)) for parallel.",
  },
  {
    n: 6,
    q: "What does await non-promise-value do? E.g., const x = await 42;",
    o: [
      "A) Throws TypeError",
      "B) Returns 42 after wrapping in Promise.resolve()",
      "C) Returns undefined",
      "D) Causes an infinite pause",
    ],
    ans: "B",
    exp: "await on a non-Promise wraps it in Promise.resolve() and immediately resolves. x === 42.",
  },
  {
    n: 7,
    q: "Inside an async function, what happens when the awaited Promise rejects?",
    o: [
      "A) The rejection is ignored",
      "B) An unhandled rejection is created",
      "C) The rejection is converted to a thrown error — catch block handles it",
      "D) The async function returns null",
    ],
    ans: "C",
    exp: "await converts rejection to a throw, which try/catch can catch. This is what makes async/await readable for error handling.",
  },
  {
    n: 8,
    q: "What is the correct way to run p1, p2, p3 in PARALLEL with async/await?",
    o: [
      "A) const r1=await p1; const r2=await p2; const r3=await p3;",
      "B) const [r1,r2,r3] = await Promise.all([p1,p2,p3]);",
      "C) await p1 + await p2 + await p3;",
      "D) async { await p1; await p2; await p3; }",
    ],
    ans: "B",
    exp: "Option A is sequential (slow). Option B uses Promise.all which runs all three simultaneously.",
  },
  {
    n: 9,
    q: "What does 'throw e' inside a catch block do?",
    o: [
      "A) Creates a new error",
      "B) Re-throws the original error to a higher-level handler",
      "C) Returns the error to the caller",
      "D) Logs the error",
    ],
    ans: "B",
    exp: "Re-throwing propagates the error up the call stack. Important for handling only specific errors and propagating the rest.",
  },
  {
    n: 10,
    q: "What is wrong with 'throw \"error message\"'?",
    o: [
      "A) Nothing — this is perfectly fine",
      "B) Strings can't be thrown",
      "C) No stack trace — use throw new Error('error message') instead",
      "D) Syntax error",
    ],
    ans: "C",
    exp: "You CAN throw strings, but you lose the stack trace. Always throw Error objects for proper debugging.",
  },
  {
    n: 11,
    q: "What must you call in a custom Error subclass constructor?",
    o: ["A) this.init()", "B) super(message)", "C) Error.call(this)", "D) super.constructor()"],
    ans: "B",
    exp: "super(message) calls the Error constructor, setting this.message. You also need to set this.name and optionally Object.setPrototypeOf.",
  },
  {
    n: 12,
    q: "const e = new TypeError('bad'); typeof e.stack?",
    o: ["A) 'object'", "B) 'undefined' — stack doesn't exist on TypeError", "C) 'string'", "D) 'function'"],
    ans: "C",
    exp: "error.stack is a string containing the error message + call stack trace. All Error subtypes have it.",
  },
  {
    n: 13,
    q: "What does error.cause contain? (ES2022)",
    o: [
      "A) The error code",
      "B) The original wrapped/chained error",
      "C) The function that threw",
      "D) The timestamp",
    ],
    ans: "B",
    exp: "new Error('msg', { cause: originalErr }) — error.cause = originalErr. Useful for multi-layer error wrapping.",
  },
  {
    n: 14,
    q: "Which statement is TRUE about async functions?",
    o: [
      "A) They run in a separate thread",
      "B) They block the event loop while awaiting",
      "C) They always return a Promise",
      "D) They require a try/catch to work",
    ],
    ans: "C",
    exp: "Async functions: always return Promise, run on the same thread (no multi-threading), don't block (await just pauses the function), don't require try/catch.",
  },
  {
    n: 15,
    q: "What error does 'new Array(-1)' throw?",
    o: ["A) TypeError", "B) RangeError", "C) ArgumentError", "D) SyntaxError"],
    ans: "B",
    exp: "Negative array length is outside the valid range (0 to 2^32-1), so it throws a RangeError.",
  },
  {
    n: 16,
    q: "What does response.json() return from fetch()?",
    o: [
      "A) The parsed JavaScript object",
      "B) A Promise that resolves to the parsed object",
      "C) A string",
      "D) An array",
    ],
    ans: "B",
    exp: "response.json() returns a Promise. You must await it: const data = await response.json();",
  },
  {
    n: 17,
    q: "Where CANNOT you use 'await'?",
    o: [
      "A) Inside an async function",
      "B) Inside a regular (non-async) function body",
      "C) In an async arrow function",
      "D) In an async class method",
    ],
    ans: "B",
    exp: "await can only be used in async functions or at module top-level. In a regular function, it's a SyntaxError.",
  },
  {
    n: 18,
    q: "What does optional catch binding mean (ES2019)?",
    o: [
      "A) catch block is optional",
      "B) The error parameter (e) in catch(e) can be omitted if unused",
      "C) catch runs only sometimes",
      "D) You can use ? before catch",
    ],
    ans: "B",
    exp: "ES2019: try { ... } catch { ... } — if you don't need the error object, you can write catch without (e).",
  },
  {
    n: 19,
    q: "An async function throws inside a try block. What does it return?",
    o: [
      "A) undefined",
      "B) null",
      "C) A rejected Promise with the thrown value",
      "D) Throws synchronously to caller",
    ],
    ans: "C",
    exp: "throw inside async function = Promise.reject(error). The caller receives a rejected Promise that must be .catch()ed or try/catch-awaited.",
  },
  {
    n: 20,
    q: "What is the 'result tuple' pattern for async error handling?",
    o: [
      "A) Returning [Promise, error] from async functions",
      "B) Wrapping each await in safe(promise) → [error, result]",
      "C) Using tuples instead of objects",
      "D) TypeScript-only feature",
    ],
    ans: "B",
    exp: "const [err, data] = await safe(fetchUser(id)); — avoids try/catch nesting, makes error handling explicit like Go/Rust.",
  },
  {
    n: 21,
    q: "What happens to finally if the try block throws and catch re-throws?",
    o: [
      "A) finally doesn't run on re-throw",
      "B) finally runs, then the re-thrown error propagates",
      "C) The re-thrown error is swallowed",
      "D) finally cancels the re-throw",
    ],
    ans: "B",
    exp: "finally ALWAYS runs. After it completes (without returning/throwing), the re-thrown error continues propagating.",
  },
  {
    n: 22,
    q: "In Playwright, why must every page action be awaited?",
    o: [
      "A) Playwright has a bug without await",
      "B) Page actions return Promises — without await, they run without waiting for completion",
      "C) It's optional — just a convention",
      "D) await triggers auto-waiting",
    ],
    ans: "B",
    exp: "page.click() etc. return Promises. Without await, the test continues before the action finishes. Playwright's auto-waiting is built into the Promise resolution.",
  },
  {
    n: 23,
    q: "What does 'typeof undeclaredVar' return?",
    o: ["A) Throws ReferenceError", "B) null", "C) 'undefined'", "D) 'unknown'"],
    ans: "C",
    exp: "typeof is special — it returns 'undefined' for undeclared variables WITHOUT throwing a ReferenceError. Accessing the variable directly (e.g., console.log(undeclaredVar)) WOULD throw.",
  },
  {
    n: 24,
    q: "What is the correct HTTP status code check for a successful fetch?",
    o: [
      "A) response.status === 'ok'",
      "B) response.success === true",
      "C) response.ok === true (status 200-299)",
      "D) response.status !== 500",
    ],
    ans: "C",
    exp: "response.ok is true for status 200-299. Alternatively check response.status directly. response.success doesn't exist.",
  },
  {
    n: 25,
    q: "Which pattern wraps an async function to automatically handle errors without try/catch at every call site?",
    o: ["A) Promise chaining", "B) Error boundary wrapper", "C) AbortController", "D) Deferred pattern"],
    ans: "B",
    exp: "Error boundary: function withErrorBoundary(fn, { fallback, onError }) { ... } — wraps fn in try/catch and returns fallback on error.",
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
console.log("  KEY TAKEAWAYS — DAY 12");
console.log("════════════════════════════════════════════════");

console.log(`
  🔑 1.  async functions ALWAYS return a Promise — no exceptions.
  🔑 2.  await pauses ONLY the current async function, not the engine.
  🔑 3.  await = .then() | try/catch = .catch() | finally = .finally()
  🔑 4.  fetch() does NOT reject on HTTP errors! Always check response.ok.
  🔑 5.  response.json() returns a PROMISE — must also be awaited.
  🔑 6.  try/catch CANNOT catch errors from setTimeout or unhandled Promise rejections.
         Only synchronous throws and awaited-rejection-as-throw are catchable.
  🔑 7.  Always set this.name in custom Error subclasses (default is 'Error').
  🔑 8.  Call Object.setPrototypeOf(this, MyError.prototype) for instanceof to work.
  🔑 9.  finally always runs — never return or throw in finally.
  🔑 10. Re-throw errors you can't handle — don't silently swallow all exceptions.
  🔑 11. typeof undeclaredVar → 'undefined' (no error) — accessing it directly throws ReferenceError.
  🔑 12. ❌ await in forEach — use for...of (sequential) or Promise.all(arr.map()) (parallel).
  🔑 13. Sequential await = 1+1+1 = 3s. Parallel Promise.all = ~1s. Always parallel when possible.
  🔑 14. Result tuple pattern: [err, data] = await safe(promise) — clean error handling without nesting.
  🔑 15. PLAYWRIGHT = async/await everywhere. Every page action MUST be awaited.
`);

console.log("════════════════════════════════════════════════");
console.log("  Day 12 complete!");
console.log("  Run: node Day12_AsyncAwait/Async_Await_Error_Handling.js");
console.log("  Next: Day 13 — ES6+ Modern JavaScript Features");
console.log("════════════════════════════════════════════════\n");
