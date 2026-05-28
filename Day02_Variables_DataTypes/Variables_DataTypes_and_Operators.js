// ============================================================
//  DAY 2 - Variables, Data Types & Operators
//  JavaScript + Playwright Training
//  [ Complete Beginner to Interview-Ready ]
// ============================================================
// HOW TO USE THIS FILE:
//   - Read each section carefully (explanations are in comments)
//   - Run examples: node "Variables_DataTypes_and_Operators.js"
//   - Answer MCQs and Interview Questions in your mind / notebook
//   - Complete coding exercises at the bottom
// ============================================================


// ============================================================
// SECTION 1: VARIABLES — var, let, const
// ============================================================

/*
  A VARIABLE is a named container that stores a value in memory.
  In JavaScript, there are THREE ways to declare a variable:

  ┌─────────┬──────────────┬─────────────┬───────────────┬──────────────┐
  │ Keyword │ Scope        │ Hoisting    │ Re-declarable │ Re-assignable│
  ├─────────┼──────────────┼─────────────┼───────────────┼──────────────┤
  │ var     │ Function     │ Yes (undef) │ Yes           │ Yes          │
  │ let     │ Block { }    │ No (TDZ)    │ No            │ Yes          │
  │ const   │ Block { }    │ No (TDZ)    │ No            │ No           │
  └─────────┴──────────────┴─────────────┴───────────────┴──────────────┘

  TDZ = Temporal Dead Zone (variable exists but cannot be accessed before declaration)
*/

// --- VAR (Old way — avoid in modern JS) ---
var city = "Mumbai";
var city = "Pune";       // ✅ Re-declaration allowed (causes bugs!)
city = "Delhi";          // ✅ Re-assignment allowed
console.log("var city:", city);  // Delhi

// var is FUNCTION scoped (not block scoped)
function varDemo() {
  if (true) {
    var insideIf = "I am var";   // declared inside block
  }
  console.log(insideIf);  // ✅ Still accessible OUTSIDE the if block!
}
varDemo();

// --- LET (Modern — use for values that change) ---
let score = 100;
// let score = 200;      // ❌ SyntaxError: Cannot re-declare 'score'
score = 200;             // ✅ Re-assignment is fine
console.log("let score:", score);  // 200

// let is BLOCK scoped
if (true) {
  let blockVar = "I am let";
  console.log(blockVar);   // ✅ Accessible inside block
}
// console.log(blockVar);  // ❌ ReferenceError: blockVar is not defined

// --- CONST (Modern — use for values that DO NOT change) ---
const PI = 3.14159;
// PI = 3;               // ❌ TypeError: Assignment to constant variable
// const PI = 3;         // ❌ SyntaxError: Cannot re-declare 'PI'
console.log("const PI:", PI);

// IMPORTANT: const with OBJECTS — the reference is fixed, but properties can change!
const user = { name: "Animesh", role: "Trainer" };
user.role = "Senior Trainer";   // ✅ Mutating property is allowed
// user = {};                   // ❌ Re-assigning the reference is NOT allowed
console.log("const user:", user);  // { name: 'Animesh', role: 'Senior Trainer' }

// const with ARRAYS — same rule: can push/pop, cannot reassign
const tools = ["Playwright", "Jest"];
tools.push("Cypress");           // ✅ Allowed
// tools = ["Selenium"];         // ❌ Not allowed
console.log("const tools:", tools);

// --- HOISTING ---
/*
  Hoisting is JavaScript's behavior of moving DECLARATIONS to the top
  of their scope BEFORE code executes.

  var    → hoisted AND initialized to undefined
  let    → hoisted but NOT initialized (TDZ — throws ReferenceError if accessed early)
  const  → hoisted but NOT initialized (TDZ — throws ReferenceError if accessed early)
  function declarations → fully hoisted (can call before declaration)
*/

console.log("\n--- Hoisting Demo ---");
console.log(hoistedVar);   // undefined (var hoisted, initialized to undefined)
var hoistedVar = "Hello";
console.log(hoistedVar);   // Hello

// console.log(hoistedLet); // ❌ ReferenceError: Cannot access 'hoistedLet' before initialization
let hoistedLet = "World";

// Function hoisting — works perfectly
console.log(hoistedFn());  // "I am hoisted!" — called BEFORE declaration
function hoistedFn() {
  return "I am hoisted!";
}

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Variables
// -------------------------------------------------------
/*
  Q1. What is the difference between var, let, and const?
  ANS: var: function-scoped, hoisted with undefined, can be re-declared and re-assigned.
       let: block-scoped, hoisted but in TDZ (ReferenceError if accessed early),
            can be re-assigned but not re-declared.
       const: block-scoped, hoisted but in TDZ, cannot be re-assigned or re-declared.

  Q2. What is hoisting in JavaScript?
  ANS: Hoisting is JS's default behavior of moving variable and function
       declarations to the top of their scope before code runs. var is
       initialized to undefined; let/const stay in TDZ until the declaration line.

  Q3. What is the Temporal Dead Zone (TDZ)?
  ANS: TDZ is the period between entering a scope and the actual declaration
       of a let/const variable. Accessing it during this period throws a
       ReferenceError. It exists to catch bugs from using variables before declaring them.

  Q4. Can you change the properties of a const object?
  ANS: Yes. const prevents reassignment of the variable reference, but the
       object itself is mutable. Use Object.freeze() to prevent property changes.

  Q5. Why should you avoid var in modern JavaScript?
  ANS: var is function-scoped (not block-scoped), gets hoisted with undefined,
       can be re-declared (causing silent bugs), and leaks out of if/for blocks.
       let and const fix all these issues.
*/

// -------------------------------------------------------
//  MCQ — Variables
// -------------------------------------------------------
/*
  1. What is the output?
     console.log(x); var x = 5;
     a) 5   b) ReferenceError   c) undefined   d) null
     ANSWER: c) undefined — var is hoisted and initialized to undefined

  2. Which keyword is BLOCK scoped?
     a) var   b) let   c) Both var and let   d) Neither
     ANSWER: b) let

  3. const prevents:
     a) Changing object properties   b) Re-assigning the variable reference
     c) Both                         d) Neither
     ANSWER: b) Re-assigning the variable reference

  4. What happens if you access a let variable before its declaration?
     a) Returns undefined   b) Returns null
     c) ReferenceError      d) SyntaxError
     ANSWER: c) ReferenceError (Temporal Dead Zone)

  5. Which of the following is valid?
     a) const x = 5; x = 10;
     b) let x = 5; let x = 10;
     c) const arr = []; arr.push(1);
     d) var x = 1; var x = 2; (in strict mode)
     ANSWER: c) const arr = []; arr.push(1); — mutation is allowed

  6. Function declarations are:
     a) Not hoisted               b) Hoisted but as undefined
     c) Fully hoisted             d) Only hoisted in strict mode
     ANSWER: c) Fully hoisted
*/


// ============================================================
// SECTION 2: PRIMITIVE DATA TYPES
// ============================================================

/*
  JavaScript has 7 PRIMITIVE data types.
  Primitives are IMMUTABLE (cannot be changed) and stored by VALUE.

  data types define the kind of value a variable can store.

  ┌───────────┬─────────────────────────────────────────────────────┐
  │  Type     │  Description & Example                              │
  ├───────────┼─────────────────────────────────────────────────────┤
  │ String    │ Text: "hello", 'world', `template`                  │
  │ Number    │ Integers & floats: 42, 3.14, NaN, Infinity          │
  │ Boolean   │ true or false only                                  │
  │ undefined │ Variable declared but NOT assigned a value          │
  │ null      │ Intentional absence of value (assigned by developer)│
  │ Symbol    │ Unique identifier (ES6) — Symbol("id")              │
  │ BigInt    │ Very large integers (ES2020) — 9007199254740991n     │
  └───────────┴─────────────────────────────────────────────────────┘

  Everything else (Arrays, Objects, Functions) are NON-PRIMITIVE (Reference types).
*/

// STRING
let firstName = "Animesh";         // double quotes
let lastName  = 'Kumar';           // single quotes
let fullName  = `${firstName} ${lastName}`;  // template literal (ES6)
console.log("\n--- Data Types ---");
console.log("String:", firstName, typeof firstName);    // string

// NUMBER
let age        = 30;
let price      = 99.99;
let notANumber = NaN;               // result of invalid math: "abc" * 2
let infinite   = Infinity;          // result of: 1 / 0
console.log("Number:", age, typeof age);                // number
console.log("NaN:", notANumber, typeof notANumber);     // number (quirk!)
console.log("Infinity:", infinite, typeof infinite);    // number

// BOOLEAN
let isLoggedIn  = true;
let isAdmin     = false;
console.log("Boolean:", isLoggedIn, typeof isLoggedIn); // boolean

// UNDEFINED
let declared;                       // declared but not assigned
let declared2 = undefined;          // explicitly set to undefined
console.log("undefined:", declared, typeof declared);   // undefined

// NULL
let emptyValue = null;              // intentional empty value
console.log("null:", emptyValue, typeof emptyValue);    // object ← famous JS bug!

// SYMBOL (ES6) — always unique
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log("Symbol:", id1 === id2);  // false — every Symbol is unique!
console.log("Symbol type:", typeof id1);  // symbol

// BIGINT (ES2020) — for integers larger than Number.MAX_SAFE_INTEGER
let bigNumber = 9007199254740991n;  // 'n' suffix makes it BigInt
let bigCalc   = bigNumber + 1n;
console.log("BigInt:", bigCalc, typeof bigCalc);  // bigint

// --- NULL vs UNDEFINED ---
/*
  undefined → variable declared but not given a value (JS assigns this automatically)
  null      → developer INTENTIONALLY assigned no value (you chose this)

  typeof null      === "object"    ← Bug in JS since 1995, kept for compatibility
  typeof undefined === "undefined"

  null == undefined   → true  (loose equality — both are "empty")
  null === undefined  → false (strict equality — different types)
*/
console.log("\n--- null vs undefined ---");
console.log(null == undefined);    // true
console.log(null === undefined);   // false
console.log(typeof null);          // "object" — historic bug in JS!
console.log(typeof undefined);     // "undefined"

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Data Types
// -------------------------------------------------------
/*
  Q1. How many primitive data types does JavaScript have? Name them.
  ANS: 7 primitives: String, Number, Boolean, undefined, null, Symbol, BigInt.

  Q2. What is the difference between null and undefined?
  ANS: undefined means a variable was declared but never assigned a value.
       null is an intentional assignment by the developer to represent
       "no value" or "empty". typeof null is "object" (a historic JS bug).

  Q3. Why does typeof null return "object"?
  ANS: This is a well-known bug from JavaScript's original 1995 implementation.
       The internal type tag for null was 0, which was also the tag for objects.
       It was never fixed to maintain backward compatibility.

  Q4. What is NaN and what is its type?
  ANS: NaN stands for "Not a Number". It is the result of invalid mathematical
       operations like "abc" * 2 or 0/0. Its typeof is "number" — another JS quirk.
       Use Number.isNaN() to check for NaN (not isNaN() which has coercion issues).

  Q5. What is Symbol used for in JavaScript?
  ANS: Symbol creates guaranteed unique identifiers. Used for:
       - Object property keys that won't conflict
       - Defining well-known behaviors (Symbol.iterator, Symbol.toPrimitive)
       - Private-like properties in objects

  Q6. What is BigInt and when do you use it?
  ANS: BigInt handles integers larger than Number.MAX_SAFE_INTEGER (2^53 - 1).
       Used in financial calculations, cryptography, or working with very large IDs.
       Created by appending 'n': 12345678901234567890n
*/

// -------------------------------------------------------
//  MCQ — Data Types
// -------------------------------------------------------
/*
  1. typeof null returns:
     a) "null"   b) "undefined"   c) "object"   d) "empty"
     ANSWER: c) "object" — historic JS bug

  2. typeof NaN returns:
     a) "NaN"   b) "undefined"   c) "string"   d) "number"
     ANSWER: d) "number"

  3. How many primitive types does JavaScript have?
     a) 5   b) 6   c) 7   d) 8
     ANSWER: c) 7

  4. Which of the following is FALSE?
     a) null == undefined is true
     b) null === undefined is false
     c) typeof undefined is "undefined"
     d) typeof null is "null"
     ANSWER: d) typeof null is "null" — it returns "object"

  5. What is the output of: let x; console.log(typeof x);
     a) null   b) "object"   c) "undefined"   d) ReferenceError
     ANSWER: c) "undefined"

  6. BigInt is created by:
     a) BigInt(123)   b) 123n   c) Both a and b   d) big(123)
     ANSWER: c) Both a and b

  7. Symbol("x") === Symbol("x") is:
     a) true   b) false   c) throws error   d) undefined
     ANSWER: b) false — every Symbol is unique
*/


// ============================================================
// SECTION 3: typeof OPERATOR
// ============================================================

/*
  typeof returns a STRING describing the type of a value.
  Syntax: typeof value   OR   typeof(value)

  RESULTS:
  typeof "hello"         → "string"
  typeof 42              → "number"
  typeof true            → "boolean"
  typeof undefined       → "undefined"
  typeof null            → "object"    ← BUG (should be "null")
  typeof Symbol()        → "symbol"
  typeof 42n             → "bigint"
  typeof {}              → "object"
  typeof []              → "object"    ← Arrays are objects!
  typeof function(){}    → "function"
*/

console.log("\n--- typeof operator ---");
console.log(typeof "hello");         // string
console.log(typeof 42);              // number
console.log(typeof 3.14);            // number
console.log(typeof true);            // boolean
console.log(typeof undefined);       // undefined
console.log(typeof null);            // object  ← famous bug!
console.log(typeof Symbol("s"));     // symbol
console.log(typeof 42n);             // bigint
console.log(typeof {});              // object
console.log(typeof []);              // object  ← arrays are objects!
console.log(typeof function(){});    // function

// Checking for array properly (typeof [] gives "object"):
console.log(Array.isArray([]));      // true  ← correct way to check for array
console.log(Array.isArray({}));      // false

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — typeof
// -------------------------------------------------------
/*
  Q1. What does typeof [] return? How do you properly check for an array?
  ANS: typeof [] returns "object" because arrays are objects in JS.
       To properly check: use Array.isArray(value) which returns true/false.

  Q2. What does typeof function(){} return?
  ANS: "function" — functions are technically objects in JS, but typeof
       gives them their own special return value of "function".

  Q3. How do you check if a value is null?
  ANS: Use strict equality: value === null
       You cannot use typeof null because it returns "object".
*/

// -------------------------------------------------------
//  MCQ — typeof
// -------------------------------------------------------
/*
  1. typeof [] returns:
     a) "array"   b) "object"   c) "list"   d) "collection"
     ANSWER: b) "object"

  2. The correct way to check if something is an array:
     a) typeof arr === "array"   b) arr instanceof Array
     c) Array.isArray(arr)       d) Both b and c
     ANSWER: d) Both b and c (Array.isArray is preferred)

  3. typeof function(){} returns:
     a) "object"   b) "class"   c) "function"   d) "callable"
     ANSWER: c) "function"

  4. What does typeof undefined return?
     a) "null"   b) "object"   c) "undefined"   d) throws error
     ANSWER: c) "undefined"
*/


// ============================================================
// SECTION 4: TYPE COERCION & TYPE CONVERSION
// ============================================================

/*
  TYPE COERCION   = JavaScript AUTOMATICALLY converts one type to another
                    (implicit, happens without you asking)

  TYPE CONVERSION = YOU EXPLICITLY convert one type to another
                    (explicit, using Number(), String(), Boolean(), etc.)
*/

console.log("\n--- Type Coercion (Implicit) ---");

// String + Number → String (+ operator triggers string concatenation)
console.log("5" + 3);          // "53"  ← number 3 coerced to string
console.log("5" + true);       // "5true"
console.log("5" + null);       // "5null"
console.log("5" + undefined);  // "5undefined"

// Other operators (-,*,/,%) → Number (tries to convert to number)
console.log("5" - 3);          // 2     ← "5" coerced to number 5
console.log("5" * "2");        // 10    ← both coerced to numbers
console.log("5" / "2");        // 2.5
console.log("abc" - 1);        // NaN   ← "abc" can't become a number

// Boolean coercion in conditions
if ("") console.log("empty string is truthy");
else    console.log("empty string is FALSY");    // prints this

if (0)   console.log("0 is truthy");
else     console.log("0 is FALSY");              // prints this

if ("hello") console.log("non-empty string is TRUTHY");  // prints this

/*
  FALSY VALUES (6 total — memorize these!):
  false, 0, "" (empty string), null, undefined, NaN

  TRUTHY VALUES: everything else
  "0", "false", [], {}, -1, Infinity → ALL TRUTHY
*/

console.log("\n--- Falsy vs Truthy ---");
const falsyValues = [false, 0, "", null, undefined, NaN];
falsyValues.forEach(val => {
  console.log(`${String(val).padEnd(10)} → ${val ? "TRUTHY" : "FALSY"}`);
});

// TRUTHY surprises:
console.log("\n--- Truthy Surprises ---");
console.log(Boolean("0"));      // true  ← "0" is a non-empty string!
console.log(Boolean([]));       // true  ← empty array is truthy!
console.log(Boolean({}));       // true  ← empty object is truthy!
console.log(Boolean(-1));       // true  ← any non-zero number is truthy!

// --- EXPLICIT TYPE CONVERSION ---
console.log("\n--- Type Conversion (Explicit) ---");

// To NUMBER:
console.log(Number("42"));       // 42
console.log(Number("3.14"));     // 3.14
console.log(Number(""));         // 0
console.log(Number("abc"));      // NaN
console.log(Number(true));       // 1
console.log(Number(false));      // 0
console.log(Number(null));       // 0
console.log(Number(undefined));  // NaN

console.log(parseInt("42px"));   // 42   ← stops at first non-numeric char
console.log(parseInt("3.9"));    // 3    ← integer only, truncates decimal
console.log(parseFloat("3.14abc")); // 3.14

// To STRING:
console.log(String(42));         // "42"
console.log(String(true));       // "true"
console.log(String(null));       // "null"
console.log(String(undefined));  // "undefined"
console.log((42).toString());    // "42"
console.log((255).toString(16)); // "ff" ← convert to hex!
console.log((8).toString(2));    // "1000" ← convert to binary!

// To BOOLEAN:
console.log(Boolean(1));         // true
console.log(Boolean(0));         // false
console.log(Boolean("hello"));   // true
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean([]));        // true  ← surprise!

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Type Coercion
// -------------------------------------------------------
/*
  Q1. What is the difference between type coercion and type conversion?
  ANS: Type coercion is implicit (automatic) — JS does it without being asked,
       e.g., "5" + 3 = "53". Type conversion is explicit — developer does it
       manually using Number(), String(), Boolean(), parseInt(), etc.

  Q2. What are the 6 falsy values in JavaScript?
  ANS: false, 0, "" (empty string), null, undefined, NaN
       Everything else is truthy, including "0", [], {}, -1, Infinity.

  Q3. What is the output of "5" - "3" and why?
  ANS: 2 (number). The - operator always tries to convert operands to numbers.
       "5" becomes 5 and "3" becomes 3, then 5 - 3 = 2.

  Q4. What is the output of "5" + 3 and why?
  ANS: "53" (string). The + operator with a string triggers string concatenation.
       3 is coerced to "3", then "5" + "3" = "53".

  Q5. What is the difference between parseInt() and Number()?
  ANS: parseInt() parses left-to-right, stops at first non-numeric character:
       parseInt("42px") = 42. Number() converts the entire string — if ANY
       non-numeric char exists, it returns NaN: Number("42px") = NaN.
*/

// -------------------------------------------------------
//  MCQ — Type Coercion
// -------------------------------------------------------
/*
  1. What is the output of: console.log("5" + 3)?
     a) 8   b) "53"   c) "8"   d) NaN
     ANSWER: b) "53"

  2. What is the output of: console.log("5" - 3)?
     a) "53"   b) "2"   c) 2   d) NaN
     ANSWER: c) 2

  3. Which of these is FALSY?
     a) "false"   b) -1   c) []   d) 0
     ANSWER: d) 0

  4. Boolean([]) returns:
     a) false   b) true   c) null   d) undefined
     ANSWER: b) true — empty array is truthy

  5. parseInt("3.9") returns:
     a) 3.9   b) 4   c) 3   d) NaN
     ANSWER: c) 3 — parseInt truncates the decimal

  6. Number(null) returns:
     a) NaN   b) null   c) undefined   d) 0
     ANSWER: d) 0

  7. Number(undefined) returns:
     a) 0   b) null   c) NaN   d) undefined
     ANSWER: c) NaN
*/


// ============================================================
// SECTION 5: OPERATORS
// ============================================================

// ─────────────────────────────────
// 5A. ARITHMETIC OPERATORS
// ─────────────────────────────────
/*
  +   Addition (also string concatenation)
  -   Subtraction
  *   Multiplication
  /   Division
  %   Modulus (remainder after division)
  **  Exponentiation (ES2016)
  ++  Increment (prefix: ++x, postfix: x++)
  --  Decrement (prefix: --x, postfix: x--)
*/

console.log("\n--- Arithmetic Operators ---");
let a = 10, b = 3;
console.log(a + b);    // 13
console.log(a - b);    // 7
console.log(a * b);    // 30
console.log(a / b);    // 3.3333...
console.log(a % b);    // 1  ← remainder of 10/3
console.log(a ** b);   // 1000 (10 to the power of 3)
console.log(2 ** 8);   // 256 (2^8 — useful in bit calculations)

// INCREMENT / DECREMENT
let count = 5;
console.log(count++);  // 5  ← returns THEN increments (post-increment)
console.log(count);    // 6
console.log(++count);  // 7  ← increments THEN returns (pre-increment)

let num = 5;
console.log(num--);    // 5  ← returns THEN decrements
console.log(num);      // 4

// Modulus practical use — check even/odd, cycle through values
console.log(10 % 2);   // 0 → even
console.log(11 % 2);   // 1 → odd
console.log(7  % 3);   // 1 → remainder

// ─────────────────────────────────
// 5B. ASSIGNMENT OPERATORS
// ─────────────────────────────────
/*
  =    Simple assignment
  +=   Add and assign     (x += 5  →  x = x + 5)
  -=   Subtract and assign
  *=   Multiply and assign
  /=   Divide and assign
  %=   Modulus and assign
  **=  Exponent and assign
*/

console.log("\n--- Assignment Operators ---");
let x = 10;
x += 5;   console.log("+=", x);   // 15
x -= 3;   console.log("-=", x);   // 12
x *= 2;   console.log("*=", x);   // 24
x /= 4;   console.log("/=", x);   // 6
x %= 4;   console.log("%=", x);   // 2
x **= 3;  console.log("**=", x);  // 8

// ─────────────────────────────────
// 5C. COMPARISON OPERATORS
// ─────────────────────────────────
/*
  ==   Loose equality  (checks VALUE only, allows type coercion)
  ===  Strict equality (checks VALUE AND TYPE — always prefer this!)
  !=   Loose inequality
  !==  Strict inequality
  >    Greater than
  <    Less than
  >=   Greater than or equal
  <=   Less than or equal

  RULE: ALWAYS use === and !== in JavaScript. Never use == unless you
        explicitly want type coercion (rare).
*/

console.log("\n--- Comparison Operators ---");

// == vs ===
console.log(5 == "5");     // true  ← "5" coerced to 5 (DANGEROUS!)
console.log(5 === "5");    // false ← different types
console.log(0 == false);   // true  ← false coerced to 0
console.log(0 === false);  // false ← different types
console.log(null == undefined);   // true  ← special JS rule
console.log(null === undefined);  // false ← different types
console.log(NaN == NaN);   // false ← NaN is not equal to anything, even itself!
console.log(NaN === NaN);  // false

// Checking for NaN properly:
console.log(Number.isNaN(NaN));        // true  ← correct way
console.log(Number.isNaN("hello"));    // false ← doesn't coerce
console.log(isNaN("hello"));           // true  ← isNaN coerces first (legacy)

// Regular comparisons
console.log(10 > 5);    // true
console.log(10 < 5);    // false
console.log(10 >= 10);  // true
console.log(5 <= 4);    // false

// String comparison (lexicographic — like dictionary order)
console.log("apple" < "banana");  // true  (a < b)
console.log("Z" < "a");           // true  (Z=90, a=97 in ASCII)

// ─────────────────────────────────
// 5D. LOGICAL OPERATORS
// ─────────────────────────────────
/*
  &&  AND  — returns first FALSY value, or last value if all truthy
  ||  OR   — returns first TRUTHY value, or last value if all falsy
  !   NOT  — inverts truthy/falsy

  SHORT-CIRCUIT EVALUATION:
  &&  stops at first falsy value (doesn't evaluate rest)
  ||  stops at first truthy value (doesn't evaluate rest)
*/

console.log("\n--- Logical Operators ---");

// AND (&&)
console.log(true && true);    // true
console.log(true && false);   // false
console.log(false && true);   // false
console.log(5 && "hello");    // "hello" ← returns last truthy value
console.log(0 && "hello");    // 0       ← returns first falsy value
console.log(null && "hello"); // null    ← returns first falsy value

// OR (||)
console.log(true || false);   // true
console.log(false || true);   // true
console.log(false || false);  // false
console.log(0 || "default");  // "default" ← returns first truthy value
console.log("" || "fallback");// "fallback"
console.log("hi" || "bye");   // "hi"       ← returns first truthy value

// NOT (!)
console.log(!true);            // false
console.log(!false);           // true
console.log(!0);               // true  (0 is falsy, !falsy = true)
console.log(!"");              // true
console.log(!"hello");         // false

// Double NOT (!!) — converts any value to its boolean equivalent
console.log(!!"hello");        // true
console.log(!!"");             // false
console.log(!!0);              // false
console.log(!!1);              // true

// Practical use — default values with ||
let username = "";
let displayName = username || "Anonymous";
console.log(displayName);   // "Anonymous"

// ─────────────────────────────────
// 5E. TERNARY OPERATOR
// ─────────────────────────────────
/*
  Syntax: condition ? valueIfTrue : valueIfFalse

  It is a SHORTHAND for if-else.
  Best used for SIMPLE conditions — don't nest deeply.
*/

console.log("\n--- Ternary Operator ---");

let userAge = 20;
let access = userAge >= 18 ? "Allowed" : "Denied";
console.log("Access:", access);   // Allowed

let temp = 35;
let weather = temp > 30 ? "Hot" : temp > 20 ? "Warm" : "Cold";
console.log("Weather:", weather);  // Hot

// Ternary vs if-else:
// if-else version:
let grade;
if (userAge >= 18) {
  grade = "Adult";
} else {
  grade = "Minor";
}

// Ternary version (cleaner for simple cases):
let grade2 = userAge >= 18 ? "Adult" : "Minor";
console.log(grade, grade2);  // Adult Adult

// ─────────────────────────────────
// 5F. NULLISH COALESCING OPERATOR (??) — ES2020
// ─────────────────────────────────
/*
  Syntax: value ?? defaultValue

  Returns the RIGHT side ONLY if the LEFT side is null OR undefined.
  UNLIKE ||, it does NOT treat 0, "", false as "empty" — only null/undefined!

  USE THIS when 0 or "" are valid values.
*/

console.log("\n--- Nullish Coalescing (??) ---");

let userScore = 0;
console.log(userScore || 100);   // 100  ← WRONG! || treats 0 as falsy
console.log(userScore ?? 100);   // 0    ← CORRECT! 0 is not null/undefined

let userName = "";
console.log(userName || "Guest");  // "Guest" ← || treats "" as falsy
console.log(userName ?? "Guest");  // ""      ← ?? only cares about null/undefined

let storedValue = null;
console.log(storedValue ?? "default");    // "default" ← null triggers ??
let storedValue2 = undefined;
console.log(storedValue2 ?? "default");   // "default" ← undefined triggers ??

// ─────────────────────────────────
// 5G. OPTIONAL CHAINING OPERATOR (?.) — ES2020
// ─────────────────────────────────
/*
  Syntax: object?.property
          object?.method()
          array?.[index]

  Returns undefined instead of throwing TypeError when accessing
  properties/methods on null or undefined values.

  VERY IMPORTANT in Playwright for handling elements that may not exist!
*/

console.log("\n--- Optional Chaining (?.) ---");

const userProfile = {
  name: "Animesh",
  address: {
    city: "Pune",
    zip: "411001"
  }
};

// Without optional chaining — crashes if property doesn't exist:
// console.log(userProfile.phone.number);  // ❌ TypeError: Cannot read properties of undefined

// With optional chaining — safely returns undefined:
console.log(userProfile.phone?.number);          // undefined (no crash!)
console.log(userProfile.address?.city);          // "Pune"
console.log(userProfile.address?.country?.code); // undefined (safe chaining)

// With arrays:
const users = [{ name: "Alice" }, { name: "Bob" }];
console.log(users?.[0]?.name);   // "Alice"
console.log(users?.[5]?.name);   // undefined (index 5 doesn't exist)

// With methods:
const obj = { greet: () => "Hello!" };
console.log(obj.greet?.());      // "Hello!"
console.log(obj.farewell?.());   // undefined (method doesn't exist)

// Combining ?? and ?. (very common pattern):
const config = null;
const timeout = config?.timeout ?? 3000;
console.log("Timeout:", timeout);   // 3000 (config is null, falls back to 3000)

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Operators
// -------------------------------------------------------
/*
  Q1. What is the difference between == and ===?
  ANS: == (loose equality) compares values after type coercion.
       === (strict equality) compares both value AND type with no coercion.
       Always prefer === to avoid unexpected bugs.
       e.g., 5 == "5" is true, but 5 === "5" is false.

  Q2. What does the || operator return?
  ANS: || returns the first TRUTHY value it finds. If all values are falsy,
       it returns the last value. It does NOT necessarily return true/false —
       it returns the actual value.
       e.g., 0 || "" || "default" returns "default".

  Q3. What is the difference between || and ??
  ANS: || returns right side if left side is ANY falsy value (0, "", false, null, undefined, NaN).
       ?? returns right side ONLY if left side is null or undefined.
       Use ?? when 0 or "" are valid values you want to keep.

  Q4. What is optional chaining (?.) and why is it useful?
  ANS: ?. safely accesses nested properties/methods. Instead of throwing
       TypeError when a property is null/undefined, it returns undefined.
       Very useful in Playwright: element?.getAttribute('href') won't crash
       if the element is null.

  Q5. What is the difference between ++x (pre-increment) and x++ (post-increment)?
  ANS: ++x increments first, then returns the new value.
       x++ returns the current value first, then increments.
       e.g., let x = 5; console.log(x++) → 5; console.log(x) → 6
             let x = 5; console.log(++x) → 6

  Q6. What is short-circuit evaluation?
  ANS: JS evaluates && and || lazily. For &&, if the left is falsy, the right
       is never evaluated. For ||, if the left is truthy, the right is never
       evaluated. Useful for conditional execution:
       isLoggedIn && showDashboard()  ← showDashboard only called if isLoggedIn is true
*/

// -------------------------------------------------------
//  MCQ — Operators
// -------------------------------------------------------
/*
  1. What is the output of: console.log(0 || "hello" || "world")?
     a) 0   b) "hello"   c) "world"   d) true
     ANSWER: b) "hello" — first truthy value

  2. What is the output of: console.log(0 ?? "default")?
     a) "default"   b) 0   c) null   d) undefined
     ANSWER: b) 0 — ?? only triggers for null/undefined, not 0

  3. What does NaN === NaN return?
     a) true   b) false   c) NaN   d) undefined
     ANSWER: b) false — NaN is not equal to anything including itself

  4. What is the output of: console.log(5 + "5")?
     a) 10   b) "55"   c) "5+5"   d) NaN
     ANSWER: b) "55"

  5. What is the output of: console.log(5 ** 3)?
     a) 15   b) 53   c) 125   d) 8
     ANSWER: c) 125 (5 to the power of 3)

  6. What does obj?.prop return if obj is null?
     a) null   b) TypeError   c) undefined   d) false
     ANSWER: c) undefined

  7. What is !!0?
     a) 0   b) 1   c) true   d) false
     ANSWER: d) false (! of 0 is true, ! of true is false)

  8. What is the output of: let x = 5; console.log(x++)?
     a) 6   b) 5   c) undefined   d) NaN
     ANSWER: b) 5 — post-increment returns current value, then increments
*/


// ============================================================
// SECTION 6: PRACTICE EXERCISES
// ============================================================

// ─────────────────────────────────────────────────────────
// EXERCISE 1 (Easy):
// Declare 3 variables using var, let, const.
// Assign your name, age, and city.
// Print them using a template literal.
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 1 Solution ---");
var myCity  = "Pune";
let myAge   = 30;
const myName = "Animesh";
console.log(`Name: ${myName}, Age: ${myAge}, City: ${myCity}`);

// ─────────────────────────────────────────────────────────
// EXERCISE 2 (Easy):
// Predict and verify: What is the type of each value?
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 2 Solution ---");
const values = [42, "hello", true, null, undefined, [], {}, NaN, Symbol("s"), 42n];
values.forEach(v => console.log(`typeof ${String(v).padEnd(12)} = ${typeof v}`));

// ─────────────────────────────────────────────────────────
// EXERCISE 3 (Easy):
// Swap two variables WITHOUT using a third variable.
// Approach 1: using destructuring (ES6)
// Approach 2: using arithmetic
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 3 Solution ---");
let p = 10, q = 20;
console.log("Before swap:", p, q);   // 10 20

// Approach 1 — Destructuring (cleanest way)
[p, q] = [q, p];
console.log("After swap (destructuring):", p, q);  // 20 10

// Approach 2 — Arithmetic (no third variable)
let m = 5, n = 8;
m = m + n;  // m = 13
n = m - n;  // n = 5
m = m - n;  // m = 8
console.log("After swap (arithmetic):", m, n);  // 8 5

// ─────────────────────────────────────────────────────────
// EXERCISE 4 (Easy):
// Check if a number is even or odd using ternary operator
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 4 Solution ---");
const checkEvenOdd = (num) => `${num} is ${num % 2 === 0 ? "Even" : "Odd"}`;
console.log(checkEvenOdd(10));   // 10 is Even
console.log(checkEvenOdd(7));    // 7 is Odd
console.log(checkEvenOdd(0));    // 0 is Even

// ─────────────────────────────────────────────────────────
// EXERCISE 5 (Medium):
// Convert string to number and number to string.
// Show at least 3 methods for each.
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 5 Solution ---");

// String → Number
const str = "42";
console.log("Number()   :", Number(str));       // 42
console.log("parseInt() :", parseInt(str));     // 42
console.log("+str       :", +str);              // 42 (unary + operator)

// Number → String
const n2 = 123;
console.log("String()       :", String(n2));    // "123"
console.log(".toString()    :", n2.toString()); // "123"
console.log("Template Lit.  :", `${n2}`);       // "123"

// ─────────────────────────────────────────────────────────
// EXERCISE 6 (Medium — Think & Predict):
// Predict output BEFORE running. Then verify.
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 6 — Predict the Output ---");
console.log(1 + "2" + 3);         // "123"  (left to right: 1+"2"="12", "12"+3="123")
console.log(1 + 2 + "3");         // "33"   (left to right: 1+2=3, 3+"3"="33")
console.log("3" - 1);             // 2      (- triggers numeric coercion)
console.log(true + true);         // 2      (true=1, 1+1=2)
console.log(true + false);        // 1      (true=1, false=0, 1+0=1)
console.log(null + 1);            // 1      (null=0 in numeric context)
console.log(undefined + 1);       // NaN    (undefined → NaN in numeric context)
console.log("" + null);           // "null" (string coercion)
console.log([] + []);             // ""     (arrays coerce to "" when used with +)
console.log({} + []);             // "[object Object]" or 0 (context dependent)

// ─────────────────────────────────────────────────────────
// EXERCISE 7 (Medium):
// Use ?? and ?. to safely read nested config values
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 7 Solution ---");
const appConfig = {
  timeout: 0,            // 0 is a valid value — not "empty"!
  database: {
    host: "localhost",
    port: null           // intentionally null
  }
  // retries is missing
};

// Use ?? (not ||) since timeout 0 is valid
console.log("Timeout :", appConfig.timeout ?? 5000);           // 0
console.log("Retries :", appConfig.retries ?? 3);              // 3 (missing → undefined → default)
console.log("DB Host :", appConfig.database?.host ?? "remote");// "localhost"
console.log("DB Port :", appConfig.database?.port ?? 5432);    // 5432 (null triggers ??)
console.log("SSL     :", appConfig.database?.ssl?.enabled ?? false); // false (safe chain)

// ─────────────────────────────────────────────────────────
// EXERCISE 8 (Challenge — Playwright Context):
// In Playwright, you often check if an element attribute exists.
// Simulate safe attribute reading using optional chaining + ??
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 8 Solution (Playwright Context) ---");

// Simulating what Playwright element objects might look like
const buttonElement = { getAttribute: (attr) => attr === "href" ? "/home" : null };
const missingElement = null;

// Safe attribute reading — like in Playwright tests
const href1 = buttonElement?.getAttribute("href") ?? "#";
const href2 = missingElement?.getAttribute("href") ?? "#";
const text1 = buttonElement?.getAttribute("text") ?? "Click here";

console.log("Button href   :", href1);   // "/home"
console.log("Missing href  :", href2);   // "#"  (null element, defaults gracefully)
console.log("Button text   :", text1);   // "Click here" (null attr, defaults)


// ============================================================
// SECTION 7: QUICK REVISION MCQ — 20 Questions
// ============================================================

/*
  [QUICK REVISION — Answer these before moving to Day 3]

   1. var is scoped to:
      a) Block   b) Function   c) Module   d) Global
      ANS: b) Function

   2. let and const are scoped to:
      a) Function   b) Module   c) Block   d) Global
      ANS: c) Block

   3. What does hoisting do to var?
      a) Moves to global scope    b) Declares and initializes to undefined
      c) Declares but not initializes  d) Throws an error
      ANS: b) Declares and initializes to undefined

   4. What happens to let/const in the TDZ?
      a) Returns undefined   b) Returns null
      c) ReferenceError      d) SyntaxError
      ANS: c) ReferenceError

   5. typeof undefined returns:
      a) "null"   b) "object"   c) "undefined"   d) "void"
      ANS: c) "undefined"

   6. typeof null returns:
      a) "null"   b) "object"   c) "undefined"   d) "empty"
      ANS: b) "object" — historic JS bug

   7. NaN === NaN is:
      a) true   b) false   c) undefined   d) throws error
      ANS: b) false

   8. "5" + 3 evaluates to:
      a) 8   b) 53   c) "53"   d) NaN
      ANS: c) "53"

   9. "5" * 3 evaluates to:
      a) "555"   b) "53"   c) NaN   d) 15
      ANS: d) 15 (* converts to numbers)

  10. Which is a FALSY value?
      a) "0"   b) []   c) {}   d) NaN
      ANS: d) NaN

  11. 0 ?? "default" evaluates to:
      a) "default"   b) 0   c) null   d) undefined
      ANS: b) 0 (?? only triggers for null/undefined)

  12. 0 || "default" evaluates to:
      a) 0   b) "default"   c) false   d) null
      ANS: b) "default" (|| triggers for any falsy including 0)

  13. null?.name returns:
      a) null   b) TypeError   c) undefined   d) ""
      ANS: c) undefined

  14. The ** operator is used for:
      a) Multiplication   b) Exponentiation   c) Bitwise XOR   d) Pointer
      ANS: b) Exponentiation (2**10 = 1024)

  15. let x = 5; console.log(x++) outputs:
      a) 6   b) 5   c) undefined   d) NaN
      ANS: b) 5 (post-increment: returns current value, then increments)

  16. let x = 5; console.log(++x) outputs:
      a) 6   b) 5   c) undefined   d) NaN
      ANS: a) 6 (pre-increment: increments first, then returns)

  17. Boolean("0") returns:
      a) false   b) true   c) 0   d) undefined
      ANS: b) true ("0" is a non-empty string → truthy)

  18. Number("") returns:
      a) NaN   b) null   c) undefined   d) 0
      ANS: d) 0

  19. Which is the correct way to check for NaN?
      a) value === NaN         b) value == NaN
      c) Number.isNaN(value)  d) typeof value === "NaN"
      ANS: c) Number.isNaN(value)

  20. const obj = {a:1}; obj.b = 2; This is:
      a) TypeError — const can't be modified
      b) Valid — const prevents reassignment, not mutation
      c) SyntaxError
      d) ReferenceError
      ANS: b) Valid — const only prevents variable reassignment
*/


// ============================================================
// SECTION 8: TOP INTERVIEW QUESTIONS SUMMARY (Day 2)
// ============================================================

/*
  MUST-KNOW ANSWERS FOR INTERVIEWS:

  1. "What is the difference between var, let, const?"
     → var: function-scoped, hoisted to undefined, re-declarable, re-assignable
       let: block-scoped, TDZ, re-assignable but not re-declarable
       const: block-scoped, TDZ, neither re-assignable nor re-declarable

  2. "What is hoisting?"
     → JS moves declarations to the top of their scope before execution.
       var gets hoisted + initialized to undefined.
       let/const get hoisted but stay in TDZ (ReferenceError if accessed early).

  3. "What are the falsy values in JavaScript?"
     → false, 0, "" (empty string), null, undefined, NaN

  4. "What is the difference between == and ===?"
     → == does type coercion before comparing. === compares both type and value.
       Always use === to avoid unexpected coercion bugs.

  5. "What is the difference between null and undefined?"
     → undefined: variable declared but never assigned (JS sets this).
       null: intentional empty value (developer sets this).

  6. "What is the difference between || and ???"
     → || returns right side if left is ANY falsy value.
       ?? returns right side ONLY if left is null or undefined.
       Use ?? to preserve legitimate values like 0 or "".

  7. "What is optional chaining (?.)?"
     → Safely accesses nested properties. Returns undefined instead of
       throwing TypeError when a value in the chain is null/undefined.

  8. "What is type coercion? Give an example."
     → JS automatically converts types when operators expect different types.
       e.g., "5" + 3 = "53" (3 coerced to string), "5" - 3 = 2 (coerced to number)
*/


// ============================================================
// END OF DAY 2
// ============================================================
console.log("\n");
console.log("=".repeat(60));
console.log("  DAY 2 COMPLETE — Variables, Data Types & Operators");
console.log("  Next: Day 3 — Strings & String Methods");
console.log("=".repeat(60));
