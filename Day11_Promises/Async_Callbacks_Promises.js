// ============================================================
// DAY 11 — ASYNCHRONOUS JAVASCRIPT: CALLBACKS & PROMISES
// JavaScript + Playwright Training
// ============================================================
// HOW TO RUN:
//   node Day11_Promises/Async_Callbacks_Promises.js
//
// ALL CODE IN THIS FILE IS RUNNABLE IN NODE.JS
// No browser required — async JS works identically in Node.js
// ============================================================

"use strict";

// ════════════════════════════════════════════════════════════
// SECTION 1 — SYNCHRONOUS VS ASYNCHRONOUS EXECUTION
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  SYNCHRONOUS (sync):                                    │
  │  Code runs LINE BY LINE, one at a time.                 │
  │  Next line waits for current line to finish.            │
  │                                                         │
  │  ASYNCHRONOUS (async):                                  │
  │  Some operations START now but FINISH LATER.            │
  │  JavaScript does NOT wait — it moves on to the next     │
  │  line immediately. Callback/Promise runs when ready.    │
  └─────────────────────────────────────────────────────────┘

  WHY IS THIS NEEDED?
  ────────────────────
  JavaScript is SINGLE-THREADED — only ONE thing runs at a time.
  If we wait synchronously for every operation:
    • Reading a file  → 200ms  → UI FREEZES
    • API network call → 2s    → UI FREEZES completely
    • Database query  → 500ms  → UI FREEZES

  Solution: Kick off the slow operation, give JS a callback/promise
  to run WHEN it completes, then continue doing other things.

  ANALOGY:
  ─────────
  Sync  → You stand at a restaurant counter until your burger is ready (blocking).
  Async → You take a buzzer. Go sit down, chat, browse your phone.
          When buzzer rings (callback fires), you collect your food.

  EXAMPLES OF ASYNC OPERATIONS:
  ───────────────────────────────
  • setTimeout / setInterval
  • fetch() / XMLHttpRequest (network)
  • File system reads (fs.readFile in Node.js)
  • Database queries
  • User events (click, keypress)
  • Web Workers
  • IndexedDB
*/

console.log("\n════════════════════════════════════════════════");
console.log("  DAY 11 — ASYNC JS: CALLBACKS & PROMISES       ");
console.log("════════════════════════════════════════════════");

console.log("\n── Section 1: Sync vs Async ──");

// SYNCHRONOUS — each line waits for the previous
function syncExample() {
  console.log("  Sync 1: Start");
  console.log("  Sync 2: Middle");  // runs immediately after line above
  console.log("  Sync 3: End");
}
syncExample();

// ASYNCHRONOUS — setTimeout does NOT block
console.log("\n  Async demo — watch the ORDER:");
console.log("  [1] Before setTimeout");

setTimeout(() => {
  console.log("  [3] Inside setTimeout (runs after all sync code)");
}, 0); // even 0ms delay is still async!

console.log("  [2] After setTimeout");
// OUTPUT ORDER: [1] → [2] → [3]
// WHY? Because setTimeout callback goes into the queue, not the call stack

// ════════════════════════════════════════════════════════════
// SECTION 2 — CALL STACK, EVENT LOOP, CALLBACK QUEUE
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  HOW JAVASCRIPT ACTUALLY WORKS UNDER THE HOOD           │
  └─────────────────────────────────────────────────────────┘

  KEY COMPONENTS:
  ───────────────
  1. CALL STACK       — where JS executes code (LIFO: Last In, First Out)
  2. WEB APIs / Node APIs — browser/Node handles setTimeout, fetch, fs, etc.
  3. MACROTASK QUEUE  — (Callback Queue) for setTimeout, setInterval, I/O
  4. MICROTASK QUEUE  — for Promise.then/catch, queueMicrotask(), MutationObserver
  5. EVENT LOOP       — constantly checks: "Is call stack empty? Move next task in."

  ══════════════════════════════════════════════════════════
  CALL STACK — How functions are tracked
  ══════════════════════════════════════════════════════════

    function c() { /* runs */ }
    function b() { c(); }
    function a() { b(); }
    a();

    Stack frames (LIFO):
    ┌─────────┐
    │   c()   │  ← executes, returns, popped
    │   b()   │  ← called c(), waits, then returns
    │   a()   │  ← called b(), waits, then returns
    │ main()  │  ← global context
    └─────────┘

  ══════════════════════════════════════════════════════════
  THE EVENT LOOP — The full picture
  ══════════════════════════════════════════════════════════

  Step-by-step when setTimeout(() => console.log("hi"), 1000) is called:

  1. JS hits setTimeout → hands it to the Timer Web API (not JS itself)
  2. JS continues running other sync code (call stack is not blocked)
  3. After 1000ms, Timer API pushes the callback → MACROTASK QUEUE
  4. EVENT LOOP checks: "Is call stack empty?"
  5. If YES → moves callback from queue → call stack → executes it

  ══════════════════════════════════════════════════════════
  MICROTASK QUEUE vs MACROTASK QUEUE ★★★ INTERVIEW CRITICAL
  ══════════════════════════════════════════════════════════

  Microtask queue has HIGHER PRIORITY than macrotask queue.
  After EVERY macrotask (or when call stack empties), the event loop
  drains the ENTIRE microtask queue before picking the next macrotask.

  MICROTASKS (high priority):
    • Promise.then / .catch / .finally callbacks
    • queueMicrotask()
    • MutationObserver callbacks
    • async/await (await = Promise under the hood)

  MACROTASKS (lower priority):
    • setTimeout callbacks
    • setInterval callbacks
    • setImmediate (Node.js)
    • I/O events (file read, network)
    • UI rendering

  ORDER OF EXECUTION:
  ────────────────────
    1. Run all sync code (call stack)
    2. Drain ENTIRE microtask queue (all Promise callbacks)
    3. Run ONE macrotask (one setTimeout callback)
    4. Drain ENTIRE microtask queue again
    5. Run ONE macrotask... (repeat)

  DIAGRAM:
  ─────────
  ┌──────────────┐      ┌──────────────────┐
  │  Call Stack  │      │  Web / Node APIs │
  │              │ ───► │  (setTimeout,    │
  │ [executing]  │      │   fetch, fs, etc)│
  └──────┬───────┘      └────────┬─────────┘
         │ empty?               │ done
         ▼                      ▼
  ┌──────────────┐      ┌──────────────────┐
  │ EVENT LOOP   │ ◄─── │ MACROTASK QUEUE  │
  │  checks →    │      │ (setTimeout, I/O)│
  │  microtasks  │      └──────────────────┘
  │  first!      │
  └──────┬───────┘      ┌──────────────────┐
         └────────────► │ MICROTASK QUEUE  │ ← drained FIRST
                        │ (Promise.then)   │
                        └──────────────────┘
*/

console.log("\n── Section 2: Event Loop order proof ──");

console.log("  [A] Sync — runs first");

setTimeout(() => console.log("  [D] Macrotask (setTimeout 0ms)"), 0);

Promise.resolve().then(() => console.log("  [C] Microtask (Promise.then)"));

console.log("  [B] Sync — runs second");

// OUTPUT: A → B → C → D
// EXPLANATION:
// A,B = sync (call stack)
// C   = microtask (Promise.then) — BEFORE setTimeout even with 0ms delay
// D   = macrotask (setTimeout)   — LAST, lowest priority

// ════════════════════════════════════════════════════════════
// SECTION 3 — setTimeout() AND setInterval()
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  setTimeout(callback, delay, ...args)                   │
  │  → Run callback ONCE after 'delay' milliseconds         │
  │                                                         │
  │  setInterval(callback, interval, ...args)               │
  │  → Run callback REPEATEDLY every 'interval' ms         │
  │                                                         │
  │  clearTimeout(timerId)  → cancel a pending setTimeout   │
  │  clearInterval(timerId) → stop a running setInterval    │
  └─────────────────────────────────────────────────────────┘

  IMPORTANT NOTES:
  ──────────────────
  1. Delay is MINIMUM, not guaranteed: setTimeout(fn, 100) runs AT LEAST
     after 100ms but could be longer if call stack is busy.

  2. setTimeout(fn, 0) does NOT run synchronously — it still goes through
     the event loop. "0ms" means "as soon as the call stack is clear".

  3. Nested setTimeouts vs setInterval:
     • setInterval: fires every N ms, can overlap if callback is slow
     • Nested setTimeout: next call starts only AFTER previous completes
       → safer for long-running operations

  4. Minimum interval browsers enforce: ~4ms for nested (5+ deep) timers.

  SYNTAX:
  ────────
  const id = setTimeout(fn, 1000);     // returns timer ID
  clearTimeout(id);                    // cancel before it fires

  const id2 = setInterval(fn, 500);    // returns interval ID
  clearInterval(id2);                  // stop repeating

  PASSING ARGUMENTS:
  ───────────────────
  setTimeout(greet, 1000, 'Alice', 'admin'); // greet('Alice', 'admin')
*/

console.log("\n── Section 3: setTimeout & setInterval ──");

// Basic setTimeout
const t1 = setTimeout(() => console.log("  ✅ setTimeout fires after 100ms"), 100);
// t1 is the timer ID

// Cancel a timeout before it fires
const t2 = setTimeout(() => console.log("  ❌ This should NEVER print"), 50);
clearTimeout(t2); // cancelled!

// setTimeout with arguments
function greet(name, role) {
  console.log(`  Hello, ${name} (${role})!`);
}
setTimeout(greet, 150, "Animesh", "developer");

// setInterval — runs repeatedly
let count = 0;
const intervalId = setInterval(() => {
  count++;
  if (count <= 3) {
    console.log(`  setInterval tick #${count}`);
  } else {
    clearInterval(intervalId); // STOP after 3 ticks
    console.log("  setInterval cleared");
  }
}, 200);

// Nested setTimeout (safer than setInterval for sequential async)
function recursiveTimer(n) {
  if (n <= 0) return;
  setTimeout(() => {
    console.log(`  nested setTimeout: ${n} remaining`);
    recursiveTimer(n - 1); // next call AFTER this one finishes
  }, 250);
}
recursiveTimer(2);

// ════════════════════════════════════════════════════════════
// SECTION 4 — CALLBACK FUNCTIONS (The Old Way)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  A CALLBACK is a function passed as an argument to      │
  │  another function, to be called when async work is done.│
  └─────────────────────────────────────────────────────────┘

  THE PATTERN:
  ─────────────
  function doAsyncWork(data, callback) {
    // simulate async work
    setTimeout(() => {
      const result = process(data);
      callback(null, result);  // null = no error, result = success data
    }, 1000);
  }

  doAsyncWork(myData, function(error, result) {
    if (error) { handleError(error); return; }
    console.log(result);
  });

  NODE.JS ERROR-FIRST CALLBACK CONVENTION:
  ──────────────────────────────────────────
  • First argument is ALWAYS the error (null if no error)
  • Second argument is the result/data
  • This is the standard for ALL built-in Node.js async functions

  callback(null, data)       // success
  callback(new Error('...')) // failure

  WHY CALLBACKS EXIST:
  ─────────────────────
  Before Promises (ES6, 2015), callbacks were THE ONLY way to handle
  async operations. Node.js, jQuery, and early browser APIs all used them.
  Understanding callbacks is essential because:
  • Many older codebases still use them
  • Some Node.js built-ins still use callback API
  • Promises and async/await are built ON TOP of the callback concept
  • Playwright's page.on() uses callback-style event handlers
*/

console.log("\n── Section 4: Callbacks ──");

// Simple callback pattern
function fetchUser(userId, callback) {
  console.log(`  Fetching user ${userId}...`);
  setTimeout(() => {
    if (userId <= 0) {
      callback(new Error("Invalid user ID"), null);   // error case
    } else {
      const user = { id: userId, name: "Alice", role: "admin" };
      callback(null, user);                            // success case
    }
  }, 300);
}

// Using the callback
fetchUser(1, (error, user) => {
  if (error) {
    console.log("  ❌ Error:", error.message);
    return;
  }
  console.log("  ✅ Got user:", user.name, "| role:", user.role);
});

// Error case
fetchUser(-1, (error, user) => {
  if (error) console.log("  ❌ Error caught:", error.message);
});

// Higher-order function using callbacks (like Array.map, filter, forEach)
function transformArray(arr, transformFn, doneFn) {
  setTimeout(() => {
    const result = arr.map(transformFn);
    doneFn(null, result);
  }, 350);
}

transformArray([1, 2, 3, 4], x => x * x, (err, squares) => {
  console.log("  ✅ Squared:", squares);
});

// ════════════════════════════════════════════════════════════
// SECTION 5 — CALLBACK HELL (Pyramid of Doom)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  CALLBACK HELL: When multiple async operations depend   │
  │  on each other, callbacks NEST inside callbacks,        │
  │  creating an unreadable "pyramid of doom".              │
  └─────────────────────────────────────────────────────────┘

  EXAMPLE — Login flow with callbacks:
  ─────────────────────────────────────
  getUser(userId, function(err, user) {
    if (err) return handleError(err);
    getPermissions(user.role, function(err, perms) {
      if (err) return handleError(err);
      getProfile(user.id, function(err, profile) {
        if (err) return handleError(err);
        getDashboard(perms, profile, function(err, dashboard) {
          if (err) return handleError(err);
          renderDashboard(dashboard, function(err, result) {
            if (err) return handleError(err);
            // ← FINALLY here, 5 levels deep!
            console.log('Done!', result);
          });
        });
      });
    });
  });

  PROBLEMS WITH CALLBACK HELL:
  ──────────────────────────────
  1. Hard to READ (horizontal scrolling, deep nesting)
  2. Hard to DEBUG (error handling at every level)
  3. Hard to MAINTAIN (logic spread across many levels)
  4. Error handling is REPETITIVE (if(err) return... everywhere)
  5. Difficult to run operations in PARALLEL
  6. No way to "catch" errors with a single handler

  SOLUTIONS (in order of evolution):
  ─────────────────────────────────────
  1. Named functions (flatten the nesting):
     getUser(id, handleUser);
     function handleUser(err, user) { ... getPermissions(user.role, handlePerms); }
     function handlePerms(err, perms) { ... }
     ← Still messy, hard to trace the flow

  2. Promises (ES6) ← TODAY'S LESSON
  3. async/await (ES2017) ← DAY 12
*/

console.log("\n── Section 5: Callback Hell demo ──");

// Simulated async functions (return after delay)
function step1_login(user, cb) {
  setTimeout(() => {
    if (!user.password) cb(new Error("No password"));
    else cb(null, { token: "abc123", userId: 42 });
  }, 100);
}
function step2_getProfile(token, cb) {
  setTimeout(() => cb(null, { name: "Alice", role: "admin" }), 100);
}
function step3_getOrders(userId, cb) {
  setTimeout(() => cb(null, [{ id: 1 }, { id: 2 }]), 100);
}
function step4_getRecommendations(orders, cb) {
  setTimeout(() => cb(null, ["Laptop", "Keyboard"]), 100);
}

// ❌ CALLBACK HELL VERSION
console.log("  Callback hell (all 4 steps nested):");
step1_login({ password: "secret" }, function (err, session) {
  if (err) return console.log("  Error:", err.message);
  step2_getProfile(session.token, function (err, profile) {
    if (err) return console.log("  Error:", err.message);
    step3_getOrders(session.userId, function (err, orders) {
      if (err) return console.log("  Error:", err.message);
      step4_getRecommendations(orders, function (err, recs) {
        if (err) return console.log("  Error:", err.message);
        // 4 levels deep — and this is just 4 steps!
        console.log(`  ✅ Recs for ${profile.name}:`, recs);
      });
    });
  });
});

// ════════════════════════════════════════════════════════════
// SECTION 6 — PROMISES
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  A PROMISE is an object representing the eventual       │
  │  completion OR failure of an asynchronous operation.    │
  │                                                         │
  │  "I PROMISE to give you the result when I'm done.      │
  │   If I succeed, I'll call .then(). If I fail, .catch()"│
  └─────────────────────────────────────────────────────────┘

  THREE STATES:
  ──────────────
  1. PENDING    — initial state. Async work is in progress.
                  Neither fulfilled nor rejected yet.
  2. FULFILLED  — operation completed successfully.
                  .then() callback will be called with the result.
  3. REJECTED   — operation failed.
                  .catch() callback will be called with the error.

  A promise is SETTLED (either fulfilled or rejected) — it NEVER goes back.
  Once fulfilled → always fulfilled.  Once rejected → always rejected.

  STATE DIAGRAM:
  ───────────────
        ┌──────────────┐
        │   PENDING    │
        └──────┬───────┘
               │
       ┌───────┴────────┐
       ▼                ▼
  ┌─────────┐      ┌──────────┐
  │FULFILLED│      │ REJECTED │
  │.then()  │      │ .catch() │
  └─────────┘      └──────────┘

  CREATING A PROMISE:
  ────────────────────
  const promise = new Promise((resolve, reject) => {
    // executor function — runs IMMEDIATELY (synchronously!)
    // do async work here...
    if (success) {
      resolve(value);   // → fulfilled, .then(value) is called
    } else {
      reject(reason);   // → rejected, .catch(reason) is called
    }
  });

  IMPORTANT: The executor runs SYNCHRONOUSLY, but resolve/reject
  callbacks (.then/.catch) are always called ASYNCHRONOUSLY (microtask).

  CONSUMING A PROMISE:
  ─────────────────────
  promise
    .then(result => { /* handle success */ })
    .catch(error => { /* handle failure */ })
    .finally(() => { /* always runs */ });

  .then(onFulfilled, onRejected) — can take 2 arguments
  .catch(onRejected)             — shorthand for .then(null, onRejected)
  .finally(onFinally)            — runs regardless of outcome
    → .finally() does NOT receive any argument
    → .finally() passes through the result/error to the next .then/.catch

  SHORTCUT CONSTRUCTORS:
  ───────────────────────
  Promise.resolve(value)  → creates an already-fulfilled promise
  Promise.reject(reason)  → creates an already-rejected promise

  These are useful for:
  • Testing
  • Wrapping sync values in promise chains
  • Returning early from async functions
*/

console.log("\n── Section 6: Promises ──");

// Creating a basic Promise
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Promise that resolves
function fetchUserPromise(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId <= 0) {
        reject(new Error(`Invalid userId: ${userId}`));
      } else {
        resolve({ id: userId, name: "Alice", email: "alice@example.com" });
      }
    }, 200);
  });
}

// .then() / .catch() / .finally()
fetchUserPromise(1)
  .then(user => {
    console.log("  ✅ .then() — user:", user.name, user.email);
    return user; // pass to next .then if chained
  })
  .catch(err => {
    console.log("  ❌ .catch() — error:", err.message);
  })
  .finally(() => {
    console.log("  🔄 .finally() — always runs (cleanup, hide spinner)");
  });

// Rejected promise
fetchUserPromise(-1)
  .then(user => console.log("  This won't run for rejected promise"))
  .catch(err => console.log("  ❌ Rejected:", err.message));

// Promise.resolve / Promise.reject shortcuts
Promise.resolve(42).then(v => console.log("  Promise.resolve(42):", v));
Promise.reject(new Error("Oops")).catch(e => console.log("  Promise.reject:", e.message));

// Executor runs SYNCHRONOUSLY
console.log("  [Before new Promise]");
new Promise(resolve => {
  console.log("  [Inside executor — sync!]");
  resolve("done");
}).then(v => console.log("  [.then() — async microtask]:", v));
console.log("  [After new Promise — before .then fires]");

// ════════════════════════════════════════════════════════════
// SECTION 7 — PROMISE CHAINING
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  CHAINING: .then() always returns a NEW promise,        │
  │  allowing you to chain multiple async steps in a        │
  │  readable, flat structure (no pyramid of doom).         │
  └─────────────────────────────────────────────────────────┘

  RULES OF CHAINING:
  ───────────────────
  1. .then(fn) returns a new Promise.
  2. If fn returns a value         → next .then receives that value.
  3. If fn returns a Promise       → next .then waits for IT to settle.
  4. If fn throws an error         → chain jumps to nearest .catch().
  5. A .catch() can RECOVER — return a value from it to continue chain.
  6. .finally() passes through value/error — does NOT transform them.

  EXAMPLE:
  ─────────
  fetchUser(1)                       // Promise → user
    .then(user => fetchOrders(user)) // returns another Promise
    .then(orders => processOrders(orders)) // chained
    .then(result => console.log(result))
    .catch(err => console.error(err)); // catches errors from ANY step

  COMPARISON WITH CALLBACK HELL:
  ────────────────────────────────
  ❌ Callback hell:
    getA(x, (e, a) => {
      getB(a, (e, b) => {
        getC(b, (e, c) => { ... }); }); });

  ✅ Promise chain:
    getA(x)
      .then(a => getB(a))
      .then(b => getC(b))
      .then(c => console.log(c))
      .catch(e => console.error(e));

  ERROR PROPAGATION:
  ───────────────────
  If step 2 fails → step 3 and 4 are SKIPPED → .catch() runs.
  .catch() after it can return a value to CONTINUE the chain.
*/

console.log("\n── Section 7: Promise Chaining ──");

// Simulate async steps that return Promises
function loginUser(credentials) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!credentials.password) reject(new Error("No password"));
      else resolve({ token: "jwt_abc123", userId: 99 });
    }, 150);
  });
}
function getProfile(token) {
  return new Promise(resolve =>
    setTimeout(() => resolve({ name: "Animesh", role: "trainer", score: 95 }), 150)
  );
}
function getOrders(userId) {
  return new Promise(resolve =>
    setTimeout(() => resolve([{ id: 101, item: "Laptop" }, { id: 102, item: "Mouse" }]), 150)
  );
}
function getRecommendations(orders) {
  return new Promise(resolve =>
    setTimeout(() => resolve(["Keyboard", "Monitor", "Headphones"]), 100)
  );
}

// ✅ Promise CHAIN — flat, readable, single .catch()
console.log("  Starting promise chain...");
loginUser({ password: "secret" })
  .then(session => {
    console.log("  Step 1: Logged in, token:", session.token);
    return getProfile(session.token); // returns Promise — chain waits
  })
  .then(profile => {
    console.log("  Step 2: Profile:", profile.name, `(${profile.role})`);
    return getOrders(profile.score); // chain continues
  })
  .then(orders => {
    console.log("  Step 3: Orders:", orders.map(o => o.item).join(", "));
    return getRecommendations(orders);
  })
  .then(recs => {
    console.log("  Step 4: Recommendations:", recs.join(", "));
    console.log("  ✅ Chain complete — 4 steps, ONE .catch()");
  })
  .catch(err => {
    // Catches errors from ANY step above
    console.log("  ❌ Chain error:", err.message);
  })
  .finally(() => {
    console.log("  🔄 Chain .finally() — cleanup");
  });

// Passing values through chain
Promise.resolve(10)
  .then(n => n * 2)           // 20
  .then(n => n + 5)           // 25
  .then(n => `Result: ${n}`)  // 'Result: 25'
  .then(s => console.log("  Value-passing chain:", s));

// Error recovery with .catch()
Promise.reject(new Error("Step 1 failed"))
  .catch(err => {
    console.log("  ⚠️ Caught and RECOVERED from:", err.message);
    return "default value"; // recovers — chain CONTINUES after this!
  })
  .then(val => console.log("  Chain recovered, got:", val));

// .finally() passes through value
Promise.resolve("important data")
  .finally(() => console.log("  .finally() sees nothing — no arg"))
  .then(val => console.log("  .finally() passed through:", val)); // still 'important data'

// ════════════════════════════════════════════════════════════
// SECTION 8 — PROMISE COMBINATORS
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  When you have MULTIPLE promises, use these combinators: │
  │                                                         │
  │  Promise.all()         — all must succeed               │
  │  Promise.allSettled()  — wait for all to finish         │
  │  Promise.race()        — first to settle wins           │
  │  Promise.any()         — first to SUCCEED wins          │
  └─────────────────────────────────────────────────────────┘

  ══════════════════════════════════════════════════════════
  Promise.all(iterable)
  ══════════════════════════════════════════════════════════
  • Waits for ALL promises to resolve
  • Resolves with an ARRAY of results (in input order, not finish order)
  • FAILS FAST: if ANY promise rejects, immediately rejects with that error
    → Other promises still run, but their results are discarded
  • Perfect for: parallel API calls where you need ALL to succeed
  • Input can be any iterable: array of promises, values, or mixed

  Promise.all([p1, p2, p3])
    .then(([r1, r2, r3]) => ...)  // destructuring the array
    .catch(err => ...)             // any single rejection = all fail

  ══════════════════════════════════════════════════════════
  Promise.allSettled(iterable)   [ES2020]
  ══════════════════════════════════════════════════════════
  • Waits for ALL promises to SETTLE (fulfilled or rejected)
  • NEVER rejects — always resolves with an array of result objects
  • Each result: { status: 'fulfilled', value: ... }
                 { status: 'rejected',  reason: ... }
  • Perfect for: when you want to know ALL results even if some fail
    (report generation, batch operations, partial success is ok)

  ══════════════════════════════════════════════════════════
  Promise.race(iterable)
  ══════════════════════════════════════════════════════════
  • Settles as soon as the FIRST promise settles (resolve OR reject)
  • If first one rejects → race rejects
  • Perfect for: timeouts — race(fetchData(), timeout(5000))
                 implementing request timeout logic

  ══════════════════════════════════════════════════════════
  Promise.any(iterable)          [ES2021]
  ══════════════════════════════════════════════════════════
  • Resolves when the FIRST promise SUCCEEDS (ignores rejections)
  • Only rejects if ALL promises reject → AggregateError
  • Perfect for: trying multiple fallback sources
    (try 3 CDN servers, use whichever responds first)
  • Opposite of Promise.all() in terms of rejection behavior

  QUICK COMPARISON TABLE:
  ────────────────────────
  Method           Resolves when...        Rejects when...
  ───────────────  ──────────────────────  ────────────────────────
  all()            ALL resolve            ANY rejects (fail-fast)
  allSettled()     ALL settle (any state) NEVER (always resolves)
  race()           FIRST settles          FIRST rejects
  any()            FIRST resolves         ALL reject (AggregateError)
*/

console.log("\n── Section 8: Promise Combinators ──");

// Helper: simulated async API call with configurable delay and success
function fakeAPI(name, delay_ms, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`${name} failed`));
      } else {
        resolve({ source: name, data: `Data from ${name}` });
      }
    }, delay_ms);
  });
}

// ── Promise.all() ──
console.log("\n  Promise.all() — all succeed:");
Promise.all([
  fakeAPI("users", 200),
  fakeAPI("products", 300),
  fakeAPI("orders", 150),
])
  .then(([users, products, orders]) => {
    console.log("  ✅ all resolved:", users.source, products.source, orders.source);
  })
  .catch(err => console.log("  ❌ all failed:", err.message));

// Promise.all() FAIL FAST
console.log("  Promise.all() — one fails (fail-fast):");
Promise.all([
  fakeAPI("users", 200),
  fakeAPI("BROKEN", 100, true),  // ← this fails first
  fakeAPI("orders", 300),
])
  .then(results => console.log("  Won't reach here"))
  .catch(err => console.log("  ❌ all — fail fast:", err.message));

// ── Promise.allSettled() ──
console.log("\n  Promise.allSettled() — some fail, never rejects:");
Promise.allSettled([
  fakeAPI("users",    200),
  fakeAPI("BROKEN",   100, true),
  fakeAPI("orders",   300),
  fakeAPI("BROKEN2",  250, true),
])
  .then(results => {
    results.forEach(r => {
      if (r.status === "fulfilled") {
        console.log(`  ✅ fulfilled: ${r.value.source}`);
      } else {
        console.log(`  ❌ rejected:  ${r.reason.message}`);
      }
    });
  });

// ── Promise.race() ──
console.log("\n  Promise.race() — first to settle wins:");
Promise.race([
  fakeAPI("Slow CDN",   500),
  fakeAPI("Fast CDN",   100),  // ← wins
  fakeAPI("Medium CDN", 300),
])
  .then(winner => console.log("  🏆 race winner:", winner.source))
  .catch(err  => console.log("  race failed:", err.message));

// Promise.race() for TIMEOUT pattern
function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms)
  );
  return Promise.race([promise, timeout]);
}

withTimeout(fakeAPI("slow-api", 1000), 400) // 1000ms > 400ms timeout
  .then(r => console.log("  timeout: success"))
  .catch(e => console.log("  ⏱ timeout pattern:", e.message));

withTimeout(fakeAPI("fast-api", 100), 400)  // 100ms < 400ms timeout
  .then(r => console.log("  ⏱ no timeout, got:", r.source))
  .catch(e => console.log("  timeout: failed"));

// ── Promise.any() ──
console.log("\n  Promise.any() — first SUCCESS wins:");
Promise.any([
  fakeAPI("CDN1", 300, true),   // fails
  fakeAPI("CDN2", 100, true),   // fails
  fakeAPI("CDN3", 200),          // succeeds ← this wins
])
  .then(r  => console.log("  🎯 any — first success:", r.source))
  .catch(e => console.log("  any — all failed:", e.message)); // AggregateError

// Promise.any() — ALL fail
Promise.any([
  fakeAPI("A", 100, true),
  fakeAPI("B", 150, true),
])
  .then(r  => console.log("  any success"))
  .catch(e => {
    console.log("  Promise.any — all failed:", e.constructor.name); // AggregateError
    console.log("  Individual errors:", e.errors?.map(er => er.message).join(", "));
  });

// ════════════════════════════════════════════════════════════
// REAL-WORLD SCENARIOS
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  REAL-WORLD SCENARIOS");
console.log("════════════════════════════════════════════════");

// ── SCENARIO 1: Simulate a delayed API call (Practice requirement) ──
console.log("\n── Scenario 1: Simulated API call with Promise ──");

function simulateAPICall(endpoint, options = {}) {
  const latency = options.latency || 200;
  const failRate = options.failRate || 0;

  return new Promise((resolve, reject) => {
    console.log(`  → GET ${endpoint} (${latency}ms)`);
    setTimeout(() => {
      if (Math.random() < failRate) {
        reject(new Error(`Network error: ${endpoint} unreachable`));
        return;
      }
      // Simulate different endpoints
      const responses = {
        "/users/1":    { id: 1, name: "Alice",   role: "admin"    },
        "/posts":      [{ id: 1, title: "Hello World" }, { id: 2, title: "Async JS" }],
        "/auth/login": { token: "Bearer xyz789", expires: "2h" },
      };
      const data = responses[endpoint] || { message: "OK", endpoint };
      resolve({ status: 200, data, endpoint });
    }, latency);
  });
}

simulateAPICall("/users/1", { latency: 250 })
  .then(res => {
    console.log(`  ✅ ${res.status} ${res.endpoint}:`, res.data.name, `(${res.data.role})`);
  })
  .catch(err => console.log("  ❌", err.message));

// ── SCENARIO 2: Chain 3 async operations (Practice requirement) ──
console.log("\n── Scenario 2: 3 chained async ops (login → profile → dashboard) ──");

simulateAPICall("/auth/login", { latency: 150 })
  .then(res => {
    console.log("  Op 1 — Login:", res.data.token);
    return simulateAPICall("/users/1", { latency: 200 }); // chain!
  })
  .then(res => {
    console.log("  Op 2 — Profile:", res.data.name);
    return simulateAPICall("/posts", { latency: 180 }); // chain!
  })
  .then(res => {
    console.log("  Op 3 — Posts count:", res.data.length);
    console.log("  ✅ All 3 operations complete");
  })
  .catch(err => console.log("  ❌ Chain failed at:", err.message));

// ── SCENARIO 3: Multiple parallel requests with Promise.all() (Practice) ──
console.log("\n── Scenario 3: Parallel requests with Promise.all() ──");

const endpoints = ["/users/1", "/posts", "/auth/login"];
const startTime = Date.now();

Promise.all(endpoints.map(ep => simulateAPICall(ep, { latency: 300 })))
  .then(responses => {
    const elapsed = Date.now() - startTime;
    // All 3 ran in PARALLEL → ~300ms total (not 900ms sequential!)
    console.log(`  ✅ All 3 parallel requests done in ~${elapsed}ms (not 900ms!)`);
    responses.forEach(r => console.log(`     ${r.endpoint}: status ${r.status}`));
  })
  .catch(err => console.log("  ❌ parallel failed:", err.message));

// ── SCENARIO 4: Playwright & Promises ──
/*
  Playwright's entire API is Promise-based. Every action returns a Promise.
  Understanding Promises is CRITICAL for Playwright automation.

  // Every Playwright action is a Promise:
  await page.goto('https://example.com');           // Promise
  await page.click('#submit-btn');                  // Promise
  await page.fill('#username', 'Alice');            // Promise
  const title = await page.title();                 // Promise<string>

  // page.waitForSelector returns a Promise that resolves when element appears
  const el = await page.waitForSelector('.result');

  // Under the hood, Playwright uses Promise chains:
  page.goto(url)
    .then(() => page.fill('#user', 'Alice'))
    .then(() => page.click('#login'))
    .then(() => page.waitForURL('/dashboard'))
    .then(() => page.screenshot({ path: 'dashboard.png' }))
    .catch(err => console.error('Test failed:', err));

  // Promise.all in Playwright — parallel waiting:
  const [response] = await Promise.all([
    page.waitForResponse('**/api/login'),
    page.click('#submit'),
  ]);

  // Promise.race for timeout:
  await Promise.race([
    page.waitForSelector('#success-message'),
    new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 5000))
  ]);
*/

// ── SCENARIO 5: Retry pattern with Promises ──
console.log("\n── Scenario 5: Retry with Promises ──");

function retryPromise(fn, retries = 3, delayMs = 100) {
  return fn().catch(err => {
    if (retries <= 0) throw err; // no more retries
    console.log(`  Retrying... (${retries} left) Error: ${err.message}`);
    return delay(delayMs).then(() => retryPromise(fn, retries - 1, delayMs * 2));
  });
}

let callCount = 0;
function flakeyAPI() {
  callCount++;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (callCount < 3) reject(new Error(`Server error (attempt ${callCount})`));
      else resolve({ data: "Success on attempt " + callCount });
    }, 80);
  });
}

retryPromise(flakeyAPI, 3, 50)
  .then(r => console.log("  ✅ Retry succeeded:", r.data))
  .catch(e => console.log("  ❌ All retries failed:", e.message));

// ════════════════════════════════════════════════════════════
// CODING CHALLENGES
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  CODING CHALLENGES");
console.log("════════════════════════════════════════════════");

// ── CHALLENGE 1: Implement promisify() ──
// Convert any Node.js error-first callback function → Promise
console.log("\n── Challenge 1: promisify() utility ──");

function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, function (err, result) {  // add callback as last arg
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}

// Test with callback-style function
function readFileCb(path, cb) {
  setTimeout(() => {
    if (path === "/bad/path") cb(new Error("File not found"));
    else cb(null, `Contents of ${path}`);
  }, 100);
}

const readFilePromise = promisify(readFileCb);

readFilePromise("/good/path").then(c => console.log("  ✅ promisify:", c));
readFilePromise("/bad/path").catch(e => console.log("  ❌ promisify error:", e.message));

// ── CHALLENGE 2: Implement Promise.all() from scratch ──
console.log("\n── Challenge 2: Promise.all() from scratch ──");

function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (!promises.length) { resolve([]); return; }

    const results = new Array(promises.length);
    let resolved  = 0;

    promises.forEach((promise, index) => {
      Promise.resolve(promise) // handles non-promise values too
        .then(value => {
          results[index] = value; // preserve ORDER (not arrival order)
          resolved++;
          if (resolved === promises.length) resolve(results);
        })
        .catch(reject); // fail fast — first rejection rejects all
    });
  });
}

myPromiseAll([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3),
]).then(r => console.log("  ✅ myPromiseAll:", r));

myPromiseAll([
  Promise.resolve("a"),
  Promise.reject(new Error("b failed")),
  Promise.resolve("c"),
]).catch(e => console.log("  ❌ myPromiseAll fail-fast:", e.message));

// ── CHALLENGE 3: Implement Promise.allSettled() from scratch ──
console.log("\n── Challenge 3: Promise.allSettled() from scratch ──");

function myPromiseAllSettled(promises) {
  return Promise.all(
    promises.map(p =>
      Promise.resolve(p)
        .then(value  => ({ status: "fulfilled", value  }))
        .catch(reason => ({ status: "rejected",  reason }))
    )
  );
}

myPromiseAllSettled([
  Promise.resolve(42),
  Promise.reject(new Error("oops")),
  Promise.resolve("hello"),
]).then(results => {
  results.forEach(r =>
    console.log(`  ${r.status === "fulfilled" ? "✅" : "❌"} ${r.status}:`,
      r.status === "fulfilled" ? r.value : r.reason.message)
  );
});

// ── CHALLENGE 4: Promise.race() from scratch ──
console.log("\n── Challenge 4: Promise.race() from scratch ──");

function myPromiseRace(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach(p => Promise.resolve(p).then(resolve, reject));
    // First call to resolve/reject wins; subsequent calls are ignored
    // (Promise can only settle ONCE)
  });
}

myPromiseRace([
  new Promise(r => setTimeout(() => r("slow"), 300)),
  new Promise(r => setTimeout(() => r("fast"), 100)),  // wins
  new Promise(r => setTimeout(() => r("medium"), 200)),
]).then(r => console.log("  🏆 myPromiseRace winner:", r));

// ── CHALLENGE 5: Sequential vs Parallel execution comparison ──
console.log("\n── Challenge 5: Sequential vs Parallel timing ──");

function timedOperation(name, ms) {
  return new Promise(resolve =>
    setTimeout(() => resolve(name), ms)
  );
}

// Sequential (total time = sum of all times)
async function sequential() {
  const start = Date.now();
  const r1 = await timedOperation("op1", 100);
  const r2 = await timedOperation("op2", 100);
  const r3 = await timedOperation("op3", 100);
  console.log(`  Sequential: ${Date.now() - start}ms | results: ${r1}, ${r2}, ${r3}`);
}

// Parallel (total time ≈ max of all times)
async function parallel() {
  const start = Date.now();
  const [r1, r2, r3] = await Promise.all([
    timedOperation("op1", 100),
    timedOperation("op2", 100),
    timedOperation("op3", 100),
  ]);
  console.log(`  Parallel:   ${Date.now() - start}ms | results: ${r1}, ${r2}, ${r3}`);
}

// Use setTimeout to run after current async chain
setTimeout(async () => {
  await sequential(); // ~300ms
  await parallel();   // ~100ms
}, 1200);

// ── CHALLENGE 6: Promise queue (concurrency limiter) ──
console.log("\n── Challenge 6: Concurrency limiter (run at most N parallel) ──");

function pLimit(concurrency) {
  let active = 0;
  const queue = [];

  function next() {
    if (active < concurrency && queue.length) {
      active++;
      const { fn, resolve, reject } = queue.shift();
      fn()
        .then(resolve, reject)
        .finally(() => { active--; next(); });
    }
  }

  return function limit(fn) {
    return new Promise((resolve, reject) => {
      queue.push({ fn, resolve, reject });
      next();
    });
  };
}

const limit = pLimit(2); // max 2 concurrent
const tasks = [1, 2, 3, 4, 5].map(n =>
  limit(() => new Promise(resolve =>
    setTimeout(() => {
      console.log(`  task ${n} done`);
      resolve(n);
    }, 150)
  ))
);

Promise.all(tasks).then(results =>
  console.log("  ✅ All limited tasks done:", results)
);

// ── CHALLENGE 7: Deferred Promise pattern ──
console.log("\n── Challenge 7: Deferred Promise ──");

function createDeferred() {
  let resolve, reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject  = rej;
  });
  return { promise, resolve, reject };
}

const deferred = createDeferred();

// Resolve from OUTSIDE the executor (useful for tests, complex flows)
setTimeout(() => deferred.resolve("resolved externally!"), 200);

deferred.promise.then(v => console.log("  ✅ Deferred:", v));

// ════════════════════════════════════════════════════════════
// TOP 20 INTERVIEW QUESTIONS
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  TOP 20 INTERVIEW QUESTIONS");
console.log("════════════════════════════════════════════════");

const interviewQA = [
  {
    q: "1. What are the three states of a Promise?",
    a: `PENDING   — initial state; async operation is in progress; neither fulfilled nor rejected.
   FULFILLED — operation completed successfully; .then() callback is invoked with the result.
   REJECTED  — operation failed; .catch() callback is invoked with the reason/error.
   Once settled (fulfilled OR rejected), a Promise NEVER changes state.`,
  },
  {
    q: "2. What is the difference between microtask queue and macrotask queue?",
    a: `Microtask queue (higher priority): Promise.then/catch/finally, queueMicrotask(), MutationObserver.
   Macrotask queue (lower priority): setTimeout, setInterval, setImmediate, I/O events.
   After every macrotask (or when call stack empties), the Event Loop drains the ENTIRE
   microtask queue before picking the next macrotask.
   Result: Promise callbacks always run BEFORE setTimeout callbacks, even with 0ms delay.`,
  },
  {
    q: "3. What does Promise.all() do if one promise rejects?",
    a: `Promise.all() FAILS FAST: as soon as any single promise rejects, it immediately
   rejects with that error. The other promises still run (they can't be cancelled),
   but their results are discarded. Use Promise.allSettled() if you want to see
   ALL results even when some fail.`,
  },
  {
    q: "4. What is the difference between Promise.race() and Promise.any()?",
    a: `Promise.race() — settles as soon as the FIRST promise settles (resolve OR reject).
                    If first promise rejects, race() rejects.
   Promise.any()  — resolves when the FIRST promise SUCCEEDS. Ignores rejections.
                    Only rejects if ALL promises reject (throws AggregateError).
   Use race() for timeouts. Use any() for trying multiple fallback sources.`,
  },
  {
    q: "5. What is callback hell? How do Promises fix it?",
    a: `Callback hell (pyramid of doom): sequential async operations using callbacks lead to
   deeply nested code:
     getData(x, function(e,a) { getB(a, function(e,b) { getC(b, function(e,c) {...}) }) })
   Problems: unreadable, hard to debug, repetitive error handling.
   Promises fix it with CHAINING — each .then() returns a new Promise, creating a flat,
   readable structure with a single .catch() for all error handling.`,
  },
  {
    q: "6. Is the Promise executor function synchronous or asynchronous?",
    a: `The EXECUTOR function ((resolve, reject) => { ... }) runs SYNCHRONOUSLY (immediately
   when new Promise() is called). However, the .then()/.catch() callbacks are always
   called ASYNCHRONOUSLY via the microtask queue, even if resolve() was called synchronously.
   Promise.resolve(42).then(v => console.log(v)); console.log('sync');
   Output: 'sync' first, then '42'.`,
  },
  {
    q: "7. Can you chain .then() after .catch()?",
    a: `YES. .catch() returns a new Promise. If .catch() returns a VALUE (or nothing),
   the chain RECOVERS and the next .then() receives that value. If .catch() throws,
   the next .catch() fires.
   Example:
     Promise.reject('error').catch(e => 'default').then(v => console.log(v)); // 'default'`,
  },
  {
    q: "8. What does .finally() receive as argument?",
    a: `.finally() receives NO arguments. It does NOT know whether the promise was
   fulfilled or rejected. However, it PASSES THROUGH the original value/error:
     Promise.resolve(42).finally(() => console.log('done')).then(v => console.log(v)); // 42
   Use .finally() for cleanup: hiding spinners, releasing resources, logging.`,
  },
  {
    q: "9. What is the Event Loop?",
    a: `The Event Loop is a mechanism that continuously monitors the Call Stack and the task queues.
   Its job: when the Call Stack is empty, move the next task from the queues to the stack.
   Priority: Microtask queue (Promises) is drained COMPLETELY after each task before
   the next macrotask (setTimeout) is picked up.
   JS is single-threaded; the Event Loop is what gives the ILLUSION of concurrency.`,
  },
  {
    q: "10. What is the difference between setTimeout(fn, 0) and Promise.resolve().then(fn)?",
    a: `Both are async, but different queues:
   setTimeout(fn, 0) → macrotask queue → runs AFTER Promise.then callbacks
   Promise.resolve().then(fn) → microtask queue → runs BEFORE setTimeout
   Order: sync code → microtasks (Promises) → macrotasks (setTimeout)
   This is why Promise.then ALWAYS fires before setTimeout even with 0ms delay.`,
  },
  {
    q: "11. What is Promise chaining? What happens if .then() doesn't return a Promise?",
    a: `.then() ALWAYS returns a new Promise.
   - If handler returns a VALUE       → next .then gets that value (wrapped in resolved Promise)
   - If handler returns a PROMISE     → chain waits for that Promise to settle
   - If handler throws                → chain jumps to nearest .catch()
   - If handler returns nothing       → next .then gets undefined
   Not returning the inner Promise is a common bug — the chain continues without waiting!`,
  },
  {
    q: "12. How do Promise.all() and Promise.allSettled() differ in use case?",
    a: `Promise.all():        Use when ALL operations MUST succeed. If any fails, the
                        whole thing fails. Example: loading critical UI data where
                        you can't render without everything.
   Promise.allSettled(): Use when you want to know ALL results regardless of failures.
                        Example: sending notifications to multiple users — you want to
                        know which succeeded and which failed without stopping at first failure.`,
  },
  {
    q: "13. What is an unhandled promise rejection?",
    a: `When a Promise is rejected but no .catch() (or second arg of .then()) handles it.
   In Node.js 15+: unhandled rejections CRASH the process.
   In browsers: shows console warning and fires the 'unhandledrejection' event on window.
   Fix: ALWAYS add .catch() to promise chains. Use try/catch with async/await.
   Best practice: process.on('unhandledRejection', handler) in Node.js apps.`,
  },
  {
    q: "14. What is the difference between returning a value and returning a Promise in .then()?",
    a: `return 42              → next .then gets 42 immediately (sync value wrapped in resolved Promise)
   return fetchUser(id)   → next .then WAITS for fetchUser to resolve (proper async chaining)
   not returning anything → next .then gets undefined
   The chain only properly waits when you RETURN the inner Promise!
   Forgetting 'return' is one of the most common Promise bugs.`,
  },
  {
    q: "15. Can Promises be cancelled?",
    a: `Native Promises CANNOT be cancelled once created.
   Options:
   1. AbortController + AbortSignal (for fetch API and modern APIs)
   2. Race with a rejection promise (simulates cancellation)
   3. Use a flag variable to ignore resolved value
   4. Libraries like BlueBird have cancellable promises
   This limitation is one reason async/await with AbortController is preferred for cancellable operations.`,
  },
  {
    q: "16. What is Promise.resolve() used for?",
    a: `1. Wrap a synchronous value in a Promise:
       Promise.resolve(42).then(v => ...)
   2. Normalize: if you don't know if a value is a Promise or plain value:
       Promise.resolve(maybePromise).then(v => ...)  // works either way
   3. Return early from async functions
   4. Convert thenables (objects with .then) to real Promises
   Promise.resolve(aPromise) returns THE SAME promise (doesn't wrap it again).`,
  },
  {
    q: "17. What is the role of Promises in Playwright?",
    a: `Playwright's entire API returns Promises. All page actions are async:
   page.goto(), page.click(), page.fill(), page.waitForSelector() — all return Promises.
   With async/await (built on Promises):
     await page.goto('https://example.com');
     await page.click('#btn');
   Promise.all is used for parallel waiting:
     await Promise.all([page.waitForResponse('**/api'), page.click('#submit')]);
   Understanding Promises is MANDATORY for writing Playwright tests.`,
  },
  {
    q: "18. What is the difference between synchronous error handling and async error handling?",
    a: `Synchronous: try/catch works normally.
     try { throw new Error('sync'); } catch(e) { /* caught */ }
   
   Asynchronous (callbacks): try/catch does NOT catch async errors!
     try { setTimeout(() => { throw new Error('async'); }, 0); } catch(e) { /* NOT caught */ }
   
   With Promises: use .catch() or try/catch with async/await (Day 12).
     fetchData().catch(e => handleError(e));
     // OR
     async function f() { try { await fetchData(); } catch(e) { handleError(e); } }`,
  },
  {
    q: "19. What is a thenable?",
    a: `A thenable is any object with a .then() method — it behaves like a Promise.
   Promise.resolve() converts thenables to native Promises:
     const thenable = { then(resolve) { resolve(42); } };
     Promise.resolve(thenable).then(v => console.log(v)); // 42
   This allows interoperability between different Promise libraries (Bluebird, Q, etc.)
   and native Promises. Not commonly created manually but important to understand.`,
  },
  {
    q: "20. How does setInterval differ from nested setTimeout?",
    a: `setInterval(fn, N)  — fires every N ms regardless of how long fn takes.
                          If fn takes longer than N ms, calls can OVERLAP.
                          Timer starts from when PREVIOUS call was SCHEDULED.
   
   Nested setTimeout: schedules next call only AFTER current finishes.
                      Guaranteed N ms gap between END of one call and START of next.
                      No overlapping. Use for polling, keepalive pings.
   
   For long-running async tasks: always use nested setTimeout to avoid overlap.`,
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
  // Sync vs Async
  ["What does synchronous code do when it hits a slow operation?",     "blocks / waits"],
  ["What does asynchronous code do with a slow operation?",             "continues / doesn't block"],
  ["JavaScript is a how-many-threaded language?",                       "single-threaded"],
  ["What handles setTimeout behind the scenes?",                        "Web API / Node Timer API"],

  // Event Loop
  ["What data structure is the Call Stack?",                            "LIFO (stack)"],
  ["What monitors the Call Stack and queues?",                          "Event Loop"],
  ["Where do setTimeout callbacks go while waiting?",                   "Macrotask Queue (Callback Queue)"],
  ["Where do Promise.then callbacks go?",                               "Microtask Queue"],
  ["Which queue has higher priority: microtask or macrotask?",          "Microtask"],
  ["How many microtasks are drained between macrotasks?",               "ALL of them (entire queue)"],
  ["What is the minimum guaranteed delay for setTimeout?",               "NOT 0ms — as soon as call stack is free"],

  // setTimeout / setInterval
  ["What does clearTimeout() do?",                                      "cancels a pending setTimeout"],
  ["What does clearInterval() do?",                                     "stops a running setInterval"],
  ["What does setTimeout return?",                                       "a timer ID (number)"],
  ["What is safer for long-running async ops: setInterval or nested setTimeout?", "nested setTimeout"],

  // Callbacks
  ["What is a callback function?",                                      "a function passed as argument to be called later"],
  ["What is the Node.js callback convention for first argument?",       "error (error-first / err-back)"],
  ["What happens when you call a callback with null as first argument?","indicates success (no error)"],
  ["What is 'callback hell' also called?",                               "Pyramid of Doom"],

  // Promises
  ["What are the 3 states of a Promise?",                               "pending, fulfilled, rejected"],
  ["What word means a promise has settled (either way)?",               "settled"],
  ["What method is called when promise resolves?",                       ".then()"],
  ["What method is called when promise rejects?",                        ".catch()"],
  ["What method always runs regardless of outcome?",                     ".finally()"],
  ["Does .finally() receive the resolved value?",                        "no — no arguments"],
  ["Does .finally() pass through the value to next .then()?",           "yes"],
  ["Is the Promise executor synchronous or asynchronous?",               "synchronous (runs immediately)"],
  ["Are .then() callbacks synchronous or asynchronous?",                 "asynchronous (microtask)"],
  ["What does Promise.resolve(42) create?",                              "an already-fulfilled Promise with value 42"],
  ["What does Promise.reject(err) create?",                              "an already-rejected Promise"],
  ["Can a Promise change state after settling?",                         "no — immutable once settled"],

  // Promise Combinators
  ["What method waits for ALL promises and fails on first rejection?",  "Promise.all()"],
  ["What method waits for ALL and NEVER rejects?",                       "Promise.allSettled()"],
  ["What method resolves/rejects with FIRST to settle?",                 "Promise.race()"],
  ["What method resolves with FIRST to SUCCEED?",                        "Promise.any()"],
  ["What error does Promise.any() throw when all fail?",                 "AggregateError"],
  ["What is the shape of each result from Promise.allSettled()?",        "{ status, value } or { status, reason }"],
  ["What is the output order of Promise.all() results?",                 "input order (not completion order)"],

  // Chaining
  ["What does .then() return?",                                          "a new Promise"],
  ["What happens if .then() callback throws an error?",                  "chain jumps to nearest .catch()"],
  ["What common bug forgets to do in .then() with nested Promises?",    "forgetting to return the inner Promise"],
  ["Can you chain .then() after .catch()?",                               "yes — .catch() returns a new Promise"],

  // Playwright
  ["What does every Playwright action return?",                          "a Promise"],
  ["What keyword do you use with Promises in Playwright tests?",         "await"],
  ["Which Promise combinator is used in Playwright for parallel waiting?", "Promise.all"],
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
    q: "What is the output order of: console.log('A'); setTimeout(()=>log('B'),0); Promise.resolve().then(()=>log('C')); console.log('D');",
    o: ["A) A B C D", "B) A D B C", "C) A D C B", "D) D A C B"],
    ans: "C",
    exp: "A, D = sync; C = microtask (Promise.then); B = macrotask (setTimeout). Microtasks run before macrotasks.",
  },
  {
    n: 2,
    q: "What state is a Promise in AFTER calling resolve()?",
    o: ["A) Pending", "B) Settled", "C) Fulfilled", "D) Closed"],
    ans: "C",
    exp: "After resolve(), the Promise transitions to FULFILLED. 'Settled' means either fulfilled OR rejected (not a state name).",
  },
  {
    n: 3,
    q: "What does Promise.all() return if the third of five promises rejects?",
    o: [
      "A) Resolves with partial results from first two",
      "B) Waits for all then returns mixed results",
      "C) Rejects immediately with the third's error",
      "D) Resolves with undefined for failed ones",
    ],
    ans: "C",
    exp: "Promise.all() fails FAST. As soon as any promise rejects, it rejects immediately with that error.",
  },
  {
    n: 4,
    q: "What does .finally() receive as its argument?",
    o: ["A) The resolved value", "B) The rejection reason", "C) Both value and error as two args", "D) Nothing — no arguments"],
    ans: "D",
    exp: ".finally() receives no arguments. It's for cleanup code that doesn't need to know the outcome.",
  },
  {
    n: 5,
    q: "Which Promise combinator NEVER rejects?",
    o: ["A) Promise.all()", "B) Promise.race()", "C) Promise.allSettled()", "D) Promise.any()"],
    ans: "C",
    exp: "Promise.allSettled() always resolves with an array of {status, value/reason} objects, regardless of failures.",
  },
  {
    n: 6,
    q: "What is the Node.js error-first callback convention?",
    o: [
      "A) First arg is result, second is error",
      "B) First arg is error (null if none), second is result",
      "C) Error is thrown, not passed",
      "D) Error and result are in the same object",
    ],
    ans: "B",
    exp: "Node.js convention: callback(error, result). error is null on success. This is consistent across all Node built-in async APIs.",
  },
  {
    n: 7,
    q: "What is the key difference between Promise.race() and Promise.any()?",
    o: [
      "A) race() is faster",
      "B) any() returns multiple results, race() returns one",
      "C) race() reacts to first settle (success or fail); any() ignores rejections",
      "D) They are identical",
    ],
    ans: "C",
    exp: "race() settles with whatever settles first (rejection included). any() waits for first SUCCESS, ignoring rejections.",
  },
  {
    n: 8,
    q: "What happens if you do NOT return a Promise from inside a .then() handler?",
    o: [
      "A) The chain throws an error",
      "B) The chain waits forever",
      "C) The next .then() receives undefined and doesn't wait for inner async work",
      "D) The chain breaks",
    ],
    ans: "C",
    exp: "Forgetting 'return' is the #1 Promise bug. Without it, the next .then runs immediately with undefined, not waiting for async work.",
  },
  {
    n: 9,
    q: "What error type does Promise.any() throw when ALL promises reject?",
    o: ["A) TypeError", "B) AggregateError", "C) RejectionError", "D) GroupError"],
    ans: "B",
    exp: "AggregateError is a special error type that holds multiple errors in its .errors array property.",
  },
  {
    n: 10,
    q: "Is the Promise executor (the function inside new Promise()) sync or async?",
    o: ["A) Async — runs in microtask", "B) Synchronous — runs immediately", "C) Depends on content", "D) Runs after .then() is attached"],
    ans: "B",
    exp: "The executor runs SYNCHRONOUSLY when new Promise() is called. Only the .then/.catch callbacks are async (microtask queue).",
  },
  {
    n: 11,
    q: "What does Promise.resolve(existingPromise) return?",
    o: [
      "A) A new Promise wrapping the existing one",
      "B) The SAME promise (not a new wrapper)",
      "C) A copy of the promise",
      "D) A resolved promise with the promise as value",
    ],
    ans: "B",
    exp: "Promise.resolve(p) returns p itself if p is already a native Promise. It doesn't double-wrap it.",
  },
  {
    n: 12,
    q: "What output does: new Promise(r => { r(1); r(2); }).then(v => console.log(v)) produce?",
    o: ["A) 1 then 2", "B) 2 (last call wins)", "C) 1 (first resolve wins)", "D) Error"],
    ans: "C",
    exp: "A Promise can only be settled ONCE. The first call to resolve(1) settles it. Subsequent resolve(2) is ignored.",
  },
  {
    n: 13,
    q: "In what order does the Event Loop process tasks?",
    o: [
      "A) Macrotasks → Microtasks → Sync",
      "B) Sync → Macrotasks → Microtasks",
      "C) Sync → Microtasks (drain all) → one Macrotask → Microtasks → ...",
      "D) All queues simultaneously",
    ],
    ans: "C",
    exp: "Correct order: run all sync code, drain entire microtask queue, run ONE macrotask, drain microtasks again, repeat.",
  },
  {
    n: 14,
    q: "What is callback hell?",
    o: [
      "A) When callbacks throw errors",
      "B) Deeply nested callbacks for sequential async operations — hard to read/maintain",
      "C) When too many callbacks are registered",
      "D) Callback functions called inside loops",
    ],
    ans: "B",
    exp: "Callback hell (pyramid of doom) = nested callbacks for sequential async ops. Fixed by Promises and async/await.",
  },
  {
    n: 15,
    q: "What does catch(fn) return?",
    o: ["A) The original rejected promise", "B) void", "C) A new Promise", "D) The error object"],
    ans: "C",
    exp: ".catch() is sugar for .then(null, fn) and returns a NEW Promise. If fn returns a value, the chain recovers.",
  },
  {
    n: 16,
    q: "3 API calls each take 1 second. Sequential with Promise chains takes how long? Promise.all() takes how long?",
    o: ["A) Both ~3 seconds", "B) Sequential ~3s, Parallel ~1s", "C) Sequential ~1s, Parallel ~3s", "D) Both ~1 second"],
    ans: "B",
    exp: "Sequential awaits each one: 1+1+1=3s. Promise.all runs them in PARALLEL: all start at once → ~1s total.",
  },
  {
    n: 17,
    q: "Can a try/catch block catch errors from setTimeout callbacks?",
    o: [
      "A) Yes, always",
      "B) No — the try/catch has already exited when the callback runs",
      "C) Only in strict mode",
      "D) Yes, if you use async/await",
    ],
    ans: "B",
    exp: "try/catch is synchronous. By the time the setTimeout callback runs, the call stack has moved on and the try block is gone.",
  },
  {
    n: 18,
    q: "Which is safer for long-running async operations that should not overlap?",
    o: ["A) setInterval", "B) Nested setTimeout (recursive)", "C) Both are equally safe", "D) Promise.race"],
    ans: "B",
    exp: "setInterval fires every N ms regardless of completion. Nested setTimeout fires N ms AFTER the previous one finished — no overlap.",
  },
  {
    n: 19,
    q: "What is an 'unhandled promise rejection'?",
    o: [
      "A) A Promise that never resolves",
      "B) A rejected Promise with no .catch() handler",
      "C) A Promise that rejects after a timeout",
      "D) A synchronous error inside a Promise",
    ],
    ans: "B",
    exp: "In Node.js 15+, unhandled rejections crash the process. Always add .catch() to every promise chain.",
  },
  {
    n: 20,
    q: "What does promisify() do?",
    o: [
      "A) Converts a Promise to a callback",
      "B) Converts a callback-style function to return a Promise",
      "C) Wraps any value in a Promise",
      "D) Creates a Promise chain automatically",
    ],
    ans: "B",
    exp: "promisify(fn) wraps error-first callback functions to return Promises. Node.js util.promisify() does this natively.",
  },
  {
    n: 21,
    q: "What does Promise.allSettled() return for each settled promise?",
    o: [
      "A) Just the value or error",
      "B) { status: 'fulfilled'|'rejected', value|reason }",
      "C) A boolean indicating success",
      "D) The original promise",
    ],
    ans: "B",
    exp: "Each result is {status:'fulfilled', value:...} or {status:'rejected', reason:...}. Always check .status first.",
  },
  {
    n: 22,
    q: "Where in the Event Loop does a Promise.then() callback get queued?",
    o: ["A) Call Stack", "B) Macrotask Queue", "C) Microtask Queue", "D) Timer Queue"],
    ans: "C",
    exp: "Promise.then/catch/finally callbacks go to the MICROTASK QUEUE, which is drained completely before any macrotask.",
  },
  {
    n: 23,
    q: "Which statement about Promise chaining is INCORRECT?",
    o: [
      "A) .then() always returns a new Promise",
      "B) An error in any .then() is caught by the next .catch()",
      "C) .finally() transforms the value it receives",
      "D) .catch() can return a value to recover the chain",
    ],
    ans: "C",
    exp: ".finally() does NOT transform values. It passes the original value/error through to the next handler unchanged.",
  },
  {
    n: 24,
    q: "In Playwright, what does await page.click('#btn') do?",
    o: [
      "A) Runs click synchronously",
      "B) Waits for the Promise returned by click() to resolve (auto-waits for element)",
      "C) Schedules the click for later",
      "D) Returns the clicked element",
    ],
    ans: "B",
    exp: "await pauses execution until the Promise resolves. Playwright's click() includes auto-waiting for element to be ready.",
  },
  {
    n: 25,
    q: "What does this return: Promise.all([1, 2, Promise.resolve(3)])?",
    o: [
      "A) Error — 1 and 2 are not Promises",
      "B) Resolves with [1, 2, 3] (non-Promise values are wrapped)",
      "C) Resolves with [Promise, Promise, 3]",
      "D) Resolves only after 1 and 2 become Promises",
    ],
    ans: "B",
    exp: "Promise.all() wraps non-Promise values with Promise.resolve(). So 1 and 2 resolve immediately. Result: [1, 2, 3].",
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
console.log("  KEY TAKEAWAYS — DAY 11");
console.log("════════════════════════════════════════════════");

console.log(`
  🔑 1.  JavaScript is SINGLE-THREADED. Async exists because we can't block.
  🔑 2.  Async ops go through: Web API → Queue → Event Loop → Call Stack.
  🔑 3.  MICROTASK QUEUE (Promises) drains BEFORE MACROTASK QUEUE (setTimeout).
         Promise.then ALWAYS fires before setTimeout(fn, 0).
  🔑 4.  A Promise has 3 states: pending → fulfilled OR rejected (never goes back).
  🔑 5.  The Promise executor runs SYNCHRONOUSLY; .then() callbacks are ASYNC (microtask).
  🔑 6.  .then() always returns a NEW Promise — enables chaining.
  🔑 7.  ALWAYS return inner Promises in .then() — forgetting 'return' is the #1 bug.
  🔑 8.  Use a SINGLE .catch() at the end of a chain to handle all errors.
  🔑 9.  .catch() can RECOVER — returning a value from it continues the chain.
  🔑 10. .finally() runs always, receives NO args, passes through value/error.
  🔑 11. Promise.all()        — ALL must succeed, fail-fast on first rejection.
         Promise.allSettled() — waits for ALL, never rejects, gives status of each.
         Promise.race()       — first to SETTLE wins (success or failure).
         Promise.any()        — first to SUCCEED wins, only fails if ALL reject.
  🔑 12. PARALLEL > SEQUENTIAL: 3 × 1s ops → Promise.all ~1s vs await each ~3s.
  🔑 13. Always handle unhandled rejections — they crash Node.js 15+.
  🔑 14. PLAYWRIGHT IS ALL PROMISES: every action (click, fill, goto) returns a Promise.
         await = the await keyword from async/await (Day 12) which handles Promises.
  🔑 15. Promise.all() in Playwright is essential for waiting on parallel operations.
`);

console.log("════════════════════════════════════════════════");
console.log("  Day 11 complete! Run: node Day11_Promises/Async_Callbacks_Promises.js");
console.log("  Next: Day 12 — Async/Await & Error Handling");
console.log("════════════════════════════════════════════════\n");
