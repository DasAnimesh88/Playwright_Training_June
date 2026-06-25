syntax

import { test, expect } from '@playwright/test'

test('Test case Name',({page})=>{

}){



}

import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {

});

test('get started link', async ({ page }) => {

});


import { test, expect } from '@playwright/test';

test('to open google .com', async ({ page }) => {

  await page.goto('https://google.com');

});


test('to open playwith .com', async ({ page }) => {

  await page.goto('https://playwright.dev/');

});


What is page in Playwright?
In Playwright, page is the main object that represents a single browser tab or browser window inside a browser context.

Key points
A page is created from a BrowserContext:
const page = await browser.newPage();
It models a web page and lets you control it programmatically.
You use page to navigate, interact, inspect, and test the page content.
What page can do
Navigation
await page.goto('https://example.com');
await page.reload();
Interaction
await page.click('button#submit');
await page.fill('input[name="email"]', 'me@example.com');
Assertions and content
await page.textContent('h1');
const title = await page.title();
Waiting and synchronization
await page.waitForSelector('.loaded');
await page.waitForLoadState('networkidle');
Screenshot / PDF
await page.screenshot({ path: 'page.png' });
await page.pdf({ path: 'page.pdf' });
Network control
await page.route('**/api/**', route => route.continue());
page.on('request', request => { ... });
Dialogs and events
page.on('dialog', dialog => dialog.accept());
page.on('console', msg => console.log(msg.text()));
Why page is important
It is the primary API for end-to-end tests.
Every user action in a browser tab is done through page.
It supports multiple pages/tabs by creating multiple page objects.
Example
Extra detail
A page contains frames; the main frame is page.mainFrame().
It can evaluate JavaScript in the browser context:
await page.evaluate(() => document.title);
It is separate from browser and context:
browser controls the browser process
context is like an isolated browser profile
page is the actual tab/page inside that context
In short: page is the Playwright object you use to automate and test a single browser tab.



Command to execute test case 

npx playwright test


if i iwant to execute only a particular test case 

npx playwright test myFirstTestCase.spec.js


// ─── HOW TO RUN TESTS (Terminal Commands) ─────────────────────────────────────

// Run ALL tests (headless by default)

headless mode means browser wil not be visible 
// npx playwright test

// Run in HEADED mode (see the browser)
// npx playwright test --headed


import { test, expect } from '@playwright/test';

test('to open google .com', async ({ page }) => {

  await page.goto('https://google.com');

  await page.pause()

});


// Run a SPECIFIC FILE
// npx playwright test tests/example.spec.js

// Run on a SPECIFIC BROWSER
// npx playwright test --project=chromium
// npx playwright test --project=firefox
// npx playwright test --project=webkit

 npx playwright test tests/myFirstTestCase.spec.js --headed --project=webkit


 npx playwright show-report
// Run with HTML reporter and view it
// npx playwright test --reporter=html
// npx playwright show-report

// Run in DEBUG mode (opens Playwright Inspector)
// npx playwright test --debug

// Run a specific file in debug mode
// npx playwright test tests/example.spec.js --debug

// npx playwright test tests/example.spec.js --headed --project = firefox --debug


  -------------------------------------------------------
  Command: npx playwright test --ui

  Opens a graphical desktop app where you can:
  ✔ Browse all test files and individual tests in a tree
  ✔ Click any test to run it individually
  ✔ Watch the browser live while the test runs
  ✔ See each test step in real-time with timing
  ✔ Instantly view trace for any test step
  ✔ Filter tests by tags, file name, or pass/fail status
  ✔ Re-run failed tests with one click
*/


  STEP 4 — Run the tests (terminal):
  ────────────────────────────────────
  npx playwright test                   ← Run all tests (headless)
  npx playwright test --headed          ← Watch browser while tests run
  npx playwright show-report            ← Open HTML report in browser


════════════════════════════════════════════════════════════════════
  QUESTION 1:
  Q: What is Playwright and how is it different from Selenium?
  ════════════════════════════════════════════════════════════════════

  A: Playwright is an open-source browser automation and end-to-end testing
     framework built by Microsoft. Key differences from Selenium:

     1. PROTOCOL:
        Playwright uses CDP (Chrome DevTools Protocol) over WebSocket.
        Selenium uses the HTTP-based W3C WebDriver protocol.
        WebSocket is faster (bidirectional) vs HTTP (request-response).

     2. AUTO-WAITING:
        Playwright has BUILT-IN auto-waiting — it automatically waits for
        elements to be visible, stable, and enabled before interacting.
        Selenium requires manual explicit waits (WebDriverWait + ExpectedConditions).

     3. BROWSER DRIVERS:
        Playwright bundles its own browser versions — no external drivers needed.
        Selenium needs chromedriver, geckodriver, msedgedriver installed separately.

     4. RELIABILITY:
        Auto-waiting + actionability checks eliminate most flaky tests.
        Selenium tests are notoriously flaky without careful wait management.

     5. BUILT-IN FEATURES:
        Playwright: network interception, API testing, visual testing, tracing
        are all included out of the box.
        Selenium needs additional libraries: BrowserMob for network, Applitools
        for visual testing, etc.

     6. MULTI-BROWSER API:
        Playwright provides a SINGLE identical API for Chrome, Firefox, and Safari.
        Selenium API is consistent but browser behaviour can differ significantly.
*/

/*
  ════════════════════════════════════════════════════════════════════
  QUESTION 2:
  Q: Explain the Playwright architecture. How does it communicate
     with browsers internally?
  ════════════════════════════════════════════════════════════════════

  A: Playwright has a 3-layer architecture:

     LAYER 1 — Test Code:
       Your JavaScript test files that call the Playwright API.

     LAYER 2 — Playwright Node.js Library:
       Translates API calls into low-level browser commands.
       Manages browser processes, contexts, and pages.

     LAYER 3 — Browser Engines (separate OS processes):
       Communicate via browser-specific protocols over WebSocket:
         → Chromium/Edge : Chrome DevTools Protocol (CDP)
         → Firefox       : Firefox Remote Protocol
         → WebKit        : WebKit Inspector Protocol

     KEY PRINCIPLE — Out of Process Architecture:
       The browser runs as a SEPARATE OS process from your test process.
       ✔ Browser crash ≠ test crash (and vice versa)
       ✔ Multiple browsers can run truly simultaneously
       ✔ True test isolation via BrowserContext (like incognito profiles)
*/

/*
  ════════════════════════════════════════════════════════════════════
  QUESTION 3:
  Q: What is the difference between headless and headed mode?
     When would you use each?
  ════════════════════════════════════════════════════════════════════

  A:
     HEADED MODE (headless: false):
       ✔ Browser opens with a visible window — you can see every action
       ✔ Best for writing new tests, debugging failures, demos, training
       ✗ Slower, requires a monitor/display, bad for CI

     HEADLESS MODE (headless: true):
       ✔ Browser runs invisibly — faster, less memory, works in CI
       ✔ Best for regression suites, nightly runs, CI/CD pipelines
       ✗ Cannot visually see what is happening

     RECOMMENDATION:
       Develop and debug locally in HEADED mode.
       Run tests in CI using HEADLESS mode.
       Use Playwright's Trace Viewer afterward to see exactly what
       happened in headless runs — without re-running the test.
*/

/*
  ════════════════════════════════════════════════════════════════════
  QUESTION 4:
  Q: What browsers does Playwright support? How does it download them?
  ════════════════════════════════════════════════════════════════════

  A: Playwright supports 3 browser engines:
       1. Chromium → powers Google Chrome and Microsoft Edge
       2. Firefox  → Mozilla Firefox
       3. WebKit   → the engine behind Apple Safari

     Playwright bundles its OWN specific browser versions.
     Running 'npx playwright install' downloads these to:
       Windows: %USERPROFILE%\AppData\Local\ms-playwright\
       Mac/Linux: ~/.cache/ms-playwright/

     WHY BUNDLED VERSIONS?
       ✔ Identical behaviour across every developer machine and every CI server
       ✔ No risk of your tests breaking because someone updated their browser
       ✔ 100% reproducible builds — same test = same result everywhere

     To use system-installed browsers instead:
       channel: 'chrome'   → uses your installed Google Chrome
       channel: 'msedge'   → uses your installed Microsoft Edge
*/


let arr=[1,2,3,4,5,7,5,2];

let num=arr.filter((x,index,y)=>y.indexOf(x)!==index)

console.log(num)