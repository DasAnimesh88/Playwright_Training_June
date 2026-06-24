// ============================================================
//  DAY 1 - Introduction to JavaScript & Environment Setup
//  JavaScript + Playwright Training
//  [ Complete Beginner to Interview-Ready ]
// ============================================================
// HOW TO USE THIS FILE:
//   - Read each section carefully (explanations are in comments)
//   - Run examples: node "Introduction_to_JavaScript_and_Environment_Setup.js"
//   - Answer MCQs and Interview Questions in your mind / notebook
//   - Complete coding exercises at the bottom
// ============================================================


// ============================================================
// SECTION 1: WHAT IS JAVASCRIPT?
// ============================================================

/*
  JavaScript (JS) is a lightweight, interpreted, single-threaded,
  dynamic programming language. It is one of the three core technologies
  of the World Wide Web, alongside HTML and CSS.

SINGLE-THREADED:
  JavaScript is single-threaded, meaning it can do only ONE thing at a time.
  It uses an EVENT LOOP to handle asynchronous tasks (covered in Day 11).

  WHAT DOES "DYNAMIC PROGRAMMING LANGUAGE" MEAN?
  ─────────────────────────────────────────────────
  It means the TYPE of a variable is determined at RUNTIME (while the code
  runs), NOT at compile time. You do NOT declare types — JS figures it out
  automatically.

  Example in JavaScript:
    let x = 42;        // x is a Number
    x = "hello";       // now x is a String — no error!
    x = true;          // now x is a Boolean — still fine!

  Compare with a STATIC language like Java or C#:
    int x = 42;
    x = "hello";       // ❌ COMPILE ERROR — type mismatch

  JS vs PYTHON — Both are Dynamic, so what's different?
  ┌────────────────────────┬──────────────────────────────┬──────────────────────────────┐
  │  Feature               │  JavaScript                  │  Python                      │
  ├────────────────────────┼──────────────────────────────┼──────────────────────────────┤
  │  Typing                │  Dynamic                     │  Dynamic                     │
  │  Where it runs         │  Browser + Node.js           │  OS only (no browser native) │
  │  Primary use           │  Web, Automation (Playwright)│  Data Science, AI, Scripting │
  │  Syntax style          │  C-like ({ }, ;)             │  Indentation-based (no { })  │
  │  Undefined concept     │  Has null AND undefined      │  Only None                   │
  │  Type coercion         │  Aggressive ("5" + 1 = "51") │  Strict ("5" + 1 → Error)    │
  │  Concurrency           │  Event Loop (async/await)    │  GIL + threads / asyncio     │
  │  Automation tools      │  Playwright, Cypress         │  Selenium, Robot Framework   │
  └────────────────────────┴──────────────────────────────┴──────────────────────────────┘

  KEY TAKEAWAY:
  Both JS and Python are dynamic, but JS has much looser type coercion.
  This is why JS has === (strict equality) — to avoid type coercion surprises.
  Python's dynamic typing is stricter: "5" + 1 throws a TypeError immediately.

  WHAT DOES "INTERPRETED" LANGUAGE MEAN?
  ─────────────────────────────────────────
  COMPILED language   — Code is translated ENTIRELY to machine code BEFORE it runs.
                        Output is a binary/executable file (.exe).
                        Flow: Source Code → Compiler → Machine Code → CPU runs it
                        Examples: Java, C, C++, Go, Rust
                        - Errors caught BEFORE running (compile time)
                        - Generally FASTER at runtime (already machine code)
                        - Platform-specific (Windows build ≠ Linux build)

  INTERPRETED language — Code is read and executed LINE BY LINE at runtime.
                        No separate compile step needed.
                        Flow: Source Code → Interpreter reads line by line → Executes
                        Examples: JavaScript, Python, Ruby, PHP
                        - Errors appear WHILE running (runtime)
                        - Generally SLOWER (translating on the fly)
                        - Platform-independent (runs anywhere the interpreter exists)

  JAVASCRIPT IS SPECIAL — IT IS BOTH (JIT Compiled):
  ─────────────────────────────────────────────────────
  JS starts as interpreted but the V8 engine uses JIT (Just-In-Time) compilation.
  It compiles "hot" (frequently run) code to native machine code on the fly.
  That is why modern JavaScript is very fast despite being called "interpreted."

  Flow: JS Source → V8 parses → JIT compiles to machine code → Executes

  ┌────────────────────┬───────────────┬───────────────┬─────────────────────┐
  │  Feature           │  Compiled     │  Interpreted  │  JS (JIT)           │
  ├────────────────────┼───────────────┼───────────────┼─────────────────────┤
  │  When translated   │  Before run   │  During run   │  During run (opt.)  │
  │  Speed             │  Fast         │  Slower       │  Near-compiled      │
  │  Error detection   │  Compile time │  Runtime      │  Runtime            │
  │  Example           │  Java, C++    │  Python, Ruby │  JavaScript         │
  └────────────────────┴───────────────┴───────────────┴─────────────────────┘

  KEY FACTS:
  -  Created by Brendan Eich at Netscape in 1995 in just 10 days.
  -  Originally called "Mocha", then "LiveScript", then "JavaScript".
  -  Has NO relation to Java — the name was a marketing decision.
  -  Standardized by ECMA International as "ECMAScript" (ES).
  -  Runs in: Browsers (Chrome, Firefox, Safari) AND Server (Node.js).

  EVOLUTION TIMELINE:
  ┌──────────────┬────────────────────────────────────────────────────┐
  │  Version     │  Major Changes                                     │
  ├──────────────┼────────────────────────────────────────────────────┤
  │  ES1 (1997)  │  First standardized version                        │
  │  ES3 (1999)  │  Regular expressions, try/catch                    │
  │  ES5 (2009)  │  strict mode, Array methods (forEach, map, filter) │
  │  ES6 (2015)  │  let/const, arrow functions, classes, promises,    │
  │              │  template literals, destructuring, modules          │
  │  ES2017      │  async/await                                        │
  │  ES2018      │  Rest/Spread for objects, Promise.finally           │
  │  ES2020      │  Optional chaining (?.), Nullish coalescing (??)    │
  │  ES2022      │  Private class fields (#), Array.at(), top-level   │
  │              │  await                                              │
  │  ES2024+     │  Ongoing annual releases                           │
  └──────────────┴────────────────────────────────────────────────────┘

  WHY JAVASCRIPT MATTERS:
  - Only programming language natively supported by all web browsers
  - Full-stack development: Frontend (React/Vue) + Backend (Node.js)
  - Mobile apps: React Native
  - Desktop apps: Electron
  - Automation/Testing: Playwright, Cypress, Puppeteer
*/

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — What is JavaScript?
// -------------------------------------------------------
/*
  Q1. What is JavaScript and who created it?
  ANS: JavaScript is a high-level, interpreted, dynamic programming language
       created by Brendan Eich at Netscape in 1995. It was originally called
       Mocha, then LiveScript, before being renamed JavaScript.

  Q2. Is JavaScript the same as Java?
  ANS: No. They are completely different languages. JavaScript is a scripting
       language for web development; Java is a compiled, object-oriented
       language. The name similarity was a marketing decision.

  Q3. What is ECMAScript?
  ANS: ECMAScript (ES) is the official specification/standard for JavaScript,
       maintained by ECMA International. JavaScript is the implementation of
       this specification.

  Q4. What are the major features introduced in ES6?
  ANS: let/const, arrow functions, template literals, destructuring,
       default parameters, rest/spread operators, classes, modules
       (import/export), Promises, Map/Set, Symbol.

  Q5. What is the latest version of ECMAScript?
  ANS: ECMAScript releases annually. As of 2024, ES2024 is the latest.
       ES6 (ES2015) is still the most significant milestone.
*/

// -------------------------------------------------------
//  MCQ — What is JavaScript?
// -------------------------------------------------------
/*
  1. JavaScript was created in the year:
     a) 1990   b) 1995   c) 2000   d) 2005
     ANSWER: b) 1995

  2. Which organization standardizes JavaScript?
     a) W3C    b) IEEE   c) ECMA International   d) ISO
     ANSWER: c) ECMA International

  3. Which of the following is NOT a feature of ES6?
     a) Arrow Functions   b) let/const   c) Promises   d) fetch()
     ANSWER: d) fetch() — fetch was not part of ES6 spec (it is a Web API)

  4. JavaScript is primarily a _______ language.
     a) Compiled   b) Interpreted   c) Assembly   d) Machine-level
     ANSWER: b) Interpreted

  5. Which version introduced async/await in JavaScript?
     a) ES5   b) ES6   c) ES2017   d) ES2020
     ANSWER: c) ES2017
*/


// ============================================================
// SECTION 2: HOW JAVASCRIPT WORKS — BROWSER vs NODE.JS
// ============================================================

/*
  JavaScript runs in two main environments:

  ┌───────────────────────────────┬──────────────────────────────────┐
  │       BROWSER                 │         NODE.JS                  │
  ├───────────────────────────────┼──────────────────────────────────┤
  │ Has DOM & BOM access          │ NO DOM or BOM                    │
  │ Has window, document objects  │ Has global, process objects      │
  │ Used for frontend/UI          │ Used for backend/server scripts  │
  │ JS Engine: V8 (Chrome),       │ JS Engine: V8 (same as Chrome)   │
  │ SpiderMonkey (Firefox)        │                                  │
  │ Can't access filesystem       │ Can access filesystem (fs module)│
  │ Has alert(), confirm()        │ No alert(), confirm()            │
  │ Runs inside the browser tab   │ Runs as a standalone process     │
  └───────────────────────────────┴──────────────────────────────────┘

  HOW JS CODE EXECUTES (simplified):
  1. Source code is written (.js file)
  2. JS Engine reads code (parsing → AST — Abstract Syntax Tree)
  3. Code is compiled (JIT - Just In Time compilation) by the engine
  4. Bytecode is executed
  5. Results appear in console/browser/terminal

  KEY JS ENGINE:
  - V8         → Chrome, Node.js, Edge (Microsoft)
  - SpiderMonkey → Firefox
  - JavaScriptCore → Safari

  SINGLE-THREADED:
  JavaScript is single-threaded, meaning it can do only ONE thing at a time.
  It uses an EVENT LOOP to handle asynchronous tasks (covered in Day 11).

  WHAT IS NODE.JS? (Deep Dive)
  ──────────────────────────────
  Node.js is a open source RUNTIME ENVIRONMENT that lets JavaScript run OUTSIDE the web browser
  — on your computer, server, or anywhere.

  BEFORE Node.js (pre-2009):
    JS could ONLY run inside a browser. No file access, no servers, no OS access.

  AFTER Node.js (2009+):
    JS became a full-stack language — same language for frontend AND backend.

  HOW IT WORKS:
    Your .js file → Node.js (powered by V8 engine) → Runs on your OS

  WHAT NODE.JS ADDS ON TOP OF V8:
  ┌────────────────────────────┬─────────────────────────────────────────┐
  │  Feature added by Node.js  │  Example                                │
  ├────────────────────────────┼─────────────────────────────────────────┤
  │  File system access        │  Read/write files on disk (fs module)   │
  │  Network capabilities      │  Build HTTP servers                     │
  │  OS interaction            │  Get CPU info, env variables            │
  │  Package ecosystem (npm)   │  Install millions of libraries          │
  │  Process management        │  process.argv, process.env, process.exit│
  └────────────────────────────┴─────────────────────────────────────────┘
   Developers use Node.js to build:

   Web servers
   APIs
   Real-time apps (chat apps, games)
   Streaming services
   Command-line tools
   Backend services for web and mobile apps

  KEY FACTS ABOUT NODE.JS:
  - Created by Ryan Dahl in 2009
  - Built on Google's V8 engine (same engine Chrome uses)
  - Uses an Event Loop — handles thousands of requests without threads
  - Non-blocking I/O — does NOT wait for one task to finish before starting next
  - Why Playwright needs it → Playwright IS a Node.js library, runs via node/npx

  ANALOGY:
    Browser  = TV (can only display things, limited control)
    Node.js  = TV + Remote + USB port (can do much more, full OS access)

  INTERVIEW QUESTIONS — Node.js:
  ────────────────────────────────
  Q: Who created Node.js and when?
  ANS: Ryan Dahl created Node.js in 2009.

  Q: What is the difference between Node.js and a browser for running JS?
  ANS: Browser JS has DOM, window, document, Web APIs (localStorage, fetch).
       Node.js has NO DOM but has fs, os, path, http modules and process object.

  Q: Why is Node.js called non-blocking?
  ANS: Node.js uses asynchronous I/O — while waiting for a file read or
       network response, it continues executing other code instead of waiting.
       This is managed by the Event Loop.

  Q: What is the Event Loop in Node.js?
  ANS: The Event Loop is a mechanism that allows Node.js to handle async
       operations despite being single-threaded. It checks a callback queue
       and pushes ready callbacks onto the call stack for execution.

  MCQ — Node.js:
  ──────────────
  1. Node.js was created in:  a) 1995  b) 2005  c) 2009  d) 2015   ANS: c
  2. Node.js is built on:     a) SpiderMonkey  b) V8  c) JSCore  d) Chakra  ANS: b
  3. Node.js was created by:  a) Brendan Eich  b) Ryan Dahl  c) Linus Torvalds  d) Google  ANS: b
  4. Which module in Node.js gives file access?  a) path  b) os  c) fs  d) net  ANS: c
  5. The global object in Node.js is:  a) window  b) document  c) global  d) process  ANS: c
*/

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Browser vs Node.js
// -------------------------------------------------------
/*
  Q1. What is the V8 engine?
  ANS: V8 is Google's open-source JavaScript engine written in C++.
       It compiles JavaScript directly to native machine code using
       JIT (Just-In-Time) compilation. It powers both Chrome and Node.js.

  Q2. What is the difference between JavaScript in a browser and Node.js?
  ANS: Browser JS has access to DOM, window, document and Web APIs like
       fetch, localStorage. Node.js has access to filesystem (fs), OS, 
       network modules, and the process object. Node.js has no DOM.

  Q3. Is JavaScript single-threaded or multi-threaded?
  ANS: JavaScript is single-threaded. It has one call stack and runs
       one operation at a time. Async behavior is handled via the
       Event Loop and callback/promise mechanisms.

  Q4. What is JIT compilation?
  ANS: Just-In-Time (JIT) compilation is when the JavaScript engine
       compiles code to machine code at runtime (just before execution),
       rather than interpreting line by line. This makes JS faster.

  Q5. What is the global object in browser vs Node.js?
  ANS: In the browser, the global object is 'window'.
       In Node.js, the global object is 'global'.
       In both, 'globalThis' refers to the global object universally.
*/

// -------------------------------------------------------
//  MCQ — Browser vs Node.js
// -------------------------------------------------------
/*
  1. Which JavaScript engine powers both Chrome and Node.js?
     a) SpiderMonkey   b) V8   c) JavaScriptCore   d) Chakra
     ANSWER: b) V8

  2. Which of these is available in Node.js but NOT in a browser?
     a) console.log()   b) setTimeout()   c) fs module   d) JSON
     ANSWER: c) fs module

  3. The global object in a browser is:
     a) global   b) process   c) window   d) document
     ANSWER: c) window

  4. JavaScript is:
     a) Multi-threaded   b) Single-threaded   c) Dual-threaded   d) None
     ANSWER: b) Single-threaded

  5. What does JIT stand for?
     a) Java Internal Tool   b) Just-In-Time   c) Join In Thread   d) None
     ANSWER: b) Just-In-Time
*/


// ============================================================
// SECTION 3: ENVIRONMENT SETUP
// ============================================================

/*
  STEP 1 — Install Node.js
  ─────────────────────────
  Download from: https://nodejs.org
  - LTS version (Long-Term Support) is recommended for beginners
  - Installing Node.js also installs npm (Node Package Manager)

  Verify installation (open terminal/command prompt):
    node --version        → e.g., v20.11.0
    npm --version         → e.g., 10.2.4

  STEP 2 — Install VS Code
  ─────────────────────────
  Download from: https://code.visualstudio.com
  Free, open-source, most popular editor for JS development.

  STEP 3 — Install VS Code Extensions
  ─────────────────────────────────────
  Open VS Code → Extensions tab (Ctrl+Shift+X) → Search and install:

  Extension Name                    │ Purpose
  ──────────────────────────────────┼───────────────────────────────────
  ESLint                            │ Catches JS errors/bad practices
  Prettier - Code formatter         │ Auto-formats your code
  JavaScript (ES6) code snippets    │ Shortcuts for common code patterns
  Playwright Test for VSCode        │ Run Playwright tests from UI
  Path Intellisense                 │ Autocomplete file paths
  Auto Rename Tag                   │ Rename paired HTML tags
  Bracket Pair Colorizer (built-in) │ Color-matches brackets

  STEP 4 — Create Your First Project Folder
  ───────────────────────────────────────────
  mkdir my-js-training
  cd my-js-training
  code .                 ← Opens VS Code in the current folder

  STEP 5 — Key npm Commands to Know
  ───────────────────────────────────
  npm init -y                    ← Creates package.json (project config) /-y "Yes to all default settings"
  npm install <package-name>     ← Install a package
  npm install -D <package-name>  ← Install as developer dependency
  npm uninstall <package-name>   ← Remove a package
  npm run <script-name>          ← Run a script from package.json
  npx <command>                  ← Execute a package without installing it
*/

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Environment Setup
// -------------------------------------------------------
/*
  Q1. What is npm?
  ANS: npm (Node Package Manager) is the default package manager for Node.js.
       It allows you to install, share, and manage JavaScript packages/libraries.
       It also comes with npm registry (npmjs.com) hosting millions of packages.

  Q2. What is the difference between npm install and npx?
  ANS: 'npm install' downloads and saves a package to your project/globally.
       'npx' runs a package directly without permanently installing it.
       e.g., 'npx playwright test' runs Playwright without global install.

       If Playwright is already installed locally, npx uses that local version.

      If not installed, npx can temporarily download and execute it. 

  Q3. What is package.json?
  ANS: package.json is the configuration file for a Node.js project.
       It stores: project name, version, dependencies, devDependencies,
       scripts, and metadata. Created with 'npm init'.

  Q4. What is the difference between dependencies and devDependencies?
  ANS: 'dependencies' are packages needed in production (e.g., express).
       'devDependencies' are only needed during development (e.g., Jest,
       Playwright, ESLint). Installed with 'npm install -D'.

  Q5. What is ESLint and why is it important?
  ANS: ESLint is a static code analysis tool that identifies problematic
       patterns and enforces coding standards in JavaScript. It helps
       catch bugs early and maintain consistent code style.
*/

// -------------------------------------------------------
//  MCQ — Environment Setup
// -------------------------------------------------------
/*
  1. npm stands for:
     a) Node Package Master   b) Node Package Manager
     c) New Package Module    d) None of the above
     ANSWER: b) Node Package Manager

  2. Which command creates a package.json file with default values?
     a) npm start   b) npm init   c) npm init -y   d) npm create
     ANSWER: c) npm init -y

  3. Which command runs a package without installing it globally?
     a) npm run   b) npm exec   c) npx   d) node run
     ANSWER: c) npx

  4. devDependencies are installed using:
     a) npm install <pkg>          b) npm install -g <pkg>
     c) npm install -D <pkg>       d) npm install --prod <pkg>
     ANSWER: c) npm install -D <pkg>

  5. Which VS Code extension helps catch JavaScript errors?
     a) Prettier   b) ESLint   c) Path Intellisense   d) Live Server
     ANSWER: b) ESLint
*/


// ============================================================
// SECTION 4: YOUR FIRST JAVASCRIPT PROGRAM
// ============================================================

// The most basic JavaScript statement — print to the console
console.log("Hello, World!");

// You can print any data type
console.log(42);              // Number
console.log(true);            // Boolean
console.log("JavaScript");    // String
console.log(null);            // null
console.log(undefined);       // undefined

// console has multiple methods:
console.log("This is a normal log");
console.warn("This is a WARNING");
console.error("This is an ERROR");
console.info("This is INFO");

// console.table() - displays data as a table (very useful!)
console.table(["JavaScript", "Python", "Java"]);

// console.table() with objects
console.table([
  { name: "Alice", age: 25 },
  { name: "Bob",   age: 30 }
]);

// console.time() - measure how long code takes
console.time("myTimer");
for (let i = 0; i < 100000; i++) { /* doing work */ }
console.timeEnd("myTimer");  // prints: myTimer: Xms

// console.group() - group related logs
console.group("User Details");
console.log("Name: Animesh");
console.log("Role: Trainer");
console.groupEnd();

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — console & First Program
// -------------------------------------------------------
/*
  Q1. What are the different types of console methods in JavaScript?
  ANS: console.log() - general output
       console.warn() - warning message (yellow)
       console.error() - error message (red)
       console.info() - informational message
       console.table() - display data as a table
       console.time()/timeEnd() - measure execution time
       console.group()/groupEnd() - group related logs
       console.clear() - clear the console

  Q2. What does console.log() return?
  ANS: console.log() returns undefined. It is used only for side effects
       (printing to console), not for returning values.

  Q3. What is the difference between console.log and console.error?
  ANS: Both print to the console. console.error prints in red and outputs
       to the stderr stream. console.log outputs to stdout. In production
       monitoring, they are treated differently.
*/

// -------------------------------------------------------
//  MCQ — console & First Program
// -------------------------------------------------------
/*
  1. What does console.log() return?
     a) The logged value   b) true   c) undefined   d) null
     ANSWER: c) undefined

  2. Which method displays data in a tabular format?
     a) console.display()   b) console.table()
     c) console.grid()      d) console.matrix()
     ANSWER: b) console.table()

  3. console.time() is used for:
     a) Getting current time   b) Measuring code execution time
     c) Setting a timer        d) Pausing execution
     ANSWER: b) Measuring code execution time

  4. To print to stderr (standard error), use:
     a) console.log()    b) console.info()
     c) console.error()  d) console.stderr()
     ANSWER: c) console.error()
*/


// ============================================================
// SECTION 5: RUNNING JAVASCRIPT
// ============================================================

/*
  METHOD 1 — Browser Console
  ────────────────────────────
  1. Open any browser (Chrome recommended)
  2. Press F12 or Right-click → Inspect → Console tab
  3. Type JS code directly and press Enter
  Example:
    > console.log("Hello from browser!")
    > 2 + 2
    > document.title

  METHOD 2 — Node.js Terminal
  ────────────────────────────
  Run a file:
    node filename.js
    node "Introduction_to_JavaScript_and_Environment_Setup.js"

  Run code directly:
    node -e "console.log('Hello')"

  Interactive REPL (Read-Eval-Print-Loop):
    node          ← opens interactive JS shell
    > 2 + 2       → 4
    > "hello".toUpperCase() → 'HELLO'
    > .exit        ← exit REPL

  METHOD 3 — VS Code with Code Runner extension
  ───────────────────────────────────────────────
  - Install "Code Runner" extension
  - Press Ctrl+Alt+N to run current file

  METHOD 4 — HTML Script Tag (Browser)
  ──────────────────────────────────────
  <html>
    <body>
      <script src="app.js"></script>     ← external file
      <script>
        console.log("Inline script");   // inline script
      </script>
    </body>
  </html>

  TIP: Always put <script> at the bottom of <body> so HTML loads first.
       Or use the 'defer' attribute: <script src="app.js" defer></script>
*/

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Running JavaScript
// -------------------------------------------------------
/*
  Q1. What is the Node.js REPL?
  ANS: REPL stands for Read-Eval-Print-Loop. It is an interactive
       command-line environment where you can type JavaScript code
       and see results immediately. Start it by typing 'node' in terminal.

  Q2. Where should you place <script> tags in HTML and why?
  ANS: Best practice is to place <script> at the end of <body> before
       the closing </body> tag, so the HTML renders before JS executes.
       Alternatively, use 'defer' attribute in the <head> which also
       delays execution until HTML is fully parsed.

  Q3. What is the difference between <script src="app.js"> and inline scripts?
  ANS: External scripts (<script src="..."/>) are loaded from a separate file,
       which promotes code reuse, caching, and separation of concerns.
       Inline scripts are written directly in HTML — harder to maintain
       and can't be cached.

  Q4. What does the 'defer' attribute do on a script tag?
  ANS: The 'defer' attribute tells the browser to download the script
       in the background but only execute it after the HTML document
       has been fully parsed. Scripts with defer execute in order.

  Q5. What is the difference between 'defer' and 'async' on script tags?
  ANS: 'defer' — downloads in parallel, executes after HTML is parsed, in order.
       'async'  — downloads in parallel, executes immediately when ready,
                  out of order. Use 'defer' for scripts with dependencies.
*/

// -------------------------------------------------------
//  MCQ — Running JavaScript
// -------------------------------------------------------
/*
  1. What command runs a JavaScript file in Node.js?
     a) run file.js   b) node file.js   c) js file.js   d) exec file.js
     ANSWER: b) node file.js

  2. REPL stands for:
     a) Read-Evaluate-Print-Loop    b) Run-Execute-Print-Log
     c) Read-Eval-Print-Loop        d) Both a and c
     ANSWER: c) Read-Eval-Print-Loop

  3. Where is the best place to put <script> tag in HTML?
     a) Inside <head>               b) Before </head>
     c) Before </body>              d) After </html>
     ANSWER: c) Before </body>

  4. Which attribute makes a script load after HTML is parsed?
     a) async   b) defer   c) delay   d) load
     ANSWER: b) defer

  5. Which command opens Node.js interactive shell?
     a) node --repl   b) node -i   c) node   d) node shell
     ANSWER: c) node
*/


// ============================================================
// SECTION 6: COMMENTS IN JAVASCRIPT
// ============================================================

// This is a SINGLE-LINE comment — everything after // is ignored by JS

/*
  This is a MULTI-LINE comment.
  You can write across multiple lines.
  Very useful for documentation.
*/

/**
 * This is a JSDoc comment — used for documenting functions/classes.
 * @param {string} name - The name of the person
 * @param {number} age  - The age of the person
 * @returns {string}    - A greeting message
 */
function greet(name, age) {
  return `Hello ${name}, you are ${age} years old!`;
}
console.log(greet("Animesh", 30));

// IMPORTANT: Comments are stripped before execution — they don't affect performance
// GOOD PRACTICE: Write comments to explain WHY, not WHAT the code does

// BAD comment (explains what — obvious from code):
let x = 5; // sets x to 5

// GOOD comment (explains why):
let retryCount = 3; // retry up to 3 times to handle network flakiness

// Temporarily disabling code using comments (commenting out):
// console.log("This won't run");

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Comments
// -------------------------------------------------------
/*
  Q1. What are the types of comments in JavaScript?
  ANS: Three types:
       1. Single-line: // comment
       2. Multi-line: /* comment * /
       3. JSDoc: /** @param {type} name - description * /
          Used with documentation generators like JSDoc tool.

  Q2. Do comments affect JavaScript performance?
  ANS: No. Comments are completely ignored by the JavaScript engine
       during parsing and execution. They have zero impact on performance.

  Q3. What is JSDoc and why is it used?
  ANS: JSDoc is a documentation comment format for JavaScript.
       It uses tags like @param, @returns, @type to describe functions.
       Tools like VS Code use these comments to provide IntelliSense
       (autocomplete + type hints) without needing TypeScript.
*/

// -------------------------------------------------------
//  MCQ — Comments
// -------------------------------------------------------
/*
  1. Which is the correct syntax for a single-line comment?
     a) <!-- comment -->   b) # comment   c) // comment   d) * comment
     ANSWER: c) // comment

  2. Multi-line comments in JavaScript use:
     a) <!-- and -->   b) /* and * /   c) /** and **/   d // and //
     ANSWER: b /* and * /

  3. Do JavaScript comments affect execution speed?
     a) Yes, they slow it down   b) Yes, they speed it up
     c) No, they are ignored     d) Only in production
     ANSWER: c) No, they are ignored

  4. JSDoc comments start with:
     a) //   b) /*   c) /**   d) <!--
     ANSWER: c) /**
*/


// ============================================================
// SECTION 7: SCRIPT TAG — Brief Introduction
// ============================================================

/*
  The <script> tag is used to embed or reference JavaScript in HTML.

  TYPES OF SCRIPT TAGS:
  ──────────────────────

  1. INLINE SCRIPT (JS written directly inside HTML):
     <script>
       console.log("Inline JavaScript");
     </script>

  2. EXTERNAL SCRIPT (JS loaded from a separate file):
     <script src="app.js"></script>

  3. EXTERNAL SCRIPT with defer (recommended):
     <script src="app.js" defer></script>

  4. EXTERNAL SCRIPT with async (for independent scripts):
     <script src="analytics.js" async></script>

  5. SCRIPT with type="module" (for ES Modules):
     <script type="module" src="main.js"></script>

  SCRIPT LOADING BEHAVIOR:
  ──────────────────────────
  Normal:   HTML parsing stops → JS downloads → JS executes → HTML continues
  defer:    JS downloads parallel → HTML finishes parsing → JS executes (in order)
  async:    JS downloads parallel → JS executes immediately when ready (any order)
  module:   Like defer but enables import/export syntax

  BEST PRACTICES:
  - Always use external scripts (separates concerns, enables browser caching)
  - Use defer for most scripts
  - Use async only for independent scripts (analytics, ads)
  - Use type="module" for modern ES module-based projects
*/

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — Script Tag
// -------------------------------------------------------
/*
  Q1. What is the purpose of the type="module" attribute in a script tag?
  ANS: type="module" enables ES Module syntax (import/export) in the script.
       Modules are automatically deferred, have their own scope (not global),
       and support top-level await.

  Q2. What happens if you put the script tag in the <head> without defer?
  ANS: The browser stops parsing HTML, downloads and executes the JS file,
       then continues HTML parsing. This can cause the page to appear slow
       and errors if the script tries to access DOM elements not yet created.

  Q3. Can you have multiple script tags in one HTML page?
  ANS: Yes. You can have as many script tags as needed. They execute in
       order (top to bottom) unless 'async' is used.
*/

// -------------------------------------------------------
//  MCQ — Script Tag
// -------------------------------------------------------
/*
  1. Which attribute should be used for loading scripts that depend on DOM?
     a) async   b) defer   c) src   d) type
     ANSWER: b) defer

  2. <script type="module"> automatically applies:
     a) async   b) defer   c) Both   d) Neither
     ANSWER: b) defer (modules are deferred by default)

  3. async scripts execute:
     a) After HTML parsing    b) Before HTML parsing
     c) As soon as downloaded d) Never automatically
     ANSWER: c) As soon as downloaded

  4. Which is the recommended way to include external JS in HTML?
     a) <script>code</script>
     b) <script src="file.js" defer></script>
     c) <link href="file.js">
     d) <js src="file.js">
     ANSWER: b) <script src="file.js" defer></script>
*/


// ============================================================
// SECTION 8: JAVASCRIPT VERSIONS — Why ES6 Matters
// ============================================================

/*
  ES5 (2009) — The Old Way:
  ──────────────────────────
  - var for variables (no block scope, causes bugs)
  - function keyword only (no arrow functions)
  - String concatenation with + operator
  - Prototype-based inheritance (complex syntax)
  - No native Promises (callbacks only)
  - No modules (global namespace pollution)

  ES6 / ES2015 — The Modern Way (GAME CHANGER):
  ───────────────────────────────────────────────
  Every single one of these is used in Playwright daily!
*/

// --- let and const (ES6) vs var (ES5) ---
var oldWay = "I am var";       // function scoped, hoisted, re-declarable
let newWay = "I am let";       // block scoped, not re-declarable
const constant = "I am const"; // block scoped, cannot be reassigned

console.log(oldWay, newWay, constant);

// --- Template Literals (ES6) ---
let name = "Playwright";
let version = 1.40;

// ES5 way (old):
let oldString = "Welcome to " + name + " version " + version;

// ES6 way (new — much cleaner):
let newString = `Welcome to ${name} version ${version}`;

console.log(oldString);
console.log(newString);

// --- Arrow Functions (ES6) ---
// ES5 way:
function addES5(a, b) {
  return a + b;
}

// ES6 way:
const addES6 = (a, b) => a + b;

console.log(addES5(3, 4));   // 7
console.log(addES6(3, 4));   // 7

// --- Destructuring (ES6) ---
// ES5 way:
let person = { firstName: "John", lastName: "Doe" };
let firstNameES5 = person.firstName;
let lastNameES5  = person.lastName;

// ES6 way:
let { firstName, lastName } = person;
console.log(firstName, lastName);  // John Doe

// Array destructuring:
let colors = ["red", "green", "blue"];
let [primary, secondary, tertiary] = colors;
console.log(primary, secondary, tertiary);  // red green blue

// --- Spread Operator (ES6) ---
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log(combined);  // [1, 2, 3, 4, 5, 6]

// --- Default Parameters (ES6) ---
function greetUser(name = "Stranger") {
  return `Hello, ${name}!`;
}
console.log(greetUser());          // Hello, Stranger!
console.log(greetUser("Animesh")); // Hello, Animesh!

// --- Classes (ES6) ---
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return `${this.name} makes a sound.`;
  }
}

class Dog extends Animal {
  speak() {
    return `${this.name} barks.`;
  }
}

let dog = new Dog("Rex");
console.log(dog.speak());  // Rex barks.

// --- Promises (ES6) ---
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data loaded!"), 1000);
  });
};

fetchData().then(data => console.log(data));  // Data loaded! (after 1 sec)

// --- async/await (ES2017 - built on ES6 Promises) ---
async function loadData() {
  try {
    const result = await fetchData();
    console.log("Async result:", result);
  } catch (error) {
    console.error("Error:", error);
  }
}
loadData();

// -------------------------------------------------------
//  INTERVIEW QUESTIONS — ES6 vs ES5
// -------------------------------------------------------
/*
  Q1. What are the main differences between var, let, and const?
  ANS: var: function-scoped, hoisted to top, can be re-declared and reassigned.
       let: block-scoped, NOT hoisted (temporal dead zone), can be reassigned.
       const: block-scoped, NOT hoisted, CANNOT be reassigned (but object
              properties can be mutated).

  Q2. What is a template literal?
  ANS: Template literals are string literals enclosed in backticks (`).
       They support multi-line strings and string interpolation using
       ${expression} syntax. Introduced in ES6.

  Q3. What is the difference between arrow functions and regular functions?
  ANS: Arrow functions:
       - Shorter syntax
       - Do NOT have their own 'this' context (inherits from parent)
       - Cannot be used as constructors (no 'new')
       - Do NOT have 'arguments' object
       Regular functions have their own 'this' context.

  Q4. What is destructuring in JavaScript?
  ANS: Destructuring is a syntax that allows unpacking values from arrays
       or properties from objects into distinct variables in a single line.
       e.g., const { name, age } = person;

  Q5. Why is ES6 considered a major update?
  ANS: ES6 (2015) introduced the most significant changes to JavaScript:
       let/const, arrow functions, classes, modules, Promises, template
       literals, destructuring, spread/rest operators, Map/Set, Symbol,
       iterators/generators. It modernized JavaScript from a scripting
       language to a serious application development language.
*/

// -------------------------------------------------------
//  MCQ — ES6 Features
// -------------------------------------------------------
/*
  1. Which keyword creates a block-scoped, re-assignable variable?
     a) var   b) let   c) const   d) static
     ANSWER: b) let

  2. Template literals use which type of quotes?
     a) Single quotes '   b) Double quotes "
     c) Backticks `       d) Curly braces {
     ANSWER: c) Backticks `

  3. Arrow functions DO NOT have their own:
     a) parameters   b) return value   c) this context   d) name
     ANSWER: c) this context

  4. Which ES6 feature allows const { a, b } = obj; syntax?
     a) Spread   b) Rest   c) Destructuring   d) Template literals
     ANSWER: c) Destructuring

  5. const prevents:
     a) Mutation of object properties   b) Reassignment of the variable
     c) Access to the variable          d) All of the above
     ANSWER: b) Reassignment of the variable

  6. The spread operator is represented by:
     a) **   b) ++   c) ...   d) ~~
     ANSWER: c) ...

  7. Which ES version introduced async/await?
     a) ES5   b) ES6   c) ES2017   d) ES2020
     ANSWER: c) ES2017

  8. Classes in JavaScript were introduced in:
     a) ES3   b) ES5   c) ES6   d) ES2017
     ANSWER: c) ES6
*/


// ============================================================
// SECTION 9: PRACTICE EXERCISES (Solve These!)
// ============================================================

// ─────────────────────────────────────────────────────────
// EXERCISE 1 (Easy):
// Print your full name, age, and city using console.log()
// ─────────────────────────────────────────────────────────

// YOUR CODE HERE:
// console.log("Name: ______");
// console.log("Age: ______");
// console.log("City: ______");

// SOLUTION:
console.log("\n--- Exercise 1 Solution ---");
console.log("Name: Animesh Trainer");
console.log("Age: 30");
console.log("City: Pune");

// ─────────────────────────────────────────────────────────
// EXERCISE 2 (Easy):
// Use a template literal to print:
// "My name is [name], I am [age] years old, from [city]"
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 2 Solution ---");
const myName = "Hari";
const myAge  = 12;
const myCity = "Pune";
console.log(`My name is ${myName}, I am ${myAge} years old, from ${myCity}`);

// ─────────────────────────────────────────────────────────
// EXERCISE 3 (Easy):
// Use console.table() to display a list of 3 programming languages
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 3 Solution ---");
const languages = [
  { Language: "JavaScript", Year: 1995, Use: "Web / Automation" },
  { Language: "Python",     Year: 1991, Use: "Data Science / AI" },
  { Language: "Java",       Year: 1995, Use: "Enterprise Apps"   }
];
console.table(languages);

// ─────────────────────────────────────────────────────────
// EXERCISE 4 (Medium):
// Write a function using ES6 arrow syntax that takes a name
// and returns a greeting string using template literal.
// Call it with your name and print the result.
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 4 Solution ---");
const createGreeting = (personName) => `Welcome to JavaScript training, ${personName}!`;
console.log(createGreeting("Animesh"));
console.log(createGreeting("Students"));

// ─────────────────────────────────────────────────────────
// EXERCISE 5 (Medium):
// Use destructuring to extract firstName, lastName, and city
// from the following object and print them separately.
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 5 Solution ---");
const trainer = {
  firstName : "Animesh",
  lastName  : "Kumar",
  city      : "Pune",
  skill     : "JavaScript & Playwright"
};

const { firstName: trainerFirst, lastName: trainerLast, city: trainerCity } = trainer;
console.log(`Trainer: ${trainerFirst} ${trainerLast}`);
console.log(`Location: ${trainerCity}`);

// ─────────────────────────────────────────────────────────
// EXERCISE 6 (Medium — Think & Answer):
// Without running the code, predict the output:
//
//   var a = 1;
//   let b = 2;
//   const c = 3;
//
//   if (true) {
//     var a = 10;   // does this change outer 'a'?
//     let b = 20;   // does this change outer 'b'?
//     const c = 30; // does this change outer 'c'?
//     console.log(a, b, c);
//   }
//   console.log(a, b, c);
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 6 — var vs let vs const scoping ---");
var a = 1;
let b = 2;
const c = 3;

if (true) {
  var a = 10;   // var is function-scoped → changes outer 'a'
  let b = 20;   // let is block-scoped → new variable inside block
  const c = 30; // const is block-scoped → new variable inside block
  console.log("Inside block:", a, b, c);   // 10 20 30
}
console.log("Outside block:", a, b, c);    // 10 2 3  ← a changed, b and c did NOT

// ─────────────────────────────────────────────────────────
// EXERCISE 7 (Challenge):
// Combine two arrays using the spread operator
// and print the result
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 7 Solution ---");
const frontendTools = ["HTML", "CSS", "JavaScript"];
const testingTools  = ["Playwright", "Jest", "Cypress"];
const allTools      = [...frontendTools, ...testingTools];
console.log("All Tools:", allTools);

// ─────────────────────────────────────────────────────────
// EXERCISE 8 (Challenge — Self-Introduction Generator):
// Create a function that takes an object with keys:
// name, age, city, skill
// and returns a multi-line introduction string.
// ─────────────────────────────────────────────────────────

console.log("\n--- Exercise 8 Solution ---");
const generateIntro = ({ name, age, city, skill }) => {
  return `
  ──────────────────────────────
  Name  : ${name}
  Age   : ${age}
  City  : ${city}
  Skill : ${skill}
  ──────────────────────────────`;
};

const student = { name: "Riya", age: 24, city: "Mumbai", skill: "JavaScript Automation" };
console.log(generateIntro(student));


// ============================================================
// SECTION 10: COMPREHENSIVE QUICK REVISION MCQ (20 Questions)
// ============================================================

/*
  [QUICK REVISION — Answer these before moving to Day 2]

   1. JavaScript was originally named:
      a) Java   b) LiveScript   c) WebScript   d) BrowserScript
      ANS: b) LiveScript

   2. The full form of ES is:
      a) Easy Script   b) ECMAScript   c) Edge Script   d) Express Script
      ANS: b) ECMAScript

   3. V8 engine is developed by:
      a) Mozilla   b) Apple   c) Google   d) Microsoft
      ANS: c) Google

   4. Which is NOT a JS environment?
      a) Browser   b) Node.js   c) Deno   d) Eclipse IDE
      ANS: d) Eclipse IDE (Eclipse is a Java IDE, not a JS runtime)

   5. console.warn() outputs in what color in browser?
      a) Red   b) Blue   c) Yellow/Orange   d) Green
      ANS: c) Yellow/Orange

   6. Which operator is used in template literals for expression?
      a) #{}   b) ${}   c) @{}   d) &{}
      ANS: b) ${}

   7. let and const were introduced in:
      a) ES3   b) ES5   c) ES6   d) ES2017
      ANS: c) ES6

   8. 'use strict' was introduced in:
      a) ES3   b) ES5   c) ES6   d) ES2020
      ANS: b) ES5

   9. What does 'npm' stand for?
      a) Node Package Master   b) Node Package Manager
      c) New Package Module    d) None
      ANS: b) Node Package Manager

  10. Which command verifies Node.js installation?
      a) node -check   b) node --v   c) node --version   d) node -v
      ANS: c) node --version  (also: d, both work)

  11. Which JS feature was introduced in ES2020?
      a) Arrow functions   b) Destructuring
      c) Optional chaining   d) Promises
      ANS: c) Optional chaining (?.)

  12. Playwright is built on top of:
      a) Selenium WebDriver   b) Browser DevTools Protocol (CDP)
      c) HTTP requests only   d) Java
      ANS: b) Browser DevTools Protocol (CDP / WebDriver BiDi)

  13. In which file are project dependencies defined?
      a) index.js   b) config.json   c) package.json   d) app.js
      ANS: c) package.json

  14. 'defer' attribute on <script> means:
      a) Download and execute immediately
      b) Download in parallel, execute after HTML parsed
      c) Only execute in Node.js
      d) Disable the script
      ANS: b) Download in parallel, execute after HTML parsed

  15. Arrow functions were introduced in:
      a) ES5   b) ES6   c) ES3   d) ES2017
      ANS: b) ES6

  16. const in JavaScript means the variable:
      a) Cannot be changed at all
      b) Cannot be reassigned but object properties can be mutated
      c) Is a constant expression
      d) Cannot be used in loops
      ANS: b) Cannot be reassigned but object properties can be mutated

  17. The spread operator (...) can be used on:
      a) Arrays only   b) Objects only   c) Arrays and Objects   d) Strings only
      ANS: c) Arrays and Objects (and other iterables)

  18. Which method measures execution time of code?
      a) console.time()   b) console.measure()   c) Date.now()   d) performance.mark()
      ANS: a) console.time() (with console.timeEnd())

  19. 'npx playwright test' uses npx because:
      a) Playwright requires npx to work
      b) npx runs a locally installed package without global install
      c) It is faster than node
      d) It runs TypeScript
      ANS: b) npx runs a locally installed package without global install

  20. Which is the correct comment for multi-line in JS?
      a) // comment //   b) # comment #   c) /* comment * /   d) -- comment --
      ANS: c) /* comment * /
*/


// ============================================================
// SECTION 11: TOP INTERVIEW QUESTIONS SUMMARY (Day 1)
// ============================================================

/*
  MUST-KNOW ANSWERS FOR INTERVIEWS:

  1. "Tell me about JavaScript"
     → High-level, interpreted, single-threaded, dynamic language.
       Created in 1995. Runs in browsers and Node.js.
       Used for web frontend, backend, mobile, and automation.

  2. "What is the difference between JavaScript and ECMAScript?"
     → ECMAScript is the specification. JavaScript is the implementation.

  3. "What is Node.js?"
     → Node.js is a runtime that allows JavaScript to run outside the browser.
       Built on the V8 engine. Used for server-side scripting, CLI tools,
       and test automation frameworks like Playwright.

  4. "What are the new features in ES6?"
     → let/const, arrow functions, template literals, destructuring,
       default params, rest/spread, classes, modules, Promises, Map/Set, Symbol.

  5. "What is the difference between var, let, const?"
     → var: function-scoped, hoisted, re-declarable
       let: block-scoped, not hoisted to initialization, re-assignable
       const: block-scoped, cannot be reassigned

  6. "What is the V8 engine?"
     → Google's JIT-compiling JavaScript engine used in Chrome and Node.js.

  7. "Why is JavaScript single-threaded? How does it handle async?"
     → JS has one call stack. Async is handled by the Event Loop,
       using callbacks, Promises, and async/await (covered in Day 11).

  8. "What is npm and what is package.json?"
     → npm is Node Package Manager. package.json is the config file
       storing project name, version, scripts, and dependencies.
*/


// ============================================================
// END OF DAY 1
// ============================================================
console.log("\n");
console.log("=".repeat(60));
console.log("  DAY 1 COMPLETE — Introduction to JavaScript");
console.log("  Next: Day 2 — Variables, Data Types & Operators");
console.log("=".repeat(60));
