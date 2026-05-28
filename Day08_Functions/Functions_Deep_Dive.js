// ============================================================
// DAY 8 — Functions (Deep Dive)
// JavaScript + Playwright Training: Zero to Interview-Ready
// Trainer: Animesh Kumar
// ============================================================
// Run this file: node Day08_Functions/Functions_Deep_Dive.js
// ============================================================

console.log("========== DAY 8: Functions — Deep Dive ==========\n");

// ============================================================
// SECTION 1: Function Declaration vs Function Expression
// ============================================================
/*
  FUNCTION DECLARATION
  ─────────────────────
  • Starts with the 'function' keyword at the beginning of statement
  • Has a NAME (required)
  • HOISTED completely — the function body is available before the line it's defined
  • Can be called BEFORE the declaration in code

  FUNCTION EXPRESSION
  ────────────────────
  • A function assigned to a variable
  • Can be NAMED or ANONYMOUS
  • NOT hoisted — only the variable declaration is hoisted (as undefined)
  • Cannot be called before the assignment
  • Can be stored in arrays, objects, passed as arguments

  ┌───────────────────────────────────────────────────────────────┐
  │            DECLARATION vs EXPRESSION                          │
  ├──────────────────────┬────────────────────────────────────────┤
  │ Declaration          │ Expression                             │
  ├──────────────────────┼────────────────────────────────────────┤
  │ function greet() {}  │ const greet = function() {}            │
  │ Fully hoisted ✅      │ Not hoisted (var: undefined, let: TDZ)│
  │ Call before define ✅ │ Cannot call before assignment          │
  │ Always named         │ Can be anonymous                       │
  │ In global/block scope│ Stored in variable                     │
  └──────────────────────┴────────────────────────────────────────┘

  HOISTING DEEP DIVE:
  ────────────────────
  JavaScript engine does a two-pass compilation:
  Pass 1 (hoisting): scans and registers all declarations
    - var variables: hoisted, initialized as undefined
    - let/const: hoisted, NOT initialized (Temporal Dead Zone)
    - function declarations: hoisted WITH their full body
    - function expressions: only the variable is hoisted (not the function)

  Pass 2 (execution): runs code line by line
*/

console.log("--- 1. Declaration vs Expression ---");

// ✅ Call BEFORE declaration — works due to hoisting
console.log("hoisted call:", add(3, 4));  // 7 — works!

function add(a, b) {
  return a + b;
}

// ❌ Call BEFORE expression — fails
// console.log(multiply(3,4)); // TypeError: multiply is not a function (if var)
//                              // ReferenceError: Cannot access 'multiply' before initialization (if let/const)

const multiply = function (a, b) {
  return a * b;
};
console.log("after assignment:", multiply(3, 4));  // 12

// Named function expression — name only visible inside the function (useful for recursion)
const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1); // 'fact' usable here
};
console.log("factorial(5):", factorial(5));  // 120
// console.log(fact(5)); // ReferenceError — 'fact' not in outer scope

// Function stored in data structures
const mathOps = {
  add: function (a, b) { return a + b; },
  subtract: function (a, b) { return a - b; }
};
console.log("from object:", mathOps.add(10, 3));  // 13

const operations = [
  function double(x) { return x * 2; },
  function square(x) { return x * x; }
];
console.log("from array:", operations[1](5));  // 25

// Proof of hoisting
console.log("\n-- Hoisting proof --");
console.log("typeof undeclaredVar:", typeof undeclaredVar); // "undefined" — var hoisted
console.log("typeof greetFn:", typeof greetFn); // "function" — function declaration hoisted
// console.log(typeof notYetDeclared); // ReferenceError: let in TDZ

var undeclaredVar = "hello";

function greetFn() { return "Hello!"; }

// var notYetDeclared = "world"; // uncomment to test TDZ with let

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between function declaration and function expression?
  A: Function declarations are hoisted completely — they can be called before the
     line they appear. Expressions are only hoisted as undefined (var) or not at all
     (let/const) — you cannot call them before the assignment.

  Q: What is hoisting?
  A: Before execution, the JavaScript engine scans for declarations and "hoists" them
     to the top of their scope. var variables get initialized as undefined;
     function declarations get hoisted with their full body; let/const are hoisted
     but stay uninitialized (Temporal Dead Zone) until the declaration line.

  Q: What is a named function expression? Why use it?
  A: A function expression with a name: const f = function myFn() {}
     The name 'myFn' is only visible INSIDE the function (useful for self-reference
     in recursion). Outside, you can only use 'f'. Also helps with stack traces.

  MCQ:
  Q: What happens when you call a function declaration before it's defined?
  a) ReferenceError   b) undefined   c) Works correctly   d) null
  Answer: c — function declarations are fully hoisted

  Q: const fn = function() {}; calling fn() before this line gives?
  a) Works   b) undefined   c) ReferenceError (TDZ)   d) TypeError
  Answer: c — const is in Temporal Dead Zone before initialization

  One-Word / Short:
  Q: Function declarations hoisted with what?     A: Full body
  Q: var variable hoisted as?                     A: undefined
  Q: Named function expression name visible where? A: Only inside the function
  Q: First-class functions means?                 A: Functions can be assigned, passed, returned
*/

// ============================================================
// SECTION 2: Arrow Functions (ES6) — Syntax Variations
// ============================================================
/*
  ARROW FUNCTION SYNTAX
  ──────────────────────
  Arrow functions are a concise syntax for writing functions, introduced in ES6.

  SYNTAX PROGRESSION:
  ─────────────────────
  // Regular function
  function add(a, b) { return a + b; }

  // Full arrow syntax
  const add = (a, b) => { return a + b; }

  // Implicit return (single expression — no braces, no 'return')
  const add = (a, b) => a + b;

  // Single parameter — parentheses optional
  const double = x => x * 2;

  // No parameters — empty parens required
  const greet = () => "Hello!";

  // Returning an object literal — wrap in parens!
  const makeObj = (x) => ({ value: x });  // NOT: x => { value: x } — that's a block!

  KEY DIFFERENCES FROM REGULAR FUNCTIONS:
  ─────────────────────────────────────────
  ┌──────────────────────────┬──────────────────────┬─────────────────────┐
  │ Feature                  │ Regular function     │ Arrow function      │
  ├──────────────────────────┼──────────────────────┼─────────────────────┤
  │ 'this' binding           │ Dynamic (call-time)  │ Lexical (define-time)│
  │ 'arguments' object       │ ✅ Available          │ ❌ Not available     │
  │ Used as constructor      │ ✅ new fn() works     │ ❌ Cannot use new    │
  │ prototype property       │ ✅ Has prototype      │ ❌ No prototype      │
  │ Implicit return          │ ❌ No                 │ ✅ Single expression │
  │ Named function           │ ✅ Yes                │ ❌ Always anonymous  │
  │ Hoisting                 │ ✅ (declaration)      │ ❌ (expression only) │
  └──────────────────────────┴──────────────────────┴─────────────────────┘
*/

console.log("\n--- 2. Arrow Functions ---");

// All syntax forms
const sum1 = (a, b) => { return a + b; };     // full form
const sum2 = (a, b) => a + b;                  // implicit return
const triple = x => x * 3;                     // single param, no parens needed
const sayHi = () => "Hi there!";               // no params
const makeUser = (name, age) => ({ name, age }); // object literal — wrap in ()!

console.log("sum1:", sum1(3, 4));        // 7
console.log("sum2:", sum2(3, 4));        // 7
console.log("triple:", triple(5));       // 15
console.log("sayHi:", sayHi());          // "Hi there!"
console.log("makeUser:", makeUser("Alice", 28)); // {name:"Alice", age:28}

// Multiline arrow
const processArray = (arr) => {
  const doubled = arr.map(x => x * 2);
  const filtered = doubled.filter(x => x > 5);
  return filtered;
};
console.log("processArray:", processArray([1, 2, 3, 4, 5]));  // [6,8,10]

// GOTCHA: Arrow function as object method — 'this' is wrong!
const timer = {
  name: "MyTimer",
  // ❌ Arrow — 'this' is outer scope (not the object)
  startArrow: () => `Arrow: ${typeof undefined}`,
  // ✅ Regular — 'this' is the object
  startRegular() { return `Regular: ${this.name}`; }
};
console.log(timer.startRegular()); // "Regular: MyTimer"

// ✅ Arrow is perfect INSIDE regular methods (preserves 'this')
const counter = {
  value: 0,
  start() {
    [1, 2, 3].forEach(n => {
      this.value += n; // arrow captures 'this' from start() = counter object
    });
    return this.value;
  }
};
console.log("counter after start:", counter.start()); // 6

// Arrow has no 'arguments' object
function showArgs() {
  console.log("Regular arguments:", arguments[0]);
}
const showArgsArrow = (...args) => {
  console.log("Arrow (use rest):", args[0]);  // use rest params instead
};
showArgs("hello");
showArgsArrow("world");

// Arrow cannot be used as constructor
// const Person = (name) => { this.name = name; };
// new Person("Alice"); // TypeError: Person is not a constructor

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the syntax for an arrow function that returns an object literal?
  A: Wrap the object in parentheses: const fn = x => ({ key: x });
     Without parens, the { } is treated as a function body block, not an object.

  Q: List 3 differences between arrow and regular functions.
  A: 1. 'this': arrow is lexical (from outer scope); regular is dynamic (from caller)
     2. 'arguments': arrow has none; regular has its own 'arguments' object
     3. Constructor: arrow cannot be called with 'new'; regular can

  MCQ:
  Q: const f = x => { value: x }; f(5) returns?
  a) {value:5}   b) undefined   c) 5   d) Error
  Answer: b — { value: x } is treated as a block with a label, returns undefined.
  Fix: const f = x => ({ value: x });

  One-Word / Short:
  Q: Arrow 'this' is bound at?                      A: Definition time (lexical)
  Q: Arrow function has 'arguments' object?         A: No
  Q: Can arrow function be used with 'new'?         A: No
  Q: Return object literal from arrow — wrap in?    A: Parentheses ()
*/

// ============================================================
// SECTION 3: Parameters vs Arguments
// ============================================================
/*
  PARAMETERS: variables listed in the function DEFINITION
  ARGUMENTS:  actual values passed when the function is CALLED

  function greet(name, greeting) {  ← 'name' and 'greeting' are PARAMETERS
    return `${greeting}, ${name}!`;
  }
  greet("Alice", "Hello");          ← "Alice" and "Hello" are ARGUMENTS

  RULES:
  ┌────────────────────────────────────────────────────────────┐
  │ • JS doesn't enforce argument count — no error for mismatch│
  │ • Too few args: missing params = undefined                 │
  │ • Too many args: extra args are silently ignored           │
  │   (unless you use 'arguments' object or rest params)       │
  └────────────────────────────────────────────────────────────┘
*/

console.log("\n--- 3. Parameters vs Arguments ---");

function describe(name, age, city) {
  return `${name}, ${age}, ${city}`;
}

// Exact match
console.log(describe("Alice", 28, "Mumbai"));          // "Alice, 28, Mumbai"

// Too few — missing param is undefined
console.log(describe("Bob", 25));                       // "Bob, 25, undefined"

// Too many — extras silently ignored
console.log(describe("Charlie", 30, "Delhi", "extra")); // "Charlie, 30, Delhi"

// 'arguments' object (only in regular functions, not arrow)
function sumAll() {
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  return total;
}
console.log("sumAll:", sumAll(1, 2, 3, 4, 5));  // 15
console.log("arguments is array-like:", Array.isArray(arguments)); // false — it's array-LIKE

// Convert arguments to real array
function toArray() {
  return Array.from(arguments);
}
console.log("arguments to array:", toArray(10, 20, 30)); // [10,20,30]

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between parameters and arguments?
  A: Parameters are variables in the function definition (formal placeholders).
     Arguments are the actual values passed during a function call.

  Q: What happens if you pass fewer arguments than parameters?
  A: The missing parameters are assigned undefined. No error is thrown.

  MCQ:
  Q: function f(a,b){return b}; f(1) returns?
  a) 1   b) null   c) undefined   d) Error
  Answer: c

  One-Word / Short:
  Q: Placeholder variables in function definition?   A: Parameters
  Q: Actual values passed to function?               A: Arguments
  Q: Missing argument value?                         A: undefined
  Q: 'arguments' is array or array-like?             A: Array-like (not a real array)
*/

// ============================================================
// SECTION 4: Default Parameters
// ============================================================
/*
  DEFAULT PARAMETERS (ES6)
  ─────────────────────────
  Provide default values for parameters when argument is undefined or not passed.

  Syntax: function fn(param = defaultValue) { }

  RULES:
  • Default triggers when arg is undefined (or not passed)
  • null does NOT trigger default — null is a value!
  • Default can be any expression: literal, variable, function call
  • Later params can reference earlier params
  • Parameters with defaults should be LAST (good practice)

  BEFORE ES6 (old way):
  function greet(name) {
    name = name || "Guest"; // problem: 0, false, "" also trigger default!
    name = name !== undefined ? name : "Guest"; // verbose but correct
  }

  ES6 (clean):
  function greet(name = "Guest") { ... }
*/

console.log("\n--- 4. Default Parameters ---");

function createOrder(item, qty = 1, price = 0, discount = 0) {
  const total = qty * price * (1 - discount / 100);
  return { item, qty, price, discount, total: total.toFixed(2) };
}

console.log(createOrder("Laptop", 2, 75000, 10)); // full args
console.log(createOrder("Mouse", 1, 1500));        // discount defaults to 0
console.log(createOrder("Pen"));                   // qty=1, price=0, discount=0

// null does NOT trigger default!
console.log(createOrder("Book", null, 200));  // qty=null (not 1!)

// Default using expression — evaluated each call
let nextId = 0;
function createUser(name, id = ++nextId) {
  return { id, name };
}
console.log("user1:", createUser("Alice")); // id:1
console.log("user2:", createUser("Bob"));   // id:2
console.log("user3:", createUser("Charlie", 99)); // id:99 (explicit)

// Default referencing earlier param
function rectangle(width, height = width) {
  // If height not given, use width → creates a square
  return { width, height, area: width * height };
}
console.log("Square:", rectangle(5));         // 5×5 area=25
console.log("Rect:", rectangle(5, 10));       // 5×10 area=50

// Default as function call — evaluated fresh each call
function getTimestamp() { return Date.now(); }
function logEvent(msg, ts = getTimestamp()) {
  console.log(`[${ts}] ${msg}`);
}
logEvent("Login");
logEvent("Logout");

/*
  INTERVIEW Q&A
  ─────────────
  Q: Does null trigger a default parameter?
  A: No! Default parameters only trigger for undefined (or missing arguments).
     null is an explicit value. Only undefined (or no argument) triggers the default.

  Q: Why is `name = name || "Guest"` risky vs default parameters?
  A: The || approach replaces ANY falsy value (including 0, false, "").
     Default parameters only replace undefined — much more precise.

  MCQ:
  Q: function f(x=10){return x}; f(null) returns?
  a) 10   b) null   c) undefined   d) 0
  Answer: b — null doesn't trigger default

  One-Word / Short:
  Q: Default parameter triggers for which value?     A: undefined
  Q: Does null trigger default parameter?            A: No
  Q: Can default use previous parameter?             A: Yes
*/

// ============================================================
// SECTION 5: Rest Parameters (...args)
// ============================================================
/*
  REST PARAMETERS
  ────────────────
  Collect all remaining arguments into a real Array.

  Syntax: function fn(a, b, ...rest) { }

  RULES:
  • Must be the LAST parameter
  • Can only have ONE rest parameter per function
  • Creates a real Array (unlike 'arguments' which is array-like)
  • Works in arrow functions (unlike 'arguments')
  • 'rest' collects only the arguments not already captured by named params

  REST vs SPREAD:
  • Rest (...args) in function PARAMETERS → collects into array
  • Spread (...arr) in function CALLS or literals → expands from array
*/

console.log("\n--- 5. Rest Parameters ---");

// Basic rest
function sum(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log("sum():", sum());                 // 0
console.log("sum(1):", sum(1));               // 1
console.log("sum(1,2,3):", sum(1, 2, 3));     // 6
console.log("sum(1..10):", sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)); // 55

// Rest with named params (rest captures the REMAINDER)
function buildLogger(level, timestamp, ...messages) {
  return `[${level}] [${timestamp}] ${messages.join(" | ")}`;
}
console.log(buildLogger("INFO", "12:00:01", "Request received", "User: Alice", "Route: /api/login"));

// Rest is a real array — all array methods work
function getTop3(...scores) {
  return [...scores].sort((a, b) => b - a).slice(0, 3);
}
console.log("Top 3:", getTop3(88, 92, 75, 99, 60, 95)); // [99,95,92]

// Rest in arrow function (unlike 'arguments')
const multiply2 = (...factors) => factors.reduce((acc, f) => acc * f, 1);
console.log("multiply2:", multiply2(2, 3, 4, 5));  // 120

// Mix named + rest
function createTag(tag, className, ...children) {
  return `<${tag} class="${className}">${children.join("")}</${tag}>`;
}
console.log(createTag("div", "container", "<p>Hello</p>", "<span>World</span>"));

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between 'arguments' and rest parameters?
  A: 'arguments' is an array-LIKE object (no map/filter/reduce) — available in
     regular functions only (not arrow). Rest params create a true Array with all
     array methods, work in arrow functions, and only capture remaining arguments.

  Q: Where must the rest parameter appear?
  A: It must be the LAST parameter. function fn(a, b, ...rest) ✅
     function fn(...rest, a) ❌ — SyntaxError

  MCQ:
  Q: function f(a, ...b) {} called as f(1,2,3,4); what is b?
  a) [1,2,3,4]   b) [2,3,4]   c) 2   d) [1]
  Answer: b — 'a' captures 1, rest captures remaining [2,3,4]

  One-Word / Short:
  Q: Rest parameter creates what type?           A: Real Array
  Q: Rest must be which position?                A: Last parameter
  Q: Arrow functions have 'arguments' object?    A: No (use rest instead)
  Q: Rest symbol?                                A: ...
*/

// ============================================================
// SECTION 6: Return Statement
// ============================================================
/*
  RETURN STATEMENT
  ─────────────────
  • Stops function execution and returns a value to the caller
  • Without return (or bare return;) → function returns undefined
  • Can return any value: primitive, object, array, another function
  • EARLY RETURN pattern: return early for guard clauses (cleaner code)
  • Arrow with implicit return: single expression, no braces, no 'return' keyword

  MULTIPLE RETURN VALUES:
  • Return an object: return { x, y }
  • Return an array: return [x, y]
  • Destructure at call site

  GOTCHA — automatic semicolon insertion (ASI):
  return        ← JS inserts ; here!
    value;      ← This line is never reached
  Always put return value on the SAME LINE as return keyword.
*/

console.log("\n--- 6. Return Statement ---");

// Basic
function square(n) { return n * n; }
console.log("square(5):", square(5));  // 25

// No return → undefined
function noReturn() { const x = 5; }
console.log("noReturn():", noReturn());  // undefined

// Early return pattern (guard clauses — cleaner than deep nesting)
function processPayment(amount, balance) {
  if (typeof amount !== "number") return { error: "Amount must be a number" };
  if (amount <= 0) return { error: "Amount must be positive" };
  if (amount > balance) return { error: "Insufficient balance" };
  // Main logic only reached if all guards pass
  return { success: true, remaining: balance - amount };
}
console.log(processPayment("abc", 1000));    // error: not a number
console.log(processPayment(-50, 1000));      // error: not positive
console.log(processPayment(1500, 1000));     // error: insufficient
console.log(processPayment(200, 1000));      // success

// Multiple return values (via object and array)
function divmod(a, b) {
  return { quotient: Math.floor(a / b), remainder: a % b };
}
const { quotient, remainder } = divmod(17, 5);
console.log(`17 ÷ 5 = ${quotient} remainder ${remainder}`); // 3 remainder 2

// Returning a function
function makeMultiplier(factor) {
  return (n) => n * factor; // returns a new function
}
const double = makeMultiplier(2);
const triple2 = makeMultiplier(3);
console.log("double(7):", double(7));   // 14
console.log("triple2(7):", triple2(7)); // 21

// ASI gotcha
function badReturn() {
  return      // ← semicolon auto-inserted here!
    { value: 42 }; // unreachable
}
console.log("ASI gotcha:", badReturn()); // undefined! (not {value:42})

function goodReturn() {
  return {    // ← return and { on same line — no ASI issue
    value: 42
  };
}
console.log("Good return:", goodReturn()); // {value:42}

/*
  INTERVIEW Q&A
  ─────────────
  Q: What does a function return if there is no return statement?
  A: undefined — implicitly returned.

  Q: What is the early return pattern? Why use it?
  A: Returning from a function early when a condition fails (guard clause).
     Avoids deeply nested if/else. Makes code more readable by handling
     edge cases first and keeping the happy path at lower indentation.

  Q: What is the ASI gotcha with return?
  A: JavaScript automatically inserts a semicolon after 'return' if the
     next token is on a new line. So 'return\n{value:42}' returns undefined.
     Always put the return value on the same line as 'return'.

  MCQ:
  Q: function f(){return; 42;} returns?
  a) 42   b) undefined   c) Error   d) null
  Answer: b — return without value returns undefined; 42 is unreachable

  One-Word / Short:
  Q: Function with no return statement returns?    A: undefined
  Q: Can a function return another function?       A: Yes
  Q: Best pattern for input validation?            A: Early return (guard clauses)
  Q: ASI stands for?                               A: Automatic Semicolon Insertion
*/

// ============================================================
// SECTION 7: Callback Functions
// ============================================================
/*
  CALLBACK FUNCTION
  ──────────────────
  A function passed as an ARGUMENT to another function, to be
  called (executed) later — either immediately or asynchronously.

  WHY CALLBACKS?
  • JavaScript is single-threaded — callbacks allow async operations
  • Functions are first-class — they can be passed like any value
  • Enables separation of concerns: what to do vs when to do it

  TYPES:
  ┌────────────────────────────────────────────────────────────┐
  │ Synchronous callback │ Called immediately (map, filter)    │
  │ Asynchronous callback│ Called later (setTimeout, fs.read)  │
  └────────────────────────────────────────────────────────────┘

  CALLBACK HELL (Pyramid of Doom):
  Deeply nested callbacks → hard to read, debug, and maintain.
  Solution: Promises, async/await (Day 11-12)
*/

console.log("\n--- 7. Callback Functions ---");

// Synchronous callback
function executeWithLogging(fn, ...args) {
  console.log(`  Calling function with args: ${args}`);
  const result = fn(...args);
  console.log(`  Result: ${result}`);
  return result;
}
executeWithLogging((a, b) => a + b, 5, 3);
executeWithLogging(Math.max, 10, 20, 5, 15);

// Callback as array method (built-in HOFs use callbacks)
const students = [
  { name: "Alice", grade: 92 },
  { name: "Bob", grade: 75 },
  { name: "Charlie", grade: 88 }
];
const topStudents = students.filter(s => s.grade >= 85); // filter takes callback
console.log("Top students:", topStudents.map(s => s.name));

// Custom function accepting callback
function fetchData(url, onSuccess, onError) {
  // Simulate: in real code this would be an HTTP request
  if (url.startsWith("https://")) {
    const data = { id: 1, message: `Data from ${url}` };
    onSuccess(data); // call the success callback
  } else {
    onError(new Error("Invalid URL — must use HTTPS")); // call error callback
  }
}

fetchData(
  "https://api.example.com/users",
  (data) => console.log("  Success:", data.message),
  (err) => console.log("  Error:", err.message)
);

fetchData(
  "http://insecure.example.com",
  (data) => console.log("Success:", data),
  (err) => console.log("  Error:", err.message)
);

// Callback Hell example (don't do this!)
// step1(function(result1) {
//   step2(result1, function(result2) {
//     step3(result2, function(result3) {
//       step4(result3, function(result4) {
//         // deeply nested — hard to read!
//       });
//     });
//   });
// });

// Synchronous simulation of callback sequence
function step(name, value, next) {
  const result = value * 2;
  console.log(`  Step ${name}: input=${value}, output=${result}`);
  if (next) next(result);
}
step("A", 5, (r) => step("B", r, (r) => step("C", r, null)));

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is a callback function?
  A: A function passed as an argument to another function to be executed later.
     The receiving function "calls back" the provided function at the right time.

  Q: What is callback hell? How do you solve it?
  A: When multiple async callbacks are nested deeply (pyramid of doom), making
     code hard to read and maintain. Solutions: Promises (.then chaining),
     async/await, or named functions instead of anonymous ones.

  MCQ:
  Q: Which of these is a callback function?
  a) function f() {}   b) [1,2,3].map(x=>x*2)  c) const a=5  d) return 5
  Answer: b — x=>x*2 is a callback passed to map()

  One-Word / Short:
  Q: Function passed as argument to another function?   A: Callback
  Q: Array method that uses callback to filter?         A: filter()
  Q: Deeply nested callbacks problem called?            A: Callback hell
  Q: Solution to callback hell?                         A: Promises / async-await
*/

// ============================================================
// SECTION 8: Higher-Order Functions (HOFs)
// ============================================================
/*
  HIGHER-ORDER FUNCTION
  ──────────────────────
  A function that:
  1. Takes one or more functions as ARGUMENTS, OR
  2. RETURNS a function

  (or both!)

  WHY HOFs?
  • Enable abstraction — separate WHAT to do from HOW to iterate
  • Code reuse — parameterize behavior with functions
  • Functional programming style — map, filter, reduce are all HOFs
  • Function factories — create specialized functions dynamically

  JavaScript's built-in HOFs: map, filter, reduce, forEach, find,
  some, every, sort, flatMap, setTimeout, addEventListener, etc.
*/

console.log("\n--- 8. Higher-Order Functions ---");

// HOF type 1: Takes function as argument
function applyTwice(fn, value) {
  return fn(fn(value));
}
console.log("applyTwice(double,3):", applyTwice(x => x * 2, 3));  // 12 (3→6→12)
console.log("applyTwice(addOne,5):", applyTwice(x => x + 1, 5));  // 7 (5→6→7)

// HOF type 2: Returns a function (factory pattern)
function createMultiplier(factor) {
  return (n) => n * factor; // closure over 'factor'
}
const double2 = createMultiplier(2);
const triple3 = createMultiplier(3);
const tenTimes = createMultiplier(10);
console.log("double2(7):", double2(7));     // 14
console.log("triple3(7):", triple3(7));     // 21
console.log("tenTimes(7):", tenTimes(7));   // 70

// Real HOF: Custom map, filter, reduce (implementing from scratch)
function myMap(arr, transform) {
  const result = [];
  for (const item of arr) result.push(transform(item));
  return result;
}
function myFilter(arr, predicate) {
  const result = [];
  for (const item of arr) if (predicate(item)) result.push(item);
  return result;
}
function myReduce(arr, reducer, initial) {
  let acc = initial;
  for (const item of arr) acc = reducer(acc, item);
  return acc;
}

const nums = [1, 2, 3, 4, 5];
console.log("myMap:", myMap(nums, x => x * x));           // [1,4,9,16,25]
console.log("myFilter:", myFilter(nums, x => x % 2 === 0)); // [2,4]
console.log("myReduce:", myReduce(nums, (a, b) => a + b, 0)); // 15

// HOF: Function composition
function compose(...fns) {
  return (value) => fns.reduceRight((acc, fn) => fn(acc), value);
}
function pipe(...fns) {
  return (value) => fns.reduce((acc, fn) => fn(acc), value);
}

const addTax = price => price * 1.18;
const applyDiscount = price => price * 0.9;
const roundPrice = price => Math.round(price);

const calculateFinalPrice = pipe(applyDiscount, addTax, roundPrice);
console.log("Final price of 1000:", calculateFinalPrice(1000)); // 1062

// Memoization HOF (caching function results)
function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      console.log(`  Cache hit for ${key}`);
      return cache[key];
    }
    console.log(`  Computing for ${key}`);
    cache[key] = fn(...args);
    return cache[key];
  };
}

function expensiveCalc(n) {
  // Simulate expensive operation
  let result = 0;
  for (let i = 1; i <= n; i++) result += i;
  return result;
}

const memoCalc = memoize(expensiveCalc);
console.log("\nMemoize demo:");
console.log("Result:", memoCalc(100));  // Computing
console.log("Result:", memoCalc(100));  // Cache hit!
console.log("Result:", memoCalc(200));  // Computing
console.log("Result:", memoCalc(200));  // Cache hit!

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is a Higher-Order Function?
  A: A function that either takes one or more functions as arguments,
     or returns a function, or both. Examples: map, filter, reduce,
     setTimeout, addEventListener. They enable functional programming
     patterns like composition, currying, and memoization.

  Q: What is function composition?
  A: Combining multiple functions so the output of one becomes the input
     of the next. compose(f,g,h)(x) = f(g(h(x))).
     pipe(f,g,h)(x) = h(g(f(x))) — executes left-to-right.

  MCQ:
  Q: Which is a higher-order function?
  a) Math.max   b) parseInt   c) Array.prototype.map   d) JSON.parse
  Answer: c — map takes a function as argument

  One-Word / Short:
  Q: HOF that takes a function?              A: Consumer/applicator HOF
  Q: HOF that returns a function?            A: Factory/generator HOF
  Q: Caching function results technique?     A: Memoization
  Q: pipe() executes functions in what order? A: Left to right
*/

// ============================================================
// SECTION 9: IIFE — Immediately Invoked Function Expressions
// ============================================================
/*
  IIFE (Immediately Invoked Function Expression)
  ───────────────────────────────────────────────
  A function that is defined and called immediately.

  Syntax:
  (function() {
    // code
  })();

  OR:
  (function() {
    // code
  }());

  OR with arrow:
  (() => {
    // code
  })();

  WHY USE IIFE?
  ┌──────────────────────────────────────────────────────────────┐
  │ 1. Avoid polluting global scope — variables stay private     │
  │ 2. Create private scope for a block of code                  │
  │ 3. Module pattern (pre-ES6 modules)                          │
  │ 4. Execute async code in older environments                  │
  │ 5. Initialization code that runs once                        │
  └──────────────────────────────────────────────────────────────┘

  The wrapping () makes the function an EXPRESSION (not declaration),
  allowing it to be immediately invoked with the trailing ().
*/

console.log("\n--- 9. IIFE ---");

// Basic IIFE
const result = (function () {
  const x = 10;
  const y = 20;
  return x + y;
})();
console.log("IIFE result:", result);  // 30
// console.log(x); // ReferenceError — x is private to IIFE

// IIFE with parameters
const greeting = (function (name, language) {
  const greetings = { en: "Hello", es: "Hola", hi: "Namaste" };
  return `${greetings[language] || "Hello"}, ${name}!`;
})("Animesh", "hi");
console.log("IIFE greeting:", greeting);  // "Namaste, Animesh!"

// Arrow IIFE
const config = (() => {
  const env = "production"; // private
  return Object.freeze({
    apiUrl: env === "production" ? "https://api.prod.com" : "http://localhost:3000",
    debug: env !== "production"
  });
})();
console.log("Config:", config);

// IIFE as module pattern (pre-ES6)
const CounterModule = (function () {
  let count = 0; // PRIVATE — not accessible from outside

  return {
    increment() { return ++count; },
    decrement() { return --count; },
    getCount() { return count; },
    reset() { count = 0; }
  };
})();

console.log("Module counter:", CounterModule.increment()); // 1
console.log("Module counter:", CounterModule.increment()); // 2
console.log("Module counter:", CounterModule.increment()); // 3
console.log("get:", CounterModule.getCount());             // 3
CounterModule.reset();
console.log("after reset:", CounterModule.getCount());     // 0
// CounterModule.count → undefined (private!)

// Async IIFE (for using async/await at top level in older environments)
(async function () {
  const data = await Promise.resolve({ user: "Alice", token: "abc123" });
  console.log("Async IIFE:", data.user);
})();

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is an IIFE? Why would you use it?
  A: An Immediately Invoked Function Expression — a function defined and
     called in the same expression. Used to: create a private scope to
     avoid polluting global namespace, initialize one-time setup code,
     implement the module pattern before ES6 modules existed.

  Q: Why are there parentheses around the function in an IIFE?
  A: The function keyword at the start of a statement is a declaration
     (which cannot be immediately invoked). Wrapping in () makes it an
     expression, which can be invoked with the trailing ().

  MCQ:
  Q: What is the primary purpose of IIFE?
  a) Better performance   b) Create private scope   c) Hoisting   d) Inheritance
  Answer: b — creating private scope

  One-Word / Short:
  Q: IIFE full form?                              A: Immediately Invoked Function Expression
  Q: IIFE creates what kind of scope?             A: Private / function scope
  Q: Variables inside IIFE accessible outside?    A: No
  Q: Modern alternative to IIFE for modules?      A: ES6 modules (import/export)
*/

// ============================================================
// SECTION 10: Function Scope vs Block Scope
// ============================================================
/*
  SCOPE: where variables are accessible (visible)

  FUNCTION SCOPE (var)
  ─────────────────────
  • var is scoped to the NEAREST FUNCTION (not block)
  • var is available throughout the entire function
  • var ignores if/for/while/switch blocks
  • var leaks out of block scope — classic JS gotcha!

  BLOCK SCOPE (let, const)
  ─────────────────────────
  • let and const are scoped to the NEAREST BLOCK { }
  • Blocks: if, for, while, switch, standalone { }
  • Not accessible outside their block
  • Prevents the var loop leaking problem

  LEXICAL SCOPE
  ──────────────
  • Inner functions can access outer function's variables
  • Scope is determined at write time (where code is written), not call time
  • This is the foundation of closures

  ┌───────────────────────────────────────────────────────────────┐
  │  var  → function scoped (or global if outside all functions)  │
  │  let  → block scoped                                          │
  │  const→ block scoped                                          │
  └───────────────────────────────────────────────────────────────┘
*/

console.log("\n--- 10. Function Scope vs Block Scope ---");

function scopeDemo() {
  var functionScoped = "I'm function-scoped";

  if (true) {
    var alsoFunctionScoped = "var leaks out of if block!";
    let blockScoped = "I'm block-scoped (let)";
    const alsoBlock = "I'm block-scoped (const)";
    console.log("  Inside block - let:", blockScoped);
    console.log("  Inside block - const:", alsoBlock);
  }

  console.log("  Outside block - var:", alsoFunctionScoped); // accessible!
  // console.log("  Outside block - let:", blockScoped); // ReferenceError!
}
scopeDemo();

// The classic var loop problem
console.log("\n-- var in loop (problem) --");
for (var i = 0; i < 3; i++) {
  // var 'i' leaks to function/global scope
}
console.log("  var i after loop:", i);  // 3 — leaked!

// Simulating the setTimeout gotcha with var
const varFns = [];
for (var vi = 0; vi < 3; vi++) {
  varFns.push((function (captured) {
    return () => captured; // IIFE to capture each value
  })(vi));
}
// Without IIFE fix: all would return 3 (shared var reference)
console.log("  var loop (IIFE fix):", varFns.map(f => f())); // [0,1,2]

console.log("\n-- let in loop (correct) --");
const letFns = [];
for (let li = 0; li < 3; li++) {
  letFns.push(() => li); // each iteration has its OWN 'li' binding
}
console.log("  let loop:", letFns.map(f => f())); // [0,1,2] ✅

// Lexical scope demonstration
function outer() {
  const outerVar = "I'm in outer";

  function inner() {
    const innerVar = "I'm in inner";
    console.log("  inner can see outer:", outerVar); // ✅ lexical scope
  }

  inner();
  // console.log(innerVar); // ReferenceError — inner vars not visible in outer
}
outer();

// Scope chain
const globalVar = "global";
function level1() {
  const l1 = "level1";
  function level2() {
    const l2 = "level2";
    function level3() {
      // Can see: l3, l2, l1, globalVar (scope chain)
      console.log("  level3 scope chain:", globalVar, l1, l2);
    }
    level3();
  }
  level2();
}
level1();

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between var, let, and const in terms of scope?
  A: var is function-scoped — it ignores block boundaries (if, for, while).
     let and const are block-scoped — they are only accessible within the
     { } block they're declared in. let/const are preferred in modern code.

  Q: Why is using var in loops problematic?
  A: Because var is function-scoped, all loop iterations share the SAME
     variable. With async code (setTimeout callbacks), all callbacks see
     the final value of i. Use let (new binding per iteration) to fix.

  Q: What is lexical scope?
  A: Scope determined by where code is WRITTEN (statically), not where it
     runs. Inner functions have access to variables in outer functions —
     this is the foundation of closures.

  MCQ:
  Q: var declared inside an if block is accessible?
  a) Only inside the if   b) Anywhere in the function   c) Globally   d) Error
  Answer: b — var is function-scoped, not block-scoped

  One-Word / Short:
  Q: var is scoped to?                         A: Function (or global)
  Q: let and const are scoped to?              A: Block {}
  Q: Inner function accessing outer variable?  A: Lexical scope / closure
  Q: Temporal Dead Zone applies to?            A: let and const
*/

// ============================================================
// SECTION 11: Closures — What, Why, and How
// ============================================================
/*
  CLOSURE
  ────────
  A closure is a function that REMEMBERS the variables from its
  lexical scope even after the outer function has returned.

  In other words: a function bundled together with its surrounding state.

  HOW IT WORKS:
  ─────────────
  function outer() {
    let count = 0;              ← lives in outer's scope
    return function inner() {   ← inner forms a closure
      count++;                  ← inner "remembers" count
      return count;
    };
  }
  const increment = outer();   ← outer() finishes, but 'count' is kept alive!
  increment();  // 1
  increment();  // 2            ← count persists between calls!

  WHY CLOSURES?
  ┌────────────────────────────────────────────────────────────┐
  │ 1. DATA PRIVACY     — encapsulate/hide state               │
  │ 2. FACTORY FUNCTIONS — create specialized functions        │
  │ 3. MODULE PATTERN   — create private modules               │
  │ 4. MEMOIZATION      — cache results                        │
  │ 5. PARTIAL APPLICATION — pre-fill some arguments          │
  │ 6. EVENT HANDLERS   — maintain state between events        │
  └────────────────────────────────────────────────────────────┘

  CLOSURE vs SCOPE:
  Every function creates a scope. A closure is what you get when
  an inner function accesses a variable from an outer function's scope.
*/

console.log("\n--- 11. Closures ---");

// Basic closure
function makeCounter(start = 0) {
  let count = start; // private state — not accessible from outside!

  return {
    increment() { return ++count; },
    decrement() { return --count; },
    reset() { count = start; return count; },
    getCount() { return count; }
  };
}

const counter1 = makeCounter(0);
const counter2 = makeCounter(100); // independent instance!

console.log("counter1:", counter1.increment()); // 1
console.log("counter1:", counter1.increment()); // 2
console.log("counter1:", counter1.increment()); // 3
console.log("counter2:", counter2.increment()); // 101 — independent!
console.log("counter2:", counter2.increment()); // 102
console.log("counter1 count:", counter1.getCount()); // 3 (unaffected by counter2)

// Closure as factory function
function createGreeter(salutation) {
  return function (name) {
    return `${salutation}, ${name}!`;
  };
}
const hello = createGreeter("Hello");
const namaste = createGreeter("Namaste");
const bonjour = createGreeter("Bonjour");

console.log(hello("Alice"));    // "Hello, Alice!"
console.log(namaste("Animesh")); // "Namaste, Animesh!"
console.log(bonjour("Bob"));    // "Bonjour, Bob!"

// Closure for data privacy (bank account)
function createBankAccount(initialBalance) {
  let balance = initialBalance; // PRIVATE — no direct access
  const transactions = [];      // PRIVATE history

  return {
    deposit(amount) {
      if (amount <= 0) return "Invalid amount";
      balance += amount;
      transactions.push({ type: "deposit", amount, balance });
      return `Deposited ₹${amount}. Balance: ₹${balance}`;
    },
    withdraw(amount) {
      if (amount <= 0) return "Invalid amount";
      if (amount > balance) return "Insufficient funds";
      balance -= amount;
      transactions.push({ type: "withdraw", amount, balance });
      return `Withdrew ₹${amount}. Balance: ₹${balance}`;
    },
    getBalance() { return balance; },
    getHistory() { return [...transactions]; } // return copy, not reference
  };
}

const account = createBankAccount(5000);
console.log(account.deposit(2000));    // Deposited ₹2000. Balance: ₹7000
console.log(account.withdraw(1500));   // Withdrew ₹1500. Balance: ₹5500
console.log(account.withdraw(10000));  // Insufficient funds
console.log("Balance:", account.getBalance()); // 5500
// account.balance → undefined (truly private!)

// Closure with loop (the var problem, solved with closure/let)
console.log("\n-- Closure in loops --");
const timers = [];
for (let t = 1; t <= 3; t++) {
  timers.push({
    id: t,
    getDelay: () => t * 100 // each iteration's 't' is captured separately by let
  });
}
timers.forEach(timer => console.log(`  Timer ${timer.id}: ${timer.getDelay()}ms`));

// Partial application using closure
function multiply3(a, b, c) { return a * b * c; }

function partial(fn, ...presetArgs) {
  return (...laterArgs) => fn(...presetArgs, ...laterArgs);
}

const double3 = partial(multiply3, 2);   // a=2 preset
const triple4 = partial(multiply3, 3);   // a=3 preset
const timesSix = partial(multiply3, 2, 3); // a=2, b=3 preset

console.log("double3(5,4):", double3(5, 4));   // 2*5*4=40
console.log("triple4(5,4):", triple4(5, 4));   // 3*5*4=60
console.log("timesSix(7):", timesSix(7));       // 2*3*7=42

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is a closure in JavaScript?
  A: A closure is a function that retains access to its lexical scope
     even after the outer function has finished executing. The inner function
     "closes over" variables from the outer scope, keeping them alive.
     Closures enable data privacy, factory functions, and stateful functions.

  Q: What are practical use cases of closures?
  A: 1. Private variables (data encapsulation)
     2. Factory functions (createCounter, createGreeter)
     3. Memoization (cache results)
     4. Partial application / currying
     5. Module pattern (before ES6 modules)
     6. Event handler state management

  Q: Does every function in JS form a closure?
  A: Technically yes — every function has a reference to its outer scope.
     But the term "closure" is meaningful when the inner function ACCESSES
     variables from the outer scope (especially after outer has returned).

  MCQ:
  Q: What does the inner function close over?
  a) Its own scope only   b) Global scope only   c) Outer function's scope   d) All scopes
  Answer: c — closes over variables in the outer function's lexical scope

  Q: Closures keep outer scope variables alive?
  a) No, they are GC'd   b) Yes, until no references exist   c) Only for 1 call   d) Never
  Answer: b — variables are kept alive as long as the closure exists

  One-Word / Short:
  Q: Closure "closes over" what?                    A: Outer function's variables
  Q: Can closed-over variables be modified?          A: Yes (they are live references)
  Q: Closure used for data hiding?                  A: Private state / encapsulation
  Q: Pattern using closures before ES6 modules?      A: Module pattern (IIFE)
*/

// ============================================================
// SECTION 12: Pure Functions vs Impure Functions
// ============================================================
/*
  PURE FUNCTION
  ──────────────
  A function is PURE if:
  1. Given the SAME inputs, ALWAYS returns the SAME output (deterministic)
  2. Has NO SIDE EFFECTS (doesn't modify anything outside its scope)

  SIDE EFFECTS include:
  • Modifying external variables
  • Mutating input arguments
  • API calls / network requests
  • Writing to database / files
  • Logging (console.log!)
  • Generating random numbers
  • Using Date.now() or Math.random()

  IMPURE FUNCTION:
  • Violates either (or both) of the pure function rules
  • Modifies external state, returns different values for same input

  WHY PURE FUNCTIONS?
  ┌──────────────────────────────────────────────────────────┐
  │ ✅ Predictable & testable (no hidden dependencies)       │
  │ ✅ Easy to debug (no side effects to trace)              │
  │ ✅ Memoizable (same input = same output = safe to cache) │
  │ ✅ Composable (chain multiple pure functions safely)     │
  │ ✅ Parallelizable (no shared state issues)               │
  └──────────────────────────────────────────────────────────┘
*/

console.log("\n--- 12. Pure vs Impure Functions ---");

// PURE functions
function addPure(a, b) { return a + b; }          // always same result, no side effects
function toUpperPure(str) { return str.toUpperCase(); } // same input → same output
function squarePure(n) { return n * n; }
function sumArrayPure(arr) {
  return [...arr].reduce((a, b) => a + b, 0); // spread to avoid mutating input
}

console.log("Pure add:", addPure(3, 4));  // always 7
console.log("Pure add:", addPure(3, 4));  // always 7 — deterministic

// IMPURE functions
let total = 0; // external state
function addImpure(n) {
  total += n; // SIDE EFFECT: modifies external variable!
  return total;
}
console.log("Impure add1:", addImpure(5));  // 5
console.log("Impure add1:", addImpure(5));  // 10 — different result for same input!

function mutateArray(arr) {
  arr.push(999); // SIDE EFFECT: mutates input argument!
  return arr;
}
const myArr = [1, 2, 3];
mutateArray(myArr);
console.log("After impure fn, myArr:", myArr); // [1,2,3,999] — mutated!

// Making an impure function pure
function addToArrayPure(arr, value) {
  return [...arr, value]; // returns NEW array, doesn't mutate input
}
const arr2 = [1, 2, 3];
const newArr = addToArrayPure(arr2, 999);
console.log("Original:", arr2);  // [1,2,3] unchanged
console.log("New:", newArr);     // [1,2,3,999]

// Identifying pure vs impure
const examples = [
  { fn: "Math.sqrt(4)", pure: true, reason: "Same input → 2, no side effects" },
  { fn: "Date.now()", pure: false, reason: "Different value each call (time-dependent)" },
  { fn: "Math.random()", pure: false, reason: "Non-deterministic" },
  { fn: "console.log('hi')", pure: false, reason: "Side effect: writes to console" },
  { fn: "JSON.parse(str)", pure: true, reason: "Same JSON string → same output" },
  { fn: "arr.push(1)", pure: false, reason: "Mutates the array (side effect)" },
  { fn: "[...arr, 1]", pure: true, reason: "Returns new array, no mutation" },
];
console.log("\nPure/Impure examples:");
examples.forEach(({ fn, pure, reason }) => {
  console.log(`  ${pure ? "✓ PURE" : "✗ IMPURE"}: ${fn} — ${reason}`);
});

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is a pure function?
  A: A function that: (1) always returns the same output for the same input
     (deterministic), and (2) has no side effects (doesn't modify anything
     outside its scope). Pure functions are predictable, testable, and safe to
     memoize or run in parallel.

  Q: Is console.log() a pure function call (side effect)?
  A: No — console.log has a side effect (writes to the console), even though
     it returns undefined. A pure function with console.log inside it would
     be impure.

  Q: How do you make arr.push(value) pure?
  A: Return a new array: [...arr, value] or arr.concat(value).
     The original array is not mutated.

  MCQ:
  Q: function f(x){return x*2} — is this pure?
  a) No (has side effect)   b) Yes   c) Sometimes   d) Depends on x
  Answer: b — deterministic, no side effects

  Q: function f(){return Math.random()*10} — pure?
  a) Yes   b) No   c) Depends   d) Only if no return
  Answer: b — non-deterministic (different output each call)

  One-Word / Short:
  Q: Pure function rule 1?                    A: Same input → same output
  Q: Pure function rule 2?                    A: No side effects
  Q: Mutating input array is a?              A: Side effect
  Q: Math.sqrt() is pure or impure?          A: Pure
  Q: Date.now() is pure or impure?           A: Impure (non-deterministic)
*/

// ============================================================
// SECTION 13: Recursion — Concept and Examples
// ============================================================
/*
  RECURSION
  ──────────
  A function that CALLS ITSELF to solve a problem by breaking it
  into smaller instances of the same problem.

  STRUCTURE OF RECURSIVE FUNCTION:
  1. BASE CASE(S) — condition to STOP recursion (prevents infinite loop)
  2. RECURSIVE CASE — function calls itself with a SMALLER/SIMPLER input

  ┌──────────────────────────────────────────────────────────────┐
  │  Without base case → infinite recursion → stack overflow!   │
  │  Each recursive call adds a frame to the CALL STACK         │
  └──────────────────────────────────────────────────────────────┘

  WHEN TO USE RECURSION:
  • Tree/graph traversal (DOM, file system, org chart)
  • Divide-and-conquer algorithms (merge sort, binary search)
  • Problems naturally defined in recursive terms (factorial, Fibonacci)
  • Nested/hierarchical data structures

  RECURSION vs ITERATION:
  • Recursion: elegant, matches recursive problem structure, uses call stack
  • Iteration: usually faster, doesn't risk stack overflow, more explicit

  CALL STACK:
  Each function call creates a "frame" on the call stack. Too many
  recursive calls → "Maximum call stack size exceeded" (stack overflow).
  Tail Call Optimization (TCO): some engines optimize tail recursion.
*/

console.log("\n--- 13. Recursion ---");

// 1. Factorial
function factorial(n) {
  if (n < 0) return undefined;  // guard
  if (n === 0 || n === 1) return 1; // BASE CASE
  return n * factorial(n - 1);     // RECURSIVE CASE
}
/*
  factorial(5) trace:
  5 * factorial(4)
  5 * 4 * factorial(3)
  5 * 4 * 3 * factorial(2)
  5 * 4 * 3 * 2 * factorial(1)
  5 * 4 * 3 * 2 * 1 = 120
*/
console.log("factorial(5):", factorial(5));   // 120
console.log("factorial(10):", factorial(10)); // 3628800
console.log("factorial(0):", factorial(0));   // 1

// 2. Fibonacci (naive recursion — exponential time)
function fib(n) {
  if (n <= 0) return 0;    // base
  if (n === 1) return 1;   // base
  return fib(n - 1) + fib(n - 2); // recursive
}
console.log("fib(0-9):", Array.from({ length: 10 }, (_, i) => fib(i)));
// [0,1,1,2,3,5,8,13,21,34]

// 3. Fibonacci with memoization (fixes exponential time → linear)
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];       // check cache
  if (n <= 0) return 0;
  if (n === 1) return 1;
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}
console.log("fibMemo(30):", fibMemo(30));   // 832040 (fast!)
console.log("fibMemo(40):", fibMemo(40));   // 102334155 (fast!)

// 4. Flatten nested array (recursion elegance)
function flattenRecursive(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenRecursive(item)); // recurse into nested array
    } else {
      result.push(item);
    }
  }
  return result;
}
console.log("flattenRecursive:", flattenRecursive([1, [2, [3, [4, [5]]]]]));
// [1,2,3,4,5]

// 5. Sum of nested array
function sumNested(arr) {
  return arr.reduce((acc, item) =>
    acc + (Array.isArray(item) ? sumNested(item) : item), 0);
}
console.log("sumNested:", sumNested([1, [2, [3, 4]], [5, 6]]));  // 21

// 6. Deep object search
function findInObject(obj, targetKey) {
  if (Object.hasOwn(obj, targetKey)) return obj[targetKey];
  for (const val of Object.values(obj)) {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      const found = findInObject(val, targetKey);
      if (found !== undefined) return found;
    }
  }
  return undefined;
}
const deepData = {
  company: {
    departments: {
      engineering: {
        lead: "Alice",
        headcount: 50
      }
    }
  }
};
console.log("deep find 'lead':", findInObject(deepData, "lead")); // "Alice"
console.log("deep find 'headcount':", findInObject(deepData, "headcount")); // 50

// 7. Power function
function power(base, exp) {
  if (exp === 0) return 1;           // base case
  if (exp < 0) return 1 / power(base, -exp); // negative exponent
  return base * power(base, exp - 1); // recursive
}
console.log("power(2,10):", power(2, 10));   // 1024
console.log("power(3,-2):", power(3, -2));   // 0.111...

// 8. Binary search (recursion on sorted array)
function binarySearch(arr, target, low = 0, high = arr.length - 1) {
  if (low > high) return -1;      // base case: not found
  const mid = Math.floor((low + high) / 2);
  if (arr[mid] === target) return mid;       // base case: found
  if (arr[mid] < target) return binarySearch(arr, target, mid + 1, high);
  return binarySearch(arr, target, low, mid - 1);
}
const sortedArr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
console.log("binarySearch 7:", binarySearch(sortedArr, 7));   // 3
console.log("binarySearch 15:", binarySearch(sortedArr, 15)); // 7
console.log("binarySearch 6:", binarySearch(sortedArr, 6));   // -1

/*
  INTERVIEW Q&A
  ─────────────
  Q: What are the two essential parts of a recursive function?
  A: 1. BASE CASE — the stopping condition that prevents infinite recursion.
     2. RECURSIVE CASE — the function calling itself with a smaller/simpler input,
        progressing towards the base case.

  Q: What happens if you forget the base case?
  A: Infinite recursion — the function keeps calling itself until the call stack
     overflows: "RangeError: Maximum call stack size exceeded".

  Q: When would you prefer recursion over iteration?
  A: Recursion is natural for: tree/graph traversal, divide-and-conquer algorithms,
     nested data structures (JSON, DOM, file systems), and problems defined
     recursively (factorial, Fibonacci, permutations).

  Q: What is tail recursion?
  A: When the recursive call is the LAST operation in the function (return fn(n-1)).
     Some JS engines optimize this (TCO) to reuse the stack frame.
     Regular recursion: stack grows; tail recursion: stack stays constant.

  MCQ:
  Q: What is the time complexity of naive Fibonacci (no memoization)?
  a) O(n)   b) O(n log n)   c) O(2^n)   d) O(n^2)
  Answer: c — exponential (each call makes 2 calls, doubling work)

  One-Word / Short:
  Q: Required part of recursion to prevent infinite loop?   A: Base case
  Q: Each recursive call adds to the?                       A: Call stack
  Q: Stack overflow error message?                          A: "Maximum call stack size exceeded"
  Q: Recursion + caching = ?                                A: Memoized recursion
  Q: Binary search time complexity?                         A: O(log n)
*/

// ============================================================
// REAL-WORLD SCENARIOS
// ============================================================

console.log("\n========== REAL-WORLD SCENARIOS ==========\n");

// ─── Scenario 1: Validation Pipeline using HOFs ───
console.log("--- Scenario 1: Validation Pipeline ---");

// Factory function returning validators
function createValidator(rules) {
  return function validate(data) {
    const errors = [];
    for (const [field, fieldRules] of Object.entries(rules)) {
      const value = data[field];
      for (const rule of fieldRules) {
        const error = rule(value, field);
        if (error) errors.push(error);
      }
    }
    return { valid: errors.length === 0, errors };
  };
}

// Reusable rule factories (HOFs returning validators)
const required = (val, field) => (!val && val !== 0) ? `${field} is required` : null;
const minLength = (min) => (val, field) => (val && val.length < min) ? `${field} min ${min} chars` : null;
const maxLength = (max) => (val, field) => (val && val.length > max) ? `${field} max ${max} chars` : null;
const isEmail = (val, field) => (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) ? `${field} invalid email` : null;
const isNumber = (val, field) => (val !== undefined && isNaN(Number(val))) ? `${field} must be number` : null;
const minValue = (min) => (val, field) => (val !== undefined && Number(val) < min) ? `${field} min value ${min}` : null;

const userValidator = createValidator({
  name: [required, minLength(2), maxLength(50)],
  email: [required, isEmail],
  age: [required, isNumber, minValue(18)],
  password: [required, minLength(8)]
});

console.log("Valid user:", userValidator({ name: "Alice", email: "alice@test.com", age: 25, password: "SecurePass1" }));
console.log("Invalid user:", userValidator({ name: "A", email: "not-email", age: 15, password: "short" }));

// ─── Scenario 2: Retry Mechanism with Callbacks ───
console.log("\n--- Scenario 2: Retry Mechanism ---");

function withRetry(fn, maxRetries = 3, delay = 100) {
  return function (...args) {
    let attempts = 0;

    function attempt() {
      attempts++;
      try {
        const result = fn(...args);
        console.log(`  ✓ Succeeded on attempt ${attempts}`);
        return result;
      } catch (err) {
        if (attempts >= maxRetries) {
          console.log(`  ✗ Failed after ${attempts} attempts: ${err.message}`);
          return null;
        }
        console.log(`  ✗ Attempt ${attempts} failed, retrying...`);
        return attempt(); // recursive retry
      }
    }
    return attempt();
  };
}

let callCount = 0;
function flakeyOperation(threshold) {
  callCount++;
  if (callCount < threshold) throw new Error(`Not ready yet (call #${callCount})`);
  return `Success on call #${callCount}`;
}

callCount = 0;
const reliableOp = withRetry(() => flakeyOperation(3), 5);
console.log("Result:", reliableOp());

// ─── Scenario 3: Event System using Closures ───
console.log("\n--- Scenario 3: Event Emitter (Closure) ---");

function createEventEmitter() {
  const listeners = {}; // PRIVATE via closure

  return {
    on(event, listener) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(listener);
      return this; // chainable
    },
    off(event, listener) {
      if (listeners[event]) {
        listeners[event] = listeners[event].filter(l => l !== listener);
      }
      return this;
    },
    emit(event, ...args) {
      (listeners[event] || []).forEach(listener => listener(...args));
      return this;
    },
    once(event, listener) {
      const wrapper = (...args) => {
        listener(...args);
        this.off(event, wrapper); // auto-remove after first call
      };
      return this.on(event, wrapper);
    }
  };
}

const emitter = createEventEmitter();

const loginHandler = ({ user }) => console.log(`  User logged in: ${user}`);
const logHandler = ({ user }) => console.log(`  LOG: Activity from ${user}`);

emitter.on("login", loginHandler)
       .on("login", logHandler)
       .once("firstVisit", (msg) => console.log(`  First visit: ${msg}`));

emitter.emit("login", { user: "Alice" });
emitter.emit("firstVisit", "Welcome to our platform!");
emitter.emit("firstVisit", "This won't fire"); // 'once' removed it
emitter.off("login", logHandler);
emitter.emit("login", { user: "Bob" }); // only loginHandler fires now

// ─── Scenario 4: Playwright Helper Functions (Pure + HOF) ───
console.log("\n--- Scenario 4: Playwright Test Utilities ---");

// Pure: Generate test data
function generateTestUser(overrides = {}) {
  const timestamp = Date.now();
  const defaults = {
    username: `testuser_${timestamp}`,
    email: `test_${timestamp}@automation.com`,
    password: "TestPass@123",
    role: "user",
    firstName: "Test",
    lastName: "User"
  };
  return { ...defaults, ...overrides }; // pure: same overrides → same relative output
}

const adminTestUser = generateTestUser({ role: "admin", firstName: "Admin" });
console.log("Generated admin:", adminTestUser.role, adminTestUser.firstName);

// HOF: Create retry wrapper for Playwright actions
function withTimeout(fn, timeout = 5000) {
  return async function (...args) {
    return Promise.race([
      Promise.resolve(fn(...args)),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error(`Timeout after ${timeout}ms`)), timeout)
      )
    ]);
  };
}

// HOF: Compose Playwright steps
function testStep(name, fn) {
  return async (...args) => {
    console.log(`  Running step: ${name}`);
    try {
      const result = await Promise.resolve(fn(...args));
      console.log(`  ✓ Step passed: ${name}`);
      return result;
    } catch (err) {
      console.log(`  ✗ Step failed: ${name} — ${err.message}`);
      throw err;
    }
  };
}

// Simulated Playwright test flow
async function runLoginFlow(credentials) {
  const navigate = testStep("Navigate to login", async (url) => `Navigated to ${url}`);
  const fillEmail = testStep("Fill email", async (email) => `Filled ${email}`);
  const fillPass = testStep("Fill password", async () => `Filled password`);
  const submit = testStep("Submit form", async () => `Form submitted`);

  await navigate("https://demo.playwright.dev/login");
  await fillEmail(credentials.email);
  await fillPass();
  await submit();
  console.log("  Login flow complete");
}

runLoginFlow({ email: "test@playwright.dev", password: "TestPass@123" });

// ============================================================
// CODING CHALLENGES
// ============================================================

console.log("\n========== CODING CHALLENGES ==========\n");

// ─── Challenge 1: Memoize Function (Closure) ───
console.log("--- Challenge 1: Memoize ---");

function memoize2(fn) {
  const cache = new Map();
  const hits = { hits: 0, misses: 0 };

  const memoized = function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      hits.hits++;
      return cache.get(key);
    }
    hits.misses++;
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };

  memoized.clearCache = () => cache.clear();
  memoized.getStats = () => ({ ...hits, cacheSize: cache.size });
  return memoized;
}

// Expensive recursive Fibonacci
const memoFib = memoize2(function fib(n) {
  if (n <= 1) return n;
  return memoFib(n - 1) + memoFib(n - 2);
});

console.log("fib(10):", memoFib(10));  // 55
console.log("fib(20):", memoFib(20));  // 6765
console.log("fib(10) again:", memoFib(10)); // cached!
console.log("Stats:", memoFib.getStats());

// ─── Challenge 2: Counter with Closure ───
console.log("\n--- Challenge 2: Advanced Counter ---");

function createAdvancedCounter(options = {}) {
  const { start = 0, step = 1, min = -Infinity, max = Infinity } = options;
  let value = start;
  const history = [];

  function record(action, val) {
    history.push({ action, value: val, time: new Date().toISOString() });
  }

  return {
    increment() {
      if (value + step > max) return console.log("  Max reached!") || value;
      value += step;
      record("increment", value);
      return value;
    },
    decrement() {
      if (value - step < min) return console.log("  Min reached!") || value;
      value -= step;
      record("decrement", value);
      return value;
    },
    reset() { value = start; record("reset", value); return value; },
    getValue() { return value; },
    getHistory() { return [...history]; }
  };
}

const pageCounter = createAdvancedCounter({ start: 1, step: 1, min: 1, max: 5 });
console.log("Page:", pageCounter.increment()); // 2
console.log("Page:", pageCounter.increment()); // 3
console.log("Page:", pageCounter.increment()); // 4
console.log("Page:", pageCounter.increment()); // 5
pageCounter.increment(); // "Max reached!"
console.log("After max attempt:", pageCounter.getValue()); // still 5

// ─── Challenge 3: Fibonacci with Recursion (Multiple Versions) ───
console.log("\n--- Challenge 3: Fibonacci Variants ---");

// Naive recursion (slow — for reference)
const fibNaive = n => n <= 1 ? n : fibNaive(n - 1) + fibNaive(n - 2);

// Memoized recursion
const fibMemoized = (() => {
  const cache = [0, 1];
  return function fib(n) {
    if (cache[n] !== undefined) return cache[n];
    cache[n] = fib(n - 1) + fib(n - 2);
    return cache[n];
  };
})();

// Iterative (most efficient)
function fibIterative(n) {
  if (n <= 1) return n;
  let [prev, curr] = [0, 1];
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr];
  return curr;
}

// Generator-based (lazy sequence)
function* fibGenerator() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

console.log("First 10 Fibonacci:");
const gen = fibGenerator();
const first10 = Array.from({ length: 10 }, () => gen.next().value);
console.log("  Generator:", first10);
console.log("  Iterative fib(30):", fibIterative(30)); // 832040

// ─── Challenge 4: Flatten Nested Array (Recursion) ───
console.log("\n--- Challenge 4: Flatten Variants ---");

// Recursive
function flatRecursive(arr) {
  return arr.reduce((acc, item) =>
    Array.isArray(item) ? acc.concat(flatRecursive(item)) : acc.concat(item), []);
}

// Iterative (stack-based — no stack overflow risk)
function flatIterative(arr) {
  const result = [];
  const stack = [...arr];
  while (stack.length) {
    const item = stack.shift();
    if (Array.isArray(item)) stack.unshift(...item);
    else result.push(item);
  }
  return result;
}

// Generator-based
function* flatGenerator(arr) {
  for (const item of arr) {
    if (Array.isArray(item)) yield* flatGenerator(item);
    else yield item;
  }
}

const testNested = [1, [2, 3], [4, [5, [6, [7]]]], 8];
console.log("Recursive:", flatRecursive(testNested));
console.log("Iterative:", flatIterative(testNested));
console.log("Generator:", [...flatGenerator(testNested)]);
console.log("Built-in:", testNested.flat(Infinity));

// ─── Challenge 5: Curry Function ───
console.log("\n--- Challenge 5: Currying ---");

// A curried function only accepts ONE argument at a time
// and returns a new function until all arguments are collected
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args); // enough args: call original function
    }
    return function (...moreArgs) {
      return curried.apply(this, args.concat(moreArgs)); // partial application
    };
  };
}

function add3(a, b, c) { return a + b + c; }
const curriedAdd = curry(add3);

console.log("curry variants:");
console.log("  curriedAdd(1)(2)(3):", curriedAdd(1)(2)(3));   // 6
console.log("  curriedAdd(1,2)(3):", curriedAdd(1, 2)(3));    // 6
console.log("  curriedAdd(1)(2,3):", curriedAdd(1)(2, 3));    // 6
console.log("  curriedAdd(1,2,3):", curriedAdd(1, 2, 3));     // 6

const add5 = curriedAdd(5);          // partial: a=5
const add5and10 = curriedAdd(5, 10); // partial: a=5, b=10

console.log("  add5(3)(2):", add5(3)(2));     // 10
console.log("  add5and10(1):", add5and10(1)); // 16

// ─── Challenge 6: Debounce Function ───
console.log("\n--- Challenge 6: Debounce ---");
/*
  DEBOUNCE: delay function execution until a certain time has passed
  since the last call. Useful for search boxes, resize handlers.
*/
function debounce(fn, wait) {
  let timeoutId = null;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
      timeoutId = null;
    }, wait);
  };
}

// Simulate debounce (in Node.js, setTimeout is real async)
let searchCallCount = 0;
const debouncedSearch = debounce((query) => {
  searchCallCount++;
  console.log(`  [Search called ${searchCallCount}] Query: "${query}"`);
}, 300);

// Simulate rapid typing — only last call should fire after 300ms
debouncedSearch("j");
debouncedSearch("ja");
debouncedSearch("jav");
debouncedSearch("java");
debouncedSearch("javascript");
// After 300ms: only "javascript" fires

// ─── Challenge 7: Function Pipeline ───
console.log("\n--- Challenge 7: Function Pipeline ---");

function createPipeline(...fns) {
  return function (initialValue) {
    return fns.reduce((value, fn) => fn(value), initialValue);
  };
}

const processUserData = createPipeline(
  str => str.trim(),
  str => str.toLowerCase(),
  str => str.replace(/\s+/g, "_"),
  str => str.replace(/[^a-z0-9_]/g, ""),
  str => str.slice(0, 20)
);

console.log(processUserData("  Alice Johnson!  "));  // "alice_johnson"
console.log(processUserData("  TEST USER 123@!#  ")); // "test_user_123"

// Number processing pipeline
const numberPipeline = createPipeline(
  arr => arr.filter(n => n > 0),          // remove negatives
  arr => arr.map(n => n * 2),             // double
  arr => arr.sort((a, b) => a - b),       // sort ascending
  arr => arr.slice(0, 5)                  // take top 5
);
console.log(numberPipeline([-1, 5, 3, -2, 8, 1, 7, 4, -3, 9, 2, 6]));

// ============================================================
// TOP 20 INTERVIEW QUESTIONS
// ============================================================

console.log("\n========== TOP 20 INTERVIEW QUESTIONS ==========\n");

const topInterviewQA = [
  {
    q: "1. What is the difference between function declaration and function expression? What is hoisting?",
    a: `Declaration: function fn() {} — fully hoisted (can call before definition).
       Expression: const fn = function() {} — not callable before assignment.
       Hoisting: JS engine scans for declarations first (before executing).
       var → initialized as undefined. function declaration → full body hoisted.
       let/const → hoisted but in Temporal Dead Zone (TDZ) — ReferenceError if accessed early.`
  },
  {
    q: "2. What are all the differences between arrow functions and regular functions?",
    a: `1. 'this': arrow = lexical (from outer scope); regular = dynamic (from caller)
       2. 'arguments': arrow has none; regular has 'arguments' object
       3. constructor: arrow cannot use 'new'; regular can
       4. prototype: arrow has no .prototype; regular has one
       5. implicit return: arrow supports it for single expression; regular doesn't
       6. naming: arrow is always anonymous; regular can be named
       7. hoisting: arrow (as expression) not hoisted; declaration is`
  },
  {
    q: "3. What is a closure and why is it useful?",
    a: `A closure is a function that retains access to its outer (lexical) scope
       even after the outer function has finished executing.
       Use cases:
       • Data privacy: variables inaccessible from outside the function
       • Factory functions: create specialized functions with pre-set state
       • Memoization: cache expensive function results
       • Module pattern: create private modules without ES6 modules
       • Partial application / currying: pre-fill some arguments
       • Event handlers: maintain state across events`
  },
  {
    q: "4. Explain the IIFE pattern — what is it and when would you use it?",
    a: `IIFE = Immediately Invoked Function Expression: (function(){})()
       A function that is defined and immediately called in the same expression.
       Uses: (1) create private scope — variables don't pollute global namespace
             (2) initialization code that runs once at start
             (3) Module pattern before ES6 modules
             (4) Async IIFE to use await at top level in older environments
       Why wrapping parens? Converts function 'statement' to 'expression', enabling invocation.`
  },
  {
    q: "5. What is the difference between var (function scope) and let/const (block scope)?",
    a: `var: scoped to the enclosing FUNCTION (or global). Ignores block boundaries (if, for, while).
         Hoisted as undefined. Can be re-declared. Leaks from loops.
       let/const: scoped to the enclosing BLOCK {}. Cannot be accessed before declaration (TDZ).
         Cannot be re-declared in same scope.
       Critical loop difference: var in for loop is shared across iterations (closures see final value).
         let creates a NEW binding per iteration (closures see each iteration's value).`
  },
  {
    q: "6. What is a callback function? What is callback hell?",
    a: `Callback: a function passed as an argument to another function, to be called later.
       Used for: async operations (setTimeout, file read, API calls), array iteration (map, filter).
       Callback Hell: multiple async callbacks nested deeply (pyramid of doom) — hard to read, debug.
       function a(cb) { cb(function b(cb2) { cb2(function c() {/* ... */}); }); }
       Solution: Promises (.then chaining), async/await, named functions instead of anonymous.`
  },
  {
    q: "7. What is a Higher-Order Function? Give examples.",
    a: `A function that takes functions as arguments OR returns a function.
       Takes function: map, filter, reduce, forEach, sort, setTimeout, addEventListener.
         arr.map(fn) — fn is a callback passed to the HOF map.
       Returns function: factory functions, memoize, curry, debounce, throttle.
         function createMultiplier(n) { return x => x * n; }
       Why useful: abstraction, code reuse, functional programming, composability.`
  },
  {
    q: "8. What are pure functions and why do they matter?",
    a: `Pure function: (1) same input → same output, (2) no side effects.
       Side effects: modifying external state, mutating args, API calls, logging, Date.now(), Math.random().
       Why they matter: predictable (easy to test), debuggable (no hidden deps), memoizable
       (safe to cache since same input → same output), composable, parallelizable.
       React: reducers should be pure for predictable state management.`
  },
  {
    q: "9. Explain recursion. What are the essential parts?",
    a: `Recursion: a function calling itself to solve a problem by breaking into smaller sub-problems.
       Essential parts:
       1. BASE CASE — stopping condition. Without it: stack overflow (infinite recursion).
       2. RECURSIVE CASE — call itself with a smaller input, progressing to base case.
       Example: factorial(n) = n === 0 ? 1 : n * factorial(n-1)
       Stack overflow: RangeError: Maximum call stack size exceeded.
       Fix: add base case, use memoization to avoid redundant calls, or use iteration.`
  },
  {
    q: "10. What is the Temporal Dead Zone (TDZ)?",
    a: `The time between when a let/const variable's scope begins and when it's initialized.
       During TDZ, accessing the variable throws ReferenceError (not undefined like var).
       console.log(x); // ReferenceError — x in TDZ
       let x = 5;      // x initialized here
       Why TDZ exists: prevents using variables before they're assigned a meaningful value.
       var has no TDZ — it initializes as undefined immediately on hoisting.`
  },
  {
    q: "11. What is memoization?",
    a: `Memoization is a technique where a function caches its results based on inputs.
       When called with the same arguments again, it returns the cached result instantly.
       Implementation: closure over a cache object. Key = JSON.stringify(args), value = result.
       Benefits: huge performance gains for expensive/recursive functions (e.g., Fibonacci).
       Tradeoff: memory usage (cache grows). Only works reliably for PURE functions.`
  },
  {
    q: "12. What is currying?",
    a: `Currying transforms a function with multiple arguments into a chain of single-argument functions.
       add(1, 2, 3) → curriedAdd(1)(2)(3)
       Each call returns a new function that "remembers" the already-received args (closure).
       Enables partial application: const add5 = curriedAdd(5); add5(3)(2) → 10
       Useful in: functional programming, composition, event handlers with pre-bound data.`
  },
  {
    q: "13. What is the difference between call(), apply(), and bind()?",
    a: `All three set 'this' explicitly for a function call.
       call(thisArg, arg1, arg2, ...): calls immediately, args as individual values.
       apply(thisArg, [arg1, arg2]): calls immediately, args as ARRAY.
       bind(thisArg, arg1, ...): does NOT call — returns new function with 'this' bound.
       Example: fn.call(obj, 1, 2); fn.apply(obj, [1,2]); const bound = fn.bind(obj, 1);`
  },
  {
    q: "14. What is the difference between rest parameters and the arguments object?",
    a: `arguments: array-like object (not real array — no map/filter/reduce), available in regular
       functions only (NOT arrow), includes all arguments.
       Rest (...args): real Array (all array methods work), works in arrow functions, only captures
       arguments NOT already named in parameters.
       Prefer rest params in modern JS — more flexible, works everywhere, real array.`
  },
  {
    q: "15. What does 'first-class functions' mean in JavaScript?",
    a: `Functions are first-class citizens in JS — they can be:
       • Assigned to variables: const fn = function() {}
       • Passed as arguments: arr.map(fn)
       • Returned from functions: function factory() { return fn; }
       • Stored in arrays and objects: { method: fn }
       • Have properties: fn.myProp = 'value'
       This enables higher-order functions, callbacks, closures, and functional programming.`
  },
  {
    q: "16. What is the difference between synchronous and asynchronous callbacks?",
    a: `Synchronous callbacks: called IMMEDIATELY during the function execution.
       Example: arr.map(fn), arr.forEach(fn), arr.sort(fn) — fn is called synchronously.
       Asynchronous callbacks: called LATER, after some async operation completes.
       Example: setTimeout(fn, 1000) — fn called after 1 second; fs.readFile(path, fn) — fn called when file is read.
       JS is single-threaded — async uses the event loop to defer execution.`
  },
  {
    q: "17. What is a named function expression? What advantage does it have?",
    a: `const factorial = function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); }
       The name 'fact' is only accessible INSIDE the function body (not outside).
       Advantages:
       1. Self-reference for recursion (without relying on outer variable name)
       2. Better stack traces — named functions show up in error traces by name
       3. Debugging: function name visible in profilers and debuggers`
  },
  {
    q: "18. Explain function composition and the difference between pipe() and compose().",
    a: `Function composition: combining functions so output of one is input of next.
       compose(f, g, h)(x) = f(g(h(x))) — executes RIGHT to LEFT (mathematical order)
       pipe(f, g, h)(x) = h(g(f(x))) — executes LEFT to RIGHT (more readable)
       Implementation: compose uses reduceRight; pipe uses reduce.
       Usage: const process = pipe(trim, lowercase, format); process(input)`
  },
  {
    q: "19. What is debouncing? How would you implement it?",
    a: `Debouncing delays function execution until a certain time has elapsed since the last call.
       If the function is called again before the delay expires, the timer resets.
       Use case: search input (wait until user stops typing), window resize handler.
       function debounce(fn, wait) {
         let timer;
         return function(...args) {
           clearTimeout(timer);
           timer = setTimeout(() => fn.apply(this, args), wait);
         };
       }
       Throttling (different): limits execution to ONCE per time window regardless of calls.`
  },
  {
    q: "20. When would you use recursion vs iteration? What is the risk with recursion?",
    a: `Use recursion for: tree/graph traversal, divide-and-conquer, naturally recursive problems
       (factorial, Fibonacci), nested structures (JSON/DOM/file system), backtracking algorithms.
       Use iteration for: simple loops, large inputs (no stack overflow risk), performance-critical code.
       Risk: Stack overflow — each recursive call adds to call stack. JS default stack: ~10,000-15,000 frames.
       Fix: Memoization (avoid redundant calls), tail recursion (TCO), convert to iterative, use a stack data structure.`
  }
];

topInterviewQA.forEach(({ q, a }) => {
  console.log(`Q: ${q}`);
  console.log(`A: ${a}\n`);
});

// ============================================================
// ONE-WORD / SHORT ANSWER MASTER LIST
// ============================================================

console.log("========== ONE-WORD / SHORT ANSWER MASTER LIST ==========\n");

const oneWordMaster = [
  // Declaration vs Expression
  ["Function declarations are hoisted with?", "Full body"],
  ["Function expression (const fn = ) before init throws?", "ReferenceError (TDZ)"],
  ["var hoisted but initialized as?", "undefined"],
  ["Can named function expression name be used outside?", "No (only inside)"],
  // Arrow Functions
  ["Arrow 'this' binding type?", "Lexical (outer scope)"],
  ["Arrow function has 'arguments' object?", "No"],
  ["Can arrow be used with 'new'?", "No"],
  ["Return object literal from arrow — wrap in?", "Parentheses ()"],
  ["Arrow function is always?", "Anonymous"],
  // Parameters
  ["Placeholders in function definition?", "Parameters"],
  ["Actual values passed in function call?", "Arguments"],
  ["Missing argument gets value?", "undefined"],
  ["'arguments' object type?", "Array-like (not real array)"],
  // Default Params
  ["Default param triggers for which value?", "undefined"],
  ["null triggers default param?", "No"],
  ["Can default use previous parameter?", "Yes"],
  // Rest
  ["Rest creates real Array or array-like?", "Real Array"],
  ["Rest parameter position?", "Last"],
  ["Arrow functions use rest instead of?", "arguments object"],
  // Closures
  ["Function that remembers outer scope?", "Closure"],
  ["Closures enable data?", "Privacy / encapsulation"],
  ["Variables kept alive by closure?", "Yes (GC won't collect them)"],
  ["Pattern using closures pre-ES6?", "Module pattern"],
  // HOFs
  ["Function taking/returning function?", "Higher-Order Function (HOF)"],
  ["Caching function results?", "Memoization"],
  ["pipe() executes left to?", "Right"],
  ["compose() executes right to?", "Left"],
  // IIFE
  ["IIFE full form?", "Immediately Invoked Function Expression"],
  ["IIFE creates what scope?", "Private / function scope"],
  ["Variables inside IIFE visible outside?", "No"],
  ["Modern replacement for IIFE modules?", "ES6 modules (import/export)"],
  // Scope
  ["var is scoped to?", "Function"],
  ["let/const scoped to?", "Block"],
  ["Inner function accessing outer variable?", "Closure / lexical scope"],
  ["TDZ stands for?", "Temporal Dead Zone"],
  // Pure Functions
  ["Pure function: same input → same?", "Output"],
  ["Pure function has side?", "No side effects"],
  ["Math.random() is pure or impure?", "Impure"],
  ["Mutating input argument is a?", "Side effect"],
  // Recursion
  ["Required condition to stop recursion?", "Base case"],
  ["Error from infinite recursion?", "RangeError: Maximum call stack size exceeded"],
  ["Recursion + caching?", "Memoized recursion"],
  ["Binary search time complexity?", "O(log n)"],
  ["Fibonacci naive complexity?", "O(2^n) exponential"],
  // Callbacks
  ["Function passed to another function?", "Callback"],
  ["Deeply nested callbacks problem?", "Callback hell"],
  ["Array HOF using callback synchronously?", "map, filter, reduce"],
  // First-class functions
  ["Functions can be passed as arguments?", "Yes — first-class"],
  ["Functions can be returned from functions?", "Yes — first-class"],
  // Currying
  ["Currying transforms f(a,b,c) to?", "f(a)(b)(c)"],
  ["Currying uses what JS feature?", "Closures"],
  // call/apply/bind
  ["Explicitly set 'this' and call immediately?", "call() or apply()"],
  ["Return new function with bound 'this'?", "bind()"],
  ["apply() takes args as?", "Array"],
  ["call() takes args as?", "Individual values"],
];

oneWordMaster.forEach(([q, a]) => console.log(`  Q: ${q}\n  A: ${a}\n`));

// ============================================================
// QUICK REVISION MCQs (25 Questions)
// ============================================================

console.log("========== QUICK REVISION MCQs ==========\n");

const mcqData = [
  {
    q: "1. What happens when you call a function declaration before it is defined?",
    opts: ["a) ReferenceError", "b) undefined", "c) Works correctly (hoisted)", "d) null"],
    ans: "c) Works correctly — function declarations are fully hoisted"
  },
  {
    q: "2. const fn = () => { value: 42 }; fn() returns?",
    opts: ["a) {value:42}", "b) 42", "c) undefined", "d) SyntaxError"],
    ans: "c) undefined — {} treated as block with label, not object. Fix: () => ({ value:42 })"
  },
  {
    q: "3. Arrow functions have their own 'arguments' object?",
    opts: ["a) Yes", "b) No", "c) Only in strict mode", "d) Only if named"],
    ans: "b) No — use rest parameters (...args) instead"
  },
  {
    q: "4. function f(x = 10) { return x; }  f(null) returns?",
    opts: ["a) 10", "b) null", "c) undefined", "d) 0"],
    ans: "b) null — null does NOT trigger the default parameter (only undefined does)"
  },
  {
    q: "5. function f(a, ...b) {}; f(1,2,3,4). What is b?",
    opts: ["a) [1,2,3,4]", "b) [2,3,4]", "c) 2", "d) arguments"],
    ans: "b) [2,3,4] — 'a' captures 1, rest captures remaining"
  },
  {
    q: "6. A function with no return statement returns?",
    opts: ["a) null", "b) 0", "c) undefined", "d) Error"],
    ans: "c) undefined"
  },
  {
    q: "7. Which of these is NOT a side effect?",
    opts: ["a) console.log()", "b) arr.push(1)", "c) return x*2", "d) localStorage.setItem()"],
    ans: "c) return x*2 — pure computation, no external modification"
  },
  {
    q: "8. What is the primary benefit of IIFE?",
    opts: ["a) Faster execution", "b) Hoisting", "c) Private scope", "d) Better error handling"],
    ans: "c) Private scope — variables don't pollute global namespace"
  },
  {
    q: "9. var declared inside a for loop is accessible?",
    opts: ["a) Only inside loop", "b) Anywhere in function", "c) Only in block", "d) Never"],
    ans: "b) Anywhere in function — var ignores block scope"
  },
  {
    q: "10. What is a closure?",
    opts: ["a) A private class", "b) Function remembering its outer scope", "c) A sealed object", "d) IIFE"],
    ans: "b) Function that retains access to its lexical (outer) scope"
  },
  {
    q: "11. Accessing a let variable before its declaration throws?",
    opts: ["a) undefined", "b) null", "c) ReferenceError (TDZ)", "d) TypeError"],
    ans: "c) ReferenceError — let is in Temporal Dead Zone before declaration"
  },
  {
    q: "12. factorial(n) = n * factorial(n-1). What is the base case?",
    opts: ["a) n > 0", "b) n === n", "c) n === 0 or n === 1", "d) There is none"],
    ans: "c) n === 0 or n === 1 → return 1"
  },
  {
    q: "13. Memoization is useful for?",
    opts: ["a) Making code async", "b) Caching function results", "c) Creating private scope", "d) Debouncing"],
    ans: "b) Caching function results to avoid redundant expensive computations"
  },
  {
    q: "14. function f(){ return; {value:42}} returns?",
    opts: ["a) {value:42}", "b) undefined", "c) 42", "d) Error"],
    ans: "b) undefined — ASI inserts ; after return, making {value:42} unreachable"
  },
  {
    q: "15. Arrow function can be used as constructor (new ArrowFn())?",
    opts: ["a) Yes", "b) No", "c) Only in strict mode", "d) Yes if named"],
    ans: "b) No — TypeError: ArrowFn is not a constructor"
  },
  {
    q: "16. fn.bind(obj) returns?",
    opts: ["a) The result of fn()", "b) A new bound function", "c) obj", "d) undefined"],
    ans: "b) A new function with 'this' permanently bound to obj (doesn't call fn)"
  },
  {
    q: "17. What does naive recursive Fibonacci have time complexity?",
    opts: ["a) O(n)", "b) O(n log n)", "c) O(2^n)", "d) O(n^2)"],
    ans: "c) O(2^n) — exponential (each call spawns 2 more calls)"
  },
  {
    q: "18. A HOF that takes a function and returns a function is called?",
    opts: ["a) Callback", "b) Closure", "c) Currying", "d) IIFE"],
    ans: "c) Currying is one such pattern (though the general answer is HOF)"
  },
  {
    q: "19. Named function expressions: the name is accessible where?",
    opts: ["a) Everywhere", "b) Only globally", "c) Only inside the function", "d) Never"],
    ans: "c) Only inside the function body (useful for recursion and stack traces)"
  },
  {
    q: "20. typeof function(){} returns?",
    opts: ["a) 'object'", "b) 'function'", "c) 'undefined'", "d) 'callable'"],
    ans: "b) 'function' — functions are objects but typeof returns 'function'"
  },
  {
    q: "21. Rest parameter must be?",
    opts: ["a) First parameter", "b) Last parameter", "c) Only parameter", "d) Any position"],
    ans: "b) Last parameter — SyntaxError if not last"
  },
  {
    q: "22. Pure function: f(x) = x * 2. f(5) called 3 times always returns?",
    opts: ["a) Different each time", "b) 10 always", "c) 15 on 3rd call", "d) Depends on state"],
    ans: "b) 10 always — same input → same output (deterministic)"
  },
  {
    q: "23. for(let i=0;i<3;i++){ fns.push(()=>i) } fns[0]() returns?",
    opts: ["a) 3", "b) 0", "c) undefined", "d) Error"],
    ans: "b) 0 — let creates new binding per iteration, each closure captures its own i"
  },
  {
    q: "24. pipe(f, g, h)(x) executes as?",
    opts: ["a) f(g(h(x)))", "b) h(g(f(x)))", "c) f(x)g(x)h(x)", "d) h(f(g(x)))"],
    ans: "b) h(g(f(x))) — pipe is left-to-right, x→f→g→h"
  },
  {
    q: "25. Infinite recursion without base case causes?",
    opts: ["a) Returns undefined", "b) Freezes forever", "c) RangeError: Maximum call stack size exceeded", "d) MemoryError"],
    ans: "c) RangeError: Maximum call stack size exceeded (stack overflow)"
  }
];

mcqData.forEach(({ q, opts, ans }) => {
  console.log(q);
  opts.forEach(o => console.log("  " + o));
  console.log("  ✓ Answer:", ans, "\n");
});

// ============================================================
// PRACTICE EXERCISES (with Solutions)
// ============================================================

console.log("========== PRACTICE EXERCISES ==========\n");

// ─── Exercise 1: Memoize with TTL (Time-to-Live) ───
console.log("--- Exercise 1: Memoize with TTL ---");

function memoizeWithTTL(fn, ttlMs = 5000) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    const now = Date.now();

    if (cache.has(key)) {
      const { value, expiry } = cache.get(key);
      if (now < expiry) {
        console.log(`  [HIT] key=${key}`);
        return value;
      }
      console.log(`  [EXPIRED] key=${key}`);
      cache.delete(key);
    }

    console.log(`  [MISS] key=${key}`);
    const result = fn(...args);
    cache.set(key, { value: result, expiry: now + ttlMs });
    return result;
  };
}

const cachedFetch = memoizeWithTTL((userId) => `User data for id=${userId}`, 10000);
console.log(cachedFetch(1));  // MISS → compute
console.log(cachedFetch(1));  // HIT → cached
console.log(cachedFetch(2));  // MISS → compute
console.log(cachedFetch(1));  // HIT → still cached

// ─── Exercise 2: Fibonacci Comparison ───
console.log("\n--- Exercise 2: Fibonacci Comparison ---");

function fibComparison(n) {
  // Method 1: Naive recursion
  function naive(x) {
    if (x <= 1) return x;
    return naive(x - 1) + naive(x - 2);
  }

  // Method 2: Bottom-up DP
  function bottomUp(x) {
    if (x <= 1) return x;
    const dp = [0, 1];
    for (let i = 2; i <= x; i++) dp[i] = dp[i - 1] + dp[i - 2];
    return dp[x];
  }

  // Method 3: Space-optimized DP
  function optimized(x) {
    if (x <= 1) return x;
    let [a, b] = [0, 1];
    for (let i = 2; i <= x; i++) [a, b] = [b, a + b];
    return b;
  }

  const t1 = Date.now(); const r1 = naive(n); const d1 = Date.now() - t1;
  const t2 = Date.now(); const r2 = bottomUp(n); const d2 = Date.now() - t2;
  const t3 = Date.now(); const r3 = optimized(n); const d3 = Date.now() - t3;

  console.log(`  fib(${n}): naive=${r1}(${d1}ms) bottomUp=${r2}(${d2}ms) optimized=${r3}(${d3}ms)`);
  return { naive: r1, bottomUp: r2, optimized: r3 };
}

fibComparison(10);
fibComparison(25);
// fibComparison(40); // naive would be slow — try if you want

// ─── Exercise 3: Build a Counter with Closures (Multiple Features) ───
console.log("\n--- Exercise 3: Feature-Rich Counter ---");

function buildCounter({ initial = 0, step = 1, max = Infinity, min = -Infinity } = {}) {
  let value = initial;
  const subscribers = [];

  function notify(event) {
    subscribers.forEach(fn => fn({ event, value }));
  }

  return {
    inc() {
      if (value + step > max) { notify("max_reached"); return this; }
      value += step;
      notify("increment");
      return this;
    },
    dec() {
      if (value - step < min) { notify("min_reached"); return this; }
      value -= step;
      notify("decrement");
      return this;
    },
    set(v) {
      const clamped = Math.max(min, Math.min(max, v));
      value = clamped;
      notify("set");
      return this;
    },
    reset() { value = initial; notify("reset"); return this; },
    get value() { return value; },
    subscribe(fn) { subscribers.push(fn); return () => subscribers.splice(subscribers.indexOf(fn), 1); }
  };
}

const clickCounter = buildCounter({ initial: 0, step: 1, min: 0, max: 3 });
const unsubscribe = clickCounter.subscribe(({ event, value }) => {
  console.log(`  [Event: ${event}] Value: ${value}`);
});

clickCounter.inc().inc().inc(); // 1,2,3
clickCounter.inc();             // max_reached
clickCounter.dec();             // 2
unsubscribe();                   // remove listener
clickCounter.inc();             // 3 (no event logged — unsubscribed)
console.log("Final value:", clickCounter.value);

// ─── Exercise 4: Recursive Tree Operations ───
console.log("\n--- Exercise 4: Recursive Tree ---");

const orgChart = {
  name: "CEO",
  children: [
    {
      name: "CTO",
      children: [
        { name: "Dev Lead", children: [
          { name: "Alice", children: [] },
          { name: "Bob", children: [] }
        ]},
        { name: "QA Lead", children: [
          { name: "Charlie", children: [] }
        ]}
      ]
    },
    {
      name: "CFO",
      children: [
        { name: "Accountant", children: [] }
      ]
    }
  ]
};

// Count total nodes
function countNodes(node) {
  if (!node.children || node.children.length === 0) return 1;
  return 1 + node.children.reduce((sum, child) => sum + countNodes(child), 0);
}

// Find depth (max level)
function maxDepth(node) {
  if (!node.children || node.children.length === 0) return 1;
  return 1 + Math.max(...node.children.map(maxDepth));
}

// Search by name
function findNode(node, name) {
  if (node.name === name) return node;
  for (const child of node.children) {
    const found = findNode(child, name);
    if (found) return found;
  }
  return null;
}

// Print tree
function printTree(node, indent = 0) {
  console.log("  " + " ".repeat(indent * 2) + node.name);
  (node.children || []).forEach(child => printTree(child, indent + 1));
}

console.log("Org Chart:");
printTree(orgChart);
console.log(`Total nodes: ${countNodes(orgChart)}`);       // 9
console.log(`Max depth: ${maxDepth(orgChart)}`);            // 4
console.log(`Find 'Alice':`, findNode(orgChart, "Alice")?.name); // "Alice"
console.log(`Find 'PM':`, findNode(orgChart, "PM"));       // null

// ─── Exercise 5: Predict the Output ───
console.log("\n--- Exercise 5: Predict the Output ---");

// Output 1 — hoisting
console.log("1.", typeof hoistedFn);   // "function" — fully hoisted
console.log("2.", typeof hoistedVar);  // "undefined" — var hoisted but not initialized
function hoistedFn() { return 42; }
var hoistedVar = "hello";

// Output 2 — closure in loop
const closureArr = [];
for (var cv = 0; cv < 3; cv++) {
  closureArr.push(() => cv);
}
console.log("3. var closure:", closureArr.map(f => f())); // [3,3,3] — all see final cv

const letArr = [];
for (let lv = 0; lv < 3; lv++) {
  letArr.push(() => lv);
}
console.log("4. let closure:", letArr.map(f => f())); // [0,1,2] — each has own lv

// Output 3 — default param
function dflt(a, b = a * 2) { return [a, b]; }
console.log("5. dflt(3):", dflt(3));     // [3, 6]
console.log("6. dflt(3, 0):", dflt(3, 0)); // [3, 0] — 0 doesn't trigger default

// Output 4 — rest vs arguments
function test(...args) { return args.length; }
console.log("7. test(1,2,3):", test(1, 2, 3)); // 3

// Output 5 — IIFE return
const val = (function (x) { return x * x; })(7);
console.log("8. IIFE result:", val); // 49

// Output 6 — closure state
function makeAdder(x) { return y => x + y; }
const add10 = makeAdder(10);
const add20 = makeAdder(20);
console.log("9. add10(5):", add10(5));  // 15
console.log("10. add20(5):", add20(5)); // 25 — independent closures

console.log("\n========== END OF DAY 8 ==========");
console.log("\nKEY TAKEAWAYS:");
console.log("  1.  Function declarations are hoisted; expressions are not");
console.log("  2.  Arrow functions: no 'this', no 'arguments', cannot be constructor");
console.log("  3.  Default params triggered by undefined only — null does NOT trigger");
console.log("  4.  Rest params create real Arrays; must be last parameter");
console.log("  5.  Closures: inner function remembers outer scope even after outer returns");
console.log("  6.  IIFE creates private scope — classic module pattern");
console.log("  7.  var is function-scoped; let/const are block-scoped");
console.log("  8.  Pure functions: same input → same output, no side effects");
console.log("  9.  Recursion: always needs a base case; risk = stack overflow");
console.log(" 10.  HOFs: functions that take/return functions (map, filter, reduce)");
console.log(" 11.  Memoization: cache results of pure functions for performance");
console.log(" 12.  Currying: transform f(a,b,c) → f(a)(b)(c) using closures");
console.log(" 13.  Early return pattern: cleaner guard clauses over deep nesting");
console.log(" 14.  ASI gotcha: put return value on same line as 'return'");
console.log(" 15.  for(var) loop closure bug: use let, which creates new binding per iteration");
console.log("\nNEXT: Day 9 — DOM Manipulation (Browser JavaScript)");
