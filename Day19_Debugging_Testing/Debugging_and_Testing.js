"use strict";

/**
 * DAY 19 - Debugging & Testing Concepts
 * =======================================
 * Topics:
 *   1. console methods: log, error, warn, table, group, time
 *   2. Debugging in VS Code (breakpoints, watch, call stack)
 *   3. Node.js debugger
 *   4. What is Testing? Unit, Integration, E2E
 *   5. Introduction to Jest (unit testing framework)
 *   6. Test-Driven Development (TDD) concept
 *
 * Run this file:    node Debugging_and_Testing.js
 * Run unit tests:   npx jest --verbose
 * Setup (once):     cd Day19_Debugging_Testing && npm install
 */

// ============================================================
// TOPIC 1: CONSOLE METHODS
// ============================================================
console.log("\n========== TOPIC 1: CONSOLE METHODS ==========\n");

// ── 1.1  console.log ─────────────────────────────────────────
// General-purpose output. Accepts multiple arguments and format substitutions.
console.log("Hello, World!");
console.log("Name: %s | Age: %d | Active: %s", "Alice", 30, true);
console.log("Object: %o", { id: 1, role: "admin" });        // %o = object
console.log("Multiple args:", 42, true, [1, 2, 3]);

// ── 1.2  console.error ───────────────────────────────────────
// Writes to stderr; displayed in red in most terminals.
console.error("ERROR: Something went wrong!");
console.error(new Error("Custom Error Object — includes stack trace"));

// ── 1.3  console.warn ────────────────────────────────────────
// Writes to stderr with a warning prefix.
console.warn("WARNING: This method is deprecated. Use newMethod() instead.");

// ── 1.4  console.info ────────────────────────────────────────
// Identical to console.log in Node.js (may show blue 'ℹ' in browsers).
console.info("INFO: Application started on port 3000.");

// ── 1.5  console.debug ───────────────────────────────────────
// Low-priority message, filtered in browsers at default log levels.
console.debug("DEBUG: internal state =", { queue: [], workers: 4 });

// ── 1.6  console.table ───────────────────────────────────────
// Renders an array of objects (or a plain object) as a formatted table.
const students = [
  { name: "Alice", grade: "A", score: 95 },
  { name: "Bob",   grade: "B", score: 82 },
  { name: "Carol", grade: "A", score: 91 },
];
console.log("\nconsole.table — full table:");
console.table(students);

// Pass a second argument to restrict which columns are shown:
console.log("console.table — selected columns only:");
console.table(students, ["name", "score"]);

// Works with plain objects too (keys become the index column):
console.log("console.table — plain object:");
console.table({ host: "localhost", port: 3000, debug: true });

// ── 1.7  console.group / console.groupEnd ────────────────────
// Creates a visual indented group (collapsible in DevTools).
console.log("\nconsole.group example:");
console.group("▶  Request Processing");
  console.log("  [1] Validating input...");
  console.group("  ▶  Database");
    console.log("  [2] Connecting...");
    console.log("  [3] Executing query...");
  console.groupEnd(); // ◀  Database
  console.log("  [4] Sending response...");
console.groupEnd(); // ◀  Request Processing

// console.groupCollapsed — same but starts collapsed in DevTools
console.groupCollapsed("▶  Collapsed group (expand in DevTools)");
  console.log("  You won't see this unless you expand the group.");
console.groupEnd();

// ── 1.8  console.time / console.timeEnd / console.timeLog ────
// High-resolution timer — useful for quick performance measurements.
console.log("\nconsole.time example:");

console.time("sort-100k");
const bigArr = Array.from({ length: 100_000 }, () => Math.random());
bigArr.sort((a, b) => a - b);
console.timeEnd("sort-100k");  // → "sort-100k: Xms"

// console.timeLog — snapshot of elapsed time WITHOUT stopping the timer:
console.time("loop-phases");
for (let i = 0; i < 50_000; i++) { /* first phase */ }
console.timeLog("loop-phases", "after phase 1 (50k iterations)");
for (let i = 0; i < 50_000; i++) { /* second phase */ }
console.timeEnd("loop-phases");  // final elapsed time

// ── 1.9  console.count / console.countReset ──────────────────
// Counts how many times a label has been logged.
console.log("\nconsole.count example:");
const handleRequest = (method) => console.count(method);
handleRequest("GET");    // GET: 1
handleRequest("POST");   // POST: 1
handleRequest("GET");    // GET: 2
handleRequest("GET");    // GET: 3
console.countReset("GET");
handleRequest("GET");    // GET: 1  (reset)

// ── 1.10  console.assert ─────────────────────────────────────
// Prints an error message ONLY when the condition is falsy.
// Silent when the condition is truthy — useful for lightweight guards.
console.log("\nconsole.assert example:");
console.assert(1 + 1 === 2, "Math is broken!");            // silent
console.assert(1 + 1 === 3, "Assertion failed: 1+1 ≠ 3"); // prints

// ── 1.11  console.trace ──────────────────────────────────────
// Prints the current call stack — great for tracking "who called this?"
function outer() { middle(); }
function middle() { inner(); }
function inner() {
  console.log("\nconsole.trace example:");
  console.trace("Trace from inner()");
}
outer();

// ── 1.12  console.dir ────────────────────────────────────────
// Shows all enumerable properties of an object (Node: respects depth option).
console.log("\nconsole.dir example:");
const myObj = { a: 1, b: { c: 2, d: [3, 4] }, fn: () => "hello" };
console.dir(myObj, { depth: null, colors: true });  // depth:null = unlimited

// ── 1.13  ANSI color output in Node.js ───────────────────────
// No external library needed — ANSI escape codes control color.
const RESET  = "\x1b[0m";
const RED    = "\x1b[31m";
const GREEN  = "\x1b[32m";
const YELLOW = "\x1b[33m";
const CYAN   = "\x1b[36m";
const BOLD   = "\x1b[1m";

console.log(`\n${GREEN}✓ PASS${RESET} All tests passed.`);
console.log(`${YELLOW}⚠ WARN${RESET} Deprecated API usage detected.`);
console.log(`${RED}✗ FAIL${RESET} Expected 5 but received 4.`);
console.log(`${BOLD}${CYAN}INFO${RESET} Server running on http://localhost:3000`);

// ── 1.14  String substitution quick reference ────────────────
/*
 *  %s  — string
 *  %d  — integer
 *  %f  — float
 *  %o  — object (expanded)
 *  %O  — object (same as %o)
 *  %i  — integer (same as %d)
 *  %c  — CSS style (browser only)
 *
 * Example (browser):
 *   console.log("%cStyled text", "color: blue; font-size: 20px");
 */

console.log(`\n${GREEN}✓${RESET} Topic 1 complete — all console method examples ran.\n`);


// ============================================================
// TOPIC 2: DEBUGGING IN VS CODE
// ============================================================
console.log("========== TOPIC 2: DEBUGGING IN VS CODE ==========\n");

/*
 * ── SETTING UP THE VS CODE DEBUGGER ──────────────────────────
 *
 * QUICKEST WAY TO DEBUG A FILE:
 *   1. Open this file in VS Code.
 *   2. Click in the GUTTER (left of the line number) to place a breakpoint.
 *      A red dot appears — execution will pause there.
 *   3. Press F5 → if prompted, select "Node.js".
 *   4. Execution pauses at your breakpoint. Use the debug toolbar to step.
 *
 * ── LAUNCH.JSON (for project-wide config) ────────────────────
 * File: .vscode/launch.json (create at workspace root)
 * Shortcut: F5 → "Node.js (generate)"
 *
 *   {
 *     "version": "0.2.0",
 *     "configurations": [
 *       {
 *         "type": "node",
 *         "request": "launch",
 *         "name": "Debug Current File",
 *         "program": "${file}",
 *         "console": "integratedTerminal",
 *         "skipFiles": ["<node_internals>/**"]
 *       },
 *       {
 *         "type": "node",
 *         "request": "launch",
 *         "name": "Debug with Args",
 *         "program": "${workspaceFolder}/Day19_Debugging_Testing/Debugging_and_Testing.js",
 *         "args": ["--mode", "debug"],
 *         "env": { "DEBUG": "true" },
 *         "console": "integratedTerminal"
 *       }
 *     ]
 *   }
 *
 * ── DEBUG PANELS (left sidebar while paused) ─────────────────
 *
 *   VARIABLES
 *     ├─ Local   → variables in the current function scope
 *     ├─ Closure → variables captured in closures
 *     └─ Global  → Node.js global variables
 *
 *   WATCH
 *     Add any JS expression to monitor its live value:
 *     click "+" → type: arr.length, user.name, typeof x, etc.
 *     Expressions are re-evaluated at every pause.
 *
 *   CALL STACK
 *     Shows the chain of function calls that led to the current line.
 *     Click any frame to jump to that function's context.
 *
 *   BREAKPOINTS
 *     Lists all breakpoints. You can enable/disable without removing them.
 *     Right-click a breakpoint for:
 *       • Conditional: pause only when "i === 5" or any expression is truthy
 *       • Hit Count:   pause after breakpoint is hit N times
 *       • Log Point:   print a message WITHOUT pausing execution
 *
 *   DEBUG CONSOLE
 *     Evaluate any JS expression while paused.
 *     Examples: myArray.filter(x => x > 5), JSON.stringify(state, null, 2)
 *
 * ── STEPPING KEYS ─────────────────────────────────────────────
 *   F5         Continue      — run to next breakpoint
 *   F10        Step Over     — execute current line, stay in current function
 *   F11        Step Into     — enter the function being called
 *   Shift+F11  Step Out      — finish current function, return to caller
 *   F9         Toggle Breakpoint on current line
 *   Shift+F5   Stop Debugging
 *
 * ── TIPS ──────────────────────────────────────────────────────
 *   • Hover over any variable while paused to see its current value.
 *   • Drag breakpoints up/down to move them without removing.
 *   • Use "Run to Cursor" (right-click a line) to skip to that point.
 *   • "Restart Frame" in the Call Stack lets you re-run a function.
 */

// 2.1 — The `debugger;` statement
// When a debugger is attached (F5, node --inspect, etc.), execution pauses
// at this line — exactly like clicking a breakpoint in the gutter.
// When no debugger is attached it is silently ignored at runtime.

function calculateOrderTotal(items) {
  let total = 0;
  for (const item of items) {
    debugger;  // ← Pause here in VS Code to inspect `item` and `total`
    total += item.price * item.quantity;
  }
  return total;
}

const order = [
  { name: "Laptop Stand", price: 34.99, quantity: 1 },
  { name: "USB-C Hub",    price: 29.99, quantity: 2 },
  { name: "Mouse Pad",    price: 12.99, quantity: 3 },
];
console.log(`Order total: $${calculateOrderTotal(order).toFixed(2)}`);
// → $133.94  (34.99 + 59.98 + 38.97)

// 2.2 — Debug-only logging with environment variable
// Pattern: gate debug logs behind a flag so they don't pollute production.
const IS_DEBUG = process.env.DEBUG === "true";
function debugLog(label, ...args) {
  if (IS_DEBUG) console.log(`${CYAN}[DEBUG]${RESET} ${label}`, ...args);
}
debugLog("Order items loaded", order.length);  // silent unless DEBUG=true
console.log(`(Tip: run with DEBUG=true node Debugging_and_Testing.js for debug output)`);

// 2.3 — Conditional breakpoint equivalent in code
function processPayment(amount, currency) {
  // In VS Code, right-click the gutter → Edit Breakpoint → Condition: amount > 1000
  // This pauses ONLY for large transactions — saves you from clicking through small ones.
  if (amount > 1000) {
    debugger;  // Or use a conditional breakpoint in the gutter instead
  }
  return { status: "ok", charged: `${currency}${amount}` };
}
console.log("Payment:", processPayment(1500, "$"));


// ============================================================
// TOPIC 3: NODE.JS DEBUGGER
// ============================================================
console.log("\n========== TOPIC 3: NODE.JS DEBUGGER ==========\n");

/*
 * Node.js has two built-in debug methods that work WITHOUT VS Code.
 *
 * ── METHOD 1: Chrome DevTools (recommended) ──────────────────
 *
 *   node --inspect Debugging_and_Testing.js
 *   → Starts V8 inspector on: ws://127.0.0.1:9229
 *   → Open Chrome/Edge → go to: chrome://inspect
 *   → Click "Open dedicated DevTools for Node"
 *   → Full DevTools experience: Sources, Console, Profiler, Memory
 *
 *   To PAUSE at the very first line (before any code runs):
 *   node --inspect-brk Debugging_and_Testing.js
 *
 *   To use a custom port:
 *   node --inspect=9228 Debugging_and_Testing.js
 *
 * ── METHOD 2: CLI Text Debugger ──────────────────────────────
 *
 *   node inspect Debugging_and_Testing.js
 *   → Opens a minimal text-based debugger in the terminal
 *
 *   CLI Debugger Commands:
 *   ┌──────────────────────────────────────────────────────┐
 *   │  n           step Next (step over)                   │
 *   │  s           Step into function call                 │
 *   │  o           step Out of current function            │
 *   │  c           Continue to next breakpoint             │
 *   │  repl        Enter a REPL to evaluate expressions    │
 *   │  list(n)     Show n lines of source around cursor    │
 *   │  bt          Backtrace (print call stack)            │
 *   │  watch('x')  Add expression x to watch list          │
 *   │  watchers    Print all watched expressions           │
 *   │  pause       Pause running script                    │
 *   │  .exit       Exit the debugger                       │
 *   └──────────────────────────────────────────────────────┘
 *
 * ── METHOD 3: debugger; statement (works with ALL methods) ───
 *
 *   Place `debugger;` anywhere in code.
 *   - Works with F5 in VS Code
 *   - Works with node --inspect
 *   - Works with node inspect
 *   - Silently ignored when no debugger is attached
 *
 * ── DEBUGGING JEST TESTS IN CHROME DEVTOOLS ──────────────────
 *
 *   node --inspect-brk node_modules/.bin/jest --runInBand
 *   → --runInBand forces Jest to run tests sequentially in one process
 *   → --inspect-brk pauses at start so you can set breakpoints
 *   → Open chrome://inspect → attach DevTools → debug your tests
 *
 * ── USEFUL node FLAGS ─────────────────────────────────────────
 *   --inspect          Enable inspector (doesn't break immediately)
 *   --inspect-brk      Enable inspector AND break at first line
 *   --inspect=PORT     Use custom port (default: 9229)
 *   --watch            Re-run file on changes (Node 18+)
 *   --env-file=.env    Load .env variables (Node 20.6+)
 */

// Demo: pause in a loop — set `debugger;` on the highlighted line,
// then run: node --inspect-brk Debugging_and_Testing.js
function findFirstDuplicate(arr) {
  const seen = new Set();
  for (let i = 0; i < arr.length; i++) {
    // debugger;  // ← uncomment to pause here and inspect `seen` each iteration
    if (seen.has(arr[i])) return arr[i];
    seen.add(arr[i]);
  }
  return null;
}
console.log("First duplicate in [1,3,2,5,3,4]:", findFirstDuplicate([1, 3, 2, 5, 3, 4]));
// → 3
console.log("→ Try: node --inspect-brk Debugging_and_Testing.js");
console.log("  Then open chrome://inspect in Chrome/Edge to debug interactively.");


// ============================================================
// TOPIC 4: WHAT IS TESTING?
// ============================================================
console.log("\n========== TOPIC 4: WHAT IS TESTING? ==========\n");

/*
 * SOFTWARE TESTING — THE BIG PICTURE
 * ─────────────────────────────────────
 * Testing verifies your code behaves correctly now AND continues to
 * behave correctly as the codebase evolves.
 *
 * Benefits:
 *   ✓ Catches bugs before they reach production
 *   ✓ Tests are living documentation of intended behavior
 *   ✓ Makes refactoring safe — you know instantly if something broke
 *   ✓ Gives developers confidence when shipping
 *   ✓ Forces better design (untestable code is usually bad code)
 *
 * ── THE TESTING PYRAMID ───────────────────────────────────────
 *
 *              /\
 *             /  \
 *            / E2E \         ← Few, slow, expensive
 *           /────────\
 *          /INTEGRATION\     ← Some, medium speed
 *         /──────────────\
 *        /    UNIT TESTS   \  ← Many, fast, cheap
 *       /____________________\
 *
 *   Rule of thumb: 70% Unit / 20% Integration / 10% E2E
 *
 * ── UNIT TESTS ────────────────────────────────────────────────
 *   • Test a SINGLE function/class in complete isolation
 *   • All external dependencies (DB, network, file system) are MOCKED
 *   • Extremely fast: each test should run in < 1ms
 *   • Example: test that add(2, 3) === 5
 *   • Tools: Jest, Mocha, Vitest, Jasmine, Node:test
 *
 * ── INTEGRATION TESTS ─────────────────────────────────────────
 *   • Test how MULTIPLE units work together
 *   • May use real database, real file system, or real HTTP requests
 *   • Slower than unit tests but more realistic
 *   • Example: test that POST /users creates a user in the database
 *   • Tools: Jest + Supertest (for Express), Testcontainers
 *
 * ── END-TO-END (E2E) TESTS ────────────────────────────────────
 *   • Test a complete user flow in a real browser
 *   • Simulate actual user interactions (navigate, click, type)
 *   • Slowest — may take minutes for a full suite
 *   • Example: user logs in, adds item to cart, checks out
 *   • Tools: Playwright, Cypress, Selenium
 *
 * ── COMPARISON TABLE ──────────────────────────────────────────
 * ┌──────────────┬───────────┬──────────────┬──────────────┐
 * │ Property     │ Unit      │ Integration  │ E2E          │
 * ├──────────────┼───────────┼──────────────┼──────────────┤
 * │ Speed        │ Very fast │ Medium       │ Slow         │
 * │ Isolation    │ Full      │ Partial      │ None         │
 * │ Confidence   │ Low-Med   │ Medium-High  │ High         │
 * │ Maintenance  │ Low       │ Medium       │ High         │
 * │ Tool example │ Jest      │ Jest+HTTP    │ Playwright   │
 * └──────────────┴───────────┴──────────────┴──────────────┘
 *
 * ── KEY VOCABULARY ────────────────────────────────────────────
 *   Test Suite   — a group of related tests (a describe() block)
 *   Test Case    — a single test (an it() / test() block)
 *   Assertion    — a check: expect(x).toBe(y)
 *   Mock         — a fake replacement for a dependency
 *   Stub         — returns preset values without running real logic
 *   Spy          — wraps a real function to track calls & arguments
 *   Fixture      — predefined test data set up before tests run
 *   Coverage     — percentage of code lines executed by tests
 *   Regression   — a previously passing test that now fails
 */

console.log("Testing pyramid (bottom → top):");
console.log(`  ${GREEN}[██████████████] UNIT${RESET}        — many, fast, isolated`);
console.log(`  ${YELLOW}[████████      ] INTEGRATION${RESET} — fewer, medium speed`);
console.log(`  ${RED}[████          ] E2E${RESET}         — few, slow, full browser`);


// ============================================================
// TOPIC 5: INTRODUCTION TO JEST
// ============================================================
console.log("\n========== TOPIC 5: INTRODUCTION TO JEST ==========\n");

/*
 * JEST — JavaScript Testing Framework by Meta (Facebook)
 * ────────────────────────────────────────────────────────
 * Jest is the most widely used JS testing framework.
 * Zero-configuration for most projects. Ships with:
 *   • Test runner
 *   • Assertion library (expect)
 *   • Mocking system
 *   • Code coverage reporter (--coverage)
 *   • Snapshot testing
 *   • Parallel test execution
 *
 * INSTALLATION:
 *   npm install -D jest
 *
 * ADD TO package.json:
 *   "scripts": {
 *     "test":          "jest",
 *     "test:watch":    "jest --watch",
 *     "test:coverage": "jest --coverage",
 *     "test:verbose":  "jest --verbose"
 *   }
 *
 * RUNNING TESTS:
 *   npx jest                        ← run all *.test.js files
 *   npx jest --watch                ← re-run on file save
 *   npx jest stringUtils            ← run files matching "stringUtils"
 *   npx jest --coverage             ← generate coverage report
 *   npx jest --verbose              ← show each test name in output
 *   npx jest -t "should capitalize" ← run test by name/pattern
 *
 * TEST FILE NAMING CONVENTIONS:
 *   stringUtils.test.js   ← most common (Jest default)
 *   stringUtils.spec.js   ← common in BDD-style projects
 *   __tests__/utils.js    ← all tests in a __tests__ folder
 */

// ── 5.1  describe() / it() / test() ──────────────────────────
/*
 * describe(name, fn) — groups related tests into a SUITE
 * test(name, fn)     — defines a single TEST CASE
 * it(name, fn)       — alias for test() (reads more naturally in BDD)
 *
 * Structure (AAA = Arrange, Act, Assert):
 *
 *   describe("add()", () => {
 *     it("returns the sum of two positive numbers", () => {
 *       // ARRANGE — set up inputs
 *       const a = 3, b = 5;
 *
 *       // ACT — call the function
 *       const result = add(a, b);
 *
 *       // ASSERT — verify the result
 *       expect(result).toBe(8);
 *     });
 *
 *     it("handles negative numbers", () => {
 *       expect(add(-1, -2)).toBe(-3);
 *     });
 *   });
 *
 * MODIFIER HELPERS:
 *   test.only("name", fn)  — run ONLY this test (debug mode)
 *   test.skip("name", fn)  — skip this test
 *   test.todo("description") — placeholder for a future test
 *   describe.only(...)       — run only this suite
 *   describe.skip(...)       — skip this suite
 */

// ── 5.2  expect() Matchers ────────────────────────────────────
/*
 * EQUALITY:
 *   expect(val).toBe(x)           — strict equality (===), primitives
 *   expect(val).toEqual(x)        — deep equality (objects, arrays)
 *   expect(val).toStrictEqual(x)  — deep + checks undefined properties
 *   expect(val).not.toBe(x)       — negation prefix works on ALL matchers
 *
 * TRUTHINESS:
 *   expect(val).toBeTruthy()      — any truthy value
 *   expect(val).toBeFalsy()       — any falsy value  (0, "", null, undefined, NaN, false)
 *   expect(val).toBeNull()        — strictly null
 *   expect(val).toBeUndefined()   — strictly undefined
 *   expect(val).toBeDefined()     — anything except undefined
 *
 * NUMBERS:
 *   expect(n).toBeGreaterThan(x)
 *   expect(n).toBeGreaterThanOrEqual(x)
 *   expect(n).toBeLessThan(x)
 *   expect(n).toBeLessThanOrEqual(x)
 *   expect(n).toBeCloseTo(x, decimals)  ← floating-point comparison
 *   expect(NaN).toBeNaN()
 *
 * STRINGS:
 *   expect(str).toMatch(/regex/)        ← regex match
 *   expect(str).toMatch("substring")    ← substring check
 *   expect(str).toContain("text")       ← contains
 *   expect(str).toHaveLength(n)         ← string or array length
 *
 * ARRAYS / ITERABLES:
 *   expect(arr).toContain(item)
 *   expect(arr).toHaveLength(n)
 *   expect(arr).toEqual(expect.arrayContaining([2, 3]))  ← subset check
 *
 * OBJECTS:
 *   expect(obj).toHaveProperty("key")
 *   expect(obj).toHaveProperty("nested.key", value)
 *   expect(obj).toMatchObject({ a: 1 })               ← partial match
 *   expect(obj).toEqual(expect.objectContaining({a:1}))
 *
 * ERRORS:
 *   expect(() => fn()).toThrow()           ← throws anything
 *   expect(() => fn()).toThrow("message")  ← throws with message
 *   expect(() => fn()).toThrow(TypeError)  ← throws specific type
 *   expect(() => fn()).toThrow(/regex/)    ← message matches pattern
 *
 * ASYNC (PROMISES):
 *   await expect(promise).resolves.toBe(value)
 *   await expect(promise).rejects.toThrow("error")
 *
 * MOCKS:
 *   expect(mockFn).toHaveBeenCalled()
 *   expect(mockFn).toHaveBeenCalledTimes(n)
 *   expect(mockFn).toHaveBeenCalledWith(arg1, arg2)
 *   expect(mockFn).toHaveBeenLastCalledWith(arg1)
 *   expect(mockFn).toHaveReturnedWith(value)
 *   expect(mockFn).toHaveReturnedTimes(n)
 */

// ── 5.3  beforeEach / afterEach / beforeAll / afterAll ────────
/*
 * Lifecycle hooks — run at specific points around your tests.
 *
 *   beforeAll(fn)   — ONCE before all tests in this describe block
 *   beforeEach(fn)  — before EACH individual test
 *   afterEach(fn)   — after  EACH individual test
 *   afterAll(fn)    — ONCE after  all tests in this describe block
 *
 * EXECUTION ORDER:
 *   beforeAll
 *     beforeEach → [test 1] → afterEach
 *     beforeEach → [test 2] → afterEach
 *     beforeEach → [test 3] → afterEach
 *   afterAll
 *
 * EXAMPLE — database tests:
 *
 *   describe("UserRepository", () => {
 *     let db;
 *
 *     beforeAll(async () => {
 *       db = await Database.connect();   // set up once (expensive)
 *     });
 *
 *     afterAll(async () => {
 *       await db.close();               // tear down once
 *     });
 *
 *     beforeEach(async () => {
 *       await db.clearTable("users");   // reset state before each test
 *     });
 *
 *     it("creates a user", async () => {
 *       const user = await db.users.create({ name: "Alice" });
 *       expect(user.id).toBeDefined();
 *     });
 *
 *     it("finds a user by email", async () => {
 *       await db.users.create({ name: "Bob", email: "bob@test.com" });
 *       const found = await db.users.findByEmail("bob@test.com");
 *       expect(found.name).toBe("Bob");
 *     });
 *   });
 *
 * NOTE: beforeAll/afterAll apply to the describe block they are IN.
 * Top-level beforeAll runs before every describe in the file.
 */

// ── 5.4  Mocking ──────────────────────────────────────────────
/*
 * WHY MOCK?
 *   Unit tests must run in isolation. Real dependencies (network, DB,
 *   time, file system) make tests slow, flaky, or hard to control.
 *   Mocks replace real dependencies with controllable fakes.
 *
 * ── jest.fn() — create a mock function ────────────────────────
 *
 *   const mockFn = jest.fn();
 *   mockFn("hello");
 *   expect(mockFn).toHaveBeenCalledWith("hello");  // ✓
 *   expect(mockFn).toHaveBeenCalledTimes(1);        // ✓
 *
 *   // Give it a return value:
 *   const greet = jest.fn().mockReturnValue("Hello!");
 *   greet();  // → "Hello!"
 *
 *   // Async mock:
 *   const fetchUser = jest.fn().mockResolvedValue({ id: 1, name: "Alice" });
 *   await fetchUser(1);  // → { id: 1, name: "Alice" }
 *
 *   // Different return per call:
 *   const gen = jest.fn()
 *     .mockReturnValueOnce("first")
 *     .mockReturnValueOnce("second")
 *     .mockReturnValue("default");   // all subsequent calls
 *   gen();  // "first"
 *   gen();  // "second"
 *   gen();  // "default"
 *
 * ── jest.spyOn() — spy on a real method ──────────────────────
 *
 *   const spy = jest.spyOn(console, "log").mockImplementation(() => {});
 *   myFunction();                             // internally calls console.log
 *   expect(spy).toHaveBeenCalled();           // ✓
 *   spy.mockRestore();                        // restore real console.log
 *
 * ── jest.mock() — mock an entire module ──────────────────────
 *
 *   jest.mock("axios");                       // auto-mock all exports
 *   const axios = require("axios");
 *   axios.get.mockResolvedValue({ data: { id: 1 } });
 *   // Now any code that imports axios gets the mock
 *
 * ── MOCK INTROSPECTION ────────────────────────────────────────
 *   mockFn.mock.calls           — [[arg1, arg2], [arg1, arg2], ...]
 *   mockFn.mock.results         — [{ type: "return", value: X }, ...]
 *   mockFn.mock.instances       — `this` for each constructor call
 *
 * ── RESETTING MOCKS ───────────────────────────────────────────
 *   mockFn.mockClear()          — reset calls/results, keep implementation
 *   mockFn.mockReset()          — reset calls/results AND implementation
 *   mockFn.mockRestore()        — restore original (spies only)
 *   jest.clearAllMocks()        — clearMock on every mock in the file
 *   jest.resetAllMocks()        — resetMock on every mock in the file
 *
 * ── TIMER MOCKS ───────────────────────────────────────────────
 *   jest.useFakeTimers()        — replace setTimeout/setInterval/Date
 *   jest.runAllTimers()         — execute all pending timers instantly
 *   jest.advanceTimersByTime(n) — advance fake clock by n milliseconds
 *   jest.useRealTimers()        — restore real timers
 *
 *   Example:
 *   jest.useFakeTimers();
 *   const cb = jest.fn();
 *   setTimeout(cb, 1000);
 *   expect(cb).not.toHaveBeenCalled();
 *   jest.advanceTimersByTime(1000);
 *   expect(cb).toHaveBeenCalledTimes(1);
 *
 * ── ASYNC TESTS ───────────────────────────────────────────────
 *
 *   // Using async/await (recommended):
 *   it("fetches a user", async () => {
 *     const user = await getUser(1);
 *     expect(user.name).toBe("Alice");
 *   });
 *
 *   // Using resolves/rejects matchers:
 *   it("resolves with data", async () => {
 *     await expect(getUser(1)).resolves.toHaveProperty("name");
 *   });
 *
 *   it("rejects for invalid ID", async () => {
 *     await expect(getUser(-1)).rejects.toThrow("Not found");
 *   });
 */

// Check if Jest is available in this project
try {
  const jestPkg = require("./node_modules/jest/package.json");
  console.log(`${GREEN}✓ Jest is installed (v${jestPkg.version})${RESET}`);
  console.log("  Run: npx jest --verbose");
  console.log("  Run: npx jest --coverage");
  console.log("  Run: npx jest --watch");
} catch {
  console.log(`${YELLOW}Jest is not installed yet.${RESET}`);
  console.log(`Install with: ${CYAN}npm install${RESET} (package.json is included)`);
  console.log(`Or manually: ${CYAN}npm install -D jest${RESET}`);
  console.log(`Then run:    ${CYAN}npx jest --verbose${RESET}`);
}
console.log("Test files: stringUtils.test.js, arrayUtils.test.js");


// ============================================================
// TOPIC 6: TEST-DRIVEN DEVELOPMENT (TDD)
// ============================================================
console.log("\n========== TOPIC 6: TEST-DRIVEN DEVELOPMENT (TDD) ==========\n");

/*
 * Test-Driven Development (TDD)
 * ──────────────────────────────
 * TDD is a discipline where you write the TEST before the IMPLEMENTATION.
 * It sounds backwards, but it produces better-designed, better-tested code.
 *
 * THE RED-GREEN-REFACTOR CYCLE:
 *
 *   🔴 RED    — Write a failing test for a new feature.
 *               The test MUST fail first — this proves it's a real test.
 *               If it passes before you write code, your test is wrong.
 *
 *   🟢 GREEN  — Write the MINIMUM code to make the test pass.
 *               Don't over-engineer. Just make it work. No more.
 *
 *   🔵 REFACTOR — Clean up the code without changing behavior.
 *               Remove duplication, improve names, extract helpers.
 *               Run tests again — they must still all pass.
 *
 *   Repeat for each new requirement or bug fix.
 *
 * BENEFITS:
 *   ✓ Forces you to define requirements precisely before coding
 *   ✓ Guarantees test coverage for all production code
 *   ✓ Makes debugging easy — small increments, failures are isolated
 *   ✓ Tests serve as precise documentation
 *   ✓ Encourages simple, modular design (hard-to-test = bad design)
 *   ✓ Gives a safety net for future refactoring
 *
 * WHEN TO USE TDD:
 *   ✓ New features with clear requirements
 *   ✓ Bug fixes — write a failing test that reproduces the bug first,
 *     then fix the code to make it pass (proves the bug is fixed)
 *   ✓ Complex business logic (calculators, validators, transformations)
 *   ✗ Exploratory/spike code (just figuring things out)
 *   ✗ Pure UI/visual layout code
 *
 * TDD vs BDD:
 *   TDD — developer-centric. Tests verify implementation details.
 *         "does add(2,3) return 5?"
 *   BDD — business-centric. Tests describe observable behavior.
 *         "given a cart with 2 items, when checkout is clicked,
 *          then an order confirmation is displayed"
 *         Uses: Given/When/Then structure, Gherkin, Cucumber
 */

// ──────────────────────────────────────────────────────────────
// TDD WALKTHROUGH: Building clamp(value, min, max) from scratch
// ──────────────────────────────────────────────────────────────
console.log("TDD Example — building clamp(value, min, max) step-by-step:");
console.log("─".repeat(55));

// STEP 1: 🔴 RED — define what we want (these would be in a .test.js):
/*
 *   describe("clamp()", () => {
 *     it("returns the value when within range", () =>
 *       expect(clamp(5, 1, 10)).toBe(5));             // 🔴 ReferenceError
 *
 *     it("returns min when value is below range", () =>
 *       expect(clamp(-5, 0, 100)).toBe(0));
 *
 *     it("returns max when value is above range", () =>
 *       expect(clamp(200, 0, 100)).toBe(100));
 *
 *     it("handles equal min and max", () =>
 *       expect(clamp(50, 5, 5)).toBe(5));
 *
 *     it("handles negative ranges", () =>
 *       expect(clamp(-3, -10, -1)).toBe(-3));
 *   });
 */

// STEP 2: 🟢 GREEN — write the minimum code to pass:
function clampV1(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

// STEP 3: 🔵 REFACTOR — clean up without breaking tests:
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
  // One line, same logic. Tests still pass ✓
}

// Manual verification (simulating what Jest would run):
const clampTests = [
  { args: [5,   1,  10], expected: 5,   label: "within range"  },
  { args: [-5,  0, 100], expected: 0,   label: "below min"     },
  { args: [200, 0, 100], expected: 100, label: "above max"     },
  { args: [50,  5,   5], expected: 5,   label: "min === max"   },
  { args: [-3, -10, -1], expected: -3,  label: "negative range"},
];

let passed = 0;
for (const t of clampTests) {
  const result = clamp(...t.args);
  const ok = result === t.expected;
  if (ok) passed++;
  const icon = ok ? `${GREEN}✓${RESET}` : `${RED}✗${RESET}`;
  console.log(`  ${icon} ${t.label}: clamp(${t.args}) = ${result}`);
}
console.log(`  ${passed}/${clampTests.length} assertions passed`);

// ──────────────────────────────────────────────────────────────
// TDD BUG FIX EXAMPLE
// ──────────────────────────────────────────────────────────────
console.log(`\n${BOLD}TDD Bug Fix Workflow:${RESET}`);
console.log("─".repeat(55));
/*
 * Bug Report: "formatPrice crashes when the value is null or undefined"
 *
 * TDD workflow:
 *   1. Write a failing test that reproduces the bug:
 *        it("handles null", () => expect(formatPrice(null)).toBe("$0.00"));
 *   2. Run → RED (test fails, confirming the bug)
 *   3. Fix the function
 *   4. Run → GREEN (bug is fixed, previous tests still pass)
 *   5. Refactor if needed
 */

// Before fix (buggy):
// function formatPrice(value) { return `$${value.toFixed(2)}`; }
// → TypeError: Cannot read properties of null (reading 'toFixed')

// After fix (TDD-driven):
function formatPrice(value) {
  const num = Number(value) || 0;  // handles null, undefined, NaN, strings
  return `$${num.toFixed(2)}`;
}

const priceTests = [
  [29.5,     "$29.50"],
  [0,        "$0.00" ],
  [null,     "$0.00" ],
  [undefined,"$0.00" ],
  ["19.99",  "$19.99"],
  ["abc",    "$0.00" ],
];
let pricePassed = 0;
for (const [input, expected] of priceTests) {
  const result = formatPrice(input);
  const ok = result === expected;
  if (ok) pricePassed++;
  const icon = ok ? `${GREEN}✓${RESET}` : `${RED}✗${RESET}`;
  console.log(`  ${icon} formatPrice(${JSON.stringify(input)}) → ${result}`);
}
console.log(`  ${pricePassed}/${priceTests.length} assertions passed`);


// ============================================================
// PRACTICE FILES OVERVIEW
// ============================================================
console.log("\n========== PRACTICE FILES OVERVIEW ==========\n");

console.log(`${BOLD}${CYAN}Practice 1 — Debug a Buggy Script${RESET}`);
console.log("  File: buggy_script.js");
console.log("  The file has 6 intentional bugs across 6 functions.");
console.log("  Steps:");
console.log("    1. Run: node buggy_script.js  (see which tests FAIL)");
console.log("    2. Open in VS Code, press F5 (Node.js)");
console.log("    3. Set breakpoints near each failing function");
console.log("    4. Use F10 to step, check VARIABLES panel");
console.log("    5. Fix each bug and re-run to verify");

console.log(`\n${BOLD}${CYAN}Practice 2 — Unit Tests: String Utilities${RESET}`);
console.log("  Functions: stringUtils.js     (capitalize, truncate, isPalindrome, ...)");
console.log("  Tests:     stringUtils.test.js (70+ assertions across 10 test suites)");
console.log("  Run:       npx jest stringUtils --verbose");

console.log(`\n${BOLD}${CYAN}Practice 3 — Unit Tests: Array Utilities${RESET}`);
console.log("  Functions: arrayUtils.js       (flatten, unique, chunk, groupBy, ...)");
console.log("  Tests:     arrayUtils.test.js  (80+ assertions across 12 test suites)");
console.log("  Run:       npx jest arrayUtils --verbose");

console.log(`\n${BOLD}${CYAN}Setup (run once in Day19_Debugging_Testing/ folder):${RESET}`);
console.log("  cd Day19_Debugging_Testing");
console.log("  npm install                      ← installs Jest from package.json");
console.log("  npx jest --verbose               ← run all tests with details");
console.log("  npx jest --coverage              ← generate coverage report");
console.log("  npx jest --watch                 ← re-run tests on file save");
console.log("  npx jest stringUtils --verbose   ← run only string util tests");

console.log(`\n${GREEN}Day 19 — Debugging & Testing Concepts — Complete!${RESET}\n`);
