// ============================================================
// DAY 9 — DOM Manipulation (Browser JavaScript)
// JavaScript + Playwright Training: Zero to Interview-Ready
// Trainer: Animesh Kumar
// ============================================================
// NOTE: DOM APIs run in the BROWSER, not Node.js.
//       Open the companion HTML file in Chrome/Firefox,
//       OR paste browser-marked snippets into DevTools Console.
//       All explanations, Q&A, MCQs run anywhere.
//       Look for: // [BROWSER] — needs a browser / DevTools
//                 // [NODE]    — runs with: node Day09_DOM/DOM_Manipulation.js
// ============================================================

// ============================================================
// SECTION 1: What is the DOM?
// ============================================================
/*
  DOM — Document Object Model
  ────────────────────────────
  The DOM is the browser's LIVE, in-memory representation of an HTML document.
  It is structured as a TREE of nodes — each HTML tag, attribute, and piece
  of text becomes a node that JavaScript can read and manipulate.

  When the browser parses this HTML:
  ┌──────────────────────────────────────────────┐
  │ <!DOCTYPE html>                              │
  │ <html>                                       │
  │   <head><title>My Page</title></head>        │
  │   <body>                                     │
  │     <h1 id="title">Hello</h1>                │
  │     <ul class="list">                        │
  │       <li>Item 1</li>                        │
  │       <li>Item 2</li>                        │
  │     </ul>                                    │
  │   </body>                                    │
  │ </html>                                      │
  └──────────────────────────────────────────────┘

  It creates this TREE:
  document
  └── html
      ├── head
      │   └── title → "My Page"
      └── body
          ├── h1#title → "Hello"
          └── ul.list
              ├── li → "Item 1"
              └── li → "Item 2"

  KEY OBJECTS:
  ┌────────────────────────────────────────────────────────────┐
  │ window    → top-level browser object (global scope)       │
  │ document  → the HTML document (entry point for DOM)       │
  │ document.documentElement → <html> element                 │
  │ document.head → <head> element                            │
  │ document.body → <body> element                            │
  └────────────────────────────────────────────────────────────┘

  NODE TYPES:
  ┌──────────────────────┬────────────────────────────────────┐
  │ Node type            │ nodeType value                     │
  ├──────────────────────┼────────────────────────────────────┤
  │ Element node         │ 1  (div, p, span, ul, etc.)       │
  │ Text node            │ 3  (text inside element)          │
  │ Comment node         │ 8  (<!-- comment -->)             │
  │ Document node        │ 9  (the root document object)     │
  └──────────────────────┴────────────────────────────────────┘

  DOM vs HTML:
  • HTML is static markup (the source file)
  • DOM is the LIVE object tree built from that markup
  • Changing the DOM via JS changes what you SEE in the browser
    WITHOUT changing the original HTML file

  WHY DOM MATTERS FOR PLAYWRIGHT:
  • Playwright selects, clicks, types into, and reads DOM elements
  • Every locator (getByRole, querySelector, etc.) works on the DOM
  • Understanding DOM structure helps write better, more stable tests
*/

console.log("========== DAY 9: DOM Manipulation ==========\n");

// [NODE] — demonstrate tree structure concept
const domTreeConcept = {
  tagName: "html",
  children: [
    {
      tagName: "head",
      children: [{ tagName: "title", textContent: "My Page" }]
    },
    {
      tagName: "body",
      children: [
        { tagName: "h1", id: "title", textContent: "Hello" },
        {
          tagName: "ul", className: "list",
          children: [
            { tagName: "li", textContent: "Item 1" },
            { tagName: "li", textContent: "Item 2" }
          ]
        }
      ]
    }
  ]
};

function printTree(node, indent = 0) {
  const attrs = [
    node.id ? `#${node.id}` : "",
    node.className ? `.${node.className}` : ""
  ].filter(Boolean).join("");
  console.log(" ".repeat(indent * 2) + `<${node.tagName}${attrs}>`
    + (node.textContent && !node.children ? ` "${node.textContent}"` : ""));
  (node.children || []).forEach(child => printTree(child, indent + 1));
}
console.log("--- DOM Tree Concept ---");
printTree(domTreeConcept);

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the DOM?
  A: The DOM (Document Object Model) is the browser's in-memory, live
     representation of an HTML document as a tree of nodes.
     JavaScript interacts with the DOM to dynamically read, add, remove,
     or modify HTML elements and their content/attributes/styles.

  Q: What is the difference between the DOM and HTML?
  A: HTML is the static source markup. The DOM is the live object tree
     the browser creates from that markup. You can change the DOM via JS
     without changing the original HTML file.

  Q: What is the 'window' object?
  A: The global object in browsers. All global variables and functions
     (including document, console, setTimeout) are properties of window.
     document = window.document.

  One-Word / Short:
  Q: DOM stands for?                              A: Document Object Model
  Q: Entry point for DOM manipulation?            A: document
  Q: nodeType value for an Element?               A: 1
  Q: nodeType value for a Text node?              A: 3
  Q: Browser global object?                       A: window
*/

// ============================================================
// SECTION 2: Selecting Elements
// ============================================================
/*
  SELECTION METHODS — COMPARISON TABLE
  ───────────────────────────────────────
  ┌────────────────────────────────────┬──────────────────────────────────────────────────┐
  │ Method                             │ Returns                                          │
  ├────────────────────────────────────┼──────────────────────────────────────────────────┤
  │ document.getElementById('id')      │ Single Element (or null)                         │
  │ document.getElementsByClassName()  │ HTMLCollection (live, array-like)                │
  │ document.getElementsByTagName()    │ HTMLCollection (live, array-like)                │
  │ document.querySelector(selector)   │ First matching Element (or null)                 │
  │ document.querySelectorAll(selector)│ Static NodeList (all matches)                    │
  └────────────────────────────────────┴──────────────────────────────────────────────────┘

  LIVE vs STATIC collections:
  • HTMLCollection (from getElementsBy*) = LIVE — automatically updates when DOM changes
  • NodeList from querySelectorAll = STATIC — snapshot at time of call (won't update)

  querySelector ACCEPTS ANY CSS SELECTOR:
  • '#myId'          → by ID
  • '.myClass'       → by class
  • 'div'            → by tag
  • '[type="email"]' → by attribute
  • 'form input'     → descendant
  • 'li:first-child' → pseudo-class
  • '.list > li'     → direct child

  PREFERRED: querySelector / querySelectorAll
  • Modern, flexible (any CSS selector)
  • Works on any element (not just document)
  • Consistent API
*/

console.log("\n--- 2. Selecting Elements (Browser Code Examples) ---");

// [BROWSER] — paste into DevTools console on any webpage
const browserSelectors = `
// By ID — single element
const heading = document.getElementById('main-title');

// By class — HTMLCollection (live, array-like, NOT a real array)
const cards = document.getElementsByClassName('card');
console.log(cards.length);          // number of .card elements
// Array.from(cards).forEach(...)   // convert to real array first!

// By tag — HTMLCollection
const paragraphs = document.getElementsByTagName('p');

// querySelector — first match only (CSS selector syntax)
const firstBtn = document.querySelector('button');
const emailInput = document.querySelector('input[type="email"]');
const firstListItem = document.querySelector('ul.menu > li:first-child');

// querySelectorAll — all matches (NodeList — static)
const allBtns = document.querySelectorAll('button');
const primaryBtns = document.querySelectorAll('.btn-primary');

// Iterate NodeList
allBtns.forEach(btn => console.log(btn.textContent));

// Convert NodeList to Array (for full array methods)
const btnArray = Array.from(allBtns);
const btnTexts = [...allBtns].map(b => b.textContent);

// Scoped query — search WITHIN a specific element
const nav = document.querySelector('nav');
const navLinks = nav.querySelectorAll('a');   // only links inside nav

// Check if element exists before using it
const modal = document.querySelector('#modal');
if (modal) {
  console.log('Modal found:', modal.id);
}
`;
console.log("[BROWSER ONLY] Selector examples:");
console.log(browserSelectors);

// [NODE] — demonstrate difference between live HTMLCollection and static NodeList
console.log("[NODE] HTMLCollection vs NodeList concept:");
// Simulate: HTMLCollection is LIVE (changes when DOM changes)
// NodeList from querySelectorAll is STATIC (snapshot)

function demonstrateLiveVsStatic() {
  const liveCollection = ["item1", "item2"]; // simulates HTMLCollection
  const staticSnapshot = ["item1", "item2"]; // simulates NodeList from querySelectorAll

  // Simulate adding to DOM
  liveCollection.push("item3"); // live — immediately reflected

  console.log("Live collection after DOM change:", liveCollection.length);   // 3
  console.log("Static snapshot after DOM change:", staticSnapshot.length);   // 2 (no change!)
}
demonstrateLiveVsStatic();

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between getElementById and querySelector?
  A: getElementById only selects by ID. querySelector accepts any CSS selector
     (class, tag, attribute, pseudo-class, etc.) and returns the first match.
     querySelector is more flexible and is now the preferred approach.

  Q: What is the difference between HTMLCollection and NodeList?
  A: HTMLCollection (from getElementsBy*): live — updates automatically when the DOM changes.
     Not a real array — cannot use .map()/.filter() directly.
     NodeList (from querySelectorAll): static — a snapshot taken at call time.
     Has .forEach() built-in but still needs Array.from() for full array methods.

  Q: How do you convert an HTMLCollection/NodeList to a real Array?
  A: Array.from(collection) or [...collection] spread operator.
     This enables .map(), .filter(), .reduce(), etc.

  MCQ:
  Q: Which returns a LIVE collection?
  a) querySelectorAll   b) getElementsByClassName   c) querySelector   d) Both a and b
  Answer: b — getElementsByClassName returns a live HTMLCollection

  Q: document.querySelector('.box') selects?
  a) All elements with class 'box'   b) First element with class 'box'   c) Last   d) None
  Answer: b — querySelector returns only the FIRST match

  One-Word / Short:
  Q: querySelector accepts what type of selectors?   A: Any CSS selector
  Q: getElementsByClassName returns what?             A: HTMLCollection (live)
  Q: querySelectorAll returns what?                   A: Static NodeList
  Q: How to iterate NodeList?                         A: .forEach() or for...of or Array.from()
  Q: getElementById returns?                          A: Single Element or null
*/

// ============================================================
// SECTION 3: Modifying Elements
// ============================================================
/*
  3a. innerHTML vs innerText vs textContent
  ──────────────────────────────────────────
  ┌───────────────────┬───────────────────────────────────────────────────────┐
  │ Property          │ Behavior                                              │
  ├───────────────────┼───────────────────────────────────────────────────────┤
  │ innerHTML         │ GET: returns full HTML string (including child tags)  │
  │                   │ SET: parses HTML string — creates actual elements     │
  │                   │ ⚠️  XSS risk if using user input!                    │
  ├───────────────────┼───────────────────────────────────────────────────────┤
  │ innerText         │ GET: returns VISIBLE text (respects CSS, no hidden)   │
  │                   │ SET: sets plain text, escapes HTML entities            │
  │                   │ Triggers layout reflow (slightly slower)              │
  ├───────────────────┼───────────────────────────────────────────────────────┤
  │ textContent       │ GET: returns ALL text including hidden/script/style   │
  │                   │ SET: sets plain text, FAST, no HTML parsing            │
  │                   │ ✅ Preferred for setting plain text (secure + fast)   │
  └───────────────────┴───────────────────────────────────────────────────────┘

  XSS WARNING with innerHTML:
  // NEVER do this — XSS vulnerability!
  element.innerHTML = userInput; // if userInput = '<script>stealCookies()</script>'

  // SAFE alternatives:
  element.textContent = userInput;            // auto-escapes HTML
  element.appendChild(document.createTextNode(userInput)); // creates text node

  3b. Attributes — setAttribute / getAttribute / removeAttribute
  ───────────────────────────────────────────────────────────────
  • getAttribute('src')      → get any attribute value (returns null if missing)
  • setAttribute('src', '…') → set any attribute (adds if not exists)
  • removeAttribute('src')   → remove attribute entirely
  • hasAttribute('src')      → returns boolean

  Direct property vs setAttribute:
  • For standard attrs: element.id, element.className, element.src, element.href
  • For custom/data attrs: use getAttribute/setAttribute or dataset
  • element.value — for inputs (live value, not attribute)

  3c. classList
  ──────────────
  classList is a DOMTokenList — methods for managing CSS classes cleanly.
  ┌──────────────────────────────┬─────────────────────────────────────────┐
  │ classList.add('name')        │ Add class (won't duplicate)             │
  │ classList.remove('name')     │ Remove class                            │
  │ classList.toggle('name')     │ Add if absent, remove if present        │
  │ classList.toggle('n', bool)  │ Force add (true) or remove (false)      │
  │ classList.contains('name')   │ Returns boolean                         │
  │ classList.replace('old','n') │ Replace one class with another          │
  └──────────────────────────────┴─────────────────────────────────────────┘

  Old way (avoid): element.className = 'btn active' // replaces ALL classes!
  New way: element.classList.add('active') // adds without touching others

  3d. style property
  ───────────────────
  element.style.property  → sets INLINE style (camelCase)
  element.style.cssText   → set multiple styles as string
  getComputedStyle(el)     → get FINAL computed styles (including from CSS files)
*/

console.log("\n--- 3. Modifying Elements (Browser Code Examples) ---");

const browserModify = `
// ── 3a. innerHTML / innerText / textContent ──
const box = document.querySelector('.box');

// Get
console.log(box.innerHTML);    // "<strong>Hello</strong> World" (with tags)
console.log(box.innerText);    // "Hello World" (visible text only)
console.log(box.textContent);  // "Hello World" (all text)

// Set
box.textContent = 'New text';   // SAFE — always use for plain text
box.innerHTML = '<strong>Bold</strong> text';  // Only for trusted HTML

// XSS safe pattern
function safeSetText(element, text) {
  element.textContent = text; // automatically escapes < > & etc.
}

// ── 3b. Attributes ──
const img = document.querySelector('img');
console.log(img.getAttribute('src'));           // "/images/logo.png"
console.log(img.getAttribute('data-id'));       // "42"
console.log(img.hasAttribute('alt'));           // true/false

img.setAttribute('alt', 'Company Logo');
img.setAttribute('data-category', 'branding');
img.removeAttribute('data-old');

// Direct property access (preferred for standard attrs)
const link = document.querySelector('a');
link.href = 'https://playwright.dev';
link.target = '_blank';
link.textContent = 'Playwright Docs';

// data-* attributes via dataset
const card = document.querySelector('.card');
card.dataset.userId = '123';         // sets data-user-id="123"
card.dataset.role = 'admin';         // sets data-role="admin"
console.log(card.dataset.userId);    // "123"
console.log(card.dataset.role);      // "admin"

// ── 3c. classList ──
const btn = document.querySelector('button');
btn.classList.add('active');             // add class
btn.classList.add('primary', 'large');   // add multiple
btn.classList.remove('disabled');        // remove class
btn.classList.toggle('open');            // toggle
btn.classList.toggle('visible', true);   // force add
btn.classList.toggle('hidden', false);   // force remove
console.log(btn.classList.contains('active')); // true/false
btn.classList.replace('primary', 'secondary'); // replace

// ── 3d. style ──
const box2 = document.querySelector('.card');
box2.style.backgroundColor = 'blue';     // camelCase!
box2.style.fontSize = '18px';
box2.style.border = '2px solid red';
box2.style.display = 'none';             // hide element

// Multiple styles at once
box2.style.cssText = 'color:white; background:navy; padding:10px;';

// Get computed (final) style including CSS files
const computed = window.getComputedStyle(box2);
console.log(computed.backgroundColor);
console.log(computed.fontSize);

// Reset inline style
box2.style.removeProperty('color');
box2.style.backgroundColor = ''; // empty string resets to CSS value
`;
console.log("[BROWSER ONLY] Modify examples:");
console.log(browserModify);

// [NODE] — demonstrate XSS concept
console.log("[NODE] XSS Concept Demonstration:");

function sanitizeHTML(userInput) {
  // Simulate what textContent does — escape dangerous characters
  return userInput
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

const dangerousInput = '<script>alert("XSS")</script>';
console.log("Raw (DANGEROUS):", dangerousInput);
console.log("Sanitized (SAFE):", sanitizeHTML(dangerousInput));
// textContent does this automatically!

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between innerHTML, innerText, and textContent?
  A: innerHTML: gets/sets the full HTML markup including child tags. Can be used
     to inject new elements but poses XSS risk with user data.
     innerText: gets/sets only the visible text (respects CSS display:none). Slower.
     textContent: gets/sets all text (including hidden). Fastest and safest for
     plain text — it auto-escapes HTML special characters.

  Q: Why is innerHTML dangerous with user input?
  A: innerHTML parses the string as HTML — if user input contains <script> tags
     or event handlers (onerror, onclick etc.), they will execute. This is a
     Cross-Site Scripting (XSS) vulnerability. Always use textContent for user data.

  Q: What is the difference between setAttribute and direct property access?
  A: Direct property: el.id, el.className, el.src — faster for standard attributes.
     setAttribute: works for any attribute including custom ones (data-*).
     Note: el.href gives absolute URL, el.getAttribute('href') gives literal value.

  Q: Why use classList instead of className?
  A: className replaces ALL classes at once (destructive).
     classList.add/remove/toggle only affects the specified class, leaving others untouched.

  MCQ:
  Q: Which is the SAFEST way to display user input text in the DOM?
  a) innerHTML   b) innerText   c) textContent   d) insertAdjacentHTML
  Answer: c — textContent escapes HTML characters automatically

  Q: element.classList.toggle('active') does what?
  a) Always adds   b) Always removes   c) Adds if absent, removes if present   d) Error
  Answer: c

  One-Word / Short:
  Q: innerHTML with user input risk?              A: XSS (Cross-Site Scripting)
  Q: Fastest and safest for plain text?           A: textContent
  Q: Get final CSS (including stylesheets)?       A: getComputedStyle()
  Q: classList.toggle with force=true does?       A: Always adds the class
  Q: dataset.userId maps to HTML attribute?       A: data-user-id
*/

// ============================================================
// SECTION 4: Creating & Removing Elements
// ============================================================
/*
  CREATING ELEMENTS
  ──────────────────
  document.createElement('tag')    → creates a NEW detached element
  document.createTextNode('text')  → creates a text node

  INSERTING ELEMENTS
  ───────────────────
  parent.appendChild(child)          → add at END of parent's children
  parent.prepend(node/text)          → add at BEGINNING (ES2017)
  parent.append(node/text, ...)      → add at END, accepts multiple (ES2017)
  parent.insertBefore(newEl, refEl)  → insert BEFORE a reference element
  parent.insertAdjacentHTML(pos, html) → insert HTML at specific position

  insertAdjacentHTML positions:
  ┌──────────────────┬────────────────────────────────────────────┐
  │ 'beforebegin'    │ Before the element itself                  │
  │ 'afterbegin'     │ Just inside the element, before first child│
  │ 'beforeend'      │ Just inside the element, after last child  │
  │ 'afterend'       │ After the element itself                   │
  └──────────────────┴────────────────────────────────────────────┘
  ⚠️  insertAdjacentHTML has same XSS risk as innerHTML for user data.

  Modern element insertion (ES2019+):
  parent.append(el)            → insert at end (no return value)
  el.before(otherEl)           → insert before el
  el.after(otherEl)            → insert after el
  el.replaceWith(newEl)        → replace el with newEl

  REMOVING ELEMENTS
  ──────────────────
  parent.removeChild(child)    → remove child from parent (returns removed element)
  child.remove()               → modern, self-removal (no parent reference needed)
  parent.innerHTML = ''        → clear all children (quick but loses event listeners)

  DocumentFragment — PERFORMANCE OPTIMIZATION
  ─────────────────────────────────────────────
  When adding MANY elements, each DOM insert triggers a reflow/repaint.
  Use DocumentFragment to batch the inserts — only ONE reflow at the end.
  const frag = document.createDocumentFragment();
  items.forEach(item => { const li = ...; frag.appendChild(li); });
  ul.appendChild(frag); // ONE reflow for all items
*/

console.log("\n--- 4. Creating & Removing Elements (Browser Code Examples) ---");

const browserCreate = `
// ── Create and insert elements ──
const ul = document.querySelector('#todo-list');

// Method 1: createElement + configure + insert
const li = document.createElement('li');
li.textContent = 'Buy groceries';
li.classList.add('todo-item');
li.setAttribute('data-id', Date.now());
ul.appendChild(li);                  // add at end

// Method 2: innerHTML template (for complex HTML — trusted content only)
const newCard = document.createElement('div');
newCard.className = 'card';
newCard.innerHTML = \`
  <h3 class="card-title">Product Name</h3>
  <p class="card-desc">Description text</p>
  <button class="btn-buy">Buy Now</button>
\`;
document.body.appendChild(newCard);

// prepend — add at beginning
const firstItem = document.createElement('li');
firstItem.textContent = 'Priority Task';
ul.prepend(firstItem);

// insertBefore
const newItem = document.createElement('li');
const refItem = ul.querySelector('li:nth-child(2)');
ul.insertBefore(newItem, refItem);  // insert BEFORE 2nd item

// insertAdjacentHTML — all 4 positions
const section = document.querySelector('.content');
section.insertAdjacentHTML('beforebegin', '<div class="before-section"></div>');
section.insertAdjacentHTML('afterbegin', '<p class="first-para">First</p>');
section.insertAdjacentHTML('beforeend', '<p class="last-para">Last</p>');
section.insertAdjacentHTML('afterend', '<div class="after-section"></div>');

// ── Remove elements ──
// Modern (preferred)
li.remove();                          // removes itself — no parent needed

// Classic
const parent = ul;
const child = ul.querySelector('li:last-child');
parent.removeChild(child);           // returns the removed element

// Clear all children
ul.innerHTML = '';                   // fast but destroys event listeners
while (ul.firstChild) ul.removeChild(ul.firstChild); // safe (preserves structure)

// ── DocumentFragment — performance for batch inserts ──
const todos = ['Task 1', 'Task 2', 'Task 3', 'Task 4', 'Task 5'];
const fragment = document.createDocumentFragment();

todos.forEach((task, i) => {
  const item = document.createElement('li');
  item.textContent = task;
  item.dataset.index = i;
  fragment.appendChild(item);        // add to fragment (no reflow yet)
});

ul.appendChild(fragment);            // ONE reflow for all 5 items ✅

// ── cloneNode ──
const original = document.querySelector('.template-card');
const clone = original.cloneNode(true);   // true = deep clone (all children)
clone.querySelector('h3').textContent = 'New Card Title';
document.body.appendChild(clone);

// Shallow clone (just the element, no children)
const shallowClone = original.cloneNode(false);
`;
console.log("[BROWSER ONLY] Create/Remove examples:");
console.log(browserCreate);

// [NODE] simulate DocumentFragment performance concept
console.log("\n[NODE] DocumentFragment Performance Concept:");
class SimulatedFragment {
  constructor() { this.items = []; }
  appendChild(item) { this.items.push(item); }
}

function withFragment(count) {
  const fragment = new SimulatedFragment();
  for (let i = 0; i < count; i++) {
    const el = { tag: "li", text: `Item ${i}` };
    fragment.appendChild(el);     // no "reflow" until appended to DOM
  }
  // Single "insert" to DOM
  return fragment.items;
}
const items = withFragment(5);
console.log("Fragment items (1 batch insert):", items.map(i => i.text));

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between appendChild and append?
  A: appendChild: accepts only a single Node; returns the appended child.
     append (ES2017): accepts multiple Nodes AND string arguments; returns undefined.
     parent.append('text', node1, node2) — append is more flexible.

  Q: What is DocumentFragment and why use it?
  A: DocumentFragment is a lightweight, off-DOM container. You can build a tree of
     elements inside it without causing reflows, then insert the whole fragment in
     one operation. This is much faster than individual inserts when adding many elements.

  Q: What is the difference between removeChild and remove()?
  A: removeChild(child) requires a reference to the parent element and returns the removed node.
     remove() (modern) is called on the element itself — no parent reference needed.
     el.remove() is cleaner; parent.removeChild(el) is supported in IE.

  MCQ:
  Q: el.insertAdjacentHTML('beforeend', html) inserts?
  a) Before el   b) After el   c) At end of el's children   d) At beginning
  Answer: c

  Q: Which inserts at the BEGINNING of a parent's children?
  a) appendChild   b) prepend   c) insertBefore   d) after
  Answer: b

  One-Word / Short:
  Q: Create new element in JS?                        A: document.createElement()
  Q: Remove an element without parent reference?      A: element.remove()
  Q: Performance-optimized batch insert container?    A: DocumentFragment
  Q: cloneNode(true) does what?                      A: Deep clone (includes all children)
  Q: Clear all children safely?                       A: while(parent.firstChild) removeChild()
*/

// ============================================================
// SECTION 5: Traversing the DOM
// ============================================================
/*
  DOM TRAVERSAL — moving through the tree from a reference element

  NODE TRAVERSAL (includes text nodes and comment nodes):
  ┌──────────────────────────────────┬─────────────────────────────────────┐
  │ node.parentNode                  │ The parent (any node type)          │
  │ node.childNodes                  │ NodeList of ALL child nodes         │
  │ node.firstChild                  │ First child (could be text node!)   │
  │ node.lastChild                   │ Last child (could be text node!)    │
  │ node.nextSibling                 │ Next sibling (could be text node)   │
  │ node.previousSibling             │ Previous sibling (could be text)    │
  └──────────────────────────────────┴─────────────────────────────────────┘

  ELEMENT TRAVERSAL (ignores text and comment nodes — usually what you want):
  ┌──────────────────────────────────┬─────────────────────────────────────┐
  │ el.parentElement                 │ Parent element (null at root)       │
  │ el.children                      │ HTMLCollection of ELEMENT children  │
  │ el.firstElementChild             │ First child ELEMENT                 │
  │ el.lastElementChild              │ Last child ELEMENT                  │
  │ el.nextElementSibling            │ Next sibling ELEMENT                │
  │ el.previousElementSibling        │ Previous sibling ELEMENT            │
  │ el.childElementCount             │ Number of child elements            │
  └──────────────────────────────────┴─────────────────────────────────────┘

  IMPORTANT: In real HTML, whitespace (newlines, spaces) between tags creates
  text nodes! Always use the *Element* versions (firstElementChild, etc.)
  unless you specifically need text/comment nodes.

  el.closest(selector)   → walk UP the tree to find nearest ancestor matching selector
  el.matches(selector)   → check if current element matches selector (boolean)
*/

console.log("\n--- 5. DOM Traversal (Browser Code Examples) ---");

const browserTraversal = `
// Given:
// <ul id="menu">
//   <li class="active"><a href="/">Home</a></li>
//   <li><a href="/about">About</a></li>
//   <li><a href="/contact">Contact</a></li>
// </ul>

const menu = document.getElementById('menu');

// ── Children ──
console.log(menu.children);          // HTMLCollection of 3 <li> elements
console.log(menu.childNodes);        // NodeList including text nodes!
console.log(menu.childElementCount); // 3

console.log(menu.firstElementChild); // <li class="active">...</li>
console.log(menu.lastElementChild);  // <li>..Contact..</li>
// vs (risky — might return text node):
console.log(menu.firstChild);        // #text (whitespace!) not the <li>!

// ── Siblings ──
const activeItem = menu.querySelector('.active');
console.log(activeItem.nextElementSibling);       // <li><a>About</a></li>
console.log(activeItem.previousElementSibling);   // null (it's first)

// ── Parent ──
const link = document.querySelector('a[href="/about"]');
console.log(link.parentElement);             // <li>
console.log(link.parentElement.parentElement); // <ul#menu>
console.log(link.parentNode);                // same as parentElement for elements

// ── closest — walk UP to find ancestor ──
const btn = document.querySelector('.delete-btn');
const listItem = btn.closest('li');          // nearest <li> ancestor
const form = btn.closest('form');            // nearest <form> ancestor

// ── matches — test current element ──
const el = document.querySelector('li');
console.log(el.matches('.active'));           // true/false
console.log(el.matches('li:first-child'));    // true

// ── Practical traversal: toggle active in list ──
menu.querySelectorAll('li').forEach(li => {
  li.addEventListener('click', function() {
    // Remove active from all siblings
    this.parentElement.querySelectorAll('li').forEach(l => l.classList.remove('active'));
    // Add to clicked
    this.classList.add('active');
  });
});

// ── Walk up to find data attribute ──
document.addEventListener('click', e => {
  const item = e.target.closest('[data-id]');
  if (item) {
    console.log('Clicked item with id:', item.dataset.id);
  }
});
`;
console.log("[BROWSER ONLY] Traversal examples:");
console.log(browserTraversal);

// [NODE] Demonstrate traversal on simulated tree
console.log("\n[NODE] Tree Traversal Simulation:");

const tree = {
  tag: "ul", id: "menu",
  children: [
    { tag: "li", className: "active", children: [{ tag: "a", text: "Home" }] },
    { tag: "li", className: "", children: [{ tag: "a", text: "About" }] },
    { tag: "li", className: "", children: [{ tag: "a", text: "Contact" }] }
  ]
};

// Simulate firstElementChild, nextElementSibling
const firstChild = tree.children[0];
const secondChild = tree.children[1];
console.log("firstElementChild:", firstChild.tag, "." + firstChild.className);
console.log("nextElementSibling of first:", secondChild.tag, secondChild.children[0].text);
console.log("parentElement of li:", tree.tag + "#" + tree.id);

// Simulate closest()
function closest(node, selector, getParent) {
  let current = node;
  while (current) {
    if (current.tag === selector) return current;
    current = getParent(current);
  }
  return null;
}

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between children and childNodes?
  A: children (HTMLCollection) returns ELEMENT children only (no text/comment nodes).
     childNodes (NodeList) returns ALL child nodes including text nodes (whitespace
     between tags creates text nodes!). Always prefer 'children' for element traversal.

  Q: What is the difference between firstChild and firstElementChild?
  A: firstChild may return a text node (like whitespace between tags).
     firstElementChild always returns the first ELEMENT child. Always prefer
     firstElementChild in modern code to avoid whitespace text node bugs.

  Q: What does el.closest(selector) do?
  A: Traverses UP the DOM tree from the element (including the element itself)
     and returns the first ancestor that matches the CSS selector.
     Returns null if no match found. Very useful for event delegation.

  MCQ:
  Q: el.childNodes includes?
  a) Only element nodes   b) Elements + text + comments   c) Only text   d) Only elements
  Answer: b — all node types including whitespace text nodes

  Q: Which traversal property ignores text/whitespace nodes?
  a) childNodes   b) firstChild   c) children   d) parentNode
  Answer: c — children only returns element nodes

  One-Word / Short:
  Q: Get element children only (no text nodes)?         A: element.children
  Q: Walk up tree to find ancestor?                     A: closest()
  Q: Check if element matches CSS selector?             A: matches()
  Q: firstChild might return a?                         A: Text node (whitespace!)
  Q: Safe alternative to firstChild?                    A: firstElementChild
*/

// ============================================================
// COMPLETE PRACTICE APPS (Browser-ready HTML + JS)
// ============================================================

console.log("\n========== COMPLETE PRACTICE APPS ==========");
console.log("(Copy each app's HTML into a .html file and open in browser)\n");

// ──────────────────────────────────────
// Practice App 1: Dynamic To-Do List
// ──────────────────────────────────────
const todoApp = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Day 9 - To-Do App</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', sans-serif; background: #f0f2f5; padding: 20px; }
    .container { max-width: 500px; margin: 40px auto; background: white;
                 border-radius: 12px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
    h1 { color: #1a1a2e; margin-bottom: 20px; font-size: 1.5rem; }
    .input-group { display: flex; gap: 10px; margin-bottom: 20px; }
    input { flex: 1; padding: 10px 14px; border: 2px solid #e0e0e0;
            border-radius: 8px; font-size: 14px; outline: none; }
    input:focus { border-color: #4361ee; }
    button { padding: 10px 18px; background: #4361ee; color: white; border: none;
             border-radius: 8px; cursor: pointer; font-size: 14px; font-weight: 600; }
    button:hover { background: #3451d1; }
    #stats { font-size: 13px; color: #888; margin-bottom: 12px; }
    #todo-list { list-style: none; }
    .todo-item { display: flex; align-items: center; gap: 12px; padding: 12px 14px;
                 border-radius: 8px; margin-bottom: 8px; background: #f8f9fa;
                 transition: all 0.2s; }
    .todo-item:hover { background: #e8ecff; }
    .todo-item.done { opacity: 0.5; }
    .todo-item.done .todo-text { text-decoration: line-through; color: #aaa; }
    .todo-text { flex: 1; font-size: 14px; cursor: pointer; color: #333; }
    .btn-delete { background: #ff4757; padding: 5px 10px; font-size: 12px; }
    .btn-delete:hover { background: #ff2740; }
    .empty-msg { text-align: center; color: #aaa; padding: 20px; font-size: 14px; }
    .filters { display: flex; gap: 8px; margin-bottom: 16px; }
    .filter-btn { background: #f0f2f5; color: #555; font-weight: normal; }
    .filter-btn.active { background: #4361ee; color: white; }
  </style>
</head>
<body>
  <div class="container">
    <h1>📝 My To-Do List</h1>

    <div class="input-group">
      <input type="text" id="todo-input" placeholder="Add a new task..." maxlength="100">
      <button id="add-btn">Add</button>
    </div>

    <div id="stats"></div>

    <div class="filters">
      <button class="filter-btn active" data-filter="all">All</button>
      <button class="filter-btn" data-filter="active">Active</button>
      <button class="filter-btn" data-filter="done">Done</button>
    </div>

    <ul id="todo-list"></ul>
  </div>

  <script>
    // ── State ──
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all';

    // ── Element references ──
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const stats = document.getElementById('stats');

    // ── Save to localStorage ──
    function saveTodos() {
      localStorage.setItem('todos', JSON.stringify(todos));
    }

    // ── Add todo ──
    function addTodo() {
      const text = input.value.trim();
      if (!text) {
        input.style.borderColor = 'red';
        setTimeout(() => input.style.borderColor = '', 1000);
        return;
      }
      todos.push({ id: Date.now(), text, done: false });
      input.value = '';
      saveTodos();
      render();
    }

    // ── Toggle done state ──
    function toggleTodo(id) {
      todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
      saveTodos();
      render();
    }

    // ── Delete todo ──
    function deleteTodo(id) {
      todos = todos.filter(t => t.id !== id);
      saveTodos();
      render();
    }

    // ── Filter todos ──
    function getFilteredTodos() {
      if (currentFilter === 'active') return todos.filter(t => !t.done);
      if (currentFilter === 'done') return todos.filter(t => t.done);
      return todos;
    }

    // ── Render ──
    function render() {
      const filtered = getFilteredTodos();
      const total = todos.length;
      const done = todos.filter(t => t.done).length;

      // Update stats
      stats.textContent = \`\${total} tasks | \${done} completed | \${total - done} remaining\`;

      // Clear and rebuild list using DocumentFragment
      todoList.innerHTML = '';

      if (filtered.length === 0) {
        const msg = document.createElement('li');
        msg.className = 'empty-msg';
        msg.textContent = currentFilter === 'all'
          ? '✅ All tasks completed! Add more above.'
          : \`No \${currentFilter} tasks.\`;
        todoList.appendChild(msg);
        return;
      }

      const fragment = document.createDocumentFragment();
      filtered.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (todo.done ? ' done' : '');
        li.dataset.id = todo.id;

        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text;          // textContent — XSS safe!
        textSpan.addEventListener('click', () => toggleTodo(todo.id));

        const delBtn = document.createElement('button');
        delBtn.className = 'btn-delete';
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', () => deleteTodo(todo.id));

        li.appendChild(textSpan);
        li.appendChild(delBtn);
        fragment.appendChild(li);
      });
      todoList.appendChild(fragment);  // one reflow!
    }

    // ── Event Listeners ──
    addBtn.addEventListener('click', addTodo);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });

    // Filter buttons — event delegation on container
    document.querySelector('.filters').addEventListener('click', e => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });

    // ── Initial render ──
    render();
  </script>
</body>
</html>`;

// ──────────────────────────────────────
// Practice App 2: Dark/Light Theme Toggle
// ──────────────────────────────────────
const themeApp = `
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <title>Day 9 - Theme Toggle</title>
  <style>
    :root {
      --bg: #ffffff;
      --text: #1a1a2e;
      --card-bg: #f8f9fa;
      --border: #e0e0e0;
      --accent: #4361ee;
      --btn-bg: #1a1a2e;
      --btn-text: #ffffff;
    }
    [data-theme="dark"] {
      --bg: #1a1a2e;
      --text: #e0e0e0;
      --card-bg: #16213e;
      --border: #0f3460;
      --accent: #e94560;
      --btn-bg: #e94560;
      --btn-text: #ffffff;
    }
    * { transition: background-color 0.3s, color 0.3s, border-color 0.3s; }
    body { background: var(--bg); color: var(--text); font-family: 'Segoe UI', sans-serif;
           min-height: 100vh; display: flex; justify-content: center; align-items: center; }
    .container { text-align: center; padding: 40px; }
    h1 { font-size: 2rem; margin-bottom: 10px; }
    p { color: var(--text); opacity: 0.7; margin-bottom: 30px; }
    .toggle-btn { padding: 12px 28px; background: var(--btn-bg); color: var(--btn-text);
                  border: none; border-radius: 30px; cursor: pointer; font-size: 16px;
                  font-weight: 600; letter-spacing: 0.5px; }
    .toggle-btn:hover { opacity: 0.9; transform: scale(1.02); }
    .card { background: var(--card-bg); border: 1px solid var(--border);
            border-radius: 12px; padding: 20px; margin-top: 30px; }
    .theme-icon { font-size: 3rem; margin-bottom: 10px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="theme-icon" id="theme-icon">🌞</div>
    <h1 id="theme-title">Light Mode</h1>
    <p>Click the button to switch themes</p>
    <button class="toggle-btn" id="theme-toggle">🌙 Switch to Dark Mode</button>
    <div class="card">
      <p>This card adapts to the current theme automatically using CSS variables!</p>
      <p>Theme is saved to localStorage — persists across page reloads.</p>
    </div>
  </div>

  <script>
    const html = document.documentElement;  // <html> element
    const toggleBtn = document.getElementById('theme-toggle');
    const themeTitle = document.getElementById('theme-title');
    const themeIcon = document.getElementById('theme-icon');

    // Restore saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    function applyTheme(theme) {
      html.setAttribute('data-theme', theme);          // setAttribute
      localStorage.setItem('theme', theme);

      if (theme === 'dark') {
        themeTitle.textContent = 'Dark Mode';           // textContent (safe)
        themeIcon.textContent = '🌙';
        toggleBtn.textContent = '🌞 Switch to Light Mode';
      } else {
        themeTitle.textContent = 'Light Mode';
        themeIcon.textContent = '🌞';
        toggleBtn.textContent = '🌙 Switch to Dark Mode';
      }
    }

    toggleBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme'); // getAttribute
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  </script>
</body>
</html>`;

// ──────────────────────────────────────
// Practice App 3: Character Counter
// ──────────────────────────────────────
const charCounter = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Day 9 - Character Counter</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', sans-serif; background: #f0f2f5;
           display: flex; justify-content: center; padding: 40px 20px; }
    .container { background: white; border-radius: 12px; padding: 30px;
                 width: 100%; max-width: 600px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    h2 { margin-bottom: 20px; color: #1a1a2e; }
    label { display: block; font-weight: 600; margin-bottom: 8px; color: #555; }
    textarea { width: 100%; padding: 14px; border: 2px solid #e0e0e0; border-radius: 8px;
               font-size: 14px; resize: vertical; min-height: 140px; outline: none;
               font-family: inherit; line-height: 1.6; }
    textarea:focus { border-color: #4361ee; }
    .counter-row { display: flex; justify-content: space-between; align-items: center;
                   margin-top: 10px; font-size: 13px; }
    #char-count { font-weight: 600; color: #4361ee; }
    #char-count.warning { color: #ff9800; }
    #char-count.danger { color: #f44336; }
    .progress-bar { width: 100%; height: 6px; background: #e0e0e0;
                    border-radius: 3px; margin-top: 8px; overflow: hidden; }
    .progress-fill { height: 100%; border-radius: 3px; transition: width 0.2s, background 0.2s; }
    .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr);
                  gap: 12px; margin-top: 16px; }
    .stat-box { background: #f8f9fa; border-radius: 8px; padding: 12px; text-align: center; }
    .stat-value { font-size: 1.4rem; font-weight: 700; color: #4361ee; }
    .stat-label { font-size: 11px; color: #888; margin-top: 4px; text-transform: uppercase; }
    .word-list { margin-top: 20px; padding: 14px; background: #f8f9fa; border-radius: 8px;
                 font-size: 13px; max-height: 100px; overflow-y: auto; }
    .word-list span { display: inline-block; background: #e8ecff; padding: 2px 8px;
                      border-radius: 12px; margin: 2px; font-size: 12px; color: #4361ee; }
    button { margin-top: 16px; padding: 10px 20px; background: #4361ee; color: white;
             border: none; border-radius: 8px; cursor: pointer; font-size: 14px; }
    button:hover { background: #3451d1; }
  </style>
</head>
<body>
  <div class="container">
    <h2>✍️ Character Counter</h2>

    <label for="message">Your Message</label>
    <textarea
      id="message"
      placeholder="Start typing here..."
      maxlength="280">
    </textarea>

    <div class="counter-row">
      <span id="char-count">0 / 280</span>
      <span id="remaining-msg">280 characters remaining</span>
    </div>
    <div class="progress-bar">
      <div class="progress-fill" id="progress" style="width:0%;background:#4361ee"></div>
    </div>

    <div class="stats-grid">
      <div class="stat-box">
        <div class="stat-value" id="word-count">0</div>
        <div class="stat-label">Words</div>
      </div>
      <div class="stat-box">
        <div class="stat-value" id="sentence-count">0</div>
        <div class="stat-label">Sentences</div>
      </div>
      <div class="stat-box">
        <div class="stat-value" id="read-time">0s</div>
        <div class="stat-label">Read Time</div>
      </div>
    </div>

    <div class="word-list" id="word-list"></div>

    <button id="clear-btn">Clear</button>
  </div>

  <script>
    const MAX = 280;
    const textarea = document.getElementById('message');
    const charCount = document.getElementById('char-count');
    const remainingMsg = document.getElementById('remaining-msg');
    const progress = document.getElementById('progress');
    const wordCount = document.getElementById('word-count');
    const sentenceCount = document.getElementById('sentence-count');
    const readTime = document.getElementById('read-time');
    const wordList = document.getElementById('word-list');
    const clearBtn = document.getElementById('clear-btn');

    function updateStats() {
      const text = textarea.value;
      const len = text.length;
      const remaining = MAX - len;
      const pct = (len / MAX) * 100;

      // Character count
      charCount.textContent = \`\${len} / \${MAX}\`;
      charCount.className = pct >= 90 ? 'danger' : pct >= 75 ? 'warning' : '';
      remainingMsg.textContent = \`\${remaining} character\${remaining !== 1 ? 's' : ''} remaining\`;

      // Progress bar
      progress.style.width = pct + '%';
      progress.style.background = pct >= 90 ? '#f44336' : pct >= 75 ? '#ff9800' : '#4361ee';

      // Words
      const words = text.trim() ? text.trim().split(/\\s+/) : [];
      wordCount.textContent = words.length;

      // Sentences
      const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
      sentenceCount.textContent = sentences.length;

      // Read time (avg 200 wpm)
      const minutes = words.length / 200;
      readTime.textContent = minutes < 1
        ? Math.max(1, Math.round(minutes * 60)) + 's'
        : minutes.toFixed(1) + 'm';

      // Word frequency
      const freq = {};
      words.forEach(w => {
        const clean = w.toLowerCase().replace(/[^a-z]/g, '');
        if (clean.length > 2) freq[clean] = (freq[clean] || 0) + 1;
      });
      const topWords = Object.entries(freq).sort((a,b) => b[1]-a[1]).slice(0,10);

      wordList.innerHTML = '';
      if (topWords.length) {
        topWords.forEach(([word, count]) => {
          const span = document.createElement('span');
          span.textContent = \`\${word} (\${count})\`;
          wordList.appendChild(span);
        });
      } else {
        wordList.textContent = 'Top words will appear here as you type...';
      }
    }

    textarea.addEventListener('input', updateStats);
    clearBtn.addEventListener('click', () => {
      textarea.value = '';
      updateStats();
      textarea.focus();
    });

    // Initialize
    textarea.value = '';
    updateStats();
  </script>
</body>
</html>`;

console.log("--- App 1: To-Do List (save to Day09_DOM/todo-app.html) ---");
console.log(todoApp.substring(0, 200) + "\n... [Full code above - save as todo-app.html]");

console.log("\n--- App 2: Theme Toggle (save to Day09_DOM/theme-toggle.html) ---");
console.log(themeApp.substring(0, 200) + "\n... [Full code above - save as theme-toggle.html]");

console.log("\n--- App 3: Character Counter (save to Day09_DOM/char-counter.html) ---");
console.log(charCounter.substring(0, 200) + "\n... [Full code above - save as char-counter.html]");

// ============================================================
// REAL-WORLD SCENARIOS (Playwright Connection)
// ============================================================

console.log("\n========== REAL-WORLD SCENARIOS ==========\n");

console.log(`--- Scenario 1: How Playwright Uses DOM Knowledge ---`);
console.log(`
// Every Playwright action maps directly to a DOM concept:

// DOM: document.getElementById('username')
// Playwright equivalent:
page.locator('#username')
page.getByRole('textbox', { name: 'Username' })

// DOM: el.textContent = 'Hello'
// Playwright assertion:
await expect(page.locator('h1')).toHaveText('Hello')

// DOM: el.getAttribute('class').includes('active')
// Playwright assertion:
await expect(page.locator('.menu-item')).toHaveClass(/active/)

// DOM: el.style.display !== 'none'
// Playwright assertion:
await expect(page.locator('#error-msg')).toBeVisible()

// DOM: document.querySelector('.btn').click()
// Playwright:
await page.locator('.btn').click()

// DOM traversal: el.closest('.todo-item').querySelector('.delete')
// Playwright equivalent:
page.locator('.todo-item').filter({ hasText: 'Buy groceries' }).getByRole('button', { name: '✕' })

// Understanding DOM helps you:
// 1. Write more targeted selectors
// 2. Understand WHY elements are/aren't visible
// 3. Debug failed locator matches
// 4. Write better assertions (checking attributes, classes, text)
`);

console.log(`--- Scenario 2: DOM Security in Real Apps ---`);

// [NODE] — security demonstration
function buildListItemSafe(userText) {
  // Simulates what a safe DOM operation does
  const escaped = userText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  return `<li>${escaped}</li>`;
}

function buildListItemUnsafe(userText) {
  return `<li>${userText}</li>`; // DANGEROUS — XSS!
}

const maliciousInput = '<img src=x onerror="document.cookie=\'stolen\'">';
console.log("UNSAFE innerHTML:", buildListItemUnsafe(maliciousInput));
console.log("SAFE textContent:", buildListItemSafe(maliciousInput));

console.log(`
// Always use textContent for user input in DOM:
// ❌ DANGEROUS:
element.innerHTML = userInput;           // XSS!
element.insertAdjacentHTML('beforeend', userInput);  // XSS!

// ✅ SAFE:
element.textContent = userInput;        // auto-escapes HTML
const text = document.createTextNode(userInput);
element.appendChild(text);
`);

console.log(`--- Scenario 3: Performance Best Practices ---`);
console.log(`
// ❌ BAD — multiple reflows (DOM queried inside loop)
for (let i = 0; i < 1000; i++) {
  document.getElementById('list').appendChild(createItem(i));
  // Each appendChild triggers a reflow!
}

// ✅ GOOD — one reflow with DocumentFragment
const frag = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) frag.appendChild(createItem(i));
document.getElementById('list').appendChild(frag);  // ONE reflow!

// ❌ BAD — reading layout properties inside loop (forces layout thrash)
items.forEach(item => {
  const height = item.offsetHeight;  // forces reflow each time!
  item.style.height = (height * 2) + 'px';
});

// ✅ GOOD — batch reads, then batch writes
const heights = items.map(item => item.offsetHeight);  // all reads
items.forEach((item, i) => item.style.height = (heights[i] * 2) + 'px'); // all writes
`);

// ============================================================
// CODING CHALLENGES
// ============================================================

console.log("\n========== CODING CHALLENGES ==========\n");

// [NODE] — Logic-only challenges (DOM-independent)

// ─── Challenge 1: Virtual DOM operations ───
console.log("--- Challenge 1: Virtual DOM Operations ---");

class VirtualElement {
  constructor(tag, attrs = {}, text = "") {
    this.tag = tag;
    this.attrs = { ...attrs };
    this.children = [];
    this.text = text;
    this.classList = new Set(attrs.class ? attrs.class.split(" ") : []);
    this.style = {};
    this.dataset = {};
  }

  setAttribute(name, value) { this.attrs[name] = value; return this; }
  getAttribute(name) { return this.attrs[name] ?? null; }
  removeAttribute(name) { delete this.attrs[name]; return this; }
  hasAttribute(name) { return name in this.attrs; }

  appendChild(child) { this.children.push(child); return child; }
  prepend(child) { this.children.unshift(child); return this; }
  remove() { return this; } // simplified
  querySelector(selector) {
    return this.children.find(c => c.tag === selector.replace('#', '').replace('.', ''))
      || null;
  }
  querySelectorAll(selector) {
    return this.children.filter(c => c.tag === selector || c.classList.has(selector.replace('.', '')));
  }

  toHTML(indent = 0) {
    const pad = "  ".repeat(indent);
    const attrStr = Object.entries(this.attrs).map(([k, v]) => ` ${k}="${v}"`).join("");
    if (!this.children.length) {
      return `${pad}<${this.tag}${attrStr}>${this.text}</${this.tag}>`;
    }
    const childHTML = this.children.map(c => c.toHTML(indent + 1)).join("\n");
    return `${pad}<${this.tag}${attrStr}>\n${childHTML}\n${pad}</${this.tag}>`;
  }
}

// Build a virtual DOM structure
const vDocument = new VirtualElement("div", { id: "app" });
const header = new VirtualElement("header", { class: "site-header" });
const nav = new VirtualElement("nav", {});
["Home", "About", "Contact"].forEach(text => {
  const a = new VirtualElement("a", { href: `/${text.toLowerCase()}` }, text);
  nav.appendChild(a);
});
header.appendChild(nav);
vDocument.appendChild(header);

const main = new VirtualElement("main", { id: "content" });
const h1 = new VirtualElement("h1", {}, "Welcome to Virtual DOM");
main.appendChild(h1);
vDocument.appendChild(main);

console.log("Virtual DOM Structure:");
console.log(vDocument.toHTML());

// ─── Challenge 2: CSS Class Manager ───
console.log("\n--- Challenge 2: Class Manager Logic ---");

class ClassManager {
  constructor(initialClasses = "") {
    this.classes = new Set(initialClasses.split(" ").filter(Boolean));
  }
  add(...names) { names.forEach(n => this.classes.add(n)); return this; }
  remove(...names) { names.forEach(n => this.classes.delete(n)); return this; }
  toggle(name, force) {
    if (force === true) this.add(name);
    else if (force === false) this.remove(name);
    else this.classes.has(name) ? this.remove(name) : this.add(name);
    return this;
  }
  contains(name) { return this.classes.has(name); }
  replace(old, newName) {
    if (this.classes.has(old)) { this.remove(old); this.add(newName); }
    return this;
  }
  toString() { return [...this.classes].join(" "); }
  get length() { return this.classes.size; }
}

const cls = new ClassManager("btn primary large");
console.log("Initial:", cls.toString());           // "btn primary large"
cls.add("active").remove("large");
console.log("After add/remove:", cls.toString()); // "btn primary active"
cls.toggle("active");
console.log("After toggle:", cls.toString());      // "btn primary"
cls.toggle("disabled", true);
console.log("Force add:", cls.toString());         // "btn primary disabled"
cls.replace("primary", "secondary");
console.log("After replace:", cls.toString());     // "btn secondary disabled"
console.log("Contains 'btn':", cls.contains("btn")); // true

// ─── Challenge 3: DOM Query Simulator ───
console.log("\n--- Challenge 3: CSS Selector Logic ---");

// Simulate what querySelector does with simple selectors
function matchesSelector(element, selector) {
  if (selector.startsWith("#")) return element.id === selector.slice(1);
  if (selector.startsWith(".")) return (element.classList || []).includes(selector.slice(1));
  if (selector.startsWith("[")) {
    const [, attr, value] = selector.match(/\[(\w+)="?([^"\]]*)"?\]/) || [];
    return attr && element[attr] === value;
  }
  return element.tag === selector;
}

function querySelectorSimulation(tree, selector, all = false) {
  const results = [];
  function walk(node) {
    if (matchesSelector(node, selector)) {
      if (!all) return node;
      results.push(node);
    }
    for (const child of (node.children || [])) {
      const found = walk(child);
      if (!all && found) return found;
    }
    return null;
  }
  if (all) { walk(tree); return results; }
  return walk(tree);
}

const testTree = {
  tag: "div", id: "app", classList: ["container"],
  children: [
    { tag: "h1", id: "title", classList: ["heading"], children: [] },
    { tag: "ul", id: null, classList: ["list"], children: [
      { tag: "li", id: null, classList: ["item", "active"], children: [] },
      { tag: "li", id: null, classList: ["item"], children: [] },
      { tag: "li", id: null, classList: ["item"], children: [] }
    ]}
  ]
};

console.log("querySelector('#title'):", querySelectorSimulation(testTree, "#title")?.tag); // h1
console.log("querySelector('.heading'):", querySelectorSimulation(testTree, ".heading")?.id); // title
console.log("querySelectorAll('li'):", querySelectorSimulation(testTree, "li", true).length); // 3
console.log("querySelector('.active'):", querySelectorSimulation(testTree, ".active")?.classList); // ["item","active"]

// ─── Challenge 4: Data Attribute Handler ───
console.log("\n--- Challenge 4: dataset Simulation ---");

function createDataset(element) {
  // dataset converts data-* attributes to camelCase properties
  const dataset = {};
  const handler = {
    set(target, prop, value) {
      const attr = prop.replace(/([A-Z])/g, "-$1").toLowerCase();
      element.attrs[`data-${attr}`] = value;
      target[prop] = value;
      return true;
    },
    get(target, prop) {
      const attr = `data-${prop.replace(/([A-Z])/g, "-$1").toLowerCase()}`;
      return element.attrs[attr] || target[prop];
    }
  };
  return new Proxy(dataset, handler);
}

const el2 = new VirtualElement("div", { "data-user-id": "42", "data-role": "admin" });
const ds = createDataset(el2);
ds.userName = "Alice";     // sets data-user-name
ds.itemCount = "5";        // sets data-item-count
console.log("data-user-id:", el2.attrs["data-user-id"]);   // "42"
console.log("data-user-name:", el2.attrs["data-user-name"]); // "Alice"
console.log("data-item-count:", el2.attrs["data-item-count"]); // "5"

// ─── Challenge 5: insertAdjacentHTML Position Logger ───
console.log("\n--- Challenge 5: insertAdjacentHTML Positions ---");

function demonstrateInsertPositions() {
  const positions = {
    beforebegin: "Immediately BEFORE the element opening tag",
    afterbegin: "Just INSIDE element, BEFORE first child",
    beforeend: "Just INSIDE element, AFTER last child",
    afterend: "Immediately AFTER the element closing tag"
  };

  // Visual diagram
  console.log("insertAdjacentHTML position diagram:");
  console.log("<!-- beforebegin -->  ← 'beforebegin'");
  console.log("<div id='target'>");
  console.log("  <!-- afterbegin -->  ← 'afterbegin'");
  console.log("  [existing content]");
  console.log("  <!-- beforeend -->   ← 'beforeend'");
  console.log("</div>");
  console.log("<!-- afterend -->      ← 'afterend'");
  console.log();
  Object.entries(positions).forEach(([pos, desc]) => {
    console.log(`  '${pos}': ${desc}`);
  });
}
demonstrateInsertPositions();

// ============================================================
// TOP 20 INTERVIEW QUESTIONS
// ============================================================

console.log("\n========== TOP 20 INTERVIEW QUESTIONS ==========\n");

const domInterviewQA = [
  {
    q: "1. What is the DOM and how does JavaScript interact with it?",
    a: `The DOM (Document Object Model) is the browser's live, in-memory tree representation
       of an HTML document. Each HTML tag becomes an Element node; text becomes a Text node.
       JavaScript interacts via the 'document' object — selecting nodes with querySelector,
       modifying content/attributes/styles, creating/removing elements, and listening for events.
       Changes to the DOM are immediately reflected in the browser's display.`
  },
  {
    q: "2. What is the difference between querySelector and getElementById?",
    a: `getElementById: selects only by ID, returns single element or null. Slightly faster.
       querySelector: accepts any CSS selector (#id, .class, tag, [attr], pseudo-classes),
       returns first match or null. More flexible and the modern preferred approach.
       querySelectorAll: returns ALL matches as a static NodeList.`
  },
  {
    q: "3. What is the difference between innerHTML, innerText, and textContent?",
    a: `innerHTML: reads/writes full HTML markup. Writing parses HTML — XSS risk with user input.
       innerText: reads/writes visible text only (CSS-aware). Triggers layout reflow. Slower.
       textContent: reads/writes all text (including hidden). Does NOT parse HTML — safe for user input.
       Preferred: textContent for setting plain text (safe + fast); innerHTML only for trusted HTML.`
  },
  {
    q: "4. Why is innerHTML dangerous? How do you safely display user input?",
    a: `innerHTML parses the string as HTML. If user input contains <script> or event handler
       attributes (onerror, onclick), they execute — this is XSS (Cross-Site Scripting).
       Safe alternatives:
       1. element.textContent = userInput; (automatically escapes HTML)
       2. document.createTextNode(userInput) then appendChild()
       3. DOMPurify library for cases where HTML is needed from users.`
  },
  {
    q: "5. What is the difference between HTMLCollection and NodeList?",
    a: `HTMLCollection (from getElementsByClassName, getElementsByTagName):
         • LIVE — automatically updates when DOM changes
         • Array-like (has length, index access) but NOT a real array
         • No forEach, map, filter — must use Array.from() first
       NodeList (from querySelectorAll):
         • STATIC — snapshot at time of call; doesn't update
         • Has forEach built-in
         • Still needs Array.from() or [...list] for map/filter/reduce`
  },
  {
    q: "6. What is the difference between children and childNodes?",
    a: `children (HTMLCollection): returns ELEMENT children only — ignores text nodes,
       comment nodes, and whitespace between tags.
       childNodes (NodeList): returns ALL child nodes including text nodes (whitespace
       between tags creates #text nodes!).
       Always prefer 'children' and 'firstElementChild'/'nextElementSibling' for
       element traversal to avoid whitespace text node bugs.`
  },
  {
    q: "7. What is DocumentFragment and when would you use it?",
    a: `DocumentFragment is a lightweight, off-DOM container. You can build an entire
       tree of elements inside it without triggering any browser reflows.
       When you finally append the fragment to the DOM, only ONE reflow occurs.
       Use it when adding many elements in a loop — it prevents "layout thrashing"
       (multiple unnecessary reflows) and significantly improves performance.`
  },
  {
    q: "8. What is the difference between removeChild and remove()?",
    a: `parent.removeChild(child): requires a reference to the parent. Returns the removed element.
       Works in all browsers including IE.
       element.remove(): modern method — element removes itself. No parent reference needed.
       Doesn't work in IE. In modern code, always use el.remove() for simplicity.`
  },
  {
    q: "9. What is the difference between getAttribute('href') and .href?",
    a: `getAttribute('href') returns the LITERAL attribute value as written in HTML.
       element.href returns the ABSOLUTE URL (resolved by the browser).
       Example: <a href="/about"> 
       el.getAttribute('href') → '/about'
       el.href → 'https://example.com/about' (absolute)
       Also: el.getAttribute('class') vs el.className, el.getAttribute('src') vs el.src`
  },
  {
    q: "10. How does classList.toggle() work? What does the second argument do?",
    a: `classList.toggle('name') adds the class if absent, removes it if present.
       With force argument:
       classList.toggle('name', true) — ALWAYS adds the class (like add())
       classList.toggle('name', false) — ALWAYS removes the class (like remove())
       This is useful when you want to conditionally set a class based on a boolean.
       Example: el.classList.toggle('active', isLoggedIn);`
  },
  {
    q: "11. What is getComputedStyle and when do you use it?",
    a: `element.style.property only returns INLINE styles (set directly on the element).
       It returns empty string for styles applied via CSS stylesheets.
       window.getComputedStyle(element) returns the FINAL computed style — including
       all sources: stylesheets, inline styles, browser defaults.
       Returns a read-only CSSStyleDeclaration.
       Use it to: read current effective styles, check if an element is visible/hidden.`
  },
  {
    q: "12. What is event delegation and how does it relate to DOM traversal?",
    a: `Instead of attaching event listeners to each element individually, attach ONE
       listener to the parent. When events fire on children, they BUBBLE up to the parent.
       Use e.target (the clicked element) and e.target.closest(selector) to identify
       which child was clicked.
       Benefits: fewer listeners (performance), works for dynamically added elements.
       Example: ul.addEventListener('click', e => { const li = e.target.closest('li'); ... })`
  },
  {
    q: "13. What is el.closest() used for?",
    a: `el.closest(selector) traverses UP the DOM tree from the element (including itself)
       and returns the first ancestor that matches the CSS selector.
       Returns null if no match is found.
       Perfect for: event delegation (find which list item was clicked when button inside li),
       finding parent containers from deeply nested click handlers.
       Example: e.target.closest('.card') from inside button click`
  },
  {
    q: "14. What is the difference between append() and appendChild()?",
    a: `appendChild(node): accepts only a single Node; returns the appended child element.
     append(...nodesOrStrings): accepts multiple Nodes AND string arguments (auto-converts to text nodes).
     Returns undefined. Modern and more flexible.
     parent.append('Hello', spanElement, ' World') — appends text + element + text in one call.
     Use append() in modern code; appendChild() for broader compatibility.`
  },
  {
    q: "15. How do data-* attributes work? How do you access them via JavaScript?",
    a: `data-* attributes store custom data on HTML elements: <div data-user-id="42">
       Access via dataset API: element.dataset.userId → "42"
       (data-user-id → camelCase userId in dataset)
       Set: element.dataset.role = 'admin' → adds data-role="admin" attribute
       Get: element.getAttribute('data-user-id') — also works
       Useful for: passing IDs to event handlers, storing state in DOM (simple cases).`
  },
  {
    q: "16. What is the difference between parentNode and parentElement?",
    a: `parentNode: returns the parent node, which could be Element, Document, or DocumentFragment.
       parentElement: returns the parent ELEMENT (or null if parent is not an element).
       In practice they're the same for most elements.
       Exception: document.documentElement.parentNode → document
                  document.documentElement.parentElement → null (document is not an Element)
       Always prefer parentElement for element traversal.`
  },
  {
    q: "17. How do you efficiently update a large list in the DOM?",
    a: `1. Use DocumentFragment to batch all new elements, then insert once (one reflow).
       2. If replacing all items: set innerHTML once with joined HTML (for trusted content).
       3. Avoid reading layout properties (offsetHeight, getBoundingClientRect) inside write loops.
       4. For huge lists: use Virtual DOM (React pattern) or virtualized lists (only render visible items).
       5. Use requestAnimationFrame for smooth visual updates.`
  },
  {
    q: "18. What happens when you set element.innerHTML = '' ?",
    a: `All child elements are removed AND all event listeners attached to those children
       are LOST (memory leak risk if not handled). The elements themselves are garbage collected
       if no other references exist.
       Safer alternatives:
       while (parent.firstChild) parent.removeChild(parent.firstChild) — preserves closure refs
       Or store and remove listeners manually before clearing innerHTML.`
  },
  {
    q: "19. How do you check if an element exists in the DOM before manipulating it?",
    a: `const el = document.querySelector('#myId');
       if (el) { el.textContent = 'found'; }
       // or
       const el = document.querySelector('#myId');
       el?.classList.add('active'); // optional chaining — no error if null
       Also check: document.body.contains(el) → boolean (checks if in document)
       document.getElementById returns null if not found — always null-check!`
  },
  {
    q: "20. How does Playwright relate to DOM manipulation knowledge?",
    a: `Playwright automates a real browser — it directly interacts with the DOM.
       Understanding DOM helps you:
       1. Write better locators (querySelector syntax → Playwright CSS selectors)
       2. Understand why locators fail (element not in DOM yet, hidden by display:none)
       3. Write correct assertions (toHaveText, toHaveClass, toBeVisible — all DOM properties)
       4. Debug test failures by inspecting the DOM in DevTools
       5. Set up test data by manipulating DOM state before assertions
       6. Handle dynamic content (elements created/removed after user actions)`
  }
];

domInterviewQA.forEach(({ q, a }) => {
  console.log(`Q: ${q}`);
  console.log(`A: ${a}\n`);
});

// ============================================================
// ONE-WORD / SHORT ANSWER MASTER LIST
// ============================================================

console.log("========== ONE-WORD / SHORT ANSWER MASTER LIST ==========\n");

const domOneWord = [
  // DOM Basics
  ["DOM stands for?", "Document Object Model"],
  ["DOM is a what kind of representation?", "Tree (hierarchical)"],
  ["JavaScript entry point to DOM?", "document"],
  ["Browser global object?", "window"],
  ["nodeType for Element?", "1"],
  ["nodeType for Text node?", "3"],
  ["nodeType for Document?", "9"],
  // Selecting
  ["Return LIVE collection by class?", "getElementsByClassName()"],
  ["Return LIVE collection by tag?", "getElementsByTagName()"],
  ["Return FIRST match by CSS selector?", "querySelector()"],
  ["Return ALL matches as static NodeList?", "querySelectorAll()"],
  ["HTMLCollection is live or static?", "Live (auto-updates)"],
  ["NodeList from querySelectorAll is?", "Static (snapshot)"],
  ["Convert HTMLCollection to real Array?", "Array.from() or [...collection]"],
  // Modifying
  ["Safest for user input text in DOM?", "textContent"],
  ["innerHTML with user input risk?", "XSS (Cross-Site Scripting)"],
  ["Get final computed CSS (from stylesheets)?", "getComputedStyle()"],
  ["Add class without replacing others?", "classList.add()"],
  ["Toggle class (add if absent, remove if present)?", "classList.toggle()"],
  ["data-user-id accessed in JS as?", "element.dataset.userId"],
  ["element.style returns what type of styles?", "Inline styles only"],
  // Creating & Removing
  ["Create new element?", "document.createElement()"],
  ["Create text node?", "document.createTextNode()"],
  ["Insert at end of parent?", "appendChild() or append()"],
  ["Insert at beginning of parent?", "prepend()"],
  ["Modern self-removal method?", "element.remove()"],
  ["Classic removal (needs parent)?", "parent.removeChild(child)"],
  ["Batch DOM inserts (one reflow)?", "DocumentFragment"],
  ["Deep clone element with children?", "cloneNode(true)"],
  ["Shallow clone (no children)?", "cloneNode(false)"],
  // insertAdjacentHTML positions
  ["Position 'beforeend' inserts where?", "Inside element, after last child"],
  ["Position 'afterbegin' inserts where?", "Inside element, before first child"],
  // Traversal
  ["Element-only children (no text nodes)?", "el.children (HTMLCollection)"],
  ["All children including text nodes?", "el.childNodes (NodeList)"],
  ["First child ELEMENT (safe)?", "firstElementChild"],
  ["First child (may be text node)?", "firstChild"],
  ["Next ELEMENT sibling?", "nextElementSibling"],
  ["Walk up DOM to find ancestor?", "el.closest(selector)"],
  ["Check if element matches selector?", "el.matches(selector)"],
  ["parentElement vs parentNode difference?", "parentElement excludes non-element parents"],
  // Performance
  ["Reading layout property in write loop causes?", "Layout thrashing (reflow)"],
  ["innerHTML = '' loses what?", "All child event listeners"],
  // Playwright connection
  ["DOM element selected by Playwright via?", "Locators (CSS, role, text, etc.)"],
  ["Playwright assertion for visibility?", "toBeVisible()"],
  ["Playwright assertion for text content?", "toHaveText()"],
];

domOneWord.forEach(([q, a]) => console.log(`  Q: ${q}\n  A: ${a}\n`));

// ============================================================
// QUICK REVISION MCQs (25 Questions)
// ============================================================

console.log("========== QUICK REVISION MCQs ==========\n");

const domMCQs = [
  {
    q: "1. Which selector method returns a LIVE HTMLCollection?",
    opts: ["a) querySelectorAll", "b) querySelector", "c) getElementsByClassName", "d) getElementById"],
    ans: "c) getElementsByClassName — it returns a live HTMLCollection"
  },
  {
    q: "2. Which property is safest for displaying user-provided text?",
    opts: ["a) innerHTML", "b) innerText", "c) textContent", "d) insertAdjacentHTML"],
    ans: "c) textContent — it auto-escapes HTML characters, preventing XSS"
  },
  {
    q: "3. element.style.color returns what?",
    opts: ["a) All CSS sources", "b) Only inline style", "c) Computed value", "d) Stylesheet value"],
    ans: "b) Only inline style (set directly via JS or style attribute)"
  },
  {
    q: "4. classList.toggle('active') does what?",
    opts: ["a) Always adds", "b) Always removes", "c) Removes if present, adds if absent", "d) Checks if present"],
    ans: "c) Removes if present, adds if absent — that's the toggle behavior"
  },
  {
    q: "5. el.children returns?",
    opts: ["a) All nodes including text", "b) Element children only", "c) NodeList", "d) Array"],
    ans: "b) Element children only (HTMLCollection, no text/comment nodes)"
  },
  {
    q: "6. el.firstChild may return?",
    opts: ["a) Always an element", "b) Only text nodes", "c) Text node or element", "d) null always"],
    ans: "c) Text node OR element — whitespace between tags creates text nodes!"
  },
  {
    q: "7. DocumentFragment is used to?",
    opts: ["a) Create styles", "b) Batch DOM inserts (one reflow)", "c) Clone elements", "d) Store data"],
    ans: "b) Batch DOM inserts — reduces reflows for better performance"
  },
  {
    q: "8. el.remove() vs parent.removeChild(el)?",
    opts: ["a) Same", "b) remove() needs parent ref", "c) removeChild() needs parent ref", "d) Both same modern"],
    ans: "c) removeChild() needs a parent reference; remove() is self-contained (modern)"
  },
  {
    q: "9. el.getAttribute('href') vs el.href for <a href='/about'>?",
    opts: ["a) Same value", "b) getAttribute: '/about', href: absolute URL", "c) href: '/about', getAttribute: absolute", "d) Both absolute"],
    ans: "b) getAttribute returns literal '/about'; el.href returns absolute URL like 'https://example.com/about'"
  },
  {
    q: "10. el.closest('.card') does what?",
    opts: ["a) Searches all descendants", "b) Searches children", "c) Walks UP tree to find ancestor", "d) Checks only itself"],
    ans: "c) Walks UP the DOM tree to find nearest ancestor matching the selector"
  },
  {
    q: "11. innerHTML = '' clears children but also?",
    opts: ["a) Keeps event listeners", "b) Loses all attached event listeners", "c) Triggers reflow", "d) Saves to memory"],
    ans: "b) Loses all event listeners attached to child elements (potential memory leak)"
  },
  {
    q: "12. insertAdjacentHTML('beforeend', html) inserts?",
    opts: ["a) Before element", "b) After element", "c) After last child inside element", "d) Before first child"],
    ans: "c) Just inside the element, after the last child ('beforeend' position)"
  },
  {
    q: "13. cloneNode(true) vs cloneNode(false)?",
    opts: ["a) Same", "b) true=deep clone; false=shallow(no children)", "c) true=no children; false=deep", "d) true=with listeners"],
    ans: "b) true creates a deep clone including all children; false clones only the element"
  },
  {
    q: "14. NodeList from querySelectorAll has which method built-in?",
    opts: ["a) map", "b) filter", "c) forEach", "d) reduce"],
    ans: "c) forEach — NodeList has forEach but not map/filter/reduce (use Array.from() first)"
  },
  {
    q: "15. To get final computed CSS (including stylesheets), use?",
    opts: ["a) el.style.color", "b) el.cssText", "c) window.getComputedStyle(el)", "d) document.styleSheets"],
    ans: "c) window.getComputedStyle(el) returns the final computed style from all sources"
  },
  {
    q: "16. el.dataset.userId corresponds to which HTML attribute?",
    opts: ["a) data-userId", "b) data-user_id", "c) data-user-id", "d) userId"],
    ans: "c) data-user-id (camelCase in dataset → kebab-case in HTML attribute)"
  },
  {
    q: "17. Which insert method accepts multiple arguments AND strings?",
    opts: ["a) appendChild", "b) insertBefore", "c) append", "d) prepend"],
    ans: "c) append() accepts multiple nodes AND strings; appendChild accepts only one Node"
  },
  {
    q: "18. el.parentElement returns null when?",
    opts: ["a) Element has no children", "b) Element has no siblings", "c) Parent is not an Element (e.g., Document)", "d) Always has value"],
    ans: "c) When the parent is not an Element (e.g., at document root)"
  },
  {
    q: "19. What does el.matches('.active') return?",
    opts: ["a) The matching element", "b) A NodeList", "c) Boolean (true/false)", "d) null or element"],
    ans: "c) Boolean — true if el matches the selector, false otherwise"
  },
  {
    q: "20. Reading el.offsetHeight inside a write loop causes?",
    opts: ["a) Nothing bad", "b) XSS", "c) Layout thrashing (forced reflow)", "d) Memory leak"],
    ans: "c) Layout thrashing — forces browser to recalculate layout each iteration (expensive!)"
  },
  {
    q: "21. What does document.createDocumentFragment() create?",
    opts: ["a) A new HTML file", "b) Lightweight off-DOM container", "c) Virtual element", "d) Shadow DOM"],
    ans: "b) Lightweight, off-DOM container for batching DOM insertions efficiently"
  },
  {
    q: "22. el.childNodes vs el.children: which includes text nodes?",
    opts: ["a) children", "b) childNodes", "c) Both", "d) Neither"],
    ans: "b) childNodes includes ALL node types including text nodes; children has elements only"
  },
  {
    q: "23. Which is NOT a valid insertAdjacentHTML position?",
    opts: ["a) beforebegin", "b) afterend", "c) middleend", "d) afterbegin"],
    ans: "c) 'middleend' doesn't exist. Valid: beforebegin, afterbegin, beforeend, afterend"
  },
  {
    q: "24. el.classList.toggle('dark', isDark) with isDark=false does?",
    opts: ["a) Adds 'dark'", "b) Removes 'dark'", "c) Toggles 'dark'", "d) Error"],
    ans: "b) Removes 'dark' — second boolean arg forces the state (false = remove)"
  },
  {
    q: "25. In Playwright, DOM knowledge helps with?",
    opts: ["a) Nothing", "b) Writing better locators and assertions", "c) Network requests only", "d) Screenshots only"],
    ans: "b) Writing better locators (CSS selectors), assertions (DOM properties), debugging failures"
  }
];

domMCQs.forEach(({ q, opts, ans }) => {
  console.log(q);
  opts.forEach(o => console.log("  " + o));
  console.log("  ✓ Answer:", ans, "\n");
});

// ============================================================
// KEY TAKEAWAYS
// ============================================================

console.log("========== END OF DAY 9 ==========");
console.log("\nKEY TAKEAWAYS:");
console.log("  1.  DOM is a live tree — change it via JS to change what users see");
console.log("  2.  querySelector/querySelectorAll (CSS selectors) — modern preferred approach");
console.log("  3.  textContent for user input — innerHTML is XSS risk");
console.log("  4.  children (elements only) vs childNodes (all nodes including whitespace)");
console.log("  5.  firstElementChild/nextElementSibling — avoid text node bugs");
console.log("  6.  classList.add/remove/toggle vs className (which replaces ALL classes)");
console.log("  7.  element.style — inline only; getComputedStyle() — final from all sources");
console.log("  8.  DocumentFragment — batch inserts to reduce reflows");
console.log("  9.  element.remove() — modern self-removal; removeChild() needs parent");
console.log(" 10.  closest() — walk up tree; matches() — test against selector");
console.log(" 11.  getAttribute returns literal; el.href returns absolute URL");
console.log(" 12.  dataset.camelCase ↔ data-kebab-case HTML attribute");
console.log(" 13.  innerHTML = '' loses event listeners on children!");
console.log(" 14.  DOM knowledge directly powers Playwright automation skills");
console.log("\nNEXT: Day 10 — Events & Event Handling");
console.log("\nPRACTICE FILES TO CREATE:");
console.log("  1. Day09_DOM/todo-app.html       — Dynamic To-Do List");
console.log("  2. Day09_DOM/theme-toggle.html   — Dark/Light Theme Toggle");
console.log("  3. Day09_DOM/char-counter.html   — Character Counter with stats");
