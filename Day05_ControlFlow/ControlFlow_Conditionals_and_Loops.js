// ============================================================
//  DAY 5 - Control Flow: Conditionals & Loops
//  JavaScript + Playwright Training
//  [ Complete Beginner to Interview-Ready ]
// ============================================================
// HOW TO USE THIS FILE:
//   - Read each section carefully (explanations are in comments)
//   - Run examples: node "ControlFlow_Conditionals_and_Loops.js"
//   - Answer MCQs, one-word Q&A, and Interview Questions
//   - Complete all coding challenges at the bottom
// ============================================================


// ============================================================
// SECTION 1: if / else if / else STATEMENTS
// ============================================================

/*
  CONTROL FLOW is the order in which statements are executed.
  By default, JS executes code top-to-bottom (sequential).
  Conditionals let you BRANCH execution based on conditions.

  SYNTAX:
  -------
  if (condition) {
    // runs when condition is TRUTHY
  } else if (anotherCondition) {
    // runs when first is false and this is TRUTHY
  } else {
    // runs when ALL conditions above are FALSE
  }

  KEY RULES:
  - condition is evaluated as boolean (truthy / falsy)
  - else if and else blocks are OPTIONAL
  - Only ONE block executes — the first matching condition wins
  - Curly braces {} are optional for single-line bodies, but ALWAYS use them
*/

console.log("============ SECTION 1: if / else if / else ============");

// --- Basic if/else ---
let age = 20;
if (age >= 18) {
  console.log("Adult — can vote");      // runs
} else {
  console.log("Minor — cannot vote");
}

// --- if / else if / else ---
let score = 75;
let grade;
if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else if (score >= 70) {
  grade = "C";
} else if (score >= 60) {
  grade = "D";
} else {
  grade = "F";
}
console.log(`Score: ${score} → Grade: ${grade}`);   // Score: 75 → Grade: C

// --- Truthy / Falsy conditions ---
/*
  Any value can be used as a condition — JS converts to boolean.
  FALSY: false, 0, "", null, undefined, NaN
  TRUTHY: everything else
*/
let username = "";
if (username) {
  console.log(`Hello, ${username}`);
} else {
  console.log("Username is empty — please log in");   // prints this
}

let user = null;
if (user) {
  console.log(user.name);
} else {
  console.log("No user found");   // prints this (null is falsy)
}

// --- Nested if ---
let isLoggedIn = true;
let isAdmin    = false;
if (isLoggedIn) {
  if (isAdmin) {
    console.log("Admin dashboard");
  } else {
    console.log("User dashboard");   // prints this
  }
} else {
  console.log("Please log in");
}

// --- Single-line if (no braces) — AVOID in production ---
let x = 10;
if (x > 5) console.log("x is greater than 5");  // works, but bad practice

// --- if with logical operators ---
let temp = 28;
let isSunny = true;
if (temp > 25 && isSunny) {
  console.log("Great beach weather!");   // both conditions true → prints
}

let hasTicket = false;
let isMember  = true;
if (hasTicket || isMember) {
  console.log("Entry allowed");   // at least one true → prints
}

// --- if with typeof check (common pattern) ---
function processInput(value) {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 2;
  } else if (Array.isArray(value)) {
    return value.length;
  } else {
    return "Unknown type";
  }
}
console.log(processInput("hello"));    // "HELLO"
console.log(processInput(21));         // 42
console.log(processInput([1, 2, 3]));  // 3

// --- Ternary as shorthand for simple if/else ---
let points = 120;
let level  = points >= 100 ? "Gold" : points >= 50 ? "Silver" : "Bronze";
console.log(`Level: ${level}`);   // Level: Gold

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — if/else
// -------------------------------------------------------
/*
  Q1. What is the difference between if/else and ternary operator?
  ANS: Both achieve conditional branching.
       if/else is a STATEMENT — can execute multiple lines, use loops, etc.
       Ternary (? :) is an EXPRESSION — returns a value, must be a single
       expression on each side. Use ternary only for simple, readable cases.
       Nested ternary is hard to read — prefer if/else for complex logic.

  Q2. What is a truthy and falsy value? Give examples.
  ANS: In a boolean context (like an if condition), values are coerced to true
       or false. Falsy values: false, 0, "" (empty string), null, undefined, NaN.
       Everything else is truthy — including "0", "false", [], {}, -1, Infinity.
       Common gotcha: [] and {} are TRUTHY even though they're "empty".

  Q3. What happens if you use = instead of === in an if condition?
  ANS: if (x = 5) is an ASSIGNMENT, not a comparison. It sets x to 5 and then
       the condition evaluates the result (5), which is truthy — so the block
       always runs. This is a common bug. Some linters flag it.
       Always use === for comparison inside conditions.

  Q4. Can you have an if without else?
  ANS: Yes. else (and else if) are optional. An if without else simply does
       nothing when the condition is false and execution continues normally.

  Q5. How is if/else different from switch in terms of performance?
  ANS: For few comparisons, the difference is negligible. switch is generally
       more readable when checking one variable against many literal values.
       if/else is more flexible — it can check ranges, types, and complex
       expressions. switch can only check for equality (===).
*/

// -------------------------------------------------------
//  MCQ — if/else
// -------------------------------------------------------
/*
  1. What is the output?
     let x = 0;
     if (x) { console.log("A"); } else { console.log("B"); }
     a) A   b) B   c) nothing   d) Error
     ANSWER: b) B — 0 is falsy

  2. What is the output?
     let x = "false";
     if (x) { console.log("Truthy"); } else { console.log("Falsy"); }
     a) Truthy   b) Falsy   c) Error   d) undefined
     ANSWER: a) Truthy — "false" is a non-empty string, which is truthy

  3. How many else-if blocks can an if statement have?
     a) 1   b) 2   c) None   d) Unlimited
     ANSWER: d) Unlimited

  4. In if/else if/else, how many blocks execute?
     a) All matching blocks   b) All blocks   c) Exactly one   d) None
     ANSWER: c) Exactly one — the first matching condition wins

  5. What does [] evaluate to as a condition?
     a) false   b) true   c) null   d) undefined
     ANSWER: b) true — empty array is truthy
*/

// -------------------------------------------------------
//  ONE-WORD Q&A — if/else
// -------------------------------------------------------
/*
  Q: Which values are falsy in JS?    A: false, 0, "", null, undefined, NaN
  Q: Is [] truthy or falsy?           A: Truthy
  Q: Is {} truthy or falsy?           A: Truthy
  Q: Is "0" truthy or falsy?          A: Truthy
  Q: Is 0 truthy or falsy?            A: Falsy
  Q: if/else is a statement or expression?  A: Statement
  Q: Ternary is a statement or expression?  A: Expression
  Q: Can you skip curly braces in if? A: Yes (but bad practice)
*/


// ============================================================
// SECTION 2: SWITCH STATEMENT
// ============================================================

/*
  switch is used when you compare ONE VARIABLE against MULTIPLE EXACT VALUES.
  It uses STRICT EQUALITY (===) internally.

  SYNTAX:
  -------
  switch (expression) {
    case value1:
      // code
      break;        // ← CRUCIAL! prevents fall-through
    case value2:
      // code
      break;
    default:
      // runs if no case matches (like else)
  }

  KEY CONCEPTS:
  - break exits the switch block — without it, execution FALLS THROUGH to next case
  - default is optional and can be placed anywhere (convention: at the end)
  - switch uses ===, so "1" !== 1
  - Multiple cases can share the same block (intentional fall-through)
*/

console.log("\n============ SECTION 2: switch Statement ============");

// --- Basic switch ---
let day = 3;
let dayName;
switch (day) {
  case 1: dayName = "Monday";    break;
  case 2: dayName = "Tuesday";   break;
  case 3: dayName = "Wednesday"; break;   // ← matches
  case 4: dayName = "Thursday";  break;
  case 5: dayName = "Friday";    break;
  case 6: dayName = "Saturday";  break;
  case 7: dayName = "Sunday";    break;
  default: dayName = "Invalid";
}
console.log(dayName);   // Wednesday

// --- Fall-through (without break) ---
/*
  When break is MISSING, JS continues executing the NEXT case's code
  even if its condition doesn't match — this is "fall-through".
  This is a very common BUG if unintentional.
*/
let status = 2;
console.log("\n--- Fall-through demo (BUG): ---");
switch (status) {
  case 1:
    console.log("Case 1");
    // NO BREAK — falls through!
  case 2:
    console.log("Case 2");   // runs
    // NO BREAK — falls through!
  case 3:
    console.log("Case 3");   // ALSO runs! (fall-through bug)
    break;
  case 4:
    console.log("Case 4");
}
// Output: Case 2, Case 3

// --- Intentional fall-through (shared logic for multiple cases) ---
let month = 4;  // April
let season;
console.log("\n--- Intentional fall-through (FEATURE): ---");
switch (month) {
  case 12:
  case 1:
  case 2:
    season = "Winter";
    break;
  case 3:
  case 4:    // ← April falls through to May's block
  case 5:
    season = "Summer";   // April, March, May all get this
    break;
  case 6:
  case 7:
  case 8:
    season = "Monsoon";
    break;
  case 9:
  case 10:
  case 11:
    season = "Autumn";
    break;
  default:
    season = "Unknown";
}
console.log(`Month ${month} → Season: ${season}`);   // Month 4 → Season: Summer

// --- switch with strings ---
let command = "start";
switch (command.toLowerCase()) {   // normalize to lowercase first
  case "start":
    console.log("Starting the engine...");
    break;
  case "stop":
    console.log("Stopping...");
    break;
  case "pause":
    console.log("Pausing...");
    break;
  default:
    console.log(`Unknown command: ${command}`);
}

// --- switch uses === (strict equality) ---
let val = "1";
switch (val) {
  case 1:
    console.log("Number 1");   // ❌ won't match — "1" !== 1
    break;
  case "1":
    console.log("String '1'");  // ✅ matches
    break;
}

// --- return inside switch (inside a function) ---
function getDayType(day2) {
  switch (day2.toLowerCase()) {
    case "saturday":
    case "sunday":
      return "Weekend";
    case "monday":
    case "tuesday":
    case "wednesday":
    case "thursday":
    case "friday":
      return "Weekday";
    default:
      return "Invalid day";
  }
}
console.log(getDayType("Saturday"));  // Weekend
console.log(getDayType("Monday"));    // Weekday
console.log(getDayType("Holiday"));   // Invalid day

// --- switch vs if/else — when to use which ---
/*
  USE switch WHEN:
  ✅ Checking one variable against multiple exact values
  ✅ Many cases (>3-4) for the same variable
  ✅ Cases share logic (intentional fall-through)

  USE if/else WHEN:
  ✅ Checking ranges: if (age >= 18 && age < 60)
  ✅ Multiple different variables per condition
  ✅ Complex logical expressions (&&, ||)
  ✅ Only 1-2 conditions
*/

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — switch
// -------------------------------------------------------
/*
  Q1. What is fall-through in a switch statement?
  ANS: When a case block is missing a break statement, execution continues
       into the NEXT case block without checking its condition — this is
       "fall-through". It can be a bug (unintentional) or a feature
       (intentional, when multiple cases share the same logic).
       Always add break unless fall-through is deliberate.

  Q2. Does switch use == or === for comparison?
  ANS: switch uses STRICT EQUALITY (===). So switch("1") will NOT match
       case 1: (number). This is different from loose == which would coerce types.

  Q3. Is the default case required? Where does it go?
  ANS: default is optional. It runs when no case matches — similar to else.
       By convention it's placed at the end, but can technically go anywhere.
       If it's not at the end and has no break, it can fall through to the
       next case.

  Q4. Can a switch case have multiple values?
  ANS: Not directly, but you can use intentional fall-through for multiple
       cases to share the same block:
       case "a":
       case "b":
       case "c":
         doSomething(); break;

  Q5. When would you prefer if/else over switch?
  ANS: Use if/else for range comparisons (>=, <=), complex conditions with
       multiple variables, or when you have only 2-3 conditions.
       Use switch when checking one variable against many specific values.
*/

// -------------------------------------------------------
//  MCQ — switch
// -------------------------------------------------------
/*
  1. What equality does switch use internally?
     a) ==   b) ===   c) Object.is()   d) .equals()
     ANSWER: b) === (strict equality)

  2. What happens when break is missing from a case?
     a) Error   b) Only that case runs   c) Fall-through to next case   d) switch exits
     ANSWER: c) Fall-through — executes next case regardless

  3. switch("1") { case 1: ... } — does the case match?
     a) Yes   b) No   c) Only in strict mode   d) Depends on browser
     ANSWER: b) No — "1" (string) !== 1 (number)

  4. Where must the default case be placed?
     a) First   b) Last   c) Anywhere   d) After all break statements
     ANSWER: c) Anywhere (convention is last)

  5. Which loop construct is best for checking one variable against many values?
     a) if/else   b) while   c) switch   d) for
     ANSWER: c) switch
*/

// -------------------------------------------------------
//  ONE-WORD Q&A — switch
// -------------------------------------------------------
/*
  Q: Keyword to exit a switch case?                A: break
  Q: Switch uses == or ===?                        A: ===
  Q: Executing next case without checking it?      A: Fall-through
  Q: Keyword for catch-all case in switch?         A: default
  Q: Can switch check ranges like >= ?              A: No (use if/else)
*/


// ============================================================
// SECTION 3: LOOPS
// ============================================================

/*
  A LOOP repeats a block of code while a condition is true.

  ┌──────────────┬────────────────────────────────────────────────────┐
  │  Loop Type   │  Best Used For                                     │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ for          │ Known number of iterations, counter-based           │
  │ while        │ Unknown iterations — loop until condition is false  │
  │ do...while   │ Like while but ALWAYS runs at least ONCE            │
  │ for...in     │ Iterate over OBJECT KEYS (enumerable properties)    │
  │ for...of     │ Iterate over ITERABLE VALUES (array, string, etc.)  │
  └──────────────┴────────────────────────────────────────────────────┘
*/

console.log("\n============ SECTION 3: Loops ============");

// ─────────────────────────────────
// 3A. for Loop
// ─────────────────────────────────
/*
  SYNTAX: for (initialization; condition; update) { body }

  Three parts in the parentheses:
  1. initialization — runs ONCE before the loop starts  (let i = 0)
  2. condition      — checked BEFORE each iteration     (i < 5)
  3. update         — runs AFTER each iteration         (i++)

  Execution order: init → [check condition → body → update] → repeat
*/
console.log("--- 3A: for Loop ---");

// Basic for loop
for (let i = 0; i < 5; i++) {
  process.stdout.write(i + " ");   // 0 1 2 3 4
}
console.log();

// Loop backwards
for (let i = 5; i >= 1; i--) {
  process.stdout.write(i + " ");   // 5 4 3 2 1
}
console.log();

// Loop with step (skip every other)
for (let i = 0; i <= 10; i += 2) {
  process.stdout.write(i + " ");   // 0 2 4 6 8 10
}
console.log();

// Iterate over array (classic way)
let fruits = ["apple", "banana", "cherry", "date"];
for (let i = 0; i < fruits.length; i++) {
  console.log(`${i}: ${fruits[i]}`);
}

// All three parts are optional (infinite loop if all omitted):
// for (;;) { ... }  ← infinite loop, avoid without break

// Multiple initializations and updates:
for (let i = 0, j = 10; i < j; i++, j--) {
  process.stdout.write(`(${i},${j}) `);   // (0,10) (1,9) (2,8) (3,7) (4,6)
}
console.log();

// ─────────────────────────────────
// 3B. while Loop
// ─────────────────────────────────
/*
  SYNTAX: while (condition) { body }

  - Checks condition FIRST, then executes body
  - If condition is false initially, body NEVER executes
  - Use when you DON'T know the exact number of iterations
  - MUST update something inside the loop or it becomes infinite!
*/
console.log("\n--- 3B: while Loop ---");

// Basic while
let count = 1;
while (count <= 5) {
  process.stdout.write(count + " ");   // 1 2 3 4 5
  count++;
}
console.log();

// while with unknown iterations — read until a condition
let number = 256;
let halvingSteps = 0;
while (number > 1) {
  number = Math.floor(number / 2);
  halvingSteps++;
}
console.log(`Steps to halve 256 to 1: ${halvingSteps}`);   // 8

// while loop for user retry simulation
let attempts = 0;
let maxAttempts = 3;
let loggedIn = false;
while (attempts < maxAttempts && !loggedIn) {
  attempts++;
  // Simulate: login succeeds on attempt 2
  if (attempts === 2) loggedIn = true;
  console.log(`Attempt ${attempts}: ${loggedIn ? "SUCCESS" : "FAILED"}`);
}

// While for collecting digits of a number
function digitSum(n) {
  n = Math.abs(n);
  let sum = 0;
  while (n > 0) {
    sum += n % 10;    // add last digit
    n = Math.floor(n / 10);  // remove last digit
  }
  return sum;
}
console.log(digitSum(1234));   // 10 (1+2+3+4)
console.log(digitSum(9999));   // 36

// ─────────────────────────────────
// 3C. do...while Loop
// ─────────────────────────────────
/*
  SYNTAX: do { body } while (condition);

  UNIQUE PROPERTY: The body ALWAYS executes AT LEAST ONCE,
  because the condition is checked AFTER the first iteration.

  Use when you need to execute something first, THEN check if you should repeat.
  Example: show menu → get user input → check if valid → repeat if not
*/
console.log("\n--- 3C: do...while Loop ---");

// Basic do...while
let n = 1;
do {
  process.stdout.write(n + " ");   // 1 2 3 4 5
  n++;
} while (n <= 5);
console.log();

// Key difference — body runs EVEN if condition is initially false:
let num2 = 10;
do {
  console.log("This runs once even though condition is false:", num2);  // runs!
  num2++;
} while (num2 < 5);  // false from the start

// Practical: menu / prompt loop (common in CLI apps)
function simulateMenuLoop() {
  let validChoices = ["1", "2", "3", "4"];
  let input;
  let iteration = 0;
  do {
    iteration++;
    // Simulate user input: invalid for first 2, valid on 3rd
    input = iteration < 3 ? "9" : "2";
    console.log(`Input: ${input} → ${validChoices.includes(input) ? "Valid" : "Invalid, try again"}`);
  } while (!validChoices.includes(input));
  console.log(`Final choice: ${input}`);
}
simulateMenuLoop();

// ─────────────────────────────────
// 3D. for...in Loop (OBJECTS)
// ─────────────────────────────────
/*
  SYNTAX: for (let key in object) { ... }

  - Iterates over ENUMERABLE PROPERTY NAMES (keys) of an object
  - Also iterates inherited properties from prototype chain (use hasOwnProperty to filter)
  - ORDER is NOT guaranteed (though modern JS engines preserve insertion order)

  ⚠️ DO NOT use for...in on arrays — use for...of or forEach instead.
     for...in on arrays can iterate prototype properties and has no guaranteed order.
*/
console.log("\n--- 3D: for...in Loop ---");

// Iterating object keys:
let student = {
  name:    "Animesh",
  age:     30,
  course:  "Playwright",
  level:   "Beginner"
};

for (let key in student) {
  console.log(`${key}: ${student[key]}`);
}
// name: Animesh
// age: 30
// course: Playwright
// level: Beginner

// Filtering inherited properties with hasOwnProperty:
function Animal(type) { this.type = type; }
Animal.prototype.sound = "generic";
let dog = new Animal("Dog");
dog.name = "Rex";

console.log("\n--- for...in with hasOwnProperty: ---");
for (let key in dog) {
  if (dog.hasOwnProperty(key)) {
    console.log(`Own: ${key} = ${dog[key]}`);   // Only type, name
  } else {
    console.log(`Inherited: ${key} = ${dog[key]}`);  // sound
  }
}

// ⚠️ Why NOT to use for...in on arrays:
let arr = [10, 20, 30];
arr.customProp = "oops";   // accidentally added property
console.log("\n--- for...in on array (BAD): ---");
for (let i in arr) {
  console.log(i, arr[i]);  // 0:10, 1:20, 2:30, customProp:oops ← UNEXPECTED!
}

// ─────────────────────────────────
// 3E. for...of Loop (ITERABLES)
// ─────────────────────────────────
/*
  SYNTAX: for (let value of iterable) { ... }

  - Iterates over ITERABLE VALUES directly (not keys/indices)
  - Works with: Arrays, Strings, Maps, Sets, NodeLists, arguments, generators
  - Does NOT work with plain objects (they are NOT iterable by default)
  - Does NOT iterate inherited properties
  - PREFERRED for arrays and strings in modern JS
*/
console.log("\n--- 3E: for...of Loop ---");

// Array — gets values directly
let colors = ["red", "green", "blue"];
for (let color of colors) {
  console.log(color);   // red, green, blue
}

// Array with index using entries():
for (let [index, color] of colors.entries()) {
  console.log(`${index}: ${color}`);   // 0: red, 1: green, 2: blue
}

// String — iterates character by character
let word = "Playwright";
let vowels = "";
for (let char of word) {
  if ("aeiouAEIOU".includes(char)) vowels += char;
}
console.log(`Vowels in "${word}": ${vowels}`);   // Vowels in "Playwright": ayi

// Set — iterates unique values
let uniqueNumbers = new Set([1, 2, 2, 3, 3, 3, 4]);
for (let num of uniqueNumbers) {
  process.stdout.write(num + " ");   // 1 2 3 4
}
console.log();

// Map — iterates [key, value] pairs
let config = new Map([
  ["timeout", 3000],
  ["retries", 3],
  ["headless", true]
]);
for (let [key, value] of config) {
  console.log(`${key} = ${value}`);
}

// ⚠️ for...of does NOT work on plain objects:
let obj = { a: 1, b: 2 };
// for (let val of obj) { ... }  // ❌ TypeError: obj is not iterable
// Use Object.entries(), Object.keys(), or Object.values() instead:
for (let [key, value] of Object.entries(obj)) {
  console.log(`${key}: ${value}`);   // a: 1, b: 2
}

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Loops
// -------------------------------------------------------
/*
  Q1. What is the difference between for...in and for...of?
  ANS: for...in iterates over KEYS (property names) of an object.
       for...of iterates over ITERABLE VALUES (array elements, string chars, etc.)
       for...in works on objects but is NOT suitable for arrays (can include
       prototype props). for...of requires an iterable — plain objects won't work.
       Rule of thumb: use for...of for arrays/strings, for...in for objects.

  Q2. When would you use do...while over while?
  ANS: When you need the loop body to execute AT LEAST ONCE before checking
       the condition. Classic use case: menu-driven programs (show options,
       get input, validate — repeat if invalid). The body runs first, then
       the condition is checked.

  Q3. What is the difference between for loop and while loop?
  ANS: for loop is best when you know the exact number of iterations —
       it keeps init, condition, and update together for readability.
       while loop is best when iterations depend on a condition that changes
       during execution (unknown count), like reading until a value is found.
       Both are equally capable — it's about clarity and convention.

  Q4. Can you use for...of on a string?
  ANS: Yes! Strings are iterable in JavaScript. for...of iterates over each
       character: for (let char of "hello") correctly yields "h","e","l","l","o".
       This correctly handles multi-byte Unicode characters (unlike str[i]).

  Q5. Why should you avoid for...in on arrays?
  ANS: for...in iterates ALL enumerable properties, including inherited ones
       from Array.prototype. If someone adds a property to Array.prototype or
       to the array instance itself, for...in will iterate those too.
       Also, it iterates keys as strings ("0","1","2"), not integers.
       Use for...of, forEach(), or a classic for loop for arrays.
*/

// -------------------------------------------------------
//  MCQ — Loops
// -------------------------------------------------------
/*
  1. Which loop ALWAYS executes at least once?
     a) for   b) while   c) do...while   d) for...of
     ANSWER: c) do...while — condition is checked AFTER first execution

  2. for...in iterates over:
     a) Array values   b) Object keys   c) String characters   d) Set values
     ANSWER: b) Object keys (property names)

  3. for...of works on:
     a) Only arrays          b) Only objects
     c) All iterables        d) Only strings
     ANSWER: c) All iterables (arrays, strings, Maps, Sets, generators...)

  4. Which part of a for loop runs FIRST?
     a) Condition   b) Update   c) Body   d) Initialization
     ANSWER: d) Initialization (runs once before the loop)

  5. What does for...of throw on a plain object?
     a) undefined   b) null   c) TypeError   d) SyntaxError
     ANSWER: c) TypeError — plain objects are not iterable

  6. How many times does this loop run?
     for (let i = 5; i < 5; i++) {}
     a) 0   b) 1   c) 5   d) Infinite
     ANSWER: a) 0 — condition is false immediately

  7. What does for...of on a string produce?
     a) Character codes   b) Individual characters   c) Words   d) Indices
     ANSWER: b) Individual characters

  8. Which loop is best for iterating over Map entries?
     a) for...in   b) while   c) for...of   d) do...while
     ANSWER: c) for...of — Map is an iterable
*/

// -------------------------------------------------------
//  ONE-WORD Q&A — Loops
// -------------------------------------------------------
/*
  Q: Loop that checks condition AFTER body?         A: do...while
  Q: Loop for object keys?                          A: for...in
  Q: Loop for array values (modern)?                A: for...of
  Q: Loop guaranteed to run at least once?          A: do...while
  Q: for...in on arrays — recommended?              A: No
  Q: Does for...of work on plain objects?           A: No
  Q: How to get index AND value in for...of?        A: .entries()
  Q: Three parts of a for loop?                     A: init, condition, update
  Q: Keyword to exit a loop early?                  A: break
  Q: Keyword to skip current iteration?             A: continue
*/


// ============================================================
// SECTION 4: LOOP CONTROL — break, continue, labels
// ============================================================

console.log("\n============ SECTION 4: Loop Control ============");

// ─────────────────────────────────
// 4A. break Statement
// ─────────────────────────────────
/*
  break IMMEDIATELY exits the INNERMOST loop (or switch) it is in.
  Execution continues with the code AFTER the loop.
  Use when you've found what you were looking for and don't need to continue.
*/
console.log("--- 4A: break ---");

// Exit when target found:
let numbers = [3, 7, 12, 15, 20, 25];
let target  = 15;
let found   = false;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === target) {
    console.log(`Found ${target} at index ${i}`);
    found = true;
    break;   // ← stop searching once found
  }
}
if (!found) console.log("Not found");

// break in while:
let x2 = 0;
while (true) {   // intentionally infinite
  if (x2 >= 5) break;
  process.stdout.write(x2 + " ");
  x2++;
}
console.log();   // 0 1 2 3 4

// break only exits INNERMOST loop:
console.log("--- break exits innermost only: ---");
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j === 1) break;   // only breaks INNER loop
    process.stdout.write(`(${i},${j}) `);
  }
}
console.log();   // (0,0) (1,0) (2,0) — j only goes to 0 in each outer iteration

// ─────────────────────────────────
// 4B. continue Statement
// ─────────────────────────────────
/*
  continue SKIPS the rest of the current iteration and jumps to the NEXT one.
  The loop does NOT exit — it continues with the next iteration.
*/
console.log("\n--- 4B: continue ---");

// Skip even numbers:
console.log("Odd numbers 1-10:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;   // skip evens
  process.stdout.write(i + " ");
}
console.log();   // 1 3 5 7 9

// Skip invalid entries:
let data = [1, null, 3, undefined, 5, NaN, 7];
let validSum = 0;
for (let val of data) {
  if (val == null || isNaN(val)) continue;   // skip null, undefined, NaN
  validSum += val;
}
console.log("Sum of valid values:", validSum);   // 1+3+5+7 = 16

// continue in while:
let i = 0;
while (i < 10) {
  i++;
  if (i % 3 === 0) continue;   // skip multiples of 3
  process.stdout.write(i + " ");
}
console.log();   // 1 2 4 5 7 8 10

// ─────────────────────────────────
// 4C. Labeled Statements
// ─────────────────────────────────
/*
  Labels allow break/continue to target an OUTER loop (not just the innermost).
  SYNTAX: labelName: loop { ... break labelName; }

  USE SPARINGLY — can make code hard to read.
  Useful in nested loops where you need to exit the outer loop.
*/
console.log("\n--- 4C: Labeled Statements ---");

// Break out of OUTER loop from inside inner loop:
console.log("Labeled break:");
outer: for (let i = 0; i < 4; i++) {
  for (let j = 0; j < 4; j++) {
    if (i === 2 && j === 2) {
      console.log(`Breaking outer at i=${i}, j=${j}`);
      break outer;   // exits the outer loop entirely
    }
    process.stdout.write(`(${i},${j}) `);
  }
}
console.log();
// (0,0) (0,1) (0,2) (0,3) (1,0) (1,1) (1,2) (1,3) (2,0) (2,1) Breaking outer...

// Labeled continue — skip the outer loop's current iteration:
console.log("\nLabeled continue:");
outer2: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j === 1) {
      continue outer2;   // skip to next iteration of OUTER loop
    }
    process.stdout.write(`(${i},${j}) `);
  }
}
console.log();   // (0,0) (1,0) (2,0) — j never gets past 0

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Loop Control
// -------------------------------------------------------
/*
  Q1. What is the difference between break and continue?
  ANS: break EXITS the loop entirely — no more iterations happen.
       continue SKIPS the rest of the current iteration and moves to the next.
       The loop continues after continue; it stops after break.

  Q2. Does break exit all nested loops?
  ANS: No. break only exits the INNERMOST loop it is in.
       To exit an outer loop from inside a nested loop, use a labeled break:
       outer: for (...) { for (...) { break outer; } }

  Q3. What is a labeled statement? When would you use it?
  ANS: A label is an identifier followed by colon (outer:) placed before a loop.
       break labelName exits that specific labeled loop.
       continue labelName skips to the next iteration of that specific loop.
       Use sparingly — only when you need to control an outer loop from inside
       a nested loop. Overuse makes code hard to read.

  Q4. What happens if you use continue inside a for loop vs while loop?
  ANS: for loop: after continue, the UPDATE expression (i++) still runs,
       then the condition is checked. No risk of infinite loop.
       while loop: after continue, execution jumps back to the condition check.
       If you put the update AFTER the continue, it will NEVER run → infinite loop!
       while (i < 10) { if (...) continue; i++; }  ← i never increments = INFINITE!
       Fix: increment BEFORE continue or use a for loop.
*/

// -------------------------------------------------------
//  MCQ — Loop Control
// -------------------------------------------------------
/*
  1. continue skips to:
     a) End of the loop   b) Next iteration   c) Breaks the loop   d) Start of switch
     ANSWER: b) Next iteration

  2. break inside a nested loop exits:
     a) All loops   b) The program   c) The innermost loop   d) The outermost loop
     ANSWER: c) The innermost loop

  3. To exit an OUTER loop from inside an inner loop, use:
     a) break break   b) return   c) Labeled break   d) double break
     ANSWER: c) Labeled break

  4. What is dangerous about using continue in a while loop?
     a) Nothing   b) It may cause infinite loop if update is after continue
     c) It exits the loop   d) It throws an error
     ANSWER: b) The update step may never execute if placed after continue

  5. What does: for (let i=0; i<5; i++) { if(i===3) break; console.log(i); } print?
     a) 0 1 2 3 4   b) 0 1 2   c) 0 1 2 4   d) 1 2 3
     ANSWER: b) 0 1 2 — breaks when i reaches 3
*/


// ============================================================
// SECTION 5: NESTED LOOPS
// ============================================================

console.log("\n============ SECTION 5: Nested Loops ============");

/*
  A loop inside another loop is a NESTED LOOP.
  For each iteration of the outer loop, the ENTIRE inner loop runs.
  Total iterations = outer_count × inner_count.

  Use for:
  - Multiplication tables
  - Matrix/2D array traversal
  - Generating combinations / pairs
  - Pattern printing
*/

// --- Basic nested loop pattern ---
console.log("--- Basic nested for: ---");
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    process.stdout.write(`(${i},${j}) `);
  }
  console.log();
}

// --- Multiplication table (3×3) ---
console.log("\n--- 3×3 Multiplication Table: ---");
for (let i = 1; i <= 3; i++) {
  let row = "";
  for (let j = 1; j <= 3; j++) {
    row += `${i * j}`.padStart(4);
  }
  console.log(row);
}

// --- 2D array traversal ---
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log("\n--- 2D Array Traversal: ---");
for (let row = 0; row < matrix.length; row++) {
  for (let col = 0; col < matrix[row].length; col++) {
    process.stdout.write(String(matrix[row][col]).padStart(3));
  }
  console.log();
}

// Access specific element: matrix[1][2] = 6
console.log("matrix[1][2] =", matrix[1][2]);   // 6

// --- Pattern printing ---
console.log("\n--- Right triangle pattern (5 rows): ---");
for (let i = 1; i <= 5; i++) {
  console.log("*".repeat(i));
}

console.log("\n--- Number pyramid: ---");
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += j + " ";
  }
  console.log(row.trim());
}

console.log("\n--- Inverted pyramid: ---");
for (let i = 5; i >= 1; i--) {
  console.log("*".repeat(i));
}

// --- Find all pairs that sum to a target ---
function pairsWithSum(arr, target) {
  let pairs = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {   // j starts at i+1 to avoid duplicates
      if (arr[i] + arr[j] === target) {
        pairs.push([arr[i], arr[j]]);
      }
    }
  }
  return pairs;
}
console.log("\n--- Pairs summing to 10: ---");
console.log(pairsWithSum([1, 2, 3, 7, 8, 9], 10));   // [[1,9],[2,8],[3,7]]

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Nested Loops
// -------------------------------------------------------
/*
  Q1. What is the time complexity of a nested loop?
  ANS: A single nested loop is typically O(n²) — for each of n outer iterations,
       the inner loop runs n times. Triple-nested loops are O(n³).
       This is important for performance: avoid unnecessary nesting for large data.
       Prefer hash maps or sets to reduce nested loop complexity where possible.

  Q2. How do you break out of all nested loops?
  ANS: Three approaches:
       1. Labeled break: outer: for(...) { for(...) { break outer; } }
       2. Put the loop in a function and use return.
       3. Use a flag variable and break both loops manually.

  Q3. How do you traverse a 2D array?
  ANS: Use nested loops where the outer loop iterates rows and inner iterates columns:
       for (let r = 0; r < matrix.length; r++) {
         for (let c = 0; c < matrix[r].length; c++) {
           // access: matrix[r][c]
         }
       }
*/


// ============================================================
// SECTION 6: INFINITE LOOPS — WHAT TO AVOID
// ============================================================

console.log("\n============ SECTION 6: Infinite Loops ============");

/*
  An INFINITE LOOP runs forever because the exit condition is NEVER met.
  It crashes Node.js / freezes the browser tab and wastes CPU.

  COMMON CAUSES:
  1. Forgetting to update the loop variable
  2. Wrong condition (always true)
  3. continue placed after the update in a while loop
  4. Off-by-one errors
  5. Circular references in logic

  HOW TO AVOID:
  - Always ensure the loop variable CHANGES toward the termination condition
  - Double-check the loop condition direction (< vs <=, > vs >=)
  - In while loops, make sure the update is BEFORE continue
  - Use a maximum iteration counter as a safety net
*/

// ❌ EXAMPLES OF INFINITE LOOPS (COMMENTED OUT — DO NOT RUN)
// while (true) { console.log("forever"); }            // always true
// for (let i = 0; i >= 0; i++) { }                    // i always >= 0
// let n3 = 5; while (n3 > 0) { console.log(n3); }    // n3 never changes
// let i = 0; while (i < 5) { if(i===3) continue; i++; }  // continue before i++

// ✅ Safety net pattern — max iteration guard:
function safeLoop(maxIterations = 1000) {
  let iterations = 0;
  let condition  = true;
  while (condition) {
    iterations++;
    if (iterations >= maxIterations) {
      console.log("Safety: max iterations reached, breaking out");
      break;   // safety net
    }
    // ... actual logic here ...
    if (iterations === 5) condition = false;  // normal exit
  }
  console.log(`Loop ran ${iterations} time(s)`);
}
safeLoop();   // Loop ran 5 time(s)

// ✅ Safe while loop — always update BEFORE continue:
console.log("\nSafe while with continue:");
let i2 = 0;
while (i2 < 8) {
  i2++;              // ← update BEFORE continue — safe!
  if (i2 % 2 === 0) continue;
  process.stdout.write(i2 + " ");
}
console.log();   // 1 3 5 7

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Infinite Loops
// -------------------------------------------------------
/*
  Q1. What causes an infinite loop?
  ANS: An infinite loop occurs when the loop condition is NEVER false.
       Common causes: forgetting to update the loop variable, wrong comparison
       direction (i++ when you need i--), or placing the update statement after
       a continue that always triggers before the update runs.

  Q2. How can you intentionally write a safe infinite loop?
  ANS: while (true) { ... if (exitCondition) break; }
       Commonly used in event loops, game loops, and server loops where you
       want to run forever until an exit signal is received.
       Always include a break condition to avoid true infinite loops.

  Q3. What happens when an infinite loop runs in Node.js?
  ANS: Node.js freezes — it becomes unresponsive because JavaScript is
       single-threaded. The infinite loop blocks the event loop, preventing
       any other code (including timers and I/O callbacks) from running.
       You need to kill the process (Ctrl+C or kill).
*/


// ============================================================
// SECTION 7: REAL-WORLD / PLAYWRIGHT SCENARIOS
// ============================================================

console.log("\n============ SECTION 7: Real-World Scenarios ============");

// ─────────────────────────────────
// SCENARIO 1: Form Validation with if/else
// Real-world: Validating login form fields
// ─────────────────────────────────
console.log("--- Scenario 1: Form Validation ---");

function validateLoginForm(username, password) {
  let errors = [];
  if (!username || username.trim() === "") {
    errors.push("Username is required");
  } else if (username.length < 3) {
    errors.push("Username must be at least 3 characters");
  }
  if (!password || password.trim() === "") {
    errors.push("Password is required");
  } else if (password.length < 8) {
    errors.push("Password must be at least 8 characters");
  } else if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  } else if (!/[0-9]/.test(password)) {
    errors.push("Password must contain at least one digit");
  }
  return errors.length === 0
    ? { valid: true, message: "Form is valid" }
    : { valid: false, errors };
}

console.log(validateLoginForm("", ""));
// { valid: false, errors: ['Username is required', 'Password is required'] }
console.log(validateLoginForm("Al", "hello"));
// { valid: false, errors: ['Username must be at least 3 chars', 'Password too short'] }
console.log(validateLoginForm("Animesh", "Playwright1"));
// { valid: true, message: 'Form is valid' }

// ─────────────────────────────────
// SCENARIO 2: Retry Logic with while Loop
// Real-world: Playwright test retry for flaky elements
// ─────────────────────────────────
console.log("\n--- Scenario 2: Retry Logic ---");

function simulateRetry(taskName, maxRetries = 3) {
  let attempt = 0;
  let success = false;
  while (attempt < maxRetries && !success) {
    attempt++;
    // Simulate: fails first 2 times, succeeds on 3rd
    success = attempt >= 3;
    console.log(`[${taskName}] Attempt ${attempt}: ${success ? "SUCCESS ✅" : "FAILED ❌ — retrying"}`);
  }
  if (!success) console.log(`[${taskName}] All ${maxRetries} attempts failed`);
  return success;
}
simulateRetry("Click Login Button");
// Attempt 1: FAILED
// Attempt 2: FAILED
// Attempt 3: SUCCESS ✅

/*
  In actual Playwright:
  let retries = 0;
  while (retries < 3) {
    try {
      await page.click("#login-btn");
      break;  // success — exit retry loop
    } catch {
      retries++;
      await page.waitForTimeout(1000);
    }
  }
*/

// ─────────────────────────────────
// SCENARIO 3: Test Report Summary using switch
// Real-world: Display test status with color codes
// ─────────────────────────────────
console.log("\n--- Scenario 3: Test Status Summary ---");

function getTestStatusLabel(status) {
  switch (status.toLowerCase()) {
    case "passed":   return "✅ PASSED";
    case "failed":   return "❌ FAILED";
    case "skipped":  return "⏭️  SKIPPED";
    case "pending":  return "🕐 PENDING";
    case "flaky":    return "⚠️  FLAKY";
    default:         return "❓ UNKNOWN";
  }
}

let testResults = [
  { name: "Login Test",    status: "passed"  },
  { name: "Checkout Test", status: "failed"  },
  { name: "Profile Test",  status: "skipped" },
  { name: "API Test",      status: "flaky"   }
];

let summary = { passed: 0, failed: 0, skipped: 0, flaky: 0, other: 0 };
for (let test of testResults) {
  console.log(`${getTestStatusLabel(test.status).padEnd(15)} — ${test.name}`);
  switch (test.status.toLowerCase()) {
    case "passed":  summary.passed++;  break;
    case "failed":  summary.failed++;  break;
    case "skipped": summary.skipped++; break;
    case "flaky":   summary.flaky++;   break;
    default:        summary.other++;
  }
}
console.log("\nSummary:", summary);

// ─────────────────────────────────
// SCENARIO 4: Data Processing — Loop through API response
// Real-world: Filter and transform test data
// ─────────────────────────────────
console.log("\n--- Scenario 4: Data Processing ---");

let apiUsers = [
  { id: 1, name: "Alice",   role: "admin",   active: true  },
  { id: 2, name: "Bob",     role: "user",    active: false },
  { id: 3, name: "Charlie", role: "user",    active: true  },
  { id: 4, name: "Diana",   role: "admin",   active: true  },
  { id: 5, name: "Eve",     role: "guest",   active: false }
];

// Using for...of with continue:
console.log("Active admins:");
for (let user of apiUsers) {
  if (!user.active) continue;          // skip inactive
  if (user.role !== "admin") continue; // skip non-admins
  console.log(`  ID ${user.id}: ${user.name}`);
}

// ─────────────────────────────────
// SCENARIO 5: Pagination logic
// Real-world: Playwright iterating through multiple pages
// ─────────────────────────────────
console.log("\n--- Scenario 5: Pagination Simulation ---");

function simulatePagination(totalItems, itemsPerPage) {
  let totalPages = Math.ceil(totalItems / itemsPerPage);
  let allData    = [];
  for (let page = 1; page <= totalPages; page++) {
    let start = (page - 1) * itemsPerPage + 1;
    let end   = Math.min(page * itemsPerPage, totalItems);
    console.log(`Page ${page}/${totalPages}: items ${start}–${end}`);
    // In real Playwright: await page.click(`[data-page="${page}"]`)
  }
  return totalPages;
}
simulatePagination(23, 5);
// Page 1/5: items 1-5
// Page 2/5: items 6-10
// ... etc.


// ============================================================
// SECTION 8: CODING CHALLENGES
// ============================================================

console.log("\n============ SECTION 8: Coding Challenges ============");

// ─────────────────────────────────────────────────────────
// CHALLENGE 1: FizzBuzz (Classic Interview Problem)
// Print 1-100. For multiples of 3 print "Fizz", multiples
// of 5 print "Buzz", both print "FizzBuzz", else the number.
// ─────────────────────────────────────────────────────────
console.log("--- Challenge 1: FizzBuzz (1–20) ---");
for (let i = 1; i <= 20; i++) {
  if (i % 15 === 0)       process.stdout.write("FizzBuzz ");
  else if (i % 3 === 0)   process.stdout.write("Fizz ");
  else if (i % 5 === 0)   process.stdout.write("Buzz ");
  else                     process.stdout.write(i + " ");
}
console.log();
// 1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz 16 17 Fizz 19 Buzz

// FizzBuzz as an array (alternative — common in interviews):
function fizzBuzzArray(n) {
  let result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0)     result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else                   result.push(i);
  }
  return result;
}
console.log(fizzBuzzArray(15));
// [1,2,'Fizz',4,'Buzz','Fizz',7,8,'Fizz','Buzz',11,'Fizz',13,14,'FizzBuzz']

// ─────────────────────────────────────────────────────────
// CHALLENGE 2: Multiplication Table
// Print full multiplication table (1-10)
// ─────────────────────────────────────────────────────────
console.log("\n--- Challenge 2: Multiplication Table (5×5) ---");
// Header row
process.stdout.write("  × ");
for (let j = 1; j <= 5; j++) process.stdout.write(String(j).padStart(4));
console.log("\n" + "─".repeat(24));
// Data rows
for (let i = 1; i <= 5; i++) {
  process.stdout.write(String(i).padStart(3) + " ");
  for (let j = 1; j <= 5; j++) {
    process.stdout.write(String(i * j).padStart(4));
  }
  console.log();
}

// ─────────────────────────────────────────────────────────
// CHALLENGE 3: Find All Prime Numbers up to N
// A prime is divisible ONLY by 1 and itself.
// Sieve of Eratosthenes — efficient approach
// ─────────────────────────────────────────────────────────
console.log("\n--- Challenge 3: Primes up to 50 ---");

// APPROACH 1: Naive (check each number) — O(n√n)
function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}
let naivePrimes = [];
for (let i = 2; i <= 50; i++) {
  if (isPrime(i)) naivePrimes.push(i);
}
console.log("Naive:", naivePrimes);

// APPROACH 2: Sieve of Eratosthenes — O(n log log n)
function sieveOfEratosthenes(max) {
  let sieve = new Array(max + 1).fill(true);
  sieve[0] = sieve[1] = false;
  for (let i = 2; i * i <= max; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= max; j += i) {
        sieve[j] = false;   // mark all multiples of i as not prime
      }
    }
  }
  return sieve.map((isPrime2, idx) => isPrime2 ? idx : null).filter(Boolean);
}
console.log("Sieve:", sieveOfEratosthenes(50));
// [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47]

// ─────────────────────────────────────────────────────────
// CHALLENGE 4: Reverse a Number using Loops
// Example: 12345 → 54321
// ─────────────────────────────────────────────────────────
function reverseNumber(num) {
  let isNegative = num < 0;
  let n = Math.abs(num);
  let reversed = 0;
  while (n > 0) {
    let lastDigit = n % 10;        // extract last digit
    reversed = reversed * 10 + lastDigit;  // append to reversed
    n = Math.floor(n / 10);       // remove last digit
  }
  return isNegative ? -reversed : reversed;
}
console.log("\n--- Challenge 4: Reverse Number ---");
console.log(reverseNumber(12345));    // 54321
console.log(reverseNumber(1000));     // 1
console.log(reverseNumber(-987));     // -789
console.log(reverseNumber(0));        // 0

// ─────────────────────────────────────────────────────────
// CHALLENGE 5: Check Armstrong Number
// A number is Armstrong if sum of (each digit ^ number of digits) = number
// Example: 153 → 1³+5³+3³ = 1+125+27 = 153 ✅
// ─────────────────────────────────────────────────────────
function isArmstrong(num) {
  let str     = String(num);
  let digits  = str.length;
  let sum     = 0;
  for (let char of str) {
    sum += Math.pow(Number(char), digits);
  }
  return sum === num;
}
console.log("\n--- Challenge 5: Armstrong Numbers ---");
console.log(isArmstrong(153));    // true  (1³+5³+3³ = 153)
console.log(isArmstrong(370));    // true  (3³+7³+0³ = 370)
console.log(isArmstrong(371));    // true
console.log(isArmstrong(9474));   // true  (9⁴+4⁴+7⁴+4⁴)
console.log(isArmstrong(100));    // false

// All Armstrong numbers up to 9999:
let armstrongs = [];
for (let i = 1; i <= 9999; i++) {
  if (isArmstrong(i)) armstrongs.push(i);
}
console.log("All Armstrong ≤ 9999:", armstrongs);

// ─────────────────────────────────────────────────────────
// CHALLENGE 6: Sum of Digits until Single Digit (Digital Root)
// Example: 9875 → 9+8+7+5=29 → 2+9=11 → 1+1=2
// ─────────────────────────────────────────────────────────
function digitalRoot(num) {
  while (num >= 10) {
    let sum = 0;
    while (num > 0) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }
    num = sum;
  }
  return num;
}
console.log("\n--- Challenge 6: Digital Root ---");
console.log(digitalRoot(9875));   // 2
console.log(digitalRoot(493));    // 7 (4+9+3=16 → 1+6=7)
console.log(digitalRoot(0));      // 0

// Math shortcut: digital root = 1 + (n - 1) % 9 for n > 0
const digitalRootFast = n => n === 0 ? 0 : 1 + (n - 1) % 9;
console.log(digitalRootFast(9875));  // 2 — same result instantly!

// ─────────────────────────────────────────────────────────
// CHALLENGE 7: Print Pattern — Diamond Shape
// ─────────────────────────────────────────────────────────
function printDiamond(n) {
  // Upper half (including middle)
  for (let i = 1; i <= n; i++) {
    let spaces = " ".repeat(n - i);
    let stars  = "*".repeat(2 * i - 1);
    console.log(spaces + stars);
  }
  // Lower half
  for (let i = n - 1; i >= 1; i--) {
    let spaces = " ".repeat(n - i);
    let stars  = "*".repeat(2 * i - 1);
    console.log(spaces + stars);
  }
}
console.log("\n--- Challenge 7: Diamond (n=4) ---");
printDiamond(4);

// ─────────────────────────────────────────────────────────
// CHALLENGE 8: Count Digits, Words, Vowels, Consonants in a sentence
// ─────────────────────────────────────────────────────────
function analyzeText(text) {
  let stats = { digits: 0, words: 0, vowels: 0, consonants: 0, spaces: 0, special: 0 };
  for (let char of text) {
    if (/\d/.test(char))          stats.digits++;
    else if (char === " ")         stats.spaces++;
    else if (/[aeiouAEIOU]/.test(char)) stats.vowels++;
    else if (/[a-zA-Z]/.test(char))    stats.consonants++;
    else                               stats.special++;
  }
  stats.words = text.trim().split(/\s+/).filter(w => w).length;
  return stats;
}
console.log("\n--- Challenge 8: Text Analysis ---");
console.log(analyzeText("Hello World! 123"));
// { digits:3, words:2, vowels:3, consonants:7, spaces:2, special:1 }

// ─────────────────────────────────────────────────────────
// CHALLENGE 9: Number Pattern — Pascal's Triangle
// ─────────────────────────────────────────────────────────
function pascalTriangle(rows) {
  let triangle = [];
  for (let i = 0; i < rows; i++) {
    let row = [1];
    if (triangle.length > 0) {
      let prev = triangle[triangle.length - 1];
      for (let j = 1; j < prev.length; j++) {
        row.push(prev[j - 1] + prev[j]);
      }
      row.push(1);
    }
    triangle.push(row);
  }
  return triangle;
}
console.log("\n--- Challenge 9: Pascal's Triangle (5 rows) ---");
let pascal = pascalTriangle(5);
for (let row of pascal) {
  console.log(row.join(" ").padStart(row.join(" ").length + (5 - pascal.indexOf(row)) * 1));
}
// [1]
// [1, 1]
// [1, 2, 1]
// [1, 3, 3, 1]
// [1, 4, 6, 4, 1]

// ─────────────────────────────────────────────────────────
// CHALLENGE 10: Find Missing Number in 1..N Array
// Given array of N-1 numbers from 1 to N (one missing), find it.
// Using loop approach (sum formula: N*(N+1)/2)
// ─────────────────────────────────────────────────────────
function findMissingNumber(arr, n) {
  let expectedSum = n * (n + 1) / 2;
  let actualSum   = 0;
  for (let num of arr) {
    actualSum += num;
  }
  return expectedSum - actualSum;
}
console.log("\n--- Challenge 10: Missing Number ---");
console.log(findMissingNumber([1, 2, 4, 5, 6], 6));     // 3
console.log(findMissingNumber([1, 3, 4, 5], 5));         // 2
console.log(findMissingNumber([2, 3, 4, 5, 6], 6));      // 1


// ============================================================
// SECTION 9: TOP 20 INTERVIEW QUESTIONS — Control Flow & Loops
// ============================================================

/*
  ============================================================
  TOP 20 INTERVIEW QUESTIONS WITH ANSWERS
  ============================================================

  Q1. What is the difference between for...in and for...of?
  ANS: for...in iterates over ENUMERABLE PROPERTY KEYS of an object (returns strings).
       for...of iterates over ITERABLE VALUES (array elements, string chars, etc.)
       for...in works on plain objects; for...of does NOT (plain objects aren't iterable).
       Use for...in for objects, for...of for arrays/strings.
       for...in on arrays is discouraged — it can pick up prototype properties.

  Q2. When does do...while execute compared to while?
  ANS: while checks the condition FIRST — if initially false, body never runs.
       do...while executes the body FIRST, then checks the condition.
       do...while ALWAYS runs at least once, regardless of the condition.
       Use do...while for menus, input validation, retry loops where you must act first.

  Q3. What is fall-through in switch and is it a bug or feature?
  ANS: Fall-through occurs when a case has no break — execution continues into
       the next case. It can be either:
       BUG: unintentional, causes multiple cases to run unexpectedly.
       FEATURE: intentional, when multiple cases share the same code block:
                case "sat": case "sun": return "Weekend";

  Q4. What are falsy values in JavaScript?
  ANS: Six values: false, 0, "" (empty string), null, undefined, NaN.
       Everything else is truthy, including "0", "false", [], {}, -1, Infinity.
       This matters greatly in if conditions: if ([]) is truthy even though
       the array is empty.

  Q5. What is the difference between break and continue?
  ANS: break exits the entire loop immediately.
       continue skips the REST of the current iteration and moves to the next.
       break: loop ends. continue: only THIS iteration ends, loop keeps going.

  Q6. What is an infinite loop? How do you avoid it?
  ANS: A loop whose condition is never false (or always evaluates to true).
       Causes: no update to loop variable, wrong comparison direction, continue
       placed before update in while loop.
       Avoid: ensure the loop variable moves toward termination, double-check
       conditions, add a safety counter if needed.

  Q7. Explain the three parts of a for loop.
  ANS: for (initialization; condition; update)
       initialization: runs ONCE before loop starts (let i = 0)
       condition: checked BEFORE each iteration — loop runs while true
       update: runs AFTER each iteration (i++)
       All three are optional: for (;;) is a valid infinite loop.

  Q8. What is the difference between while and for loop?
  ANS: Both loop based on a condition. for loop is best when you know the
       number of iterations and keeps init/condition/update together.
       while is best for condition-driven loops where count is unknown.
       A for loop can always be rewritten as while and vice versa.

  Q9. What is a labeled statement? Give a use case.
  ANS: A label (identifier + colon) before a loop allows break/continue to
       target that specific loop: outer: for (...) { for (...) { break outer; } }
       Use case: searching in a 2D matrix — once found, break out of BOTH loops
       without a flag variable.

  Q10. Can you use for...of with a Map or Set?
  ANS: Yes. Both Map and Set are iterable.
       for...of on a Set gives each unique value.
       for...of on a Map gives [key, value] pairs.
       Commonly destructured: for (let [key, val] of map) { }

  Q11. What does the switch statement use for comparison?
  ANS: Strict equality (===). switch("1") will NOT match case 1: (number).
       This is a common gotcha when switching on type-coerced values.

  Q12. How does for...of get both index and value from an array?
  ANS: Use Array.entries(): for (let [index, value] of arr.entries()) { }
       entries() returns an iterable of [index, element] pairs.

  Q13. What is the output of this loop?
       for (let i = 0; i < 3; i++) {
         setTimeout(() => console.log(i), 0);
       }
  ANS: 0, 1, 2 — because let is block-scoped, each iteration creates a new i.
       With var instead of let, it would print 3, 3, 3 because var is function-scoped
       and all callbacks share the SAME i which becomes 3 after the loop.

  Q14. Can you skip the initialization in a for loop?
  ANS: Yes, all parts are optional:
       let i = 0; for (; i < 5; i++) {}  — init is outside
       for (let i = 0; ; i++) {}         — no condition (infinite unless break)
       for (let i = 0; i < 5; ) { i++; } — update is inside

  Q15. What is the difference between Object.keys() and for...in?
  ANS: Object.keys() returns an ARRAY of the object's OWN enumerable property names.
       for...in iterates ALL enumerable properties including inherited ones.
       Object.keys() is safer and more predictable. Use it with for...of:
       for (let key of Object.keys(obj)) { }

  Q16. Write FizzBuzz in one line.
  ANS: Array.from({length:100},(_,i)=>i+1).map(n=>n%15===0?"FizzBuzz":n%3===0?"Fizz":n%5===0?"Buzz":n)

  Q17. Why might continue inside a while loop cause an infinite loop?
  ANS: If the UPDATE (i++) is placed AFTER the continue, and continue always
       triggers before reaching the update, the loop variable never changes:
       while (i < 5) { if (i % 2 === 0) continue; i++; }
       When i=0 (even), continue triggers and i++ never runs — infinite loop!
       Fix: update BEFORE continue, or use a for loop.

  Q18. What is a nested loop? What is its time complexity?
  ANS: A loop inside another loop. For each of n outer iterations, the inner
       loop runs m times → total n×m iterations → O(n²) for equal sizes.
       Triple nested: O(n³). Common in matrix operations, bubble sort, searching pairs.

  Q19. How is switch different from a series of if...else if?
  ANS: Both branch based on a value. switch is cleaner/faster for many equality
       checks on ONE variable. switch uses ===.
       if/else is more powerful — handles ranges, multiple variables, complex logic.
       switch supports fall-through (multiple cases → same block).

  Q20. What happens to `let` variables in for loop iterations?
  ANS: With let, each iteration of the for loop creates a NEW BINDING of the
       variable — they are independent. This is important for closures in loops.
       With var, all iterations share the SAME variable — closures capture the
       final value (common bug with setTimeout in loops).
*/


// ============================================================
// SECTION 10: ONE-WORD / SHORT ANSWER Q&A — MASTER LIST
// ============================================================

/*
  ==================== if/else ====================
  Q: 6 falsy values in JS?                         A: false,0,"",null,undefined,NaN
  Q: Is [] truthy?                                  A: Yes (truthy)
  Q: Is {} truthy?                                  A: Yes (truthy)
  Q: Is "0" truthy?                                 A: Yes (non-empty string)
  Q: if/else — statement or expression?             A: Statement
  Q: Ternary — statement or expression?             A: Expression
  Q: How many if/else branches execute?             A: Exactly one

  ==================== switch ====================
  Q: switch comparison operator?                    A: === (strict equality)
  Q: Keyword to prevent fall-through?               A: break
  Q: Fall-through means?                            A: Executing next case without check
  Q: switch catch-all keyword?                      A: default
  Q: Can switch check ranges (>, <)?                A: No (use if/else)
  Q: switch("1") matches case 1:?                   A: No (different types)

  ==================== Loops ====================
  Q: Loop for known iterations?                     A: for
  Q: Loop for unknown iterations?                   A: while
  Q: Loop that runs body at least once?             A: do...while
  Q: Loop for object keys?                          A: for...in
  Q: Loop for array/iterable values?                A: for...of
  Q: Are plain objects iterable?                    A: No
  Q: for...in on arrays — good practice?            A: No (use for...of)
  Q: Get index + value in for...of?                 A: arr.entries()
  Q: for...of on a Map gives?                       A: [key, value] pairs
  Q: Three parts of for loop?                       A: init, condition, update
  Q: Which part of for runs only once?              A: Initialization

  ==================== Control ====================
  Q: Keyword to exit a loop?                        A: break
  Q: Keyword to skip to next iteration?             A: continue
  Q: break exits how many loops?                    A: One (innermost)
  Q: To exit outer loop from inner?                 A: Labeled break
  Q: continue in while — common danger?             A: Infinite loop (update after continue)
  Q: What is a labeled statement?                   A: identifier: loop (for break/continue)

  ==================== Patterns ====================
  Q: FizzBuzz condition for both 3 and 5?           A: n % 15 === 0
  Q: Algorithm for all primes up to N?              A: Sieve of Eratosthenes
  Q: Digit extraction of a number?                  A: n % 10 (last digit), n/10 (remove)
  Q: Complexity of one nested loop (n×n)?           A: O(n²)
  Q: var in for loop closures issue?                A: All share same variable reference
  Q: let in for loop creates?                       A: New binding per iteration
*/


// ============================================================
// SECTION 11: QUICK REVISION MCQ — 25 Questions
// ============================================================

/*
  [QUICK REVISION — Answer before moving to Day 6]

   1. What is the output?
      for (let i = 0; i < 3; i++) { console.log(i); }
      a) 0 1 2   b) 1 2 3   c) 0 1 2 3   d) Error
      ANS: a) 0 1 2

   2. What is the output?
      let i = 5;
      do { console.log(i); i++; } while (i < 3);
      a) Nothing   b) 5   c) 5 6 7...   d) Error
      ANS: b) 5 — body runs once, condition is immediately false

   3. for...in on an array:
      a) Is the recommended way   b) Can iterate prototype properties (bad)
      c) Only iterates values     d) Is the same as for...of
      ANS: b) Can iterate prototype properties — avoid for arrays

   4. What does break do inside a nested loop?
      a) Exits all loops   b) Exits the program
      c) Exits the innermost loop only   d) Throws an error
      ANS: c) Exits the innermost loop only

   5. Which loop is BEST when you don't know the number of iterations?
      a) for   b) for...of   c) while   d) for...in
      ANS: c) while

   6. What is the output?
      switch(1) { case "1": console.log("A"); break; case 1: console.log("B"); break; }
      a) A   b) B   c) A and B   d) nothing
      ANS: b) B — switch uses === so 1 (number) matches case 1:

   7. continue in a for loop goes to:
      a) After the loop   b) The update expression (i++)   c) The start of loop body
      d) Exits the loop
      ANS: b) The update expression runs, then condition is checked

   8. What is the output?
      for (let i = 0; i < 5; i++) { if (i === 3) continue; process.stdout.write(i+" "); }
      a) 0 1 2 3 4   b) 0 1 2 4   c) 0 1 2   d) 3 4
      ANS: b) 0 1 2 4 — 3 is skipped by continue

   9. What is fall-through in switch?
      a) Default case runs    b) Execution continues to next case without break
      c) The switch restarts  d) An error is thrown
      ANS: b) Execution continues to next case without checking its value

  10. for...of does NOT work on:
      a) Arrays   b) Strings   c) Plain objects   d) Sets
      ANS: c) Plain objects — they are not iterable

  11. Which loop guarantees execution of the body at least once?
      a) for   b) while   c) for...of   d) do...while
      ANS: d) do...while

  12. What is an infinite loop?
      a) A loop that runs 1000 times
      b) A loop whose exit condition is never met
      c) A loop with no break
      d) A loop inside another loop
      ANS: b) A loop whose exit condition is never met

  13. How do you iterate over Object.keys() with for...of?
      a) for (let k of obj)              b) for (let k of Object.keys(obj))
      c) for (let k in Object.keys(obj)) d) for (let k of obj.keys())
      ANS: b) for (let k of Object.keys(obj))

  14. What is the output?
      let x = 1;
      switch (x) { case 1: console.log("one"); case 2: console.log("two"); break; }
      a) one   b) two   c) one two   d) Error
      ANS: c) one two — missing break on case 1 causes fall-through

  15. In a for...of loop over an array, how do you get the index?
      a) arr.indexOf()      b) for (let i in arr)
      c) arr.entries()      d) arr.keys()
      ANS: c) arr.entries() — use: for (let [i, v] of arr.entries())

  16. What does this print?
      for (let i = 3; i > 0; i--) { process.stdout.write(i + " "); }
      a) 1 2 3   b) 3 2 1   c) 0 1 2   d) 3 2 1 0
      ANS: b) 3 2 1

  17. Which is safer for checking an object's own properties in for...in?
      a) typeof check   b) hasOwnProperty()   c) delete   d) in operator
      ANS: b) hasOwnProperty() — filters out inherited prototype properties

  18. The Sieve of Eratosthenes is used for:
      a) Sorting numbers   b) Finding prime numbers
      c) Reversing arrays  d) Generating random numbers
      ANS: b) Finding all primes up to a given limit efficiently

  19. What happens: for (let i=0; i<3; i++) { let i=10; console.log(i); }
      a) 10 10 10   b) 0 1 2   c) SyntaxError   d) Infinite loop
      ANS: c) SyntaxError — cannot redeclare block-scoped 'i' in same scope

  20. What is the complexity of a double nested loop iterating n×n elements?
      a) O(n)   b) O(n log n)   c) O(n²)   d) O(2n)
      ANS: c) O(n²)

  21. What is the output?
      let sum = 0;
      for (let i = 1; i <= 5; i++) { sum += i; }
      console.log(sum);
      a) 10   b) 15   c) 5   d) 6
      ANS: b) 15 — 1+2+3+4+5 = 15

  22. for...of on a string gives:
      a) Character codes   b) Indices   c) Individual characters   d) Words
      ANS: c) Individual characters

  23. A labeled break (outer: break outer) exits:
      a) The entire program       b) Only the inner loop
      c) The labeled outer loop   d) All loops
      ANS: c) The specific labeled loop

  24. What does switch use that makes it different from if/else chains?
      a) Loose equality (==)   b) Strict equality (===)
      c) typeof check          d) Object.is()
      ANS: b) Strict equality (===)

  25. What is the output?
      let n = 0;
      while (n < 3) { n += 2; }
      console.log(n);
      a) 2   b) 3   c) 4   d) Infinite loop
      ANS: c) 4 — n goes 0 → 2 → 4 (4 < 3 is false, exits)
*/


// ============================================================
// SECTION 12: PRACTICE EXERCISES WITH SOLUTIONS
// ============================================================

// ─────────────────────────────────────────────────────────
// EXERCISE 1: Traffic Light using switch
// Input: "red", "yellow", "green" → Output: action
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 1: Traffic Light ---");
function trafficLight(color) {
  switch (color.toLowerCase()) {
    case "red":    return "STOP — do not proceed";
    case "yellow": return "CAUTION — prepare to stop or go";
    case "green":  return "GO — proceed safely";
    default:       return "UNKNOWN signal — use judgment";
  }
}
console.log(trafficLight("red"));     // STOP
console.log(trafficLight("Green"));   // GO
console.log(trafficLight("blue"));    // UNKNOWN

// ─────────────────────────────────────────────────────────
// EXERCISE 2: Number Classification using if/else
// Classify a number: zero, positive, negative,
// also: even/odd, single/double/triple digit
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 2: Number Classifier ---");
function classifyNumber(n) {
  let parts = [];
  if (n === 0)      parts.push("zero");
  else if (n > 0)   parts.push("positive");
  else              parts.push("negative");

  if (n !== 0) {
    parts.push(Math.abs(n) % 2 === 0 ? "even" : "odd");
    let digits = String(Math.abs(n)).length;
    if (digits === 1) parts.push("single-digit");
    else if (digits === 2) parts.push("two-digit");
    else if (digits === 3) parts.push("three-digit");
    else parts.push(`${digits}-digit`);
  }
  return parts.join(", ");
}
console.log(classifyNumber(0));     // zero
console.log(classifyNumber(42));    // positive, even, two-digit
console.log(classifyNumber(-7));    // negative, odd, single-digit
console.log(classifyNumber(1000));  // positive, even, four-digit

// ─────────────────────────────────────────────────────────
// EXERCISE 3: Sum of All Multiples of 3 or 5 below N
// (Project Euler Problem 1)
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 3: Sum of Multiples ---");
function sumMultiples(n) {
  let sum = 0;
  for (let i = 1; i < n; i++) {
    if (i % 3 === 0 || i % 5 === 0) sum += i;
  }
  return sum;
}
console.log(sumMultiples(10));    // 23 (3+5+6+9)
console.log(sumMultiples(1000));  // 233168

// ─────────────────────────────────────────────────────────
// EXERCISE 4: Build a Simple Grade Report
// Given an array of {name, score} objects, classify and
// print a formatted report using loops and if/else
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 4: Grade Report ---");
let students = [
  { name: "Alice",   score: 92 },
  { name: "Bob",     score: 67 },
  { name: "Charlie", score: 45 },
  { name: "Diana",   score: 81 },
  { name: "Ethan",   score: 55 }
];

function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

let passed = 0, failed = 0;
console.log("Name       Score  Grade  Result");
console.log("─".repeat(35));
for (let { name, score } of students) {
  let grade  = getGrade(score);
  let result = score >= 60 ? "PASS" : "FAIL";
  if (score >= 60) passed++; else failed++;
  console.log(`${name.padEnd(10)} ${String(score).padStart(5)}  ${grade.padStart(5)}  ${result}`);
}
console.log("─".repeat(35));
console.log(`Passed: ${passed}  |  Failed: ${failed}`);

// ─────────────────────────────────────────────────────────
// EXERCISE 5: Collatz Conjecture
// Start with any positive integer n.
// If n is even, divide by 2. If odd, multiply by 3 and add 1.
// Repeat until n reaches 1.
// Count the steps.
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 5: Collatz Conjecture ---");
function collatz(n) {
  let steps = 0;
  let sequence = [n];
  while (n !== 1) {
    n = n % 2 === 0 ? n / 2 : 3 * n + 1;
    sequence.push(n);
    steps++;
  }
  return { steps, sequence };
}
let c27 = collatz(27);
console.log(`Collatz(27): ${c27.steps} steps`);   // 111 steps
console.log(`Collatz(6): ${collatz(6).steps} steps`);   // 8 steps
console.log(`Collatz(6) seq:`, collatz(6).sequence);
// [6, 3, 10, 5, 16, 8, 4, 2, 1]


// ============================================================
// END OF DAY 5
// ============================================================
/*
  ✅ DAY 5 COMPLETE — Control Flow: Conditionals & Loops

  KEY TAKEAWAYS:
  ─────────────
  1.  if/else evaluates truthy/falsy — [], {}, "0" are ALL truthy!
  2.  Only ONE branch executes in if/else if/else.
  3.  switch uses === (strict equality) — no type coercion!
  4.  Always add break in switch unless fall-through is intentional.
  5.  for loop — best for known iterations (init; condition; update).
  6.  while loop — best for unknown iterations (condition-driven).
  7.  do...while — ALWAYS runs at least once (checks condition AFTER body).
  8.  for...in — iterates object KEYS (not for arrays!).
  9.  for...of — iterates ITERABLE values (arrays, strings, Maps, Sets).
  10. break exits the innermost loop; labeled break exits the outer.
  11. continue skips current iteration; loop keeps going.
  12. continue before update in while = potential infinite loop!
  13. Nested loops = O(n²) complexity — be mindful for large data.
  14. var in for loop closures → all share one variable (use let!).
  15. let in for loop → new binding per iteration (closure-safe).

  NEXT: Day 6 — Arrays & Array Methods
*/
