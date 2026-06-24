────────────────────────────────────────────────────────────────────────────────
//  TABLE OF CONTENTS
// ────────────────────────────────────────────────────────────────────────────────
//  1.  What is Playwright? History and Evolution
//  2.  Playwright vs Selenium vs Cypress vs WebdriverIO
//  3.  Playwright Architecture (How it Works Internally)
//  4.  Supported Browsers
//  5.  Supported Languages
//  6.  Installing Node.js and VS Code
//  7.  Installing Playwright (Step-by-Step)
//  8.  Project Structure Walkthrough
//  9.  playwright.config.js - Complete Explanation
//  10. Running Your First Test
//  11. Playwright CLI Commands Overview
//  12. Playwright Test Runner vs Standalone Library
//  13. Headless vs Headed Mode
//  14. Real-Time Scenario
//  15. Interview Questions with Answers
//  16. MCQ Quiz (10 Questions)
//  17. Hands-on Assignment
// ────────────────────────────────────────────────────────────────────────────────


DEFINITION:
  -----------
  Playwright is an open-source, cross-browser end-to-end testing framework
  developed and maintained by Microsoft. It allows you to write tests that
  can automate browser interactions across Chromium, Firefox, and WebKit
  using a single, unified API.


WHY PLAYWRIGHT WAS CREATED:
  ----------------------------
  Problems it solves over older tools:
  ✔ Cross-browser support in ONE tool (Chrome + Firefox + Safari)
  ✔ No flaky tests due to built-in auto-waiting   ← see deep explanation below
  ✔ Network interception without extra tools
  ✔ Multi-tab, multi-window, multi-origin support
  ✔ Works with modern web frameworks (React, Angular)
  ✔ Built-in JavaScript/TypeScript support (no config needed)
  ✔ Parallel test execution support
*/


A FLAKY TEST is a test that:
    ✗ PASSES sometimes  and  FAILS sometimes
    ✗ Even though the APPLICATION CODE has NOT changed
    ✗ The test result is INCONSISTENT / UNRELIABLE / UNPREDICTABLE

  Real-world analogy:
    Imagine a light switch that works 7 out of 10 times.
    You flip it — sometimes light comes ON, sometimes it doesn't.
    The switch is "flaky". Same with tests.


    The #1 cause: TIMING ISSUES (Race Conditions)

  The test code runs FASTER than the browser can render the page.
  The test tries to click a button that has NOT appeared on screen yet.
  Result → ElementNotFound error → TEST FAILS

  Other causes of flaky tests:
  ✗ Hard-coded sleep/wait times  (sleep(2000) — too short on slow machine)
  ✗ Network latency variation    (API takes 1s today, 4s tomorrow)
  ✗ Animation not finished       (button moves while test tries to click)
  ✗ Dynamic content loading      (content loads via AJAX after page loads)
  ✗ Shared test data conflicts   (parallel tests using same user account)
  ✗ Memory/CPU spikes on CI      (machine is slow → timeouts)
*/


  SCENARIO:
  User clicks "Login" → page shows a loading spinner → then shows Dashboard.
  Test must click "Welcome" button on the Dashboard.

  PROBLEM: The test clicks "Welcome" button BEFORE the Dashboard has loaded.


 STILL FRAGILE — Selenium explicit wait (pseudo-code)
// wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("welcome-btn")));
// driver.findElement(By.id("welcome-btn")).click();
//
// PROBLEM: Element is VISIBLE but still animating (sliding in).
// Clicking during animation → click lands on wrong position → FLAKY

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  HOW PLAYWRIGHT AUTO-WAITING WORKS INTERNALLY:
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  When you call:  await page.locator('#btn').click()

  Playwright does NOT click immediately.
  It runs "ACTIONABILITY CHECKS" in a loop until ALL pass:

  ┌─────────────────────────────────────────────────────────┐
  │           ACTIONABILITY CHECKS (auto-waiting)            │
  ├──────────────┬──────────────────────────────────────────┤
  │  ATTACHED    │ Element exists in the DOM                 │
  │  VISIBLE     │ Element is visible (not display:none)     │
  │  STABLE      │ Element is not moving / animating         │
  │  ENABLED     │ Element is not disabled                   │
  │  EDITABLE    │ (for fill) Element accepts text input     │
  │  RECEIVES    │ Element is not covered by another element │
  │  EVENTS      │                                           │
  └──────────────┴──────────────────────────────────────────┘

  SUMMARY — FLAKY vs RELIABLE:
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Problem                     | Old Tools (Selenium)   | Playwright
  ----------------------------|------------------------|-------------------------
  Button not ready yet        | Test FAILS (flaky)     | Auto-waits → PASSES ✅
  Page still loading          | sleep(2000) hardcoded  | Auto-waits for load ✅ await 
  Animation in progress       | Clicks wrong position  | Waits for stability ✅
  API response not arrived    | sleep(3000) guesswork  | Retries assertion ✅
  Element hidden then visible | Fails randomly         | Waits for visibility ✅
  Disabled button             | StaleElementException  | Waits for enabled ✅



COMPARISON TABLE:
  -----------------

  Feature                  | Playwright        | Selenium          | Cypress           | WebdriverIO
  -------------------------|-------------------|-------------------|-------------------|------------------
  Year Released            | 2020              | 2004              | 2015              | 2012
  Maintained by            | Microsoft         | Community/LF      | Cypress.io        | Community
  Languages Supported      | JS/TS/Python/     | Java/Python/      | JS/TS only        | JS/TS only
                           | Java/C#           | C#/Ruby/JS        |                   |
  Browser Support          | Chrome,Firefox,   | All major browsers| Chrome,Firefox,   | All major browsers
                           | Safari (WebKit)   | via drivers       | Edge,Electron     | via WebDriver
  Execution Model          | CDP + WebSocket   | WebDriver Protocol| In-browser        | WebDriver/CDP
  Auto-Waiting             | YES (built-in)    | NO (manual waits) | YES (limited)     | NO (manual)
  Network Interception     | YES (built-in)    | With BrowserMob   | YES               | With plugins
  Parallel Testing         | YES (built-in)    | Selenium Grid     | YES (paid)        | YES
  iFrame Support           | YES               | YES               | Limited           | YES
  Multi-Tab Support        | YES               | YES               | NO                | YES
  Cross-Origin (iframes)   | YES               | Limited           | Limited           | YES
  Mobile Emulation         | YES (built-in)    | Appium            | Limited           | Appium
  API Testing              | YES (built-in)    | NO                | YES (cy.request)  | With plugins
  Visual Testing           | YES (built-in)    | With Applitools   | With plugins      | With plugins
  Test Runner              | @playwright/test  | TestNG/JUnit      | Built-in          | Mocha/Jasmine
  CI/CD Integration -
  Jenkins,Githubactions
        | Excellent         | Good              | Good              | Good
  Community Support        | Growing Fast      | Very Large        | Large             | Medium
  License                  | Apache 2.0        | Apache 2.0        | MIT               | MIT
  Speed                    | Very Fast         | Slow              | Fast              | Medium
  Learning Curve           | Medium            | Medium-High       | Low-Medium        | Medium
  Price                    | Free              | Free              | Free/Paid         | Free
*/


  WHEN TO CHOOSE PLAYWRIGHT:
  ---------------------------
  ✔ New project starting fresh
  ✔ Need cross-browser testing including Safari (WebKit)
  ✔ Team knows JavaScript or TypeScript
  ✔ Need powerful network mocking   ← see deep explanation below
  ✔ Want fast, reliable, parallel execution
  ✔ Modern web apps (SPAs, React, Angular, Vue)


  Network Mocking = INTERCEPTING the browser's HTTP requests and
  returning FAKE (controlled) responses instead of hitting the real server.



  Real-world analogy:
    You order food online. The delivery boy (browser request) is heading
    to the restaurant (real API server). You STOP the delivery boy midway
    and give him a packed lunch from your own kitchen (fake response).
    The customer (UI) receives food and is happy — never knew the difference.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  WHY DO WE NEED NETWORK MOCKING IN TESTING?
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Problem 1 — Backend API is not ready yet:
    Frontend team builds the UI but the backend is still in development.
    Mock the API → test the UI logic NOW without waiting for backend.

  Problem 2 — Hard to reproduce edge cases via real API:
    How do you test "What happens when the API returns 500 error?"
    You can't ask your server to fail on purpose in a test!
    Mock the API → return 500 → test the error handling UI.

  Problem 3 — API calls are slow or rate-limited:
    Payment gateway API takes 5 seconds. Runs 50 tests = 4 minutes wasted.
    Mock the payment API → instant response → fast tests.

  Problem 4 — Test data is unpredictable from real API:
    Real product API returns different prices, stock levels every day.
    Mock it → always return exactly what you need → stable assertions.

  Problem 5 — Third-party APIs (Google, Stripe, Twilio):
    Cannot call real Stripe in tests → charges real money!
    Cannot call real Twilio → costs money per SMS.
    Mock them → free, fast, controlled.

    INTERVIEW ANSWER — "What is network mocking in Playwright?":
//   ─────────────────────────────────────────────────────────────
//   Network mocking in Playwright uses page.route() to intercept browser
//   HTTP requests and return controlled fake responses using route.fulfill().
//   This allows testing UI behaviour without depending on real backend APIs.
//   Use cases include: testing error states (500 errors), testing with
//   specific data sets, blocking slow third-party APIs, and testing frontend
//   logic when backend is still in development.
// */


// ================================================================================
//  SECTION 3: PLAYWRIGHT ARCHITECTURE (HOW IT WORKS INTERNALLY)
// ================================================================================

/*
  HIGH-LEVEL ARCHITECTURE:
  -------------------------

  ┌─────────────────────────────────────────────────────────┐
  │                    YOUR TEST CODE                        │
  │              (TypeScript / JavaScript)                   │
  └────────────────────────┬────────────────────────────────┘
                           │
                           ▼
  ┌─────────────────────────────────────────────────────────┐
  │              PLAYWRIGHT TEST RUNNER                      │
  │           (@playwright/test framework)                   │
  │  - Test scheduling    - Parallel workers                 │
  │  - Fixtures           - Reporters                        │
  └────────────────────────┬────────────────────────────────┘
                           │
                           ▼
  ┌─────────────────────────────────────────────────────────┐
  │             PLAYWRIGHT NODE.JS LIBRARY                   │
  │         (High-level browser automation API)              │
  └────────────┬───────────────┬───────────────┬────────────┘
               │               │               │
               ▼               ▼               ▼
  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
  │  CHROMIUM    │   │   FIREFOX    │   │   WEBKIT     │
  │  (Chrome,    │   │  (Firefox)   │   │  (Safari)    │
  │   Edge)      │   │              │   │              │
  └──────┬───────┘   └──────┬───────┘   └──────┬───────┘
         │                  │                  │
         ▼                  ▼                  ▼
  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
  │  CDP Protocol│   │  Firefox     │   │  WebKit      │
  │  (DevTools   │   │  Remote      │   │  Inspector   │
  │   Protocol)  │   │  Protocol    │   │  Protocol    │
  └──────────────┘   └──────────────┘   └──────────────┘
*/

/*
  HOW IT WORKS STEP BY STEP:
  ----------------------------
  Step 1 → Your test code calls Playwright APIs  e.g. page.click()
  Step 2 → Playwright Node.js library translates this into browser commands
  Step 3 → Commands are sent over WebSocket connection to the browser
  Step 4 → Browser executes the command using its native protocol:
              - Chromium/Edge : Chrome DevTools Protocol (CDP)
              - Firefox       : Firefox Remote Protocol
              - WebKit        : WebKit Inspector Protocol
  Step 5 → Browser returns results back over WebSocket
  Step 6 → Playwright processes results and your test continues


PLAYWRIGHT vs WEBDRIVER PROTOCOL:
  ------------------------------------
  WebDriver (Selenium)           |  CDP / Playwright Protocol
  -------------------------------|-----------------------------------
  HTTP REST API                  |  WebSocket (bidirectional)
  One command at a time          |  Multiple commands simultaneously
  Browser must wait for each req |  Event-driven, real-time updates
  External driver needed         |  Direct browser communication
  (chromedriver, geckodriver)    |  No external drivers needed
*/

/*
  Browser          | Engine      | Playwright Name          | Notes
  -----------------|-------------|--------------------------|-------------------------
  Google Chrome    | Chromium    | 'chromium'               | Uses bundled Chromium
  Microsoft Edge   | Chromium    | channel: 'msedge'        | Uses installed Edge
  Mozilla Firefox  | Gecko       | 'firefox'                | Uses bundled Firefox
  Apple Safari     | WebKit      | 'webkit'                 | Uses WebKit engine

  IMPORTANT NOTES:
  ----------------
  ✔ Playwright bundles its OWN versions of Chromium and Firefox
    (does NOT use your system's installed browsers by default)
  ✔ WebKit is NOT Safari itself — but the same rendering engine
  ✔ To use your system's Chrome  → channel: 'chrome'   in config
  ✔ To use your system's Edge   → channel: 'msedge'  in config

  ====================================

// ─── STEP 1: Install Node.js ───────────────────────────────────────────────────
/*
  1. Go to: https://nodejs.org
  2. Download LTS version (Long Term Support) — e.g. 20.x or 22.x
  3. Run the installer (Next → Next → Finish)
  4. Verify installation — open Terminal/PowerShell and run:
*/

// Verify Node.js version (run in terminal):
// node --version
// Expected output: v20.x.x

// Verify npm version (run in terminal):
// npm --version
// Expected output: 10.x.x

npm  and npx -difference

/ ─── STEP 3: Install Git ───────────────────────────────────────────────────────
/*
  1. Download from: https://git-scm.com
  2. Run installer with default options
  3. Verify: git --version


// ================================================================================
//  SECTION 7: INSTALLING PLAYWRIGHT (STEP-BY-STEP)
// ================================================================================

// ─── METHOD 1: npm init (RECOMMENDED for new projects) ────────────────────────

// Step 1: Create a project folder (run in terminal)
// mkdir playwright-training
// cd playwright-training

// Step 2: Initialize Playwright project (run in terminal)
// npm init playwright@latest

PS C:\Animesh\Training\PW_CODES> node --version
v22.14.0
PS C:\Animesh\Training\PW_CODES> npm init playwright@latest
Need to install the following packages:
create-playwright@1.17.139
Ok to proceed? (y) yes


> npx
> create-playwright

Getting started with writing end-to-end tests with Playwright:
Initializing project in '.'
√ Do you want to use TypeScript or JavaScript? · JavaScript
√ Where to put your end-to-end tests? · tests
√ Add a GitHub Actions workflow? (Y/n) · true
√ Install Playwright browsers (can be done manually via 'npx playwright install')? (Y/n) · true
Initializing NPM project (npm init -y)…
Wrote to C:\Animesh\Training\PW_CODES\package.json:

{
  "name": "pw_codes",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": ""
}



Installing Playwright Test (npm install --save-dev @playwright/test)…

added 3 packages, and audited 4 packages in 3s

found 0 vulnerabilities
Installing Types (npm install --save-dev @types/node)…

added 2 packages, and audited 6 packages in 2s

found 0 vulnerabilities
Writing playwright.config.js.
Writing .github\workflows\playwright.yml.
Writing tests\example.spec.js.
Writing package.json.
Downloading browsers (npx playwright install)…
Removing unused browser at C:\Users\Animesh\AppData\Local\ms-playwright\chromium_headless_shell-1155
Downloading Chrome for Testing 149.0.7827.55 (playwright chromium v1228) from https://cdn.playwright.dev/builds/cft/149.0.7827.55/win64/chrome-win64.zip
183.6 MiB [====================] 100% 0.0s
Chrome for Testing 149.0.7827.55 (playwright chromium v1228) downloaded to C:\Users\Animesh\AppData\Local\ms-playwright\chromium-1228
Downloading Chrome Headless Shell 149.0.7827.55 (playwright chromium-headless-shell v1228) from https://cdn.playwright.dev/builds/cft/149.0.7827.55/win64/chrome-headless-shell-win64.zip
113.6 MiB [====================] 100% 0.0s
Chrome Headless Shell 149.0.7827.55 (playwright chromium-headless-shell v1228) downloaded to C:\Users\Animesh\AppData\Local\ms-playwright\chromium_headless_shell-1228
Downloading Firefox 151.0 (playwright firefox v1532) from https://cdn.playwright.dev/dbazure/download/playwright/builds/firefox/1532/firefox-win64.zip
116.8 MiB [====================] 100% 0.0s
Firefox 151.0 (playwright firefox v1532) downloaded to C:\Users\Animesh\AppData\Local\ms-playwright\firefox-1532
Downloading WebKit 26.5 (playwright webkit v2311) from https://cdn.playwright.dev/dbazure/download/playwright/builds/webkit/2311/webkit-win64.zip
58.8 MiB [====================] 100% 0.0s
WebKit 26.5 (playwright webkit v2311) downloaded to C:\Users\Animesh\AppData\Local\ms-playwright\webkit-2311
✔ Success! Created a Playwright Test project at C:\Animesh\Training\PW_CODES

Inside that directory, you can run several commands:

  npx playwright test
    Runs the end-to-end tests.

  npx playwright test --ui
    Starts the interactive UI mode.

  npx playwright test --project=chromium
    Runs the tests only on Desktop Chrome.

  npx playwright test example
    Runs the tests in a specific file.

  npx playwright test --debug
    Runs the tests in debug mode.

  npx playwright codegen
    Auto generate tests with Codegen.

We suggest that you begin by typing:

    npx playwright test

And check out the following files:
  - .\tests\example.spec.js - Example end-to-end test
  - .\playwright.config.js - Playwright Test configuration

Visit https://playwright.dev/docs/intro for more information. ✨

Happy hacking! 🎭
PS C:\Animesh\Training\PW_CODES> 

How to check the version in playwright 

PS C:\Animesh\Training\PW_CODES> npx playwright --version
Version 1.61.1


=============================================

// ─── METHOD 2: Manual Installation ────────────────────────────────────────────

// Initialize npm project
// npm init -y

// Install Playwright test runner
// npm install -D @playwright/test

// Install ALL browsers (Chromium, Firefox, WebKit)
// npx playwright install

// Install only a specific browser
// npx playwright install chromium
// npx playwright install firefox
// npx playwright install webkit

// Install browsers WITH system OS dependencies (required on Linux/CI)
// npx playwright install --with-deps

// Verify installation
// npx playwright --version


DEFAULT STRUCTURE after 'npm init playwright@latest':
  ──────────────────────────────────────────────────────
  playwright-training/
  │
  ├── tests/                         ← Your test files live here
  │   └── example.spec.js            ← Sample test (auto-generated)
  │
  ├── tests-examples/                ← More examples (safe to delete later)
  │   └── demo-todo-app.spec.js
  │
  ├── playwright.config.js           ← MAIN config file (very important)
  │
  ├── package.json                   ← Node.js project config & scripts
  ├── package-lock.json              ← Locked dependency versions
  │
  ├── .github/
  │   └── workflows/
  │       └── playwright.yml         ← GitHub Actions CI config
  │
  └── node_modules/                  ← Installed packages (never edit this)
      └── @playwright/
          └── test/