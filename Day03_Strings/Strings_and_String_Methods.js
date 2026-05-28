// ============================================================
//  DAY 3 - Strings & String Methods
//  JavaScript + Playwright Training
//  [ Complete Beginner to Interview-Ready ]
// ============================================================
// HOW TO USE THIS FILE:
//   - Read each section carefully (explanations are in comments)
//   - Run examples: node "Strings_and_String_Methods.js"
//   - Answer MCQs and Interview Questions in your mind / notebook
//   - Complete coding exercises at the bottom
// ============================================================


// ============================================================
// SECTION 1: STRING CREATION
// ============================================================

/*
  A STRING is a sequence of characters used to represent text.
  In JavaScript, strings are PRIMITIVE values (immutable).

  THREE ways to create strings:

  ┌──────────────────┬──────────────────────────────────────────────────┐
  │  Type            │  Example & Notes                                 │
  ├──────────────────┼──────────────────────────────────────────────────┤
  │ Single Quotes    │ 'Hello World'  — traditional style               │
  │ Double Quotes    │ "Hello World"  — also traditional                │
  │ Backticks (ES6)  │ `Hello World`  — template literals, most powerful│
  └──────────────────┴──────────────────────────────────────────────────┘

  ✅ Use backticks when you need:
     - Multi-line strings
     - String interpolation (embedding variables/expressions)
     - Tagged templates

  ✅ Single vs Double quotes: functionally identical.
     Convention: pick one and stay consistent (most teams use single).
*/

console.log("============ SECTION 1: String Creation ============");

// --- Single Quotes ---
let singleQuote = 'Hello, JavaScript!';
console.log(singleQuote);                          // Hello, JavaScript!

// Embedding double quotes inside single-quoted string — no escaping needed
let dialogue = 'She said "Hello" to him.';
console.log(dialogue);                             // She said "Hello" to him.

// --- Double Quotes ---
let doubleQuote = "Hello, JavaScript!";
console.log(doubleQuote);                          // Hello, JavaScript!

// Embedding single quotes inside double-quoted string — no escaping needed
let contraction = "It's a beautiful day!";
console.log(contraction);                          // It's a beautiful day!

// --- Backtick (Template Literals) — ES6 ---
let backtick = `Hello, JavaScript!`;
console.log(backtick);                             // Hello, JavaScript!

// 1. STRING INTERPOLATION — embed any JS expression using ${...}
let name   = "Animesh";
let course = "Playwright";
let greeting = `Hello, ${name}! Welcome to ${course} training.`;
console.log(greeting);   // Hello, Animesh! Welcome to Playwright training.

// 2. EXPRESSIONS inside template literals
let a = 10, b = 5;
console.log(`Sum: ${a + b}`);       // Sum: 15
console.log(`Max: ${a > b ? a : b}`); // Max: 10
console.log(`Today: ${new Date().toDateString()}`);  // Today: Mon May 26 2026

// 3. MULTI-LINE strings (backticks only — no \n needed!)
let multiLine = `Line 1
Line 2
Line 3`;
console.log(multiLine);
// Line 1
// Line 2
// Line 3

// Multi-line with single/double quotes requires \n escape:
let multiLineOld = "Line 1\nLine 2\nLine 3";
console.log(multiLineOld);   // same output but less readable

// 4. NESTED template literals
let isAdmin = true;
let role = `User role: ${isAdmin ? `Admin` : `Guest`}`;
console.log(role);   // User role: Admin

// String vs String Object (avoid using new String())
let primitive = "hello";            // primitive string
let obj       = new String("hello"); // String object (wrapper) — AVOID!
console.log(typeof primitive);       // "string"
console.log(typeof obj);             // "object" ← NOT a primitive!
console.log(primitive === "hello");  // true
console.log(obj === "hello");        // false ← reference comparison!

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — String Creation
// -------------------------------------------------------
/*
  Q1. What are the three ways to create strings in JavaScript?
  ANS: Single quotes (''), double quotes (""), and template literals (backticks ``).
       All three create primitive string values. Template literals are most
       powerful — they support interpolation, multi-line, and expressions.

  Q2. What is the difference between 'hello' and new String('hello')?
  ANS: 'hello' is a primitive string (type: "string").
       new String('hello') is a String wrapper object (type: "object").
       Primitives are compared by value; objects by reference.
       Always use the primitive form. new String() is almost never needed.

  Q3. When would you prefer template literals over regular strings?
  ANS: Use template literals when:
       - Embedding variables/expressions (${variable})
       - Writing multi-line strings without \n
       - Building complex string templates (HTML, SQL, URLs)
       - Using tagged template literals for custom processing
*/

// -------------------------------------------------------
//  MCQ — String Creation
// -------------------------------------------------------
/*
  1. What is the output of: typeof "hello"?
     a) "String"   b) "string"   c) "object"   d) "primitive"
     ANSWER: b) "string"

  2. Template literals use which delimiters?
     a) Single quotes   b) Double quotes   c) Backticks   d) Curly braces
     ANSWER: c) Backticks

  3. What is the output of: `${2 + 3} stars`?
     a) "${2 + 3} stars"   b) "2 + 3 stars"   c) "5 stars"   d) Error
     ANSWER: c) "5 stars"

  4. typeof new String("hello") returns:
     a) "string"   b) "String"   c) "object"   d) "function"
     ANSWER: c) "object"

  5. Which creates a multi-line string WITHOUT escape characters?
     a) "line1\nline2"   b) 'line1\nline2'   c) `line1\nline2`   d) `line1
        line2`
     ANSWER: d) The actual line break inside backticks (no \n needed)
*/


// ============================================================
// SECTION 2: STRING IMMUTABILITY
// ============================================================

/*
  Strings in JavaScript are IMMUTABLE.
  This means once a string is created, its characters CANNOT be changed.
  Any "modification" creates a NEW string — the original is unchanged.

  This is important for performance understanding and interview questions.
*/

console.log("\n============ SECTION 2: String Immutability ============");

let str = "Hello";
// str[0] = "J";     // ❌ FAILS SILENTLY — strings are immutable!
console.log(str[0]);  // "H" — still unchanged

// Any operation that "changes" a string actually returns a NEW string
let original  = "hello";
let modified  = original.toUpperCase();  // returns a NEW string
console.log(original);   // "hello" — UNCHANGED
console.log(modified);   // "HELLO" — new string

// String assignment replaces the reference, not the value
let city = "Pune";
city = "Mumbai";  // variable now points to a new string "Mumbai"
                  // "Pune" still exists in memory (until garbage collected)
console.log(city);  // "Mumbai"

// Each character access is read-only
let word = "Playwright";
console.log(word[0]);     // "P"
console.log(word[1]);     // "l"
word[0] = "Z";            // silently ignored!
console.log(word);        // "Playwright" — unchanged

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Immutability
// -------------------------------------------------------
/*
  Q1. Are strings mutable in JavaScript?
  ANS: No. Strings are immutable — you cannot change individual characters
       after creation. Operations like toUpperCase(), replace(), etc. always
       return NEW strings. The original string remains unchanged.

  Q2. What is the output of:
      let s = "hello"; s[0] = "H"; console.log(s);
  ANS: "hello" — Assignment to string indices is silently ignored in
       non-strict mode. The string remains unchanged.

  Q3. How does string immutability affect performance?
  ANS: Building a string with += in a loop creates a new string on every
       iteration, which can be slow for large operations. For heavy string
       building, collect parts in an array and use .join('') at the end —
       it's significantly faster and memory-efficient.
*/

// -------------------------------------------------------
//  MCQ — Immutability
// -------------------------------------------------------
/*
  1. What happens when you do: let s = "hi"; s[0] = "H";?
     a) s becomes "Hi"      b) TypeError is thrown
     c) s remains "hi"      d) SyntaxError
     ANSWER: c) s remains "hi" — silently ignored in non-strict mode

  2. Which of these DOES NOT modify the original string?
     a) str = str + "!"       b) str.toUpperCase()
     c) str.replace("a","b")  d) Both b and c
     ANSWER: d) Both b and c — they return new strings

  3. String immutability means:
     a) The variable cannot be reassigned
     b) The characters of the string value cannot be changed
     c) The string cannot be passed to functions
     d) The string cannot be compared
     ANSWER: b) The characters of the string value cannot be changed
*/


// ============================================================
// SECTION 3: STRING PROPERTIES — .length
// ============================================================

console.log("\n============ SECTION 3: String Properties ============");

/*
  .length → returns the number of characters in the string
            (includes spaces, special characters, emojis)
*/

let message = "Hello, World!";
console.log(message.length);        // 13

console.log("".length);             // 0  — empty string
console.log("   ".length);          // 3  — spaces count!
console.log("Playwright".length);   // 10

// Length is useful for validation
let password = "mySecret123";
if (password.length >= 8) {
  console.log("Password length OK");   // Password length OK
} else {
  console.log("Password too short");
}

// Characters are accessed by INDEX (0-based):
let lang = "JavaScript";
console.log(lang[0]);                    // "J"   — first character
console.log(lang[lang.length - 1]);      // "t"   — last character
console.log(lang[lang.length - 1]);      // "t"   — last character (safe way)

// Loop through each character:
let chars = "";
for (let i = 0; i < lang.length; i++) {
  chars += lang[i] + " ";
}
console.log(chars.trim());  // J a v a S c r i p t

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — .length
// -------------------------------------------------------
/*
  Q1. What does the .length property of a string return?
  ANS: It returns the number of UTF-16 code units in the string. For most
       characters this equals the number of characters. Emojis and some
       special Unicode characters may have a .length of 2 (they use two
       code units), which can be surprising.

  Q2. Is .length a method or a property?
  ANS: It is a PROPERTY (not a method). There are no parentheses: str.length
       (not str.length()). Calling str.length() throws a TypeError.

  Q3. What is the index of the last character in a string?
  ANS: str[str.length - 1]. String indices start at 0, so a string of
       length n has valid indices 0 through n-1. Accessing str[str.length]
       returns undefined.
*/

// -------------------------------------------------------
//  MCQ — .length
// -------------------------------------------------------
/*
  1. What is "Hello".length?
     a) 4   b) 5   c) 6   d) undefined
     ANSWER: b) 5

  2. What is "  ".length?
     a) 0   b) 1   c) 2   d) undefined
     ANSWER: c) 2 — spaces are characters!

  3. .length is a:
     a) Method   b) Property   c) Function   d) Keyword
     ANSWER: b) Property (no parentheses needed)

  4. What does str[str.length] return?
     a) Last character   b) Error   c) null   d) undefined
     ANSWER: d) undefined — valid indices are 0 to length-1
*/


// ============================================================
// SECTION 4: IMPORTANT STRING METHODS
// ============================================================

/*
  JavaScript strings have many built-in methods.
  REMEMBER: All string methods return a NEW string — the original is unchanged!

  QUICK REFERENCE TABLE:
  ┌──────────────────────────┬─────────────────────────────────────────────┐
  │  Method                  │  Purpose                                    │
  ├──────────────────────────┼─────────────────────────────────────────────┤
  │ toUpperCase()            │ Convert all characters to uppercase          │
  │ toLowerCase()            │ Convert all characters to lowercase          │
  │ trim()                   │ Remove whitespace from both ends             │
  │ trimStart() / trimEnd()  │ Remove whitespace from one end               │
  │ charAt(index)            │ Get character at a specific index            │
  │ charCodeAt(index)        │ Get ASCII/Unicode code of character          │
  │ indexOf(substr)          │ First position of substring (-1 if not found)│
  │ lastIndexOf(substr)      │ Last position of substring                   │
  │ includes(substr)         │ Returns true/false — does string contain it? │
  │ startsWith(substr)       │ Does string start with given substring?      │
  │ endsWith(substr)         │ Does string end with given substring?        │
  │ slice(start, end)        │ Extract part of string (supports negatives)  │
  │ substring(start, end)    │ Extract part of string (no negatives)        │
  │ replace(search, new)     │ Replace FIRST match                          │
  │ replaceAll(search, new)  │ Replace ALL matches                          │
  │ split(separator)         │ Split string into an array                   │
  │ repeat(count)            │ Repeat string n times                        │
  │ padStart(len, char)      │ Pad start of string to reach given length    │
  │ padEnd(len, char)        │ Pad end of string to reach given length      │
  │ concat(str2)             │ Concatenate two strings                      │
  │ at(index)                │ Get char at index (supports negatives) ES2022│
  └──────────────────────────┴─────────────────────────────────────────────┘
*/

// ─────────────────────────────────
// 4A. CASE METHODS
// ─────────────────────────────────

console.log("\n--- 4A: Case Methods ---");

let text = "Hello, Playwright!";
console.log(text.toUpperCase());   // "HELLO, PLAYWRIGHT!"
console.log(text.toLowerCase());   // "hello, playwright!"
console.log(text);                 // "Hello, Playwright!" — ORIGINAL UNCHANGED

// Practical use: case-insensitive comparison
let userInput  = "PLAYWRIGHT";
let expected   = "playwright";
console.log(userInput.toLowerCase() === expected);  // true — compare after normalizing

// Case-insensitive search — very common in automation:
function caseInsensitiveCheck(str, keyword) {
  return str.toLowerCase().includes(keyword.toLowerCase());
}
console.log(caseInsensitiveCheck("Open Playwright Browser", "playwright")); // true
console.log(caseInsensitiveCheck("ERROR: Timeout exceeded", "error"));      // true

// ─────────────────────────────────
// 4B. WHITESPACE TRIMMING
// ─────────────────────────────────

console.log("\n--- 4B: Whitespace Trimming ---");

let messy = "   Hello, World!   ";
console.log(`|${messy}|`);               // |   Hello, World!   |
console.log(`|${messy.trim()}|`);        // |Hello, World!|
console.log(`|${messy.trimStart()}|`);   // |Hello, World!   |
console.log(`|${messy.trimEnd()}|`);     // |   Hello, World!|

// Practical: cleaning up user input (very common in form validation)
let rawEmail   = "  user@example.com  ";
let cleanEmail = rawEmail.trim().toLowerCase();
console.log(cleanEmail);  // "user@example.com"

// ─────────────────────────────────
// 4C. charAt() and charCodeAt()
// ─────────────────────────────────

console.log("\n--- 4C: charAt and charCodeAt ---");

let sample = "JavaScript";
console.log(sample.charAt(0));       // "J"
console.log(sample.charAt(4));       // "S"
console.log(sample.charAt(100));     // "" — out of range returns empty string
                                     //  (vs str[100] which returns undefined)
console.log(sample.charCodeAt(0));   // 74  — ASCII code of 'J'
console.log(sample.charCodeAt(1));   // 97  — ASCII code of 'a'

// String.fromCharCode() — reverse: code → character
console.log(String.fromCharCode(74));  // "J"
console.log(String.fromCharCode(65));  // "A"
console.log(String.fromCharCode(97));  // "a"

// Practical: check if character is uppercase
function isUpperCase(char) {
  let code = char.charCodeAt(0);
  return code >= 65 && code <= 90;  // A=65, Z=90
}
console.log(isUpperCase("A"));  // true
console.log(isUpperCase("a"));  // false

// at() — ES2022, supports NEGATIVE indices
console.log(sample.at(0));    // "J"   — first character
console.log(sample.at(-1));   // "t"   — last character (easier than str[str.length-1])
console.log(sample.at(-2));   // "p"   — second to last

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — charAt vs []
// -------------------------------------------------------
/*
  Q1. What is the difference between charAt() and bracket notation []?
  ANS: Both access a character at an index, but:
       - Out-of-range: charAt() returns "" (empty string)
                       str[index] returns undefined
       - charAt() is compatible with older environments
       - [] is more concise and modern

  Q2. What is charCodeAt() used for?
  ANS: It returns the UTF-16 numeric code of the character at a given index.
       Useful for checking character ranges (A-Z: 65-90, a-z: 97-122, 0-9: 48-57),
       sorting strings, encoding/decoding, and building custom validation logic.

  Q3. What does at(-1) return?
  ANS: The last character of the string. The at() method (ES2022) supports
       negative indices: at(-1) is the last char, at(-2) second to last, etc.
       It's a cleaner alternative to str[str.length - 1].
*/

// ─────────────────────────────────
// 4D. indexOf() and lastIndexOf()
// ─────────────────────────────────

console.log("\n--- 4D: indexOf and lastIndexOf ---");

let sentence = "the cat sat on the mat near the cat";

// indexOf — finds FIRST occurrence
console.log(sentence.indexOf("cat"));       // 4  — position of first "cat"
console.log(sentence.indexOf("dog"));       // -1 — not found → -1
console.log(sentence.indexOf("the"));       // 0  — first "the"
console.log(sentence.indexOf("the", 5));    // 15 — search starts at index 5

// lastIndexOf — finds LAST occurrence
console.log(sentence.lastIndexOf("cat"));   // 31 — last "cat"
console.log(sentence.lastIndexOf("the"));   // 30 — last "the"
console.log(sentence.lastIndexOf("dog"));   // -1 — not found

// Practical: check if substring exists (old way, before includes())
if (sentence.indexOf("cat") !== -1) {
  console.log("Found 'cat'!");  // Found 'cat'!
}

// Find ALL positions of a substring (indexOf in a loop)
function findAllPositions(str, substr) {
  let positions = [];
  let idx = str.indexOf(substr);
  while (idx !== -1) {
    positions.push(idx);
    idx = str.indexOf(substr, idx + 1);  // search AFTER last found position
  }
  return positions;
}
console.log(findAllPositions(sentence, "cat"));  // [4, 31]
console.log(findAllPositions(sentence, "the"));  // [0, 15, 30]

// ─────────────────────────────────
// 4E. includes(), startsWith(), endsWith()
// ─────────────────────────────────

console.log("\n--- 4E: includes, startsWith, endsWith ---");

let url = "https://playwright.dev/docs/api";

// includes() — checks if substring exists ANYWHERE
console.log(url.includes("playwright"));    // true
console.log(url.includes("selenium"));      // false
console.log(url.includes("https"));         // true
console.log(url.includes("api", 20));       // true (search after index 20)

// startsWith() — checks if string STARTS WITH given substring
console.log(url.startsWith("https"));       // true
console.log(url.startsWith("http://"));     // false
console.log(url.startsWith("docs", 26));    // true (starts at index 26)

// endsWith() — checks if string ENDS WITH given substring
console.log(url.endsWith("/api"));          // true
console.log(url.endsWith(".html"));         // false
console.log(url.endsWith("docs", 30));      // true (considers only first 30 chars)

// Practical: Playwright URL validation
function validateURL(pageURL) {
  if (!pageURL.startsWith("https")) {
    return "ERROR: URL must use HTTPS";
  }
  if (pageURL.includes("localhost")) {
    return "INFO: Running on localhost";
  }
  if (pageURL.endsWith(".html")) {
    return "INFO: Static HTML page";
  }
  return "OK";
}
console.log(validateURL("http://example.com"));          // ERROR: URL must use HTTPS
console.log(validateURL("https://localhost:3000"));       // INFO: Running on localhost
console.log(validateURL("https://playwright.dev/docs")); // OK

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — indexOf vs includes
// -------------------------------------------------------
/*
  Q1. What is the difference between indexOf() and includes()?
  ANS: indexOf() returns the index (number) of the first match, or -1 if not found.
       includes() returns a boolean (true/false).
       Use includes() when you only need to know IF something exists —
       it's more readable. Use indexOf() when you also need the position.

  Q2. What does indexOf() return when the substring is not found?
  ANS: It returns -1. This is the standard check: if (str.indexOf(x) !== -1).
       However, str.includes(x) is cleaner for existence checks.

  Q3. Does includes() support a start position?
  ANS: Yes. includes(searchString, position) — the second parameter is the
       index to start searching from.
       Similarly, startsWith(str, position) and endsWith(str, length) have
       optional second parameters.
*/

// -------------------------------------------------------
//  MCQ — indexOf, includes, startsWith, endsWith
// -------------------------------------------------------
/*
  1. What does "hello".indexOf("xyz") return?
     a) 0   b) null   c) -1   d) undefined
     ANSWER: c) -1

  2. "JavaScript".includes("Script") returns:
     a) 0   b) 4   c) true   d) false
     ANSWER: c) true (case-sensitive: 'S' matches 'S')

  3. "https://example.com".startsWith("http") returns:
     a) false   b) 4   c) true   d) "http"
     ANSWER: c) true

  4. "style.css".endsWith(".js") returns:
     a) true   b) false   c) -1   d) null
     ANSWER: b) false

  5. "hello world".indexOf("world", 8) returns:
     a) 6   b) -1   c) 0   d) 8
     ANSWER: b) -1 — searching after index 8, "world" starts at 6 (already passed)
*/


// ─────────────────────────────────
// 4F. slice(), substring(), substr()
// ─────────────────────────────────

console.log("\n--- 4F: slice, substring, substr ---");

/*
  These methods extract a PORTION of a string.

  ┌───────────────┬─────────────────────────────────────────────────────┐
  │  Method       │  Syntax & Key Behavior                              │
  ├───────────────┼─────────────────────────────────────────────────────┤
  │ slice(s, e)   │ Extract from index s UP TO (not including) index e  │
  │               │ ✅ Supports NEGATIVE indices                         │
  │               │ ✅ PREFERRED in modern JS                            │
  ├───────────────┼─────────────────────────────────────────────────────┤
  │ substring(s,e)│ Same as slice but NO negative index support         │
  │               │ Swaps s and e if s > e                              │
  ├───────────────┼─────────────────────────────────────────────────────┤
  │ substr(s, len)│ ⚠️ DEPRECATED — extracts 'len' chars from index s  │
  │               │ Second argument is LENGTH, not end index            │
  │               │ Avoid in new code                                   │
  └───────────────┴─────────────────────────────────────────────────────┘
*/

let str2 = "Hello, Playwright!";
//          0123456789...

// --- slice(start, end) ---
console.log(str2.slice(7));          // "Playwright!" — from index 7 to end
console.log(str2.slice(7, 17));      // "Playwright" — from 7 up to (not including) 17
console.log(str2.slice(0, 5));       // "Hello"
console.log(str2.slice(-1));         // "!" — last character
console.log(str2.slice(-11));        // "Playwright!" — last 11 characters
console.log(str2.slice(-11, -1));    // "Playwright" — last 11, excluding last 1

// --- substring(start, end) ---
console.log(str2.substring(7, 17));  // "Playwright" — same as slice for positive indices
console.log(str2.substring(7));      // "Playwright!" — from 7 to end
// Negative indices treated as 0:
console.log(str2.substring(-3));     // "Hello, Playwright!" — negative treated as 0
// Swaps if start > end:
console.log(str2.substring(10, 5));  // "o, Pla" — swaps to substring(5, 10)

// --- substr(start, length) — DEPRECATED, avoid ---
console.log(str2.substr(7, 10));     // "Playwright" — 10 chars from index 7
console.log(str2.substr(-11, 10));   // "Playwright" — start -11, take 10 chars

// ✅ Use slice() for all extraction. It handles negatives and is consistent.

// Practical examples with slice:
let email = "animesh@playwright.com";
let domain = email.slice(email.indexOf("@") + 1);  // "playwright.com"
console.log("Domain:", domain);

let filename = "test_login.spec.js";
let ext = filename.slice(filename.lastIndexOf("."));  // ".js"
let name2 = filename.slice(0, filename.lastIndexOf("."));  // "test_login.spec"
console.log("Extension:", ext, "| Name:", name2);

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — slice vs substring vs substr
// -------------------------------------------------------
/*
  Q1. What is the difference between slice() and substring()?
  ANS: Both extract a portion of a string with (start, end) parameters.
       Key differences:
       - slice() supports NEGATIVE indices (counts from end);
         substring() treats negatives as 0.
       - If start > end: substring() swaps them; slice() returns "".
       - substr() is DEPRECATED — its second argument is LENGTH not end index.
       Recommendation: always use slice().

  Q2. What does slice(-3) return for the string "JavaScript"?
  ANS: "ipt" — the last 3 characters. Negative index -n means start from
       (length - n). For "JavaScript" (length 10): -3 = index 7, so
       slice(7) returns "ipt".

  Q3. What is the result of "hello".slice(2, -1)?
  ANS: "ll". slice(2, -1) = slice(2, 4) for length-5 string.
       Characters at index 2 and 3 = "ll".
*/

// -------------------------------------------------------
//  MCQ — slice, substring, substr
// -------------------------------------------------------
/*
  1. "JavaScript".slice(4) returns:
     a) "Java"   b) "Script"   c) "cript"   d) "avaS"
     ANSWER: b) "Script" — from index 4 to end

  2. "Hello".slice(-3) returns:
     a) "Hel"   b) "llo"   c) "ell"   d) ""
     ANSWER: b) "llo" — last 3 characters

  3. "JavaScript".slice(0, 4) returns:
     a) "JavaS"   b) "ava"   c) "Java"   d) "Scri"
     ANSWER: c) "Java" — indices 0,1,2,3 (not including 4)

  4. substr() is:
     a) The recommended slicing method
     b) Deprecated — its second param is LENGTH not end
     c) The same as slice()
     d) Only available in ES6+
     ANSWER: b) Deprecated

  5. "hello".substring(3, 1) returns:
     a) ""   b) "hel"   c) "el"   d) "llo"
     ANSWER: c) "el" — substring SWAPS when start > end, so it becomes substring(1, 3)
*/


// ─────────────────────────────────
// 4G. replace() and replaceAll()
// ─────────────────────────────────

console.log("\n--- 4G: replace and replaceAll ---");

let sentence2 = "I love cats. Cats are great. I have a cat.";

// replace() — replaces ONLY the FIRST match (case-sensitive by default)
console.log(sentence2.replace("cat", "dog"));
// "I love dogs. Cats are great. I have a cat." — only first "cat" replaced

// replaceAll() — replaces ALL occurrences (ES2021)
console.log(sentence2.replaceAll("cat", "dog"));
// "I love dogs. Cats are great. I have a dog." — all "cat" replaced, "Cats" unchanged

// Case-insensitive replace using REGEX:
console.log(sentence2.replace(/cat/gi, "dog"));
// "I love dogs. dogs are great. I have a dog." — /cat/g = global, /i = case-insensitive

// Replace with a function (dynamic replacement)
let prices = "apple: $5, banana: $3, cherry: $8";
let discounted = prices.replace(/\$(\d+)/g, (match, price) => `$${+price - 1}`);
console.log(discounted);  // "apple: $4, banana: $2, cherry: $7"

// Practical: clean/sanitize strings
let dirtyInput = "Hello<script>alert('xss')</script>World";
let safeInput  = dirtyInput.replaceAll("<script>", "").replaceAll("</script>", "");
console.log(safeInput);   // "HelloWorld" — simple tag stripping

// Remove all spaces
let withSpaces = "Hello World Playwright";
let noSpaces   = withSpaces.replaceAll(" ", "");
console.log(noSpaces);    // "HelloWorldPlaywright"

// Replace multiple patterns using chaining
let messy2 = "  Hello,   World!!!  ";
let clean  = messy2.trim().replace(/\s+/g, " ");
console.log(clean);   // "Hello, World!!!" — multiple spaces → single space

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — replace vs replaceAll
// -------------------------------------------------------
/*
  Q1. What is the difference between replace() and replaceAll()?
  ANS: replace() replaces only the FIRST occurrence of the search string/pattern.
       replaceAll() replaces ALL occurrences.
       For replace() to replace all, you need a regex with the global flag (g):
       str.replace(/pattern/g, replacement)
       replaceAll() (ES2021) is the cleaner, string-based alternative.

  Q2. Can replace() accept a function as the second argument?
  ANS: Yes! The replacement can be a function that receives (match, offset, string)
       and returns the replacement string. This allows dynamic/computed replacements.
       e.g., "price: $50".replace(/\$(\d+)/, (match, n) => `$${+n * 2}`) → "price: $100"

  Q3. How do you do a case-insensitive replace of all occurrences?
  ANS: Use a regex with both g (global) and i (case-insensitive) flags:
       str.replace(/pattern/gi, replacement)
       replaceAll() does NOT support regex with flags directly in all environments.
*/

// -------------------------------------------------------
//  MCQ — replace, replaceAll
// -------------------------------------------------------
/*
  1. "aabbaa".replace("a", "x") returns:
     a) "xxbbxx"   b) "xabbaa"   c) "xabbaa"   d) "xxbbaa"
     ANSWER: c) "xabbaa" — replaces only the FIRST "a"

  2. "aabbaa".replaceAll("a", "x") returns:
     a) "xxbbxx"   b) "xabbaa"   c) "xabbxx"   d) "xxbbaa"
     ANSWER: a) "xxbbxx" — replaces ALL "a"

  3. To do a case-insensitive global replace, use:
     a) replace("hello", "hi")         b) replaceAll("hello", "hi")
     c) replace(/hello/gi, "hi")       d) replaceAll(/hello/gi, "hi")
     ANSWER: c) replace(/hello/gi, "hi")

  4. "Hello World".replace(/o/g, "0") returns:
     a) "Hell0 World"   b) "Hell0 W0rld"   c) "Hello W0rld"   d) "Hell0 Worl0"
     ANSWER: b) "Hell0 W0rld"
*/


// ─────────────────────────────────
// 4H. split() and join()
// ─────────────────────────────────

console.log("\n--- 4H: split and join ---");

/*
  split(separator) → splits a string into an ARRAY of substrings
  Array join(separator) → joins array elements into a STRING

  These two methods are COMPLEMENTARY — string ↔ array conversion.
*/

// split() examples
let csv = "apple,banana,cherry,date";
let fruits = csv.split(",");
console.log(fruits);       // ["apple", "banana", "cherry", "date"]
console.log(fruits[0]);    // "apple"
console.log(fruits.length); // 4

// Split by space — tokenize words
let phrase = "Hello World Playwright";
let words = phrase.split(" ");
console.log(words);        // ["Hello", "World", "Playwright"]

// Split into individual characters (empty string separator)
let word2 = "Hello";
let chars2 = word2.split("");
console.log(chars2);       // ["H", "e", "l", "l", "o"]

// Split with limit — only keep first N items
let data = "a,b,c,d,e";
console.log(data.split(",", 3));   // ["a", "b", "c"] — stops at 3

// join() examples — Array → String
let words2 = ["Hello", "World", "Playwright"];
console.log(words2.join(" "));     // "Hello World Playwright"
console.log(words2.join("-"));     // "Hello-World-Playwright"
console.log(words2.join(""));      // "HelloWorldPlaywright"
console.log(words2.join(", "));    // "Hello, World, Playwright"

// Practical: Reverse a string using split + reverse + join
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("Playwright"));  // "thgiryalP"
console.log(reverseString("hello"));       // "olleh"
console.log(reverseString("racecar"));     // "racecar" — palindrome!

// Practical: Convert URL query params
let queryString = "name=Animesh&course=JS&level=beginner";
let params = {};
queryString.split("&").forEach(pair => {
  let [key, value] = pair.split("=");
  params[key] = value;
});
console.log(params);  // { name: 'Animesh', course: 'JS', level: 'beginner' }

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — split and join
// -------------------------------------------------------
/*
  Q1. What does "hello".split("") return?
  ANS: An array of individual characters: ["h", "e", "l", "l", "o"]
       Splitting by empty string breaks the string into every character.
       This is commonly used to reverse a string: str.split("").reverse().join("")

  Q2. What does split() return if no separator matches?
  ANS: An array with one element containing the entire original string.
       "hello".split(",") returns ["hello"].

  Q3. How do you reverse a string in JavaScript?
  ANS: The common approach:
       str.split("").reverse().join("")
       1. split("")   → converts string to array of characters
       2. .reverse()  → reverses the array in-place
       3. .join("")   → joins array back to a string
*/


// ─────────────────────────────────
// 4I. repeat(), padStart(), padEnd()
// ─────────────────────────────────

console.log("\n--- 4I: repeat, padStart, padEnd ---");

// repeat() — repeats a string N times
console.log("ha".repeat(3));          // "hahaha"
console.log("-".repeat(30));          // "------------------------------"
console.log("Playwright ".repeat(2)); // "Playwright Playwright "
console.log("abc".repeat(0));         // "" — repeat 0 times = empty string

// Visual separator using repeat
console.log("=".repeat(50));

// padStart(targetLength, padString) — pad the BEGINNING
// Used for: formatting numbers, aligning text, zero-padding IDs
console.log("5".padStart(3, "0"));      // "005"  — 3 chars total, pad with "0"
console.log("42".padStart(5, "0"));     // "00042"
console.log("hello".padStart(8));       // "   hello" — default pad char is space
console.log("hello".padStart(8, "*"));  // "***hello"
console.log("toolong".padStart(3));     // "toolong" — string longer than target → no change

// padEnd(targetLength, padString) — pad the END
console.log("5".padEnd(3, "0"));        // "500"
console.log("hello".padEnd(8, "."));    // "hello..."
console.log("hi".padEnd(6, "!-"));      // "hi!-!-" — padding pattern repeats

// Practical: Format order numbers
function formatOrderId(id) {
  return `ORD-${String(id).padStart(6, "0")}`;
}
console.log(formatOrderId(1));       // "ORD-000001"
console.log(formatOrderId(123));     // "ORD-000123"
console.log(formatOrderId(999999));  // "ORD-999999"

// Practical: Simple progress bar
function progressBar(percent) {
  let filled = Math.round(percent / 5);
  let bar    = "█".repeat(filled).padEnd(20, "░");
  return `[${bar}] ${percent}%`;
}
console.log(progressBar(0));    // [░░░░░░░░░░░░░░░░░░░░] 0%
console.log(progressBar(50));   // [██████████░░░░░░░░░░] 50%
console.log(progressBar(100));  // [████████████████████] 100%

// ─────────────────────────────────
// 4J. concat()
// ─────────────────────────────────

console.log("\n--- 4J: concat ---");

// concat() — joins two or more strings (old method — use + or template literals instead)
let s1 = "Hello";
let s2 = "World";
let s3 = "Playwright";

console.log(s1.concat(", ", s2, "!"));          // "Hello, World!"
console.log(s1.concat(" ", s2, " - ", s3));     // "Hello World - Playwright"

// Modern alternatives (preferred):
console.log(s1 + ", " + s2 + "!");               // "Hello, World!"
console.log(`${s1}, ${s2}!`);                    // "Hello, World!"

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — repeat, padStart, padEnd, concat
// -------------------------------------------------------
/*
  Q1. What does "abc".repeat(0) return?
  ANS: "" (empty string). Repeating 0 times gives an empty string.
       Passing a negative number throws a RangeError.

  Q2. What is padStart() used for?
  ANS: It pads the beginning of a string until it reaches a target length.
       Common use case: zero-padding numbers for consistent formatting
       (IDs, invoice numbers, timestamps): "7".padStart(3, "0") → "007"

  Q3. Should you prefer concat() or + for string concatenation?
  ANS: In modern JavaScript, prefer template literals (`${a}${b}`) for
       clarity with expressions, or + for simple concatenation.
       concat() is verbose and rarely used in new code.
*/


// ============================================================
// SECTION 5: ESCAPE CHARACTERS
// ============================================================

console.log("\n============ SECTION 5: Escape Characters ============");

/*
  Escape sequences are special characters that start with backslash (\).
  They represent characters that are otherwise difficult to include in strings.

  ┌──────────┬────────────────────────────────────────────────┐
  │ Sequence │ Meaning                                        │
  ├──────────┼────────────────────────────────────────────────┤
  │ \n       │ Newline (line break)                           │
  │ \t       │ Tab (horizontal)                               │
  │ \\       │ Literal backslash \                            │
  │ \'       │ Single quote (inside single-quoted string)     │
  │ \"       │ Double quote (inside double-quoted string)     │
  │ \r       │ Carriage return                                │
  │ \0       │ Null character                                 │
  │ \uXXXX   │ Unicode character (hex 4 digits)               │
  │ \xXX     │ Latin-1 character (hex 2 digits)               │
  └──────────┴────────────────────────────────────────────────┘
*/

// \n — Newline
console.log("Line 1\nLine 2\nLine 3");
// Line 1
// Line 2
// Line 3

// \t — Tab
console.log("Name:\t\tAnimesh");    // Name:		Animesh
console.log("Course:\t\tPlaywright"); // Course:		Playwright

// \\ — Literal backslash
let filePath = "C:\\Users\\Animesh\\Documents";
console.log(filePath);    // C:\Users\Animesh\Documents

// \' and \" — Quotes inside strings
let singleEsc = 'It\'s a great day!';
let doubleEsc = "She said \"Hello!\"";
console.log(singleEsc);   // It's a great day!
console.log(doubleEsc);   // She said "Hello!"

// \uXXXX — Unicode characters
console.log("\u2705");    // ✅
console.log("\u274C");    // ❌
console.log("\u2764");    // ❤
console.log("\u00A9");    // © (copyright symbol)
console.log("\u00E9");    // é (e with accent)

// Practical: file paths (Windows)
let windowsPath = "C:\\Program Files\\Playwright\\node_modules";
console.log(windowsPath);   // C:\Program Files\Playwright\node_modules

// Using raw strings with String.raw (template tag) — no escape processing:
let rawPath = String.raw`C:\Users\Animesh\Documents`;
console.log(rawPath);    // C:\Users\Animesh\Documents (\ not treated as escape)

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Escape Characters
// -------------------------------------------------------
/*
  Q1. How do you include a backslash in a JavaScript string?
  ANS: Use double backslash \\. A single backslash starts an escape sequence,
       so to represent a literal \, write \\.
       "C:\\Users\\Animesh" displays as C:\Users\Animesh.

  Q2. What is the difference between \n and \t?
  ANS: \n is a newline character (moves to the next line).
       \t is a horizontal tab character (inserts tab spacing).

  Q3. When are escape characters NOT needed in template literals?
  ANS: In template literals, you don't need to escape single or double quotes
       since the delimiter is a backtick. You also don't need \n for newlines
       — you can just press Enter inside the backticks.
       You DO still need \` to include a literal backtick, and \\ for backslash.
*/

// -------------------------------------------------------
//  MCQ — Escape Characters
// -------------------------------------------------------
/*
  1. What does \n represent in a string?
     a) New namespace   b) Newline   c) Null   d) Negative
     ANSWER: b) Newline

  2. What is the output of: console.log("Hello\tWorld");?
     a) HelloWorld   b) Hello\tWorld   c) Hello	World (with tab)   d) Hello World
     ANSWER: c) Hello	World (with tab character)

  3. How do you write a backslash in a JS string?
     a) /   b) \   c) \\   d) //
     ANSWER: c) \\

  4. What does \u0041 represent?
     a) "@"   b) "A"   c) "a"   d) "1"
     ANSWER: b) "A" (Unicode U+0041 is the letter A)
*/


// ============================================================
// SECTION 6: STRING ↔ ARRAY CONVERSION
// ============================================================

console.log("\n============ SECTION 6: String ↔ Array Conversion ============");

/*
  String → Array:
  1. str.split("")        → splits every character
  2. str.split(" ")       → splits by word
  3. [...str]             → spread operator (ES6)
  4. Array.from(str)      → ES6 method

  Array → String:
  1. arr.join("")         → joins with no separator
  2. arr.join(" ")        → joins with space
  3. arr.toString()       → joins with comma (default)
  4. String(arr)          → converts via toString()
*/

// String → Array
let hello = "Hello";
console.log(hello.split(""));          // ["H", "e", "l", "l", "o"]
console.log([...hello]);               // ["H", "e", "l", "l", "o"]
console.log(Array.from(hello));        // ["H", "e", "l", "l", "o"]

// Sentence → Words
let sentence3 = "JavaScript is awesome";
console.log(sentence3.split(" "));     // ["JavaScript", "is", "awesome"]

// Array → String
let letters = ["H", "e", "l", "l", "o"];
console.log(letters.join(""));         // "Hello"
console.log(letters.join("-"));        // "H-e-l-l-o"
console.log(letters.toString());       // "H,e,l,l,o" — comma-separated

// Practical: Count word occurrences
function countWords(sentence) {
  return sentence.trim().split(/\s+/).length;  // \s+ matches one or more whitespace
}
console.log(countWords("Hello World"));         // 2
console.log(countWords("  JS  is  great  "));  // 3

// Practical: Get unique characters
function uniqueChars(str) {
  return [...new Set(str.toLowerCase().split(""))].sort().join("");
}
console.log(uniqueChars("Playwright"));   // "aeghilprtwy"
console.log(uniqueChars("banana"));       // "abn"

// Practical: Capitalize first letter of each word
function titleCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
console.log(titleCase("hello world from playwright")); // "Hello World From Playwright"
console.log(titleCase("javaScript IS AWESOME"));       // "Javascript Is Awesome"


// ============================================================
// SECTION 7: FREQUENTLY ASKED CODING CHALLENGES
// ============================================================

console.log("\n============ SECTION 7: Coding Challenges ============");

// ─────────────────────────────────────────────────────────
// CHALLENGE 1: Reverse a String
// ─────────────────────────────────────────────────────────
/*
  Problem: Write a function that reverses a string.
  Example: "Playwright" → "thgiryalP"

  APPROACH 1: split + reverse + join (most concise)
  APPROACH 2: loop from end
  APPROACH 3: spread + reduce
*/

function reverseStr1(str) {
  return str.split("").reverse().join("");
}

function reverseStr2(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

function reverseStr3(str) {
  return [...str].reduce((acc, char) => char + acc, "");
}

console.log("--- Challenge 1: Reverse String ---");
console.log(reverseStr1("Playwright"));   // thgiryalP
console.log(reverseStr2("hello"));        // olleh
console.log(reverseStr3("JavaScript"));   // tpircSavaJ

// ─────────────────────────────────────────────────────────
// CHALLENGE 2: Check Palindrome
// ─────────────────────────────────────────────────────────
/*
  Problem: Check if a string is a palindrome (reads the same forwards and backwards).
  Example: "racecar" → true | "Playwright" → false
  Note: Case-insensitive, ignore spaces and punctuation.
*/

function isPalindrome(str) {
  // Normalize: lowercase and remove non-alphanumeric characters
  let clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let reversed = clean.split("").reverse().join("");
  return clean === reversed;
}

console.log("\n--- Challenge 2: Palindrome ---");
console.log(isPalindrome("racecar"));            // true
console.log(isPalindrome("Racecar"));            // true — case-insensitive
console.log(isPalindrome("A man a plan a canal Panama")); // true
console.log(isPalindrome("hello"));              // false
console.log(isPalindrome("Was it a car or a cat I saw")); // true

// ─────────────────────────────────────────────────────────
// CHALLENGE 3: Count Vowels in a String
// ─────────────────────────────────────────────────────────
/*
  Problem: Count the number of vowels (a, e, i, o, u) in a string.
  Example: "Playwright" → 2 (a, i)
*/

function countVowels1(str) {
  // APPROACH 1: regex match
  let matches = str.toLowerCase().match(/[aeiou]/g);
  return matches ? matches.length : 0;
}

function countVowels2(str) {
  // APPROACH 2: filter on split
  return str.toLowerCase().split("").filter(char => "aeiou".includes(char)).length;
}

function countVowels3(str) {
  // APPROACH 3: loop
  let count = 0;
  for (let char of str.toLowerCase()) {
    if ("aeiou".includes(char)) count++;
  }
  return count;
}

console.log("\n--- Challenge 3: Count Vowels ---");
console.log(countVowels1("Playwright"));        // 2
console.log(countVowels2("Hello World"));       // 3 (e, o, o)
console.log(countVowels3("JavaScript"));        // 3 (a, a, i)
console.log(countVowels1(""));                  // 0

// ─────────────────────────────────────────────────────────
// CHALLENGE 4: Capitalize First Letter of Each Word
// ─────────────────────────────────────────────────────────
/*
  Problem: Given a sentence, capitalize the first letter of every word.
  Example: "hello world" → "Hello World"
*/

function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => {
      if (!word) return word;  // handle multiple spaces
      return word[0].toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

console.log("\n--- Challenge 4: Capitalize Words ---");
console.log(capitalizeWords("hello world"));              // "Hello World"
console.log(capitalizeWords("javascript playwright"));    // "Javascript Playwright"
console.log(capitalizeWords("the quick BROWN fox"));      // "The Quick Brown Fox"

// ─────────────────────────────────────────────────────────
// CHALLENGE 5: Count Occurrences of a Character
// ─────────────────────────────────────────────────────────
/*
  Problem: Count how many times a specific character appears in a string.
  Example: countChar("banana", "a") → 3
*/

function countChar(str, char) {
  // APPROACH 1: split and length
  return str.split(char).length - 1;
}

function countChar2(str, char) {
  // APPROACH 2: regex
  let regex = new RegExp(char, "g");
  let matches = str.match(regex);
  return matches ? matches.length : 0;
}

function countChar3(str, char) {
  // APPROACH 3: reduce
  return [...str].reduce((count, c) => c === char ? count + 1 : count, 0);
}

console.log("\n--- Challenge 5: Count Character Occurrences ---");
console.log(countChar("banana", "a"));          // 3
console.log(countChar2("Playwright", "a"));     // 1
console.log(countChar3("mississippi", "s"));    // 4
console.log(countChar("hello world", "l"));     // 3

// ─────────────────────────────────────────────────────────
// CHALLENGE 6: Find the Longest Word in a Sentence
// ─────────────────────────────────────────────────────────
/*
  Problem: Return the longest word in a given sentence.
  Example: "The quick brown fox" → "quick"
*/

function longestWord(sentence) {
  return sentence
    .split(" ")
    .reduce((longest, word) => word.length > longest.length ? word : longest, "");
}

console.log("\n--- Challenge 6: Longest Word ---");
console.log(longestWord("The quick brown fox"));      // "quick"
console.log(longestWord("JavaScript is powerful"));   // "JavaScript"
console.log(longestWord("I love Playwright testing")); // "Playwright"

// ─────────────────────────────────────────────────────────
// CHALLENGE 7: Check if Two Strings are Anagrams
// ─────────────────────────────────────────────────────────
/*
  Problem: Two strings are anagrams if they contain the exact same characters
           in any order.
  Example: "listen" and "silent" → true
*/

function areAnagrams(str1, str2) {
  const normalize = s => s.toLowerCase().replace(/\s/g, "").split("").sort().join("");
  return normalize(str1) === normalize(str2);
}

console.log("\n--- Challenge 7: Anagram Check ---");
console.log(areAnagrams("listen", "silent"));          // true
console.log(areAnagrams("Astronomer", "Moon starer")); // true
console.log(areAnagrams("hello", "world"));            // false
console.log(areAnagrams("triangle", "integral"));      // true

// ─────────────────────────────────────────────────────────
// CHALLENGE 8: Truncate a String with Ellipsis
// ─────────────────────────────────────────────────────────
/*
  Problem: Truncate a string to a given max length and append "..." if truncated.
  Example: truncate("Hello World", 8) → "Hello..."
  Very common in UI development and Playwright assertions.
*/

function truncate(str, maxLength) {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + "...";
}

console.log("\n--- Challenge 8: Truncate String ---");
console.log(truncate("Hello World", 8));              // "Hello..."
console.log(truncate("Hi", 10));                      // "Hi"
console.log(truncate("JavaScript Playwright", 14));   // "JavaScript ..."
console.log(truncate("Short", 5));                    // "Short"

// ─────────────────────────────────────────────────────────
// CHALLENGE 9: Count Words in a String
// ─────────────────────────────────────────────────────────
/*
  Problem: Return the number of words in a string.
  (Handle multiple spaces and leading/trailing spaces)
*/

function wordCount(str) {
  let trimmed = str.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

console.log("\n--- Challenge 9: Word Count ---");
console.log(wordCount("Hello World"));         // 2
console.log(wordCount("  hello   world  "));   // 2
console.log(wordCount(""));                    // 0
console.log(wordCount("one"));                 // 1
console.log(wordCount("a b c d e"));           // 5

// ─────────────────────────────────────────────────────────
// CHALLENGE 10: Convert camelCase to snake_case
// ─────────────────────────────────────────────────────────
/*
  Problem: Convert a camelCase string to snake_case.
  Example: "helloWorld" → "hello_world"
  Useful in backend API naming conversion.
*/

function camelToSnake(str) {
  return str
    .replace(/([A-Z])/g, "_$1")   // insert _ before each uppercase letter
    .toLowerCase();
}

function snakeToCamel(str) {
  return str.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());
}

console.log("\n--- Challenge 10: camelCase ↔ snake_case ---");
console.log(camelToSnake("helloWorld"));          // "hello_world"
console.log(camelToSnake("getUserName"));         // "get_user_name"
console.log(camelToSnake("playwrightTestRunner")); // "playwright_test_runner"
console.log(snakeToCamel("hello_world"));         // "helloWorld"
console.log(snakeToCamel("get_user_name"));       // "getUserName"

// ─────────────────────────────────────────────────────────
// CHALLENGE 11: Remove Duplicate Characters
// ─────────────────────────────────────────────────────────
/*
  Problem: Remove duplicate characters from a string, keeping first occurrence.
  Example: "programming" → "progamin"
*/

function removeDuplicates(str) {
  return [...new Set(str)].join("");
}

function removeDuplicates2(str) {
  return str.split("").filter((char, index) => str.indexOf(char) === index).join("");
}

console.log("\n--- Challenge 11: Remove Duplicates ---");
console.log(removeDuplicates("programming"));   // "progamin"
console.log(removeDuplicates2("mississippi"));  // "misp"
console.log(removeDuplicates("hello"));         // "helo"


// ============================================================
// SECTION 8: INTERVIEW QUESTIONS — STRINGS (TOP 20)
// ============================================================

/*
  ============================================================
  TOP 20 STRING INTERVIEW QUESTIONS — WITH ANSWERS
  ============================================================

  Q1. Are strings primitive or reference types in JavaScript?
  ANS: Strings are PRIMITIVE types. They are stored by value, not by reference.
       However, you can still call methods on them because JS temporarily wraps
       them in a String object (auto-boxing) when a method is accessed.

  Q2. What is string immutability? Give an example.
  ANS: Once a string is created, its characters cannot be modified.
       str[0] = "X" silently fails. All string methods return NEW strings.
       Example:
         let s = "hello"; s[0] = "H"; console.log(s); // still "hello"

  Q3. How do you reverse a string in JavaScript?
  ANS: str.split("").reverse().join("")
       This splits into chars, reverses the array, and joins back.

  Q4. How do you check if a string is a palindrome?
  ANS: Clean the string (lowercase, remove non-alphanum), then compare with
       its reverse: clean === clean.split("").reverse().join("")

  Q5. What is the difference between slice() and substring()?
  ANS: slice() supports negative indices (counts from end).
       substring() does NOT support negative indices (treats as 0).
       If start > end: slice returns "", substring swaps them.
       Prefer slice() in modern code.

  Q6. What does indexOf() return when the substring is not found?
  ANS: -1. You check: if (str.indexOf(sub) !== -1). Alternatively, use
       str.includes(sub) which returns a boolean (cleaner and more readable).

  Q7. How do you convert a string to an array?
  ANS: Three ways:
       1. str.split("")       → array of chars
       2. [...str]            → spread operator
       3. Array.from(str)     → ES6
       For words: str.split(" ")

  Q8. How do you convert an array to a string?
  ANS: arr.join("")         → no separator
       arr.join(" ")        → space-separated
       arr.toString()       → comma-separated (calls join(","))

  Q9. What is the output of: "Hello".slice(1, 3)?
  ANS: "el" — characters at index 1 and 2 (index 3 is excluded).

  Q10. What is template literal / template string?
  ANS: Template literals use backticks (`) and support:
       - String interpolation: `Hello, ${name}`
       - Multi-line strings (press Enter inside backticks)
       - Embedded expressions: `${2 + 2}` → "4"
       - Tagged templates for custom processing

  Q11. What is the difference between includes() and indexOf()?
  ANS: includes() returns boolean (true/false) — use when you only need to
       know IF something exists. indexOf() returns the position (number) —
       use when you also need to know WHERE it is.

  Q12. How do you remove whitespace from both ends of a string?
  ANS: str.trim()       → removes from both sides
       str.trimStart()  → removes from the start (left)
       str.trimEnd()    → removes from the end (right)
       Very important for cleaning user input before processing/storing.

  Q13. What does split() with no argument do?
  ANS: "hello".split() returns ["hello"] — array with the whole string as
       the only element. "hello".split("") splits into individual characters.
       "hello world".split(" ") splits by spaces into words.

  Q14. How do you replace all occurrences of a substring?
  ANS: Two ways:
       1. str.replaceAll("old", "new")        — ES2021, string-based
       2. str.replace(/old/g, "new")          — regex with global flag
       For case-insensitive: str.replace(/old/gi, "new")

  Q15. What are the 6 falsy values? How does this relate to strings?
  ANS: false, 0, "" (empty string), null, undefined, NaN.
       An empty string "" is the ONLY falsy string value.
       All non-empty strings (including "false", "0", " ") are truthy.

  Q16. What is the difference between "==" and string comparison?
  ANS: "5" == 5 is TRUE (type coercion converts 5 to "5").
       "5" === 5 is FALSE (strict comparison — different types).
       String comparisons are CASE-SENSITIVE: "Hello" !== "hello".
       Always use === for string comparisons.

  Q17. How do you count the number of occurrences of a character in a string?
  ANS: Several ways:
       "banana".split("a").length - 1   → 3  (split creates n+1 pieces)
       [...str].filter(c => c === "a").length
       (str.match(/a/g) || []).length

  Q18. What does charCodeAt() do? How is it different from charAt()?
  ANS: charCodeAt(index) returns the NUMERIC Unicode code of the character.
       charAt(index) returns the actual CHARACTER at that index.
       charCodeAt is useful for range checks: A=65, Z=90, a=97, z=122, 0=48, 9=57.

  Q19. What is the output of "abc".repeat(-1)?
  ANS: It throws a RangeError: Invalid count value.
       repeat() requires a non-negative integer. repeat(0) gives "".

  Q20. What is String.fromCharCode() and how does it relate to charCodeAt()?
  ANS: They are INVERSES of each other:
       charCodeAt(index) → number (char to code)
       String.fromCharCode(code) → string (code to char)
       Example: "A".charCodeAt(0) === 65
                String.fromCharCode(65) === "A"
*/


// ============================================================
// SECTION 9: QUICK REVISION MCQ — 25 Questions
// ============================================================

/*
  [QUICK REVISION — Answer before moving to Day 4]

   1. What does "Hello World".toUpperCase() return?
      a) "hello world"   b) "HELLO WORLD"   c) "Hello World"   d) Error
      ANS: b) "HELLO WORLD"

   2. What does "  hello  ".trim() return?
      a) "  hello  "   b) "hello"   c) "hello  "   d) "  hello"
      ANS: b) "hello"

   3. "JavaScript".indexOf("Script") returns:
      a) -1   b) 4   c) 0   d) 10
      ANS: b) 4 (case-sensitive match at index 4)

   4. "Hello".charAt(10) returns:
      a) undefined   b) null   c) ""   d) Error
      ANS: c) "" (out of range returns empty string)

   5. "Hello"[10] returns:
      a) ""   b) null   c) undefined   d) Error
      ANS: c) undefined (bracket access returns undefined for out-of-range)

   6. "abc".repeat(3) returns:
      a) "abc3"   b) "abcabcabc"   c) "aabbcc"   d) "abc abc abc"
      ANS: b) "abcabcabc"

   7. "7".padStart(4, "0") returns:
      a) "7000"   b) "0007"   c) "007"   d) "70"
      ANS: b) "0007" — 4 chars total, padded at start with "0"

   8. "Hello World".split(" ") returns:
      a) ["Hello World"]   b) ["H","e","l","l","o"," ","W","o","r","l","d"]
      c) ["Hello", "World"]   d) ["Hello","","World"]
      ANS: c) ["Hello", "World"]

   9. ["H","i"].join("-") returns:
      a) "Hi"   b) "H-i"   c) ["H-i"]   d) "H,i"
      ANS: b) "H-i"

   10. "Playwright".slice(-4) returns:
       a) "Play"   b) "yright"   c) "ight"   d) "writ"
       ANS: c) "ight" — last 4 characters (length=10, -4 = index 6)

   11. "hello world".includes("World") returns:
       a) true   b) false   c) 6   d) -1
       ANS: b) false — includes() is case-sensitive

   12. "https://playwright.dev".startsWith("https") returns:
       a) 0   b) "https"   c) true   d) false
       ANS: c) true

   13. "test.spec.js".endsWith(".js") returns:
       a) false   b) 9   c) ".js"   d) true
       ANS: d) true

   14. "banana".replace("a", "x") returns:
       a) "bxnxnx"   b) "bxnana"   c) "bnxnx"   d) Error
       ANS: b) "bxnana" — replaces FIRST occurrence only

   15. "banana".replaceAll("a", "x") returns:
       a) "bxnxnx"   b) "bxnana"   c) "bananx"   d) Error
       ANS: a) "bxnxnx" — replaces ALL occurrences

   16. What does str.split("").reverse().join("") do?
       a) Sorts the string   b) Reverses the string
       c) Removes duplicates   d) Converts to uppercase
       ANS: b) Reverses the string

   17. "Hello".substring(1, 3) returns:
       a) "el"   b) "He"   c) "ell"   d) "Hel"
       ANS: a) "el" — indices 1 and 2 (3 excluded)

   18. "JavaScript".slice(0, 4) returns:
       a) "JavaS"   b) "Java"   c) "ava"   d) "avas"
       ANS: b) "Java"

   19. What is the result of: "5".padEnd(5, "0")?
       a) "00005"   b) "50000"   c) "50005"   d) "55555"
       ANS: b) "50000"

   20. "hello".charAt(0).toUpperCase() + "hello".slice(1) returns:
       a) "HELLO"   b) "hello"   c) "Hello"   d) "hELLO"
       ANS: c) "Hello" — classic capitalize first letter pattern

   21. "abc" + "def" using concat() would be written as:
       a) "abc".concat("def")   b) concat("abc","def")
       c) "abc"."def"           d) concat.abc("def")
       ANS: a) "abc".concat("def")

   22. String.fromCharCode(65) returns:
       a) "a"   b) "A"   c) "65"   d) 65
       ANS: b) "A" (char code 65 = 'A')

   23. "Hello\nWorld".split("\n") returns:
       a) ["HelloWorld"]   b) ["Hello", "World"]
       c) ["Hello\n", "World"]   d) Error
       ANS: b) ["Hello", "World"]

   24. `${"hello".toUpperCase()}!` evaluates to:
       a) "${"hello".toUpperCase()}!"   b) "HELLO!"
       c) "hello!"   d) Error
       ANS: b) "HELLO!" — expressions inside ${} are evaluated

   25. "racecar".split("").reverse().join("") === "racecar" returns:
       a) false   b) Error   c) true   d) undefined
       ANS: c) true — racecar is a palindrome!
*/


// ============================================================
// SECTION 10: PRACTICE EXERCISES WITH SOLUTIONS
// ============================================================

// ─────────────────────────────────────────────────────────
// EXERCISE 1 (Easy): String Basics
// Create 3 variables: firstName, lastName, age
// Print a formatted introduction using a template literal:
// "Hi! I'm Animesh Kumar, 30 years old."
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 1 ---");
const firstName = "Animesh";
const lastName  = "Kumar";
const myAge     = 30;
console.log(`Hi! I'm ${firstName} ${lastName}, ${myAge} years old.`);

// ─────────────────────────────────────────────────────────
// EXERCISE 2 (Easy): String Methods Practice
// Given: "   JavaScript Playwright Training   "
// → trim it, convert to uppercase, replace "PLAYWRIGHT" with "PW"
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 2 ---");
let raw = "   JavaScript Playwright Training   ";
let result = raw.trim().toUpperCase().replace("PLAYWRIGHT", "PW");
console.log(result);  // "JAVASCRIPT PW TRAINING"

// ─────────────────────────────────────────────────────────
// EXERCISE 3 (Medium): Extract Domain from Email
// Given: "animesh@playwright.dev"
// → extract "playwright.dev"
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 3 ---");
let email2 = "animesh@playwright.dev";
let atIndex = email2.indexOf("@");
let domain2 = email2.slice(atIndex + 1);
console.log("Domain:", domain2);   // playwright.dev

// ─────────────────────────────────────────────────────────
// EXERCISE 4 (Medium): URL Slug Generator
// Convert a title to a URL-friendly slug:
// "Hello World JavaScript" → "hello-world-javascript"
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 4 ---");
function toSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")         // spaces → hyphens
    .replace(/[^a-z0-9-]/g, ""); // remove non-alphanumeric chars (except -)
}
console.log(toSlug("Hello World JavaScript"));       // "hello-world-javascript"
console.log(toSlug("  Playwright: Test Automation!")); // "playwright-test-automation"

// ─────────────────────────────────────────────────────────
// EXERCISE 5 (Medium): Validate Password Strength
// A password is STRONG if:
// - At least 8 characters
// - Contains at least one uppercase letter
// - Contains at least one digit
// - Contains at least one special character
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 5 ---");
function checkPasswordStrength(password) {
  const checks = {
    length:    password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    digit:     /[0-9]/.test(password),
    special:   /[!@#$%^&*]/.test(password)
  };
  const passed = Object.values(checks).filter(Boolean).length;
  if (passed === 4) return "Strong ✅";
  if (passed >= 2) return "Medium ⚠️";
  return "Weak ❌";
}
console.log(checkPasswordStrength("hello"));           // Weak ❌
console.log(checkPasswordStrength("Hello123"));        // Medium ⚠️
console.log(checkPasswordStrength("Hello@123"));       // Strong ✅

// ─────────────────────────────────────────────────────────
// EXERCISE 6 (Hard): Caesar Cipher
// Shift each letter by N positions in the alphabet (wrap around).
// Example: caesarCipher("Hello", 3) → "Khoor"
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 6 ---");
function caesarCipher(str, shift) {
  return str.split("").map(char => {
    if (char >= "A" && char <= "Z") {
      return String.fromCharCode(((char.charCodeAt(0) - 65 + shift) % 26) + 65);
    }
    if (char >= "a" && char <= "z") {
      return String.fromCharCode(((char.charCodeAt(0) - 97 + shift) % 26) + 97);
    }
    return char;  // non-letter characters unchanged
  }).join("");
}
console.log(caesarCipher("Hello", 3));         // "Khoor"
console.log(caesarCipher("Playwright", 1));    // "Qmbzxsjhiu"
console.log(caesarCipher("Khoor", -3));        // "Hello" — decrypt with negative shift
console.log(caesarCipher("Hello, World!", 13)); // "Uryyb, Jbeyq!" — ROT13

// ─────────────────────────────────────────────────────────
// EXERCISE 7 (Hard): Most Frequent Character
// Find the character that appears most in a string.
// Example: "javascript" → "a" (appears 2 times)
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 7 ---");
function mostFrequentChar(str) {
  const freq = {};
  for (let char of str.toLowerCase()) {
    if (char === " ") continue;
    freq[char] = (freq[char] || 0) + 1;
  }
  return Object.entries(freq).reduce((max, entry) => entry[1] > max[1] ? entry : max, ["", 0]);
}
let [char, count] = mostFrequentChar("javascript");
console.log(`Most frequent: '${char}' (${count} times)`);  // 'a' (2 times)
[char, count] = mostFrequentChar("Playwright Testing");
console.log(`Most frequent: '${char}' (${count} times)`);  // 't' (3 times)


// ============================================================
// END OF DAY 3
// ============================================================
/*
  ✅ DAY 3 COMPLETE — Strings & String Methods

  KEY TAKEAWAYS:
  ─────────────
  1. Strings are IMMUTABLE primitives — methods return new strings.
  2. Template literals (backticks) are the most powerful string syntax.
  3. Use slice() for extraction (supports negatives, consistent behavior).
  4. indexOf() returns -1 when not found; includes() returns boolean.
  5. split() + reverse() + join() = the canonical string reverse pattern.
  6. trim() is your best friend for cleaning user input.
  7. padStart() / padEnd() are perfect for formatted IDs and display.
  8. replaceAll() for replacing all matches; replace() for first only.
  9. charCodeAt() / String.fromCharCode() for char-code conversions.
  10. Master these methods — they appear in almost every JS interview!

  NEXT: Day 4 — Numbers, Math & Date
*/
