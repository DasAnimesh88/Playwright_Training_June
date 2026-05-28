// ============================================================
//  DAY 4 - Numbers, Math & Date
//  JavaScript + Playwright Training
//  [ Complete Beginner to Interview-Ready ]
// ============================================================
// HOW TO USE THIS FILE:
//   - Read each section carefully (explanations are in comments)
//   - Run examples: node "Numbers_Math_and_Date.js"
//   - Answer MCQs, one-word Q&A, and Interview Questions
//   - Complete all coding challenges at the bottom
// ============================================================


// ============================================================
// SECTION 1: NUMBER BASICS
// ============================================================

/*
  JavaScript has only ONE number type: Number
  (Unlike Java which has int, long, float, double, etc.)

  Internally, JS numbers use IEEE 754 double-precision floating-point format
  (64-bit). This means ALL numbers — integers and decimals — are stored the
  same way.

  SPECIAL NUMBER VALUES:
  ┌─────────────────────────────┬────────────────────────────────────────────┐
  │  Value                      │  Meaning                                   │
  ├─────────────────────────────┼────────────────────────────────────────────┤
  │ Infinity                    │ Positive infinity (1 / 0)                  │
  │ -Infinity                   │ Negative infinity (-1 / 0)                 │
  │ NaN                         │ Not a Number ("abc" * 2)                   │
  │ Number.MAX_VALUE            │ ~1.79 × 10^308 (largest number)            │
  │ Number.MIN_VALUE            │ ~5 × 10^-324  (smallest positive number)   │
  │ Number.MAX_SAFE_INTEGER     │ 2^53 - 1 = 9007199254740991                │
  │ Number.MIN_SAFE_INTEGER     │ -(2^53 - 1) = -9007199254740991            │
  │ Number.POSITIVE_INFINITY    │ Same as Infinity                           │
  │ Number.NEGATIVE_INFINITY    │ Same as -Infinity                          │
  │ Number.EPSILON              │ ~2.22 × 10^-16 (smallest precision)        │
  │ Number.NaN                  │ Same as NaN                                │
  └─────────────────────────────┴────────────────────────────────────────────┘
*/

console.log("============ SECTION 1: Number Basics ============");

// --- Integer and Float ---
let integer = 42;
let float   = 3.14;
let negative = -99;
console.log(integer, float, negative);  // 42 3.14 -99
console.log(typeof integer);             // "number" — same type for all!
console.log(typeof float);               // "number"

// --- Scientific (Exponential) Notation ---
let billion    = 1e9;          // 1,000,000,000
let micro      = 1e-6;         // 0.000001
let largePrice = 2.5e4;        // 25000
console.log(billion);          // 1000000000
console.log(micro);            // 0.000001
console.log(largePrice);       // 25000

// --- NaN (Not a Number) ---
/*
  NaN is the result of an invalid mathematical operation.
  It is of type "number" — a famous JS quirk!
  NaN is the ONLY value in JS that is NOT equal to itself.
*/
console.log("\n--- NaN ---");
console.log("abc" * 2);           // NaN
console.log(0 / 0);               // NaN
console.log(parseInt("hello"));   // NaN
console.log(Math.sqrt(-1));       // NaN — no real square root of negative
console.log(typeof NaN);          // "number" ← quirk!
console.log(NaN === NaN);         // false ← NaN ≠ itself!
console.log(NaN == NaN);          // false

// Correct way to check NaN:
console.log(isNaN(NaN));           // true  (but has coercion issues — see Section 2)
console.log(Number.isNaN(NaN));    // true  ← PREFERRED (no coercion)
console.log(Number.isNaN("NaN"));  // false ← string, not NaN

// --- Infinity ---
/*
  Infinity is produced by dividing a positive number by zero,
  or by numbers exceeding Number.MAX_VALUE.
  -Infinity from dividing negative by zero.
*/
console.log("\n--- Infinity ---");
console.log(1 / 0);               // Infinity
console.log(-1 / 0);              // -Infinity
console.log(Infinity + 1);        // Infinity
console.log(Infinity - Infinity); // NaN
console.log(typeof Infinity);     // "number"
console.log(isFinite(Infinity));   // false
console.log(isFinite(42));         // true

// --- Safe Integer Range ---
console.log("\n--- Safe Integer Range ---");
console.log(Number.MAX_SAFE_INTEGER);          // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER);          // -9007199254740991
console.log(Number.MAX_SAFE_INTEGER + 1);      // 9007199254740992 — still ok
console.log(Number.MAX_SAFE_INTEGER + 2);      // 9007199254740992 — WRONG! loses precision
console.log(Number.isSafeInteger(9007199254740991));  // true
console.log(Number.isSafeInteger(9007199254740992));  // false (exceeds safe range)

// For large integers, use BigInt:
let bigSafe = 9007199254740991n + 1n;
console.log(bigSafe);   // 9007199254740992n ← correct!

// --- Floating Point Precision Problem ---
/*
  The most famous "gotcha" in JavaScript (and most languages using IEEE 754):
  Floating-point arithmetic is NOT always exact.
*/
console.log("\n--- Floating Point Precision ---");
console.log(0.1 + 0.2);                     // 0.30000000000000004 ← NOT 0.3!
console.log(0.1 + 0.2 === 0.3);             // false ← DANGEROUS!

// Solutions:
// 1. Use toFixed() and compare strings
console.log((0.1 + 0.2).toFixed(1) === "0.3");          // true

// 2. Use Number.EPSILON for comparison
function almostEqual(a, b, epsilon = Number.EPSILON) {
  return Math.abs(a - b) < epsilon;
}
console.log(almostEqual(0.1 + 0.2, 0.3));               // true

// 3. Multiply to integer, compute, then divide (best for money)
let price1 = 0.1, price2 = 0.2;
let total = (Math.round(price1 * 100) + Math.round(price2 * 100)) / 100;
console.log(total);   // 0.3 ← correct!

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Number Basics
// -------------------------------------------------------
/*
  Q1. Why does 0.1 + 0.2 !== 0.3 in JavaScript?
  ANS: JavaScript uses IEEE 754 double-precision floating-point format, which
       represents numbers in binary. 0.1 and 0.2 cannot be represented exactly
       in binary, leading to tiny rounding errors. The result is
       0.30000000000000004 instead of 0.3.
       Fix: use toFixed() for display, or multiply to integers for calculation.

  Q2. What is NaN and what is its type?
  ANS: NaN stands for "Not a Number". It is produced by invalid math operations
       like 0/0, "abc"*2, or Math.sqrt(-1). Its typeof is "number" — a historic
       quirk. NaN is the only value not equal to itself (NaN !== NaN).
       Always use Number.isNaN() to check for it.

  Q3. What is Number.MAX_SAFE_INTEGER?
  ANS: 9007199254740991 (2^53 - 1). JavaScript can only safely represent
       integers up to this value. Beyond this, integer arithmetic loses
       precision. Use BigInt for larger values.

  Q4. What is the difference between isNaN() and Number.isNaN()?
  ANS: isNaN() (global) first coerces the argument to a number, then checks.
       isNaN("hello") → true (because Number("hello") = NaN)
       Number.isNaN() does NOT coerce — it only returns true if the value
       is actually NaN. Number.isNaN("hello") → false.
       Prefer Number.isNaN() to avoid false positives.

  Q5. What produces Infinity in JavaScript?
  ANS: Dividing a non-zero number by 0: 1/0 → Infinity, -1/0 → -Infinity.
       Also: numbers exceeding Number.MAX_VALUE.
       Infinity is a valid number value (typeof Infinity === "number").
*/

// -------------------------------------------------------
//  MCQ — Number Basics
// -------------------------------------------------------
/*
  1. typeof NaN returns:
     a) "NaN"   b) "undefined"   c) "string"   d) "number"
     ANSWER: d) "number"

  2. What is the result of 1 / 0 in JavaScript?
     a) 0   b) Error   c) NaN   d) Infinity
     ANSWER: d) Infinity

  3. NaN === NaN returns:
     a) true   b) false   c) NaN   d) undefined
     ANSWER: b) false — NaN is not equal to itself

  4. 0.1 + 0.2 === 0.3 returns:
     a) true   b) false   c) NaN   d) undefined
     ANSWER: b) false — floating-point precision issue

  5. Number.MAX_SAFE_INTEGER is:
     a) 2^31 - 1   b) 2^53 - 1   c) 2^63 - 1   d) Infinity
     ANSWER: b) 2^53 - 1 = 9007199254740991

  6. Which is the CORRECT way to check for NaN?
     a) value === NaN              b) value == NaN
     c) Number.isNaN(value)        d) value.isNaN()
     ANSWER: c) Number.isNaN(value)

  7. What does Infinity - Infinity equal?
     a) 0   b) Infinity   c) NaN   d) -Infinity
     ANSWER: c) NaN
*/

// -------------------------------------------------------
//  ONE-WORD / ONE-LINE Q&A — Number Basics
// -------------------------------------------------------
/*
  Q: What is the type of NaN?              A: "number"
  Q: What is 1/0 in JS?                   A: Infinity
  Q: What is -1/0 in JS?                  A: -Infinity
  Q: Is NaN equal to NaN?                 A: No (false)
  Q: 0.1 + 0.2 === 0.3?                   A: false
  Q: Method to check NaN without coercion? A: Number.isNaN()
  Q: Max safe integer value?              A: 9007199254740991
  Q: Number type for very large integers? A: BigInt
  Q: IEEE 754 decimal precision issue?    A: Floating point
  Q: typeof Infinity?                     A: "number"
*/


// ============================================================
// SECTION 2: NUMBER METHODS
// ============================================================

console.log("\n============ SECTION 2: Number Methods ============");

/*
  Number methods fall into two categories:
  1. Instance methods — called on a number value: (42).toFixed(2)
  2. Static methods  — called on Number object:   Number.isNaN(value)
*/

// ─────────────────────────────────
// 2A. toFixed(digits)
// ─────────────────────────────────
/*
  Returns a STRING with the number formatted to 'digits' decimal places.
  Rounds the result (uses banker's rounding in some edge cases).
  VERY IMPORTANT for displaying prices, percentages, measurements.
*/
console.log("--- 2A: toFixed ---");

let price = 19.9987;
console.log(price.toFixed(0));   // "20"  — rounded, no decimals
console.log(price.toFixed(1));   // "20.0"
console.log(price.toFixed(2));   // "20.00"
console.log(price.toFixed(4));   // "19.9987"
console.log(typeof price.toFixed(2));  // "string" ← always returns a string!

// Practical: Format currency
let cart = 99.5;
let tax   = cart * 0.18;
let total2 = cart + tax;
console.log(`Cart: ₹${cart.toFixed(2)}`);    // Cart: ₹99.50
console.log(`Tax:  ₹${tax.toFixed(2)}`);     // Tax:  ₹17.91
console.log(`Total: ₹${total2.toFixed(2)}`); // Total: ₹117.41

// toFixed rounding:
console.log((1.005).toFixed(2));  // "1.00" ← NOT "1.01"! (floating point!)
console.log((1.255).toFixed(2));  // "1.25" or "1.26" (varies by engine)

// ─────────────────────────────────
// 2B. toPrecision(digits)
// ─────────────────────────────────
/*
  Returns a STRING with the number formatted to 'digits' SIGNIFICANT DIGITS total
  (not decimal places). Used in scientific/engineering contexts.
*/
console.log("\n--- 2B: toPrecision ---");

let num = 123.456;
console.log(num.toPrecision(1));   // "1e+2"     — 1 significant digit
console.log(num.toPrecision(3));   // "123"      — 3 significant digits
console.log(num.toPrecision(5));   // "123.46"   — 5 significant digits
console.log(num.toPrecision(7));   // "123.4560" — 7 significant digits

let small = 0.00045678;
console.log(small.toPrecision(2)); // "0.00046"  — 2 significant digits
console.log(small.toPrecision(4)); // "0.0004568"

// ─────────────────────────────────
// 2C. toString(radix)
// ─────────────────────────────────
/*
  Converts a number to a string in a given base (radix: 2 to 36).
  Default base is 10 (decimal).

  Common radixes:
  2  → Binary   (0-1)
  8  → Octal    (0-7)
  10 → Decimal  (0-9)  — default
  16 → Hex      (0-9, a-f)
*/
console.log("\n--- 2C: toString(radix) ---");

let n = 255;
console.log(n.toString());      // "255"   — decimal (default)
console.log(n.toString(2));     // "11111111" — binary
console.log(n.toString(8));     // "377"   — octal
console.log(n.toString(16));    // "ff"    — hexadecimal

let colorHex = 16711680;  // red in decimal
console.log("#" + colorHex.toString(16));  // "#ff0000" — CSS color

// Parse in different bases with parseInt:
console.log(parseInt("ff", 16));    // 255 — hex string → decimal
console.log(parseInt("11111111", 2)); // 255 — binary string → decimal
console.log(parseInt("377", 8));    // 255 — octal string → decimal

// ─────────────────────────────────
// 2D. Number() conversion
// ─────────────────────────────────
/*
  Explicitly converts a value to a number.
  If conversion fails, returns NaN.

  Number()  vs  parseInt()  vs  parseFloat():
  ┌─────────────┬──────────────────────────────────────────────────────┐
  │  Function   │  Behavior                                            │
  ├─────────────┼──────────────────────────────────────────────────────┤
  │ Number()    │ Converts the WHOLE value — fails if any non-numeric  │
  │             │ chars exist. Fastest/strictest.                      │
  │ parseInt()  │ Parses LEFT-TO-RIGHT, stops at first non-digit.      │
  │             │ Returns integer only (truncates decimal).            │
  │ parseFloat()│ Same as parseInt but keeps decimal part.             │
  └─────────────┴──────────────────────────────────────────────────────┘
*/
console.log("\n--- 2D: Number Conversion ---");

// Number()
console.log(Number("42"));          // 42
console.log(Number("3.14"));        // 3.14
console.log(Number(""));            // 0  ← empty string → 0
console.log(Number("  42  "));      // 42 ← whitespace is trimmed
console.log(Number("42px"));        // NaN ← non-numeric chars present
console.log(Number(true));          // 1
console.log(Number(false));         // 0
console.log(Number(null));          // 0
console.log(Number(undefined));     // NaN
console.log(Number([]));            // 0  ← empty array → 0
console.log(Number([5]));           // 5  ← single-element array
console.log(Number([1,2]));         // NaN ← multiple elements

// Unary + operator (shorthand for Number()):
console.log(+"42");                 // 42
console.log(+true);                 // 1
console.log(+"");                   // 0

// parseInt()
console.log(parseInt("42"));        // 42
console.log(parseInt("42.9"));      // 42   ← integer only, ignores decimal
console.log(parseInt("42px"));      // 42   ← stops at 'p', keeps 42
console.log(parseInt("px42"));      // NaN  ← starts with non-digit
console.log(parseInt("0xFF", 16));  // 255  ← hex parsing
console.log(parseInt("111", 2));    // 7    ← binary parsing
console.log(parseInt("  42  "));    // 42   ← whitespace trimmed

// parseFloat()
console.log(parseFloat("3.14"));    // 3.14
console.log(parseFloat("3.14abc")); // 3.14 ← stops at 'a'
console.log(parseFloat("abc3.14")); // NaN
console.log(parseFloat("3.14.15")); // 3.14 ← stops at second '.'

// ─────────────────────────────────
// 2E. isNaN(), isFinite(), isInteger(), isSafeInteger()
// ─────────────────────────────────
console.log("\n--- 2E: Number Check Methods ---");

// isNaN() vs Number.isNaN()
console.log(isNaN(NaN));           // true
console.log(isNaN("hello"));       // true  ← COERCES first! "hello" → NaN
console.log(isNaN("123"));         // false ← "123" coerces to 123, not NaN
console.log(Number.isNaN(NaN));    // true
console.log(Number.isNaN("hello")); // false ← no coercion, "hello" is not NaN
console.log(Number.isNaN("NaN"));  // false ← string "NaN", not the NaN value

// isFinite() vs Number.isFinite()
console.log(isFinite(42));         // true
console.log(isFinite(Infinity));   // false
console.log(isFinite(NaN));        // false
console.log(isFinite("42"));       // true  ← global isFinite coerces
console.log(Number.isFinite("42")); // false ← strict, no coercion

// Number.isInteger()
console.log(Number.isInteger(42));     // true
console.log(Number.isInteger(42.0));   // true  ← 42.0 === 42 in JS
console.log(Number.isInteger(42.5));   // false
console.log(Number.isInteger("42"));   // false ← not a number type

// Number.isSafeInteger()
console.log(Number.isSafeInteger(9007199254740991));   // true  — MAX_SAFE_INTEGER
console.log(Number.isSafeInteger(9007199254740992));   // false — beyond safe range
console.log(Number.isSafeInteger(3.14));               // false — not integer

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Number Methods
// -------------------------------------------------------
/*
  Q1. What is the difference between toFixed() and toPrecision()?
  ANS: toFixed(n) formats to n DECIMAL PLACES — controls what comes after '.'.
       toPrecision(n) formats to n SIGNIFICANT DIGITS total — controls overall
       number of meaningful digits.
       Both return strings.
       Example: (123.456).toFixed(2) → "123.46" (2 decimal places)
                (123.456).toPrecision(5) → "123.46" (5 significant digits)

  Q2. What is the difference between parseInt() and Number()?
  ANS: Number() converts the entire value — any non-numeric character (except
       leading/trailing whitespace) causes NaN: Number("42px") → NaN.
       parseInt() parses left-to-right, stopping at the first non-digit:
       parseInt("42px") → 42.
       parseInt() also accepts a radix: parseInt("ff", 16) → 255.

  Q3. Why should you prefer Number.isNaN() over isNaN()?
  ANS: The global isNaN() first coerces its argument to a number.
       isNaN("hello") → true (because Number("hello") = NaN).
       This can give false positives. Number.isNaN() is strict — it only
       returns true if the value IS actually NaN (type number, value NaN).
       Number.isNaN("hello") → false.

  Q4. Does toFixed() always round correctly?
  ANS: Not always. (1.005).toFixed(2) may return "1.00" instead of "1.01"
       due to the underlying floating-point representation of 1.005.
       For financial calculations, multiply to integers first, calculate,
       then divide. Or use a library like Decimal.js.

  Q5. What does Number("") return?
  ANS: 0. Empty string coerces to 0 in numeric context.
       Also: Number(null) → 0, Number(false) → 0, Number(true) → 1,
       Number(undefined) → NaN, Number("abc") → NaN.
*/

// -------------------------------------------------------
//  MCQ — Number Methods
// -------------------------------------------------------
/*
  1. (3.14159).toFixed(2) returns:
     a) 3.14   b) "3.14"   c) "3.15"   d) 3
     ANSWER: b) "3.14" — toFixed returns a STRING

  2. parseInt("10.9") returns:
     a) 10   b) 11   c) 10.9   d) NaN
     ANSWER: a) 10 — parseInt returns integer only

  3. Number("") returns:
     a) NaN   b) null   c) undefined   d) 0
     ANSWER: d) 0

  4. parseFloat("3.14abc") returns:
     a) NaN   b) 3   c) 3.14   d) 3.14abc
     ANSWER: c) 3.14

  5. Number.isNaN("NaN") returns:
     a) true   b) false   c) NaN   d) undefined
     ANSWER: b) false — it's a string, not the NaN value

  6. (255).toString(16) returns:
     a) "255"   b) "ff"   c) "11111111"   d) "377"
     ANSWER: b) "ff" — hex representation

  7. Number.isInteger(42.0) returns:
     a) false   b) true   c) NaN   d) undefined
     ANSWER: b) true — 42.0 === 42 in JavaScript

  8. isNaN("hello") returns:
     a) false   b) true   c) NaN   d) TypeError
     ANSWER: b) true — global isNaN coerces "hello" to NaN first
*/

// -------------------------------------------------------
//  ONE-WORD / ONE-LINE Q&A — Number Methods
// -------------------------------------------------------
/*
  Q: What does toFixed() return — number or string?       A: String
  Q: Method to parse "42px" getting 42?                   A: parseInt()
  Q: Number("abc") returns?                               A: NaN
  Q: Method to get 2 decimal places for display?          A: toFixed(2)
  Q: parseInt("ff", 16) returns?                          A: 255
  Q: Number.isInteger(3.0) returns?                       A: true
  Q: Global isNaN with coercion issue — use instead?      A: Number.isNaN()
  Q: (8).toString(2) returns?                             A: "1000"
  Q: Number(null) returns?                                A: 0
  Q: Number(undefined) returns?                           A: NaN
*/


// ============================================================
// SECTION 3: MATH OBJECT
// ============================================================

/*
  The Math object is a built-in object that has properties and methods
  for mathematical constants and functions.

  KEY FACTS:
  - Math is NOT a constructor — you never do new Math()
  - All properties and methods are STATIC: Math.PI, Math.round()
  - All values are read-only
*/

console.log("\n============ SECTION 3: Math Object ============");

// ─────────────────────────────────
// 3A. Math Constants
// ─────────────────────────────────
console.log("--- 3A: Math Constants ---");

console.log(Math.PI);      // 3.141592653589793 — ratio of circumference to diameter
console.log(Math.E);       // 2.718281828459045 — Euler's number (natural log base)
console.log(Math.SQRT2);   // 1.4142135623730951 — √2
console.log(Math.LN2);     // 0.6931471805599453 — natural log of 2
console.log(Math.LN10);    // 2.302585092994046 — natural log of 10
console.log(Math.LOG2E);   // 1.4426950408889634 — log base 2 of E
console.log(Math.LOG10E);  // 0.4342944819032518 — log base 10 of E

// Practical use of PI:
let radius = 5;
let area        = Math.PI * radius ** 2;
let circumference = 2 * Math.PI * radius;
console.log(`Circle (r=${radius}): area = ${area.toFixed(2)}, circumference = ${circumference.toFixed(2)}`);
// Circle (r=5): area = 78.54, circumference = 31.42

// ─────────────────────────────────
// 3B. Rounding Methods
// ─────────────────────────────────
/*
  Math.round()  — rounds to nearest integer (0.5 rounds UP)
  Math.ceil()   — always rounds UP   (ceiling)
  Math.floor()  — always rounds DOWN (floor)
  Math.trunc()  — removes decimal part (towards zero, no rounding)

  ┌─────────────────────┬───────┬────────┬────────┬────────┐
  │ Value               │ round │  ceil  │  floor │  trunc │
  ├─────────────────────┼───────┼────────┼────────┼────────┤
  │  4.1                │  4    │   5    │   4    │   4    │
  │  4.5                │  5    │   5    │   4    │   4    │
  │  4.9                │  5    │   5    │   4    │   4    │
  │ -4.1                │ -4    │  -4    │  -5    │  -4    │
  │ -4.5                │ -4    │  -4    │  -5    │  -4    │
  │ -4.9                │ -5    │  -4    │  -5    │  -4    │
  └─────────────────────┴───────┴────────┴────────┴────────┘
*/
console.log("\n--- 3B: Rounding Methods ---");

console.log(Math.round(4.4));    //  4
console.log(Math.round(4.5));    //  5
console.log(Math.round(-4.5));   // -4 ← -4.5 rounds towards +Infinity
console.log(Math.round(4.9));    //  5

console.log(Math.ceil(4.1));     //  5 — always up
console.log(Math.ceil(-4.9));    // -4 — "up" means towards +Infinity for negatives
console.log(Math.ceil(4.0));     //  4 — already integer

console.log(Math.floor(4.9));    //  4 — always down
console.log(Math.floor(-4.1));   // -5 — "down" means towards -Infinity for negatives
console.log(Math.floor(4.0));    //  4 — already integer

console.log(Math.trunc(4.9));    //  4 — just removes decimal
console.log(Math.trunc(-4.9));   // -4 — just removes decimal (towards 0)

// Practical rounding examples:
// Round to 2 decimal places using Math.round:
function roundTo(num, decimals) {
  return Math.round(num * 10 ** decimals) / 10 ** decimals;
}
console.log(roundTo(3.14159, 2));   // 3.14
console.log(roundTo(2.345, 2));     // 2.35

// Ceiling used for pagination:
let totalItems = 23;
let itemsPerPage = 5;
let totalPages = Math.ceil(totalItems / itemsPerPage);
console.log(`Pages needed: ${totalPages}`);  // Pages needed: 5

// Floor used for age calculation:
let ageInDays = 10950;
let years = Math.floor(ageInDays / 365);
console.log(`Approximate age: ${years} years`);  // Approximate age: 29 years

// ─────────────────────────────────
// 3C. Math.min() and Math.max()
// ─────────────────────────────────
console.log("\n--- 3C: min and max ---");

console.log(Math.min(3, 1, 4, 1, 5, 9));     // 1
console.log(Math.max(3, 1, 4, 1, 5, 9));     // 9
console.log(Math.min());                       // Infinity  ← no args → Infinity!
console.log(Math.max());                       // -Infinity ← no args → -Infinity!
console.log(Math.min(1, "2", 3));             // 1 — coerces "2" to 2
console.log(Math.min(1, "abc", 3));           // NaN — "abc" can't convert

// With arrays — use spread operator:
let scores = [85, 92, 78, 95, 88, 71];
console.log(Math.max(...scores));   // 95
console.log(Math.min(...scores));   // 71

// Practical: clamp a value between min and max
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
console.log(clamp(150, 0, 100));   // 100 — too high, clamped to max
console.log(clamp(-10, 0, 100));   // 0   — too low, clamped to min
console.log(clamp(50, 0, 100));    // 50  — within range, unchanged

// ─────────────────────────────────
// 3D. Math.abs(), Math.sqrt(), Math.pow(), Math.cbrt()
// ─────────────────────────────────
console.log("\n--- 3D: abs, sqrt, pow, cbrt ---");

// Math.abs() — absolute value (removes negative sign)
console.log(Math.abs(-42));     // 42
console.log(Math.abs(42));      // 42
console.log(Math.abs(-3.14));   // 3.14
console.log(Math.abs(0));       // 0

// Practical: distance between two points on a number line
function distance(a, b) {
  return Math.abs(a - b);
}
console.log(distance(5, 12));   // 7
console.log(distance(12, 5));   // 7 — same answer regardless of order

// Math.sqrt() — square root
console.log(Math.sqrt(9));      // 3
console.log(Math.sqrt(2));      // 1.4142135623730951
console.log(Math.sqrt(0));      // 0
console.log(Math.sqrt(-1));     // NaN — no real square root of negative

// Practical: Hypotenuse of right triangle (Pythagoras)
function hypotenuse(a, b) {
  return Math.sqrt(a ** 2 + b ** 2);
}
console.log(hypotenuse(3, 4));   // 5
console.log(hypotenuse(5, 12));  // 13

// Math.pow() — exponentiation (same as ** operator)
console.log(Math.pow(2, 8));    // 256  — 2^8
console.log(Math.pow(10, 3));   // 1000 — 10^3
console.log(Math.pow(4, 0.5));  // 2    — same as √4
console.log(2 ** 8);            // 256  — modern ** operator (preferred)

// Math.cbrt() — cube root
console.log(Math.cbrt(27));     // 3   — cube root of 27
console.log(Math.cbrt(8));      // 2
console.log(Math.cbrt(-27));    // -3  — cube root of negative works!

// Math.hypot() — hypotenuse shortcut
console.log(Math.hypot(3, 4));     // 5
console.log(Math.hypot(5, 12));    // 13

// Math.log(), Math.log2(), Math.log10()
console.log(Math.log(Math.E));   // 1     — natural log of e
console.log(Math.log2(8));       // 3     — log base 2 of 8
console.log(Math.log10(1000));   // 3     — log base 10 of 1000

// ─────────────────────────────────
// 3E. Math.random()
// ─────────────────────────────────
/*
  Math.random() returns a pseudo-random float between 0 (inclusive) and 1 (exclusive).
  0 ≤ Math.random() < 1

  IMPORTANT: NOT cryptographically secure. For security-sensitive randomness,
  use crypto.getRandomValues() (browser) or crypto.randomBytes() (Node.js).
*/
console.log("\n--- 3E: Math.random ---");

console.log(Math.random());    // e.g. 0.7392481... (changes every run)
console.log(Math.random());    // different each time

// Random integer between 0 and n-1:
function randomInt(n) {
  return Math.floor(Math.random() * n);
}
console.log(randomInt(6));   // 0, 1, 2, 3, 4, or 5 (like a die index)

// Random integer between min and max (INCLUSIVE):
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomBetween(1, 10));   // 1 through 10 inclusive
console.log(randomBetween(1, 100));  // 1 through 100 inclusive

// Random float between min and max:
function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}
console.log(randomFloat(1.5, 3.5).toFixed(3));  // e.g. "2.348"

// Random element from an array:
function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
let colors = ["red", "green", "blue", "yellow"];
console.log(randomChoice(colors));  // random color

// Shuffle an array (Fisher-Yates algorithm):
function shuffleArray(arr) {
  let result = [...arr];  // don't mutate original
  for (let i = result.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];  // swap
  }
  return result;
}
console.log(shuffleArray([1, 2, 3, 4, 5]));  // e.g. [3, 1, 5, 2, 4]

// Generate random hex color code:
function randomHexColor() {
  return "#" + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, "0");
}
console.log(randomHexColor());  // e.g. "#a3f09c"

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Math Object
// -------------------------------------------------------
/*
  Q1. What is the range of Math.random()?
  ANS: 0 (inclusive) to 1 (exclusive): 0 ≤ x < 1.
       To get a random integer from 1 to N:
       Math.floor(Math.random() * N) + 1

  Q2. What is the difference between Math.round(), Math.ceil(), Math.floor() and Math.trunc()?
  ANS: Math.round() → nearest integer (ties round up: 4.5 → 5, -4.5 → -4)
       Math.ceil()  → always rounds UP (toward +Infinity)
       Math.floor() → always rounds DOWN (toward -Infinity)
       Math.trunc() → removes decimal part (toward zero, no rounding)
       Difference for negatives: floor(-4.1) = -5, trunc(-4.1) = -4.

  Q3. How do you find the maximum value in an array using Math.max()?
  ANS: Use the spread operator: Math.max(...array)
       e.g., Math.max(...[3, 1, 4, 1, 5, 9]) → 9
       Math.max() with no arguments returns -Infinity.
       Math.min() with no arguments returns Infinity.

  Q4. What is Math.PI?
  ANS: 3.141592653589793 — the mathematical constant π (pi).
       Ratio of a circle's circumference to its diameter.
       Read-only property of the Math object.

  Q5. Is Math.random() cryptographically secure?
  ANS: NO. Math.random() is a pseudo-random number generator (PRNG),
       not suitable for cryptography, security tokens, or passwords.
       Use window.crypto.getRandomValues() (browser) or
       crypto.randomBytes() / crypto.randomInt() (Node.js) for secure randomness.
*/

// -------------------------------------------------------
//  MCQ — Math Object
// -------------------------------------------------------
/*
  1. Math.floor(4.9) returns:
     a) 5   b) 4   c) 4.9   d) -5
     ANSWER: b) 4

  2. Math.ceil(-4.1) returns:
     a) -5   b) -4   c) 4   d) 5
     ANSWER: b) -4 — ceil goes toward +Infinity, so -4 > -4.1

  3. Math.round(-4.5) returns:
     a) -5   b) -4   c) 4   d) 5
     ANSWER: b) -4 — rounds toward +Infinity (ties round up in magnitude)

  4. Math.max() with NO arguments returns:
     a) 0   b) NaN   c) Infinity   d) -Infinity
     ANSWER: d) -Infinity

  5. Math.sqrt(-4) returns:
     a) -2   b) 2   c) NaN   d) Error
     ANSWER: c) NaN — no real square root of a negative number

  6. Math.trunc(-4.9) returns:
     a) -5   b) -4   c) 4   d) 5
     ANSWER: b) -4 — trunc just removes the decimal

  7. Math.random() can return:
     a) Exactly 1          b) Values from 0 to 1 exclusive
     c) Negative numbers   d) Only integers
     ANSWER: b) Values from 0 (inclusive) to 1 (exclusive)

  8. Math.pow(2, 10) is equal to:
     a) 20   b) 1024   c) 210   d) 512
     ANSWER: b) 1024 — 2^10
*/

// -------------------------------------------------------
//  ONE-WORD / ONE-LINE Q&A — Math Object
// -------------------------------------------------------
/*
  Q: Value of Math.PI?                        A: 3.141592653589793
  Q: Math.ceil(4.1) returns?                  A: 5
  Q: Math.floor(4.9) returns?                 A: 4
  Q: Math.trunc(-4.9) returns?                A: -4
  Q: Math.abs(-50) returns?                   A: 50
  Q: Math.sqrt(16) returns?                   A: 4
  Q: Math.max() with no args returns?         A: -Infinity
  Q: Math.min() with no args returns?         A: Infinity
  Q: Math.random() returns values in range?   A: [0, 1) — 0 inclusive, 1 exclusive
  Q: Is Math a constructor?                   A: No (cannot use new Math())
  Q: Math.pow(3, 3) returns?                  A: 27
  Q: Method to find max in array [1,5,3]?     A: Math.max(...[1,5,3])
*/


// ============================================================
// SECTION 4: DATE OBJECT
// ============================================================

/*
  The Date object is used to work with dates and times.
  Dates are stored internally as milliseconds since January 1, 1970 00:00:00 UTC
  — known as the UNIX Epoch.

  CREATING DATES:
  ┌─────────────────────────────────────┬─────────────────────────────────────┐
  │  Syntax                             │  Description                        │
  ├─────────────────────────────────────┼─────────────────────────────────────┤
  │ new Date()                          │ Current date and time               │
  │ new Date(milliseconds)              │ From Unix timestamp                 │
  │ new Date("YYYY-MM-DD")              │ From date string                    │
  │ new Date("YYYY-MM-DDTHH:mm:ss")     │ From ISO date-time string           │
  │ new Date(year, month, day, ...)     │ From components (month is 0-indexed!)│
  │ Date.now()                          │ Current timestamp in milliseconds   │
  └─────────────────────────────────────┴─────────────────────────────────────┘

  ⚠️ MONTH IS 0-INDEXED: January = 0, December = 11
*/

console.log("\n============ SECTION 4: Date Object ============");

// ─────────────────────────────────
// 4A. Creating Dates
// ─────────────────────────────────
console.log("--- 4A: Creating Dates ---");

let now = new Date();
console.log(now);            // Current date and time

let epoch = new Date(0);
console.log(epoch);          // Thu Jan 01 1970 00:00:00 UTC

let fromMs = new Date(1000 * 60 * 60 * 24);  // 1 day in ms
console.log(fromMs);         // Fri Jan 02 1970 00:00:00 UTC

let fromString1 = new Date("2026-05-26");
console.log(fromString1);    // Tue May 26 2026 ...

let fromString2 = new Date("2026-05-26T10:30:00");
console.log(fromString2);    // Tue May 26 2026 10:30:00

// ⚠️ MONTH IS 0-INDEXED! January = 0, May = 4, December = 11
let fromParts = new Date(2026, 4, 26);  // May 26, 2026 (month 4 = May!)
console.log(fromParts);      // Tue May 26 2026

let birthday = new Date(1995, 0, 15);  // January 15, 1995 (month 0 = January!)
console.log(birthday);       // Sun Jan 15 1995

let withTime = new Date(2026, 4, 26, 10, 30, 45);  // May 26, 2026 10:30:45
console.log(withTime);

// Date.now() — fastest way to get current timestamp
console.log(Date.now());     // e.g. 1748246400000 (milliseconds since epoch)

// ─────────────────────────────────
// 4B. Getting Date Components (Getters)
// ─────────────────────────────────
/*
  ┌───────────────────┬──────────────────────────────────────────────────┐
  │  Method           │  Returns                                         │
  ├───────────────────┼──────────────────────────────────────────────────┤
  │ getFullYear()     │ 4-digit year (e.g. 2026)                         │
  │ getMonth()        │ Month 0-11 (0=Jan, 11=Dec) — ADD 1 to display!   │
  │ getDate()         │ Day of month 1-31                                │
  │ getDay()          │ Day of WEEK 0-6 (0=Sunday, 6=Saturday)           │
  │ getHours()        │ Hours 0-23                                       │
  │ getMinutes()      │ Minutes 0-59                                     │
  │ getSeconds()      │ Seconds 0-59                                     │
  │ getMilliseconds() │ Milliseconds 0-999                               │
  │ getTime()         │ Timestamp in ms since epoch                      │
  │ getTimezoneOffset()│ Difference in minutes between local and UTC     │
  └───────────────────┴──────────────────────────────────────────────────┘
*/
console.log("\n--- 4B: Date Getters ---");

let d = new Date("2026-05-26T14:35:22");
console.log(d.getFullYear());     // 2026
console.log(d.getMonth());        // 4 ← May is 4 (0-indexed!) — CLASSIC GOTCHA!
console.log(d.getMonth() + 1);    // 5 ← add 1 for human-readable month
console.log(d.getDate());         // 26 (day of month)
console.log(d.getDay());          // 2 ← Tuesday (0=Sun, 1=Mon, 2=Tue...)
console.log(d.getHours());        // 14
console.log(d.getMinutes());      // 35
console.log(d.getSeconds());      // 22
console.log(d.getMilliseconds()); // 0
console.log(d.getTime());         // 1748266522000 (ms since epoch)

// Day names lookup:
const dayNames   = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const monthNames = ["January","February","March","April","May","June",
                    "July","August","September","October","November","December"];

console.log(`Day: ${dayNames[d.getDay()]}`);       // Day: Tuesday
console.log(`Month: ${monthNames[d.getMonth()]}`); // Month: May

// Format date manually:
function formatDate(date) {
  let day   = String(date.getDate()).padStart(2, "0");
  let month = String(date.getMonth() + 1).padStart(2, "0");
  let year  = date.getFullYear();
  return `${day}/${month}/${year}`;
}
console.log(formatDate(d));   // "26/05/2026"

// ISO format: YYYY-MM-DD
function toISO(date) {
  let year  = date.getFullYear();
  let month = String(date.getMonth() + 1).padStart(2, "0");
  let day   = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
console.log(toISO(d));   // "2026-05-26"

// ─────────────────────────────────
// 4C. Setting Date Components (Setters)
// ─────────────────────────────────
/*
  Setters MUTATE the existing Date object (in-place modification).
  ┌───────────────────────┬──────────────────────────────────┐
  │  Method               │  Sets                            │
  ├───────────────────────┼──────────────────────────────────┤
  │ setFullYear(year)     │ Year                             │
  │ setMonth(month)       │ Month 0-11                       │
  │ setDate(day)          │ Day of month 1-31                │
  │ setHours(hour)        │ Hours 0-23                       │
  │ setMinutes(min)       │ Minutes 0-59                     │
  │ setSeconds(sec)       │ Seconds 0-59                     │
  │ setMilliseconds(ms)   │ Milliseconds 0-999               │
  │ setTime(ms)           │ Set from Unix timestamp          │
  └───────────────────────┴──────────────────────────────────┘
*/
console.log("\n--- 4C: Date Setters ---");

let mutableDate = new Date("2026-01-01");
console.log(mutableDate.getFullYear());  // 2026

mutableDate.setFullYear(2027);
console.log(mutableDate.getFullYear());  // 2027

mutableDate.setMonth(11);  // December (0-indexed)
console.log(mutableDate.getMonth());     // 11 (December)

mutableDate.setDate(31);
console.log(formatDate(mutableDate));    // "31/12/2027"

// Setters can handle overflow — JS adjusts automatically:
let overflow = new Date(2026, 0, 1);  // Jan 1, 2026
overflow.setDate(32);  // Day 32 of January = Feb 1
console.log(formatDate(overflow));   // "01/02/2026" — automatically adjusted!

overflow.setMonth(13);  // Month 13 = February of NEXT year
console.log(formatDate(overflow));   // "01/02/2027"

// ─────────────────────────────────
// 4D. Formatting Dates
// ─────────────────────────────────
console.log("\n--- 4D: Date Formatting ---");

let today = new Date("2026-05-26T14:35:22");

// Built-in formatting methods:
console.log(today.toString());             // "Tue May 26 2026 14:35:22 GMT+0530..."
console.log(today.toDateString());         // "Tue May 26 2026"
console.log(today.toTimeString());         // "14:35:22 GMT+0530..."
console.log(today.toISOString());          // "2026-05-26T09:05:22.000Z" (UTC!)
console.log(today.toUTCString());          // "Tue, 26 May 2026 09:05:22 GMT"
console.log(today.toLocaleDateString());   // "5/26/2026" (locale dependent)
console.log(today.toLocaleTimeString());   // "2:35:22 PM" (locale dependent)
console.log(today.toLocaleString());       // "5/26/2026, 2:35:22 PM"

// Locale-specific formatting with options:
let options = { year: "numeric", month: "long", day: "numeric", weekday: "long" };
console.log(today.toLocaleDateString("en-US", options));
// "Tuesday, May 26, 2026"

console.log(today.toLocaleDateString("en-IN", options));
// "Tuesday, 26 May 2026"

console.log(today.toLocaleDateString("de-DE", options));
// "Dienstag, 26. Mai 2026"

// Time formatting with options:
let timeOptions = { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true };
console.log(today.toLocaleTimeString("en-US", timeOptions));
// "02:35:22 PM"

// ─────────────────────────────────
// 4E. Date Arithmetic
// ─────────────────────────────────
console.log("\n--- 4E: Date Arithmetic ---");

// Convert dates to milliseconds for arithmetic
let start = new Date("2026-01-01");
let end   = new Date("2026-12-31");

let diffMs   = end - start;                      // difference in milliseconds
let diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));  // convert to days
console.log(`Days in 2026: ${diffDays}`);  // Days in 2026: 364

// Days between two dates (general function)
function daysBetween(date1, date2) {
  let d1 = new Date(date1);
  let d2 = new Date(date2);
  let diffTime = Math.abs(d2 - d1);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
console.log(daysBetween("2026-01-01", "2026-05-26"));  // 145 days

// Add N days to a date:
function addDays(date, n) {
  let result = new Date(date);
  result.setDate(result.getDate() + n);
  return result;
}
let future = addDays(new Date("2026-05-26"), 30);
console.log(formatDate(future));  // 30 days later

// Add N months:
function addMonths(date, n) {
  let result = new Date(date);
  result.setMonth(result.getMonth() + n);
  return result;
}
let nextQuarter = addMonths(new Date("2026-05-26"), 3);
console.log(formatDate(nextQuarter));  // 3 months later

// Check if date is in the past or future:
function isInThePast(date) {
  return new Date(date) < new Date();
}
function isInTheFuture(date) {
  return new Date(date) > new Date();
}
console.log(isInThePast("2020-01-01"));    // true
console.log(isInTheFuture("2030-12-31"));  // true

// Age calculator:
function calculateAge(birthDateStr) {
  let birth   = new Date(birthDateStr);
  let today2  = new Date();
  let age     = today2.getFullYear() - birth.getFullYear();
  let m       = today2.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today2.getDate() < birth.getDate())) {
    age--;  // Birthday hasn't occurred this year yet
  }
  return age;
}
console.log(`Age: ${calculateAge("1995-08-15")}`);  // depends on current date

// Measure execution time:
let t1 = Date.now();
// ... some code ...
let sum = 0;
for (let i = 0; i < 1_000_000; i++) sum += i;
let t2 = Date.now();
console.log(`Execution time: ${t2 - t1}ms`);  // e.g. "Execution time: 4ms"

// console.time() / console.timeEnd() — easier timing:
console.time("loop");
let total3 = 0;
for (let i = 0; i < 1_000_000; i++) total3 += i;
console.timeEnd("loop");  // loop: 3ms (approx)

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Date Object
// -------------------------------------------------------
/*
  Q1. Why is getMonth() 0-indexed in JavaScript?
  ANS: Historical design decision inherited from Java. getMonth() returns
       0 for January through 11 for December. To get the human-readable
       month number, always add 1: date.getMonth() + 1.
       This is one of the most common bugs in JS date code.

  Q2. What is the difference between new Date() and Date.now()?
  ANS: new Date() creates a Date OBJECT representing the current date/time.
       Date.now() returns a NUMBER — the current timestamp in milliseconds
       since the Unix epoch (Jan 1, 1970). Date.now() is faster and simpler
       when you only need the timestamp (for comparisons, timing, etc.).

  Q3. What does getDay() return for Monday?
  ANS: 1. getDay() returns 0-6 where 0=Sunday, 1=Monday, ..., 6=Saturday.
       This is another common gotcha — the week starts on Sunday in JS.

  Q4. How do you find the number of days between two dates?
  ANS: Convert both dates to milliseconds (using .getTime() or subtraction),
       find the difference, then divide by milliseconds in a day:
       Math.ceil(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24))

  Q5. What does toISOString() return, and why might the date look "wrong"?
  ANS: toISOString() returns the date in UTC: "2026-05-26T09:05:22.000Z"
       If your local timezone is ahead of UTC (e.g., IST = UTC+5:30),
       the time in the ISO string will be 5:30 hours behind your local time.
       The date part may even change (e.g., your local midnight might be
       the previous day in UTC). Use local getters for display.

  Q6. How do you add 30 days to a date?
  ANS: date.setDate(date.getDate() + 30)
       JavaScript's Date handles overflow automatically — adding 30 days to
       January 15 correctly gives February 14 (or 15 depending on month).
       Always create a copy first if you don't want to mutate the original.
*/

// -------------------------------------------------------
//  MCQ — Date Object
// -------------------------------------------------------
/*
  1. new Date("2026-01-01").getMonth() returns:
     a) 1   b) 0   c) 12   d) January
     ANSWER: b) 0 — January is month 0

  2. new Date().getDay() for a Monday returns:
     a) 0   b) 1   c) 2   d) 7
     ANSWER: b) 1 (0=Sunday, 1=Monday, ..., 6=Saturday)

  3. Which creates January 1, 2026 CORRECTLY?
     a) new Date(2026, 1, 1)   b) new Date(2026, 0, 1)
     c) new Date("2026-01-1")  d) new Date(2026, 12, 1)
     ANSWER: b) new Date(2026, 0, 1) — month 0 = January

  4. Date.now() returns:
     a) A Date object         b) Current year
     c) Milliseconds since epoch   d) A formatted string
     ANSWER: c) Milliseconds since Unix epoch (Jan 1, 1970)

  5. To get the human-readable month number from getMonth(), you should:
     a) Subtract 1   b) Add 1   c) Multiply by 2   d) Nothing needed
     ANSWER: b) Add 1

  6. toISOString() returns dates in:
     a) Local timezone   b) UTC   c) IST   d) EST
     ANSWER: b) UTC

  7. What does getTime() return?
     a) Hours and minutes         b) Local time string
     c) Milliseconds since epoch  d) Seconds since epoch
     ANSWER: c) Milliseconds since Unix epoch

  8. date.setMonth(13) will:
     a) Throw an error   b) Set to December
     c) Set to February of next year   d) Set to January of next year
     ANSWER: c) Set to February of next year (overflow is handled)
*/

// -------------------------------------------------------
//  ONE-WORD / ONE-LINE Q&A — Date Object
// -------------------------------------------------------
/*
  Q: getMonth() returns January as?                A: 0
  Q: getDay() returns Sunday as?                   A: 0
  Q: getDay() returns Saturday as?                 A: 6
  Q: Method for current timestamp (number)?        A: Date.now()
  Q: Date epoch is from which year?                A: 1970 (Jan 1, 1970 UTC)
  Q: toISOString() returns time in which timezone? A: UTC
  Q: To get human month number from getMonth()?    A: Add 1
  Q: Method to get milliseconds since epoch?       A: getTime()
  Q: Do Date setters mutate the original object?   A: Yes
  Q: getFullYear() vs getYear()?                   A: Use getFullYear() (4-digit year)
*/


// ============================================================
// SECTION 5: REAL-WORLD / PLAYWRIGHT SCENARIOS
// ============================================================

console.log("\n============ SECTION 5: Real-World Scenarios ============");

// ─────────────────────────────────
// SCENARIO 1: E-Commerce — Price & Discount Calculation
// Real-world: Shopping cart total with tax and discount
// ─────────────────────────────────
console.log("--- Scenario 1: Shopping Cart ---");

function calculateCart(items, discountPercent = 0, taxPercent = 18) {
  let subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  let discount = subtotal * (discountPercent / 100);
  let taxable  = subtotal - discount;
  let tax      = taxable * (taxPercent / 100);
  let total    = taxable + tax;

  return {
    subtotal:  parseFloat(subtotal.toFixed(2)),
    discount:  parseFloat(discount.toFixed(2)),
    tax:       parseFloat(tax.toFixed(2)),
    total:     parseFloat(total.toFixed(2))
  };
}

let cartItems = [
  { name: "Playwright Book", price: 599.99, qty: 1 },
  { name: "JS Course",       price: 1499.00, qty: 1 },
  { name: "Coffee",          price: 150.50,  qty: 3 }
];

let bill = calculateCart(cartItems, 10, 18);
console.log("Subtotal:", bill.subtotal);   // 2550.49
console.log("Discount:", bill.discount);   // 255.05
console.log("Tax (18%):", bill.tax);       // 401.47
console.log("Total:", bill.total);         // 2696.91

// ─────────────────────────────────
// SCENARIO 2: OTP / Token Generation
// Real-world: Generate numeric OTPs for login verification
// ─────────────────────────────────
console.log("\n--- Scenario 2: OTP Generator ---");

function generateOTP(length = 6) {
  return String(Math.floor(Math.random() * 10 ** length)).padStart(length, "0");
}

console.log(generateOTP());    // e.g. "047392"
console.log(generateOTP(4));   // e.g. "8213"
console.log(generateOTP(8));   // e.g. "03841729"

// ─────────────────────────────────
// SCENARIO 3: Booking System — Date Validation
// Real-world: Check-in/check-out date validation for hotel bookings
// ─────────────────────────────────
console.log("\n--- Scenario 3: Booking Validation ---");

function validateBooking(checkIn, checkOut) {
  let today4   = new Date();
  today4.setHours(0, 0, 0, 0);     // normalize to midnight

  let checkInDate  = new Date(checkIn);
  let checkOutDate = new Date(checkOut);

  if (isNaN(checkInDate.getTime())) return "ERROR: Invalid check-in date";
  if (isNaN(checkOutDate.getTime())) return "ERROR: Invalid check-out date";
  if (checkInDate < today4) return "ERROR: Check-in cannot be in the past";
  if (checkOutDate <= checkInDate) return "ERROR: Check-out must be after check-in";

  let nights = Math.round((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
  return `VALID: ${nights} night(s) booking`;
}

console.log(validateBooking("2025-01-01", "2026-06-01")); // ERROR: past date
console.log(validateBooking("2026-06-01", "2026-05-30")); // ERROR: checkout before checkin
console.log(validateBooking("2026-06-10", "2026-06-15")); // VALID: 5 night(s) booking

// ─────────────────────────────────
// SCENARIO 4: Test Timing — Playwright Context
// Real-world: Measuring page load time in Playwright automation
// ─────────────────────────────────
console.log("\n--- Scenario 4: Performance Timing (Playwright Context) ---");

/*
  In Playwright tests, you'd write:
  ------------------------------------------
  test("Page loads within 3 seconds", async ({ page }) => {
    const start = Date.now();
    await page.goto("https://playwright.dev");
    const loadTime = Date.now() - start;

    expect(loadTime).toBeLessThan(3000);
    console.log(`Page loaded in ${loadTime}ms`);
  });
  ------------------------------------------

  Using Math and Date in Playwright:
  - Date.now() for timestamps
  - Math.round() for readable timings
  - Math.max() for retry intervals
  - Number.isFinite() for timeout validation
*/

// Simulate timing logic:
function measureSimulatedTask(taskName, durationMs) {
  let start = Date.now();
  // Simulate work (in real code this would be an async operation)
  let end = start + durationMs;  // fake end time
  let elapsed = end - start;
  return `${taskName}: ${elapsed}ms ${elapsed < 3000 ? "✅ PASS" : "❌ FAIL (too slow)"}`;
}
console.log(measureSimulatedTask("Login page load", 1200));   // ✅ PASS
console.log(measureSimulatedTask("Dashboard load", 3500));    // ❌ FAIL

// ─────────────────────────────────
// SCENARIO 5: Countdown Timer
// Real-world: Event countdown, subscription expiry
// ─────────────────────────────────
console.log("\n--- Scenario 5: Countdown Timer ---");

function getCountdown(targetDateStr) {
  let target = new Date(targetDateStr);
  let now    = new Date();
  let diff   = target - now;

  if (diff <= 0) return "Event has already passed!";

  let days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  let hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return `${days}d ${hours}h ${minutes}m ${seconds}s remaining`;
}

console.log(getCountdown("2030-01-01"));  // years away
console.log(getCountdown("2020-01-01"));  // already passed

// ─────────────────────────────────
// SCENARIO 6: Report Generation — Formatted Numbers
// Real-world: Dashboard stats, analytics
// ─────────────────────────────────
console.log("\n--- Scenario 6: Formatted Reports ---");

function formatNumber(num) {
  return new Intl.NumberFormat("en-IN").format(num);  // Indian number format
}
function formatCurrency(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(amount);
}
function formatPercent(value) {
  return new Intl.NumberFormat("en-IN", { style: "percent", maximumFractionDigits: 1 }).format(value);
}

console.log(formatNumber(1234567.89));             // "12,34,567.89"
console.log(formatCurrency(99999.99));             // "₹99,999.99"
console.log(formatPercent(0.1567));                // "15.7%"


// ============================================================
// SECTION 6: CODING CHALLENGES
// ============================================================

console.log("\n============ SECTION 6: Coding Challenges ============");

// ─────────────────────────────────────────────────────────
// CHALLENGE 1: Generate random integer between min and max (inclusive)
// ─────────────────────────────────────────────────────────
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("--- Challenge 1: Random Int ---");
for (let i = 0; i < 5; i++) {
  console.log(getRandomInt(1, 100));  // 5 random numbers between 1-100
}

// ─────────────────────────────────────────────────────────
// CHALLENGE 2: Check if a number is prime
// ─────────────────────────────────────────────────────────
function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log("\n--- Challenge 2: Prime Check ---");
console.log(isPrime(1));    // false
console.log(isPrime(2));    // true
console.log(isPrime(17));   // true
console.log(isPrime(20));   // false
console.log(isPrime(97));   // true

// ─────────────────────────────────────────────────────────
// CHALLENGE 3: Calculate days between two dates
// ─────────────────────────────────────────────────────────
function daysBetween2(date1Str, date2Str) {
  let d1 = new Date(date1Str);
  let d2 = new Date(date2Str);
  return Math.abs(Math.round((d2 - d1) / (1000 * 60 * 60 * 24)));
}
console.log("\n--- Challenge 3: Days Between Dates ---");
console.log(daysBetween2("2026-01-01", "2026-12-31")); // 364
console.log(daysBetween2("2026-05-26", "2026-06-26")); // 31
console.log(daysBetween2("2026-01-01", "2027-01-01")); // 365

// ─────────────────────────────────────────────────────────
// CHALLENGE 4: Digital Clock — format current time as HH:MM:SS
// ─────────────────────────────────────────────────────────
function getDigitalClock() {
  let now2    = new Date();
  let hours   = String(now2.getHours()).padStart(2, "0");
  let minutes = String(now2.getMinutes()).padStart(2, "0");
  let seconds = String(now2.getSeconds()).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}
console.log("\n--- Challenge 4: Digital Clock ---");
console.log(getDigitalClock());  // e.g. "14:35:22"

// 12-hour format with AM/PM:
function getClock12h() {
  let now2    = new Date();
  let hours   = now2.getHours();
  let minutes = String(now2.getMinutes()).padStart(2, "0");
  let seconds = String(now2.getSeconds()).padStart(2, "0");
  let ampm    = hours >= 12 ? "PM" : "AM";
  hours       = hours % 12 || 12;  // convert 0 → 12 for midnight
  return `${String(hours).padStart(2, "0")}:${minutes}:${seconds} ${ampm}`;
}
console.log(getClock12h());  // e.g. "02:35:22 PM"

// ─────────────────────────────────────────────────────────
// CHALLENGE 5: Fibonacci Sequence — N terms
// ─────────────────────────────────────────────────────────
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  let seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq;
}
console.log("\n--- Challenge 5: Fibonacci ---");
console.log(fibonacci(8));  // [0, 1, 1, 2, 3, 5, 8, 13]
console.log(fibonacci(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

// ─────────────────────────────────────────────────────────
// CHALLENGE 6: Find all factors of a number
// ─────────────────────────────────────────────────────────
function getFactors(n) {
  let factors = [];
  for (let i = 1; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      factors.push(i);
      if (i !== n / i) factors.push(n / i);
    }
  }
  return factors.sort((a, b) => a - b);
}
console.log("\n--- Challenge 6: Factors ---");
console.log(getFactors(12));   // [1, 2, 3, 4, 6, 12]
console.log(getFactors(36));   // [1, 2, 3, 4, 6, 9, 12, 18, 36]
console.log(getFactors(17));   // [1, 17] — prime

// ─────────────────────────────────────────────────────────
// CHALLENGE 7: Convert seconds to HH:MM:SS format
// Useful for: video duration, test execution time display
// ─────────────────────────────────────────────────────────
function secondsToHMS(totalSeconds) {
  let h = Math.floor(totalSeconds / 3600);
  let m = Math.floor((totalSeconds % 3600) / 60);
  let s = totalSeconds % 60;
  return [h, m, s].map(v => String(v).padStart(2, "0")).join(":");
}
console.log("\n--- Challenge 7: Seconds to HH:MM:SS ---");
console.log(secondsToHMS(3661));   // "01:01:01"
console.log(secondsToHMS(3600));   // "01:00:00"
console.log(secondsToHMS(90));     // "00:01:30"
console.log(secondsToHMS(45));     // "00:00:45"

// ─────────────────────────────────────────────────────────
// CHALLENGE 8: Temperature Converter
// ─────────────────────────────────────────────────────────
const temperature = {
  cToF: (c) => parseFloat((c * 9/5 + 32).toFixed(2)),
  fToC: (f) => parseFloat(((f - 32) * 5/9).toFixed(2)),
  cToK: (c) => parseFloat((c + 273.15).toFixed(2)),
  kToC: (k) => parseFloat((k - 273.15).toFixed(2))
};
console.log("\n--- Challenge 8: Temperature Converter ---");
console.log(temperature.cToF(100));    // 212 — boiling point
console.log(temperature.cToF(0));      // 32  — freezing point
console.log(temperature.fToC(98.6));   // 37  — body temperature
console.log(temperature.cToK(0));      // 273.15 — freezing in Kelvin

// ─────────────────────────────────────────────────────────
// CHALLENGE 9: Loan EMI Calculator
// Formula: EMI = P * r * (1+r)^n / ((1+r)^n - 1)
// P = principal, r = monthly rate, n = months
// ─────────────────────────────────────────────────────────
function calculateEMI(principal, annualRatePercent, tenureYears) {
  let r   = annualRatePercent / 12 / 100;   // monthly interest rate
  let n   = tenureYears * 12;                // total months
  let emi = principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  let totalPayment = emi * n;
  let totalInterest = totalPayment - principal;
  return {
    emi:           parseFloat(emi.toFixed(2)),
    totalPayment:  parseFloat(totalPayment.toFixed(2)),
    totalInterest: parseFloat(totalInterest.toFixed(2))
  };
}
console.log("\n--- Challenge 9: EMI Calculator ---");
let loan = calculateEMI(500000, 8.5, 5);
console.log(`EMI: ₹${loan.emi}`);                   // EMI: ₹10245.17
console.log(`Total Payment: ₹${loan.totalPayment}`); // Total Payment: ₹614710.2
console.log(`Interest: ₹${loan.totalInterest}`);    // Interest: ₹114710.2

// ─────────────────────────────────────────────────────────
// CHALLENGE 10: Next Birthday Calculator
// ─────────────────────────────────────────────────────────
function nextBirthday(birthDateStr) {
  let today5   = new Date();
  let birth    = new Date(birthDateStr);
  let next     = new Date(today5.getFullYear(), birth.getMonth(), birth.getDate());

  // If birthday has already passed this year, move to next year
  if (next <= today5) {
    next.setFullYear(today5.getFullYear() + 1);
  }

  let daysLeft = Math.ceil((next - today5) / (1000 * 60 * 60 * 24));
  let age      = next.getFullYear() - birth.getFullYear();

  return {
    nextBirthday: formatDate(next),
    daysLeft,
    turningAge: age
  };
}
console.log("\n--- Challenge 10: Next Birthday ---");
let bday = nextBirthday("1995-08-15");
console.log(`Next birthday: ${bday.nextBirthday}`);
console.log(`Days left: ${bday.daysLeft}`);
console.log(`Turning: ${bday.turningAge}`);


// ============================================================
// SECTION 7: TOP 20 INTERVIEW QUESTIONS — Numbers, Math & Date
// ============================================================

/*
  ============================================================
  TOP 20 INTERVIEW QUESTIONS WITH ANSWERS
  ============================================================

  Q1. Why does 0.1 + 0.2 not equal 0.3 in JavaScript?
  ANS: JavaScript uses IEEE 754 double-precision floating-point format
       (binary representation). 0.1 and 0.2 cannot be represented exactly
       in binary, so their sum is 0.30000000000000004.
       Fix: Use toFixed() for display, or multiply to integers then divide.

  Q2. What is NaN? What is its type? How do you check for it?
  ANS: NaN (Not a Number) results from invalid math (e.g., "abc" * 2, 0/0).
       Its type is "number" (typeof NaN === "number") — a famous quirk.
       NaN !== NaN (not equal to itself).
       Always use Number.isNaN(value) to check (not the global isNaN() which
       coerces: isNaN("hello") wrongly returns true).

  Q3. What is the difference between Math.floor(), Math.ceil(), Math.round(), Math.trunc()?
  ANS: floor  → always down (toward -Infinity): Math.floor(4.9) = 4, Math.floor(-4.1) = -5
       ceil   → always up  (toward +Infinity): Math.ceil(4.1)  = 5, Math.ceil(-4.9)  = -4
       round  → nearest integer (0.5 rounds up): Math.round(4.5) = 5, Math.round(-4.5) = -4
       trunc  → removes decimal (toward 0): Math.trunc(4.9) = 4, Math.trunc(-4.9) = -4
       trunc and floor differ ONLY for negative numbers.

  Q4. How do you generate a random integer between 1 and 100?
  ANS: Math.floor(Math.random() * 100) + 1
       Math.random() → [0, 1)
       * 100         → [0, 100)
       Math.floor    → 0–99
       + 1           → 1–100

  Q5. What is Number.MAX_SAFE_INTEGER and why does it matter?
  ANS: 9007199254740991 (2^53 - 1). JavaScript can only precisely represent
       integers within -2^53+1 to 2^53-1. Beyond this range, integer math
       loses precision. Use BigInt for larger integers.

  Q6. What is the difference between parseInt() and Number()?
  ANS: Number() converts the entire value — non-numeric chars cause NaN:
       Number("42px") → NaN.
       parseInt() parses left-to-right and stops at first non-digit:
       parseInt("42px") → 42.
       parseInt() also accepts a radix: parseInt("ff", 16) → 255.

  Q7. Why is getMonth() 0-indexed in JavaScript?
  ANS: Historical design inherited from Java. getMonth() returns 0 (January)
       through 11 (December). Always add 1 for display: date.getMonth() + 1.

  Q8. What is the difference between new Date() and Date.now()?
  ANS: new Date() returns a Date OBJECT (you can call getters/setters on it).
       Date.now() returns a NUMBER — milliseconds since Jan 1, 1970 UTC.
       Date.now() is preferred for performance measurements and comparisons.

  Q9. How does JavaScript store dates internally?
  ANS: As milliseconds since January 1, 1970, 00:00:00 UTC (Unix Epoch).
       This is a 64-bit integer. All date objects can be compared and
       subtracted numerically (d2 - d1 gives ms difference).

  Q10. What does getDay() return for Sunday?
  ANS: 0. The week starts at Sunday=0, Monday=1, ..., Saturday=6.

  Q11. Is Math.random() safe for cryptography?
  ANS: NO. Math.random() is a pseudo-random number generator (PRNG), not
       cryptographically secure. For secure randomness:
       Browser: window.crypto.getRandomValues()
       Node.js: crypto.randomBytes() or crypto.randomInt()

  Q12. What is Number.EPSILON used for?
  ANS: It represents the smallest difference between two representable
       numbers (~2.22e-16). Used to safely compare floating-point numbers:
       Math.abs(a - b) < Number.EPSILON
       This avoids the 0.1 + 0.2 !== 0.3 problem.

  Q13. What does toFixed() return? Does it always round correctly?
  ANS: A STRING with the number formatted to specified decimal places.
       (1.005).toFixed(2) may return "1.00" not "1.01" due to floating-point
       representation of 1.005. For financial calculations, use integer math
       or a library like Decimal.js.

  Q14. How do you find the maximum value in an array?
  ANS: Math.max(...array) using the spread operator.
       Alternative: array.reduce((max, val) => Math.max(max, val), -Infinity)

  Q15. What is the Unix Epoch?
  ANS: January 1, 1970, 00:00:00 UTC. All JavaScript Date objects store their
       value as milliseconds elapsed since this point.

  Q16. What is the difference between getDate() and getDay()?
  ANS: getDate() → day of MONTH (1-31), e.g., 26 for May 26.
       getDay()  → day of WEEK (0=Sunday to 6=Saturday), e.g., 2 for Tuesday.
       Common interview trick — they sound similar but return different things!

  Q17. How do you add N days to a Date object?
  ANS: date.setDate(date.getDate() + N)
       JavaScript handles month/year overflow automatically.
       Always copy first to avoid mutating: let copy = new Date(original)

  Q18. How do you measure execution time in JavaScript?
  ANS: Using Date.now():
       let start = Date.now(); doWork(); let end = Date.now() - start;
       Or using console.time("label") / console.timeEnd("label") for quick timing.
       For high-precision: performance.now() (browser/Node.js).

  Q19. What does Number("") return and why?
  ANS: 0. The empty string coerces to 0 in numeric context.
       Other coercions: Number(null)=0, Number(false)=0, Number(true)=1,
       Number(undefined)=NaN, Number("abc")=NaN.

  Q20. What does new Date(2026, 0, 1) create?
  ANS: January 1, 2026. Month is 0-indexed (0=January).
       Common gotcha: new Date(2026, 1, 1) creates FEBRUARY 1, not January 1!
*/


// ============================================================
// SECTION 8: ONE-WORD / SHORT ANSWER Q&A — MASTER LIST
// ============================================================

/*
  ==================== NUMBERS ====================
  Q: typeof NaN?                                   A: "number"
  Q: 1/0 in JavaScript?                            A: Infinity
  Q: NaN === NaN?                                  A: false
  Q: 0.1 + 0.2 === 0.3?                            A: false
  Q: Method to check NaN without coercion?         A: Number.isNaN()
  Q: Number.MAX_SAFE_INTEGER value?                A: 9007199254740991
  Q: Type for integers beyond MAX_SAFE_INTEGER?   A: BigInt
  Q: Number("") returns?                           A: 0
  Q: Number(null) returns?                         A: 0
  Q: Number(undefined) returns?                    A: NaN
  Q: parseInt("42px") returns?                     A: 42
  Q: parseFloat("3.14abc") returns?                A: 3.14
  Q: (3.14).toFixed(1) returns — type?             A: String "3.1"
  Q: (255).toString(16) returns?                   A: "ff"
  Q: parseInt("1010", 2) returns?                  A: 10 (binary to decimal)
  Q: Number.isInteger(3.0)?                        A: true
  Q: isNaN("hello")?                               A: true (coerces to NaN)
  Q: Number.isNaN("hello")?                        A: false (no coercion)

  ==================== MATH ====================
  Q: Math.PI value (approx)?                       A: 3.14159...
  Q: Math.floor(4.9)?                              A: 4
  Q: Math.ceil(4.1)?                               A: 5
  Q: Math.round(4.5)?                              A: 5
  Q: Math.round(-4.5)?                             A: -4
  Q: Math.trunc(-4.9)?                             A: -4
  Q: Math.abs(-100)?                               A: 100
  Q: Math.sqrt(144)?                               A: 12
  Q: Math.max() with no args?                      A: -Infinity
  Q: Math.min() with no args?                      A: Infinity
  Q: Math.random() range?                          A: [0, 1) — 0 inclusive 1 exclusive
  Q: Is Math a constructor?                        A: No
  Q: Math.pow(2, 10)?                              A: 1024
  Q: Math.sqrt(-1)?                                A: NaN
  Q: Formula for random int 1-N?                   A: Math.floor(Math.random()*N) + 1
  Q: Is Math.random() cryptographically secure?    A: No

  ==================== DATE ====================
  Q: getMonth() for January?                       A: 0 (0-indexed!)
  Q: getMonth() for December?                      A: 11
  Q: getDay() for Sunday?                          A: 0
  Q: getDay() for Saturday?                        A: 6
  Q: getDate() vs getDay()?                        A: getDate=day of month, getDay=day of week
  Q: Unix Epoch start date?                        A: Jan 1, 1970 UTC
  Q: Date.now() returns?                           A: Milliseconds since epoch (number)
  Q: new Date() returns?                           A: Date object
  Q: toISOString() timezone?                       A: UTC
  Q: Do date setters mutate the original?          A: Yes
  Q: new Date(2026, 0, 1) — what date?             A: January 1, 2026
  Q: new Date(2026, 1, 1) — what date?             A: February 1, 2026 (month 1!)
  Q: getFullYear() vs getYear()?                   A: Always use getFullYear()
  Q: Method to get ms since epoch from a Date?     A: getTime()
*/


// ============================================================
// SECTION 9: QUICK REVISION MCQ — 25 Questions
// ============================================================

/*
  [QUICK REVISION — Answer before moving to Day 5]

   1. Math.floor(-4.1) returns:
      a) -4   b) -5   c) 4   d) 5
      ANS: b) -5 — floor goes toward -Infinity

   2. (42).toFixed(2) returns:
      a) 42   b) 42.00   c) "42.00"   d) "42"
      ANS: c) "42.00" — toFixed returns a STRING

   3. parseInt("0xFF", 16) returns:
      a) 0   b) 16   c) 255   d) NaN
      ANS: c) 255

   4. What is Math.round(0.5)?
      a) 0   b) 1   c) 0.5   d) NaN
      ANS: b) 1 — ties round up

   5. Number.isNaN(undefined) returns:
      a) true   b) false   c) NaN   d) TypeError
      ANS: b) false — undefined is not NaN (use Number.isNaN strictly)

   6. new Date(2026, 0, 1).getMonth() returns:
      a) 1   b) 0   c) 2026   d) January
      ANS: b) 0 — January is month 0

   7. Math.max(1, 2, 3) returns:
      a) 1   b) 2   c) 3   d) [1,2,3]
      ANS: c) 3

   8. typeof Infinity returns:
      a) "Infinity"   b) "number"   c) "undefined"   d) "object"
      ANS: b) "number"

   9. Math.sqrt(0) returns:
      a) 1   b) NaN   c) undefined   d) 0
      ANS: d) 0

   10. parseFloat("  3.14  ") returns:
       a) NaN   b) 3   c) 3.14   d) "3.14"
       ANS: c) 3.14 — whitespace is trimmed

   11. Date.now() returns the type:
       a) String   b) Date object   c) Number   d) Array
       ANS: c) Number (milliseconds since epoch)

   12. getDay() for Sunday is:
       a) 7   b) 6   c) 1   d) 0
       ANS: d) 0

   13. Math.ceil(-4.9) returns:
       a) -5   b) -4   c) 4   d) 5
       ANS: b) -4 — ceil goes toward +Infinity

   14. Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2?
       a) false   b) true   c) NaN   d) Error
       ANS: b) true — beyond safe range, precision is lost!

   15. Which method is NOT on the Math object?
       a) Math.round()   b) Math.random()   c) Math.floor()   d) Math.parseInt()
       ANS: d) Math.parseInt() — parseInt() is a global function, not on Math

   16. new Date(2026, 11, 31) represents:
       a) November 31, 2026   b) December 31, 2026
       c) January 31, 2026   d) Invalid date
       ANS: b) December 31, 2026 — month 11 = December

   17. (3.14159).toPrecision(4) returns:
       a) "3.14"   b) "3.142"   c) "3.1416"   d) "3.14159"
       ANS: b) "3.142" — 4 significant digits

   18. Math.trunc(4.9) returns:
       a) 5   b) 4   c) 4.9   d) -4
       ANS: b) 4 — removes decimal

   19. Which is the fastest way to get current time in ms?
       a) new Date().getTime()   b) Date.now()
       c) new Date().valueOf()   d) All are equivalent in speed; b is preferred
       ANS: d) All return the same value; Date.now() is simplest/fastest

   20. Math.random() * 6 gives values from:
       a) 1 to 6   b) 0 to 5   c) 0 (inclusive) to 6 (exclusive)   d) 1 to 5
       ANS: c) 0 (inclusive) to 6 (exclusive) [0, 6)

   21. Number.isFinite("100") returns:
       a) true   b) false   c) NaN   d) TypeError
       ANS: b) false — strict check, "100" is a string not a finite number

   22. 10 % 3 returns:
       a) 3   b) 1   c) 3.33   d) 0
       ANS: b) 1 — modulus (remainder of 10/3)

   23. toLocaleDateString() uses:
       a) UTC timezone   b) ISO 8601 format
       c) The system's local timezone and locale   d) GMT only
       ANS: c) Local timezone and locale

   24. What does date.setDate(0) do?
       a) Sets to January 1   b) Throws an error
       c) Sets to last day of previous month   d) Sets to first of the month
       ANS: c) Sets to last day of previous month (day 0 = prev month's last day)

   25. Math.abs(-Infinity) returns:
       a) -Infinity   b) NaN   c) Infinity   d) 0
       ANS: c) Infinity — absolute value of -Infinity is Infinity
*/


// ============================================================
// SECTION 10: PRACTICE EXERCISES WITH SOLUTIONS
// ============================================================

// ─────────────────────────────────────────────────────────
// EXERCISE 1: Number Detective
// What is the output? Predict BEFORE running.
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 1: Number Detective ---");
console.log(0.1 + 0.2 === 0.3);       // false
console.log(typeof NaN);               // "number"
console.log(NaN === NaN);              // false
console.log(Number(""));               // 0
console.log(parseInt("10", 2));        // 2 (binary 10 = decimal 2)
console.log(Math.max());               // -Infinity
console.log(1 / 0);                    // Infinity
console.log(-1 / 0);                   // -Infinity
console.log(Infinity + Infinity);      // Infinity
console.log(Infinity - Infinity);      // NaN

// ─────────────────────────────────────────────────────────
// EXERCISE 2: Rounding Showdown
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 2: Rounding Showdown ---");
let values2 = [4.1, 4.5, 4.9, -4.1, -4.5, -4.9];
values2.forEach(v => {
  console.log(
    `${String(v).padEnd(5)} → round:${Math.round(v).toString().padStart(3)} ` +
    `ceil:${Math.ceil(v).toString().padStart(3)} ` +
    `floor:${Math.floor(v).toString().padStart(3)} ` +
    `trunc:${Math.trunc(v).toString().padStart(3)}`
  );
});

// ─────────────────────────────────────────────────────────
// EXERCISE 3: Date Formatter — Build a full date display
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 3: Full Date Display ---");
function fullDateDisplay(dateStr) {
  const dayNames2   = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const monthNames2 = ["January","February","March","April","May","June",
                       "July","August","September","October","November","December"];
  let d2 = new Date(dateStr);
  let dayName   = dayNames2[d2.getDay()];
  let date2     = d2.getDate();
  let monthName = monthNames2[d2.getMonth()];
  let year2     = d2.getFullYear();
  // Ordinal suffix
  let suffix = ["th","st","nd","rd"][(date2 % 100 > 10 && date2 % 100 < 14) ? 0 : Math.min(date2 % 10, 3)] || "th";
  return `${dayName}, ${date2}${suffix} ${monthName} ${year2}`;
}
console.log(fullDateDisplay("2026-05-26"));   // "Tuesday, 26th May 2026"
console.log(fullDateDisplay("2026-01-01"));   // "Thursday, 1st January 2026"
console.log(fullDateDisplay("2026-03-22"));   // "Sunday, 22nd March 2026"

// ─────────────────────────────────────────────────────────
// EXERCISE 4: Statistics Calculator
// Find min, max, sum, average, and median of an array
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 4: Statistics ---");
function stats(numbers) {
  if (!numbers.length) return null;
  let sorted = [...numbers].sort((a, b) => a - b);
  let sum    = numbers.reduce((acc, n) => acc + n, 0);
  let mean   = sum / numbers.length;
  let mid    = Math.floor(sorted.length / 2);
  let median = sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
  return {
    min:    Math.min(...numbers),
    max:    Math.max(...numbers),
    sum:    parseFloat(sum.toFixed(2)),
    mean:   parseFloat(mean.toFixed(2)),
    median: parseFloat(median.toFixed(2))
  };
}

let scores2 = [85, 92, 78, 95, 88, 71, 90, 83];
let result2 = stats(scores2);
console.log(`Min: ${result2.min}, Max: ${result2.max}`);  // 71, 95
console.log(`Sum: ${result2.sum}, Mean: ${result2.mean}`); // 682, 85.25
console.log(`Median: ${result2.median}`);                  // 86.5

// ─────────────────────────────────────────────────────────
// EXERCISE 5: Generate a password with random characters
// ─────────────────────────────────────────────────────────
console.log("\n--- Exercise 5: Password Generator ---");
function generatePassword(length = 12) {
  const upper   = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower   = "abcdefghijklmnopqrstuvwxyz";
  const digits  = "0123456789";
  const symbols = "!@#$%^&*";
  const all     = upper + lower + digits + symbols;

  // Ensure at least one of each type
  let password = [
    upper[Math.floor(Math.random() * upper.length)],
    lower[Math.floor(Math.random() * lower.length)],
    digits[Math.floor(Math.random() * digits.length)],
    symbols[Math.floor(Math.random() * symbols.length)]
  ];

  // Fill the rest randomly
  for (let i = 4; i < length; i++) {
    password.push(all[Math.floor(Math.random() * all.length)]);
  }

  // Shuffle so the first 4 aren't always in fixed positions
  return password.sort(() => Math.random() - 0.5).join("");
}
console.log(generatePassword());     // e.g. "aT3#kPm9@Qx!"
console.log(generatePassword(8));    // 8-char password
console.log(generatePassword(16));   // 16-char password


// ============================================================
// END OF DAY 4
// ============================================================
/*
  ✅ DAY 4 COMPLETE — Numbers, Math & Date

  KEY TAKEAWAYS:
  ─────────────
  1.  All numbers in JS are 64-bit IEEE 754 floats — integers AND decimals.
  2.  0.1 + 0.2 !== 0.3 — floating-point precision is a real issue.
  3.  NaN is type "number" and is NOT equal to itself — use Number.isNaN().
  4.  Always use Number.isNaN() over global isNaN() (no coercion).
  5.  toFixed() returns a STRING — parse it if you need to do math after.
  6.  parseInt() stops at first non-digit; Number() requires the whole value.
  7.  Math.floor() vs Math.trunc() differ ONLY for negative numbers.
  8.  Math.max(...array) and Math.min(...array) use spread to handle arrays.
  9.  Math.random() is [0,1) — NOT cryptographically secure.
  10. getMonth() is 0-indexed (Jan=0, Dec=11) — ALWAYS add 1 for display.
  11. getDate() = day of month (1-31); getDay() = day of week (0=Sun).
  12. Date.now() = number (ms); new Date() = Date object.
  13. toISOString() is always UTC — may differ from your local date.
  14. Date setters mutate the object — copy first if needed.
  15. Date arithmetic: subtract two Dates to get ms difference.

  NEXT: Day 5 — Control Flow: Conditionals & Loops
*/
