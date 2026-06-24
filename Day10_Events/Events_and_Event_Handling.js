// ============================================================
// DAY 10 — EVENTS & EVENT HANDLING
// JavaScript + Playwright Training
// ============================================================
// HOW TO RUN:
//   node Day10_Events/Events_and_Event_Handling.js
//
// ANNOTATIONS:
//   [BROWSER ONLY] — code that needs a real DOM (open in HTML file)
//   [NODE]         — runnable directly with Node.js
//
// TOPICS COVERED:
//   1. What are Events?
//   2. addEventListener() & removeEventListener()
//   3. Common Events (Mouse, Keyboard, Form, Window)
//   4. Event Object (target, type, preventDefault, stopPropagation)
//   5. Event Bubbling & Event Capturing
//   6. Event Delegation
//   7. Custom Events
// ============================================================

"use strict";

// ════════════════════════════════════════════════════════════
// SECTION 1 — WHAT ARE EVENTS?
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  DEFINITION                                             │
  │  An "event" is a signal that something has happened.   │
  │  The browser fires events for user actions (click,     │
  │  keypress), browser actions (page loaded), network     │
  │  activity, timers, and more.                           │
  │                                                         │
  │  JavaScript programs are REACTIVE — they "react" to    │
  │  events rather than running line-by-line forever.       │
  │  This is called the EVENT-DRIVEN PROGRAMMING model.     │
  └─────────────────────────────────────────────────────────┘

  THREE WAYS TO HANDLE EVENTS:
  ─────────────────────────────
  1. HTML attribute (inline) — OLD, avoid it:
        <button onclick="doSomething()">Click</button>

  2. DOM property (.onclick) — can only assign ONE handler:
        button.onclick = function() { ... };
        button.onclick = anotherFn; // ← overwrites the first!

  3. addEventListener() — MODERN, preferred. Supports:
        • Multiple handlers for the same event
        • Options: capture, once, passive, signal
        • Can be removed with removeEventListener()

  EVENT FLOW (3 PHASES):
  ──────────────────────
        Phase 1 — CAPTURING (top → target)
        Phase 2 — TARGET     (the element itself)
        Phase 3 — BUBBLING   (target → top)

  We will study each phase in Section 5.

  EVENT CATEGORIES:
  ──────────────────
  • User Interface  — click, keydown, scroll, resize
  • Focus           — focus, blur, focusin, focusout
  • Mouse           — mousemove, mouseenter, mouseleave
  • Keyboard        — keydown, keyup, keypress (deprecated)
  • Form            — submit, change, input, reset
  • Clipboard       — copy, cut, paste
  • Drag/Drop       — dragstart, dragover, drop
  • Network         — online, offline
  • Custom          — fired manually with dispatchEvent()
*/

// [NODE] Simulating the event-driven concept
console.log("\n════════════════════════════════════════════════");
console.log("  DAY 10 — EVENTS & EVENT HANDLING (Node.js)   ");
console.log("════════════════════════════════════════════════");

// ── Node.js has its own EventEmitter (mirrors browser events) ──
const EventEmitter = require("events");

class ButtonEmulator extends EventEmitter {}
const btn = new ButtonEmulator();

// Register a listener (like addEventListener in browser)
btn.on("click", (data) => {
  console.log("✅ Section 1 — Button 'click' event fired! data:", data);
});

// Fire the event (like user clicking in browser)
btn.emit("click", { x: 150, y: 200 });

// ════════════════════════════════════════════════════════════
// SECTION 2 — addEventListener() & removeEventListener()
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  addEventListener(type, handler, options)                │
  │                                                         │
  │  type    — string: 'click', 'keydown', 'submit', etc.  │
  │  handler — function (or object with handleEvent method) │
  │  options — boolean OR object:                           │
  │    { capture: false, once: false, passive: false,       │
  │      signal: AbortSignal }                              │
  └─────────────────────────────────────────────────────────┘

  KEY RULES:
  • Same handler + same options = registered ONCE (no duplicate)
  • Different options (capture:true vs false) = SEPARATE listeners
  • Named function REQUIRED to remove with removeEventListener()
    — anonymous functions CANNOT be removed!

  OPTIONS EXPLAINED:
  ──────────────────
  capture  (bool) — run in capture phase instead of bubble phase
  once     (bool) — auto-remove after first invocation
  passive  (bool) — tells browser handler won't call preventDefault()
                    → enables scroll/touch performance optimisations
  signal   (AbortSignal) — removes listener when signal is aborted
                    → clean way to batch-remove multiple listeners
*/

// [BROWSER ONLY] — Full addEventListener demo
/*
  const btn = document.getElementById('myBtn');

  // ── Basic usage ──
  function handleClick(event) {
    console.log('clicked!', event.type);
  }
  btn.addEventListener('click', handleClick);           // bubble phase

  // ── once option — fires ONCE then auto-removes ──
  btn.addEventListener('click', () => {
    console.log('I fire only once!');
  }, { once: true });

  // ── capture option ──
  btn.addEventListener('click', handleClick, { capture: true });  // capture phase
  btn.addEventListener('click', handleClick, true);               // same thing

  // ── passive option (performance) ──
  document.addEventListener('scroll', onScroll, { passive: true });

  // ── AbortController / signal option ──
  const controller = new AbortController();
  btn.addEventListener('click', handleClick, { signal: controller.signal });
  btn.addEventListener('mouseover', handleHover, { signal: controller.signal });
  // Remove ALL listeners registered with this signal in one shot:
  controller.abort();

  // ── removeEventListener — MUST match type + handler + capture ──
  btn.removeEventListener('click', handleClick);        // removes bubble listener
  btn.removeEventListener('click', handleClick, true);  // removes capture listener

  // ── COMMON MISTAKE: anonymous function cannot be removed ──
  btn.addEventListener('click', function() { console.log('hi'); });
  btn.removeEventListener('click', function() { ... }); // ❌ Different reference!

  // ── Handler object pattern — rare but valid ──
  const handlerObj = {
    handleEvent(event) {
      console.log('Handler object:', event.type);
    }
  };
  btn.addEventListener('click', handlerObj);   // calls handlerObj.handleEvent(event)
*/

// [NODE] Demonstrate the "once" concept with EventEmitter
const emitter = new EventEmitter();
emitter.once("boot", () => console.log("✅ Section 2 — 'once' handler — fires only once!"));
emitter.emit("boot");
emitter.emit("boot"); // does NOT fire again

// [NODE] Demonstrate removeListener (Node.js equivalent of removeEventListener)
function greet(name) {
  console.log("Hello,", name);
}
emitter.on("greet", greet);
emitter.emit("greet", "Alice"); // fires
emitter.removeListener("greet", greet);
emitter.emit("greet", "Bob"); // silent — removed

// [NODE] AbortController demo (Node.js 15+)
{
  const ac = new AbortController();
  const ee = new EventEmitter();
  ee.on("ping", () => console.log("ping!"), { signal: ac.signal });
  ee.emit("ping"); // fires
  ac.abort();
  ee.emit("ping"); // silent after abort
}

// ════════════════════════════════════════════════════════════
// SECTION 3 — COMMON EVENTS
// ════════════════════════════════════════════════════════════
/*
  ╔══════════════════════════════════════════════════════════╗
  ║  A — MOUSE EVENTS                                       ║
  ╚══════════════════════════════════════════════════════════╝

  Event         Fires when...
  ──────────    ────────────────────────────────────────────
  click         Mouse button pressed AND released on element
  dblclick      Two quick clicks (time < dblclickTime OS setting)
  mousedown     Mouse button is pressed
  mouseup       Mouse button is released
  mousemove     Mouse moves over element (high frequency!)
  mouseover     Mouse enters element OR any of its children
  mouseout      Mouse leaves element OR any of its children
  mouseenter    Mouse enters element (does NOT bubble) ★
  mouseleave    Mouse leaves element  (does NOT bubble) ★
  contextmenu   Right-click (or context menu key)

  mouseenter vs mouseover:
  • mouseover BUBBLES — fires again when entering a child element
  • mouseenter does NOT bubble — fires only when entering the element itself
  → Use mouseenter/mouseleave for hover effects to avoid unwanted re-fires

  Mouse Event Properties (on the event object):
    event.clientX / clientY  — position relative to viewport
    event.pageX   / pageY    — position relative to full document
    event.offsetX / offsetY  — position relative to target element
    event.screenX / screenY  — position relative to screen
    event.button             — 0=left, 1=middle, 2=right
    event.buttons            — bitmask of pressed buttons
    event.altKey / ctrlKey / shiftKey / metaKey — modifier keys
    event.movementX / movementY — pixels moved since last mousemove

  ╔══════════════════════════════════════════════════════════╗
  ║  B — KEYBOARD EVENTS                                    ║
  ╚══════════════════════════════════════════════════════════╝

  Event         Fires when...
  ──────────    ────────────────────────────────────────────
  keydown       Key is pressed down (fires repeatedly if held)
  keyup         Key is released
  keypress      ⚠️ DEPRECATED — do not use. Use keydown instead.

  Keyboard Event Properties:
    event.key     — the KEY VALUE: 'a', 'Enter', 'ArrowUp', 'Shift', 'Escape'
    event.code    — the PHYSICAL KEY: 'KeyA', 'Enter', 'ArrowUp', 'ShiftLeft'
    event.keyCode — ⚠️ deprecated numeric code
    event.ctrlKey / altKey / shiftKey / metaKey — modifier state

  event.key vs event.code:
    event.key:  'a' (lowercase) OR 'A' (with Shift) — logical character
    event.code: 'KeyA' always — physical position on keyboard
    → Use event.key for text input handling
    → Use event.code for game controls (layout-independent)

  ╔══════════════════════════════════════════════════════════╗
  ║  C — FORM EVENTS                                        ║
  ╚══════════════════════════════════════════════════════════╝

  Event     Fires when...
  ──────    ────────────────────────────────────────────────
  submit    Form is submitted (button click OR Enter in field)
  reset     Form reset button clicked
  input     Value changes (on every keystroke/paste/delete)
  change    Value committed: input loses focus (or select changed)
  focus     Element receives focus (does NOT bubble)
  blur      Element loses focus (does NOT bubble)
  focusin   Element receives focus (DOES bubble)
  focusout  Element loses focus   (DOES bubble)

  input vs change:
    <input type="text">
      input  — fires on every character typed
      change — fires when user leaves the field (on blur)
    <input type="checkbox">
      input & change — both fire on toggle (no difference here)
    <select>
      change — fires when selected option changes

  ╔══════════════════════════════════════════════════════════╗
  ║  D — WINDOW / DOCUMENT EVENTS                           ║
  ╚══════════════════════════════════════════════════════════╝

  Event              Target    Fires when...
  ──────────────     ──────    ────────────────────────────
  DOMContentLoaded   document  HTML parsed, DOM ready (scripts/CSS may still load)
  load               window    ALL resources loaded (images, CSS, scripts)
  beforeunload       window    User is about to leave the page
  unload             window    Page is being unloaded (limited functionality)
  resize             window    Viewport resized
  scroll             window    Page or element scrolled
  online / offline   window    Network connectivity changed
  visibilitychange   document  Tab is hidden/shown

  DOMContentLoaded vs load:
  • DOMContentLoaded — DOM is ready. Use this for most init code.
  • load             — EVERYTHING (images, fonts, iframes) loaded. Use for image dimensions.

  ⚠️ scroll and mousemove fire MANY times per second.
     Always DEBOUNCE or THROTTLE handlers for these events!
*/

// [BROWSER ONLY] — All common event examples
/*
  // ── MOUSE ──
  document.getElementById('box').addEventListener('click', e => {
    console.log('click at', e.clientX, e.clientY, 'button:', e.button);
  });

  document.getElementById('box').addEventListener('mousemove', e => {
    console.log('move:', e.offsetX, e.offsetY);
  });

  document.getElementById('box').addEventListener('mouseenter', () => {
    console.log('entered — fires ONCE (no bubble)');
  });

  // Double-click to deselect all
  document.addEventListener('dblclick', () => window.getSelection().removeAllRanges());

  // ── KEYBOARD ──
  document.addEventListener('keydown', e => {
    console.log('key:', e.key, '  code:', e.code, '  ctrl:', e.ctrlKey);

    // Keyboard shortcut: Ctrl + S
    if (e.ctrlKey && e.key === 's') {
      e.preventDefault(); // prevent browser Save dialog
      console.log('Custom save triggered!');
    }
    // Arrow key navigation
    if (e.key === 'ArrowUp')    console.log('move up');
    if (e.key === 'ArrowDown')  console.log('move down');
    if (e.key === 'Escape')     console.log('cancel');
    if (e.key === 'Enter')      console.log('confirm');
  });

  // ── FORM ──
  const nameInput = document.getElementById('username');

  nameInput.addEventListener('input', e => {
    // fires on every keystroke
    console.log('current value:', e.target.value);
  });

  nameInput.addEventListener('change', e => {
    // fires only when user leaves the field
    console.log('committed value:', e.target.value);
  });

  nameInput.addEventListener('focus', () => {
    nameInput.classList.add('focused');
  });

  nameInput.addEventListener('blur', () => {
    nameInput.classList.remove('focused');
    // good place for validation
    if (nameInput.value.trim() === '') {
      console.log('Field is required!');
    }
  });

  document.getElementById('myForm').addEventListener('submit', e => {
    e.preventDefault(); // stop page reload
    const data = new FormData(e.target);
    console.log('username:', data.get('username'));
  });

  // ── WINDOW ──
  document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM ready — safe to query elements');
  });

  window.addEventListener('load', () => {
    console.log('All resources loaded');
  });

  window.addEventListener('resize', () => {
    console.log('viewport:', window.innerWidth, 'x', window.innerHeight);
  });

  window.addEventListener('scroll', () => {
    console.log('scrollY:', window.scrollY);
  });

  window.addEventListener('beforeunload', e => {
    e.preventDefault();
    e.returnValue = ''; // shows browser "Leave site?" dialog
  });
*/

// [NODE] Keyboard concept demo (no DOM)
console.log("\n── Section 3: Key properties on a simulated keyboard event ──");
const fakeKeyEvent = {
  type: "keydown",
  key: "s",
  code: "KeyS",
  ctrlKey: true,
  altKey: false,
  shiftKey: false,
  metaKey: false,
};

function handleKeyShortcut(e) {
  if (e.ctrlKey && e.key === "s") {
    console.log("✅ Ctrl+S detected → custom save action");
  }
}
handleKeyShortcut(fakeKeyEvent);

// ════════════════════════════════════════════════════════════
// SECTION 4 — EVENT OBJECT
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  When a browser fires an event, it creates an Event     │
  │  object and passes it as the FIRST argument to every    │
  │  registered handler.                                    │
  │                                                         │
  │  element.addEventListener('click', function(event) {   │
  │    // 'event' is the Event object                       │
  │  });                                                    │
  └─────────────────────────────────────────────────────────┘

  UNIVERSAL PROPERTIES (on every Event):
  ──────────────────────────────────────
  event.type            — 'click', 'keydown', 'submit', etc.
  event.target          — element that ORIGINALLY fired the event ★★★
  event.currentTarget   — element whose listener is currently running ★★★
  event.eventPhase      — 1=capture, 2=target, 3=bubble
  event.bubbles         — true if event bubbles
  event.cancelable      — true if preventDefault() has any effect
  event.defaultPrevented — true if preventDefault() was already called
  event.timeStamp       — DOMHighResTimeStamp when event was created
  event.isTrusted       — true if fired by browser (false if by script)

  event.target vs event.currentTarget:
  ─────────────────────────────────────
    <ul id="list">          ← addEventListener here
      <li>Item 1</li>       ← user clicks here
    </ul>

    event.target        = <li>   (where the click actually happened)
    event.currentTarget = <ul>   (where the listener is attached)

    Inside a handler:
      'this' === event.currentTarget   (when using function keyword, NOT arrow fn)

  METHODS:
  ─────────
  event.preventDefault()
    → Cancels the browser's DEFAULT behaviour for that event
    → Examples:
        submit event → prevents form from reloading the page
        click on <a> → prevents navigation
        keydown       → prevents character being typed in input
        contextmenu   → prevents right-click menu
    → Has NO effect on event propagation (bubbling still continues)

  event.stopPropagation()
    → Stops the event from propagating to parent/ancestor elements
    → The current element's OTHER listeners still run
    → Useful for: modal close on backdrop click, nested click handlers

  event.stopImmediatePropagation()
    → Stops propagation AND prevents other listeners on the SAME element
    → Stronger version of stopPropagation()

  IMPORTANT DIAGRAM:
  ──────────────────
  stopPropagation() vs stopImmediatePropagation():

    element has 3 click listeners: A, B, C
    A calls stopPropagation()         → B and C still run, but parent doesn't get event
    A calls stopImmediatePropagation() → B and C do NOT run, parent doesn't get event
*/

// [BROWSER ONLY] — Event object demo
/*
  document.querySelector('#myBtn').addEventListener('click', function(e) {
    console.log('type:',           e.type);
    console.log('target:',         e.target.id);         // element clicked
    console.log('currentTarget:',  e.currentTarget.id);  // element with listener
    console.log('eventPhase:',     e.eventPhase);        // 2 = AT_TARGET
    console.log('bubbles:',        e.bubbles);           // true for click
    console.log('isTrusted:',      e.isTrusted);         // true = real user click
    console.log('timeStamp:',      e.timeStamp.toFixed(2) + 'ms');
  });

  // ── preventDefault example ──
  document.querySelector('a#myLink').addEventListener('click', e => {
    e.preventDefault(); // page does NOT navigate
    console.log('Link click intercepted');
  });

  document.querySelector('#myForm').addEventListener('submit', e => {
    e.preventDefault(); // page does NOT reload
    validate(e.target);
  });

  // ── stopPropagation example ──
  document.body.addEventListener('click', () => console.log('BODY clicked'));

  document.querySelector('#modal').addEventListener('click', e => {
    e.stopPropagation(); // click inside modal does NOT close it
  });

  document.querySelector('#backdrop').addEventListener('click', () => {
    closeModal(); // only backdrop click closes it
  });
*/

// [NODE] Simulate event object pattern
console.log("\n── Section 4: Event object simulation ──");

function createEvent(type, target, bubbles = true) {
  return {
    type,
    target,
    currentTarget: null,
    bubbles,
    cancelable: true,
    defaultPrevented: false,
    isTrusted: false, // script-generated
    timeStamp: Date.now(),
    preventDefault() { this.defaultPrevented = true; },
    stopPropagation() { console.log("  ↳ propagation stopped"); },
    stopImmediatePropagation() { console.log("  ↳ immediate propagation stopped"); },
  };
}

const clickEvt = createEvent("click", { id: "myBtn" });
clickEvt.currentTarget = { id: "myBtn" };
console.log("✅ target:", clickEvt.target.id, "| type:", clickEvt.type);
clickEvt.preventDefault();
console.log("✅ defaultPrevented:", clickEvt.defaultPrevented);

// ════════════════════════════════════════════════════════════
// SECTION 5 — EVENT BUBBLING & EVENT CAPTURING
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  When an event fires, it travels through the DOM in     │
  │  THREE PHASES:                                          │
  │                                                         │
  │  1. CAPTURE PHASE  — window → document → body → target │
  │  2. TARGET PHASE   — the element itself                 │
  │  3. BUBBLE PHASE   — target → body → document → window │
  │                                                         │
  │  Most events bubble. A few do NOT:                     │
  │    focus, blur, load, unload, mouseenter, mouseleave   │
  └─────────────────────────────────────────────────────────┘

  HTML structure:
    <div id="grandparent">        Level 1
      <div id="parent">           Level 2
        <button id="btn">         Level 3 — USER CLICKS HERE

  addEventListener with capture: false (default) → BUBBLE phase
  addEventListener with capture: true             → CAPTURE phase

  BUBBLING (default — capture: false):
  ──────────────────────────────────────
    User clicks #btn
    Phase 1 capture: window ← document ← body ← grandparent ← parent ← btn
    Phase 2 target:  btn fires (listeners with capture:false AND capture:true)
    Phase 3 bubble:  btn → parent → grandparent → body → document → window
    Console output (all capture:false):
      "btn clicked"
      "parent clicked"
      "grandparent clicked"

  CAPTURING (capture: true):
  ──────────────────────────
    Same click. Capture listeners run TOP → DOWN before bubble.
    Console output (mixed):
      "grandparent [CAPTURE]"    ← capture listener on grandparent
      "parent [CAPTURE]"         ← capture listener on parent
      "btn [BUBBLE]"             ← bubble listener on btn (target phase)
      "parent [BUBBLE]"          ← bubble listener on parent
      "grandparent [BUBBLE]"     ← bubble listener on grandparent

  STOPPING PROPAGATION:
  ─────────────────────
    parent.addEventListener('click', e => {
      e.stopPropagation(); // grandparent NEVER fires
    });

  WHICH EVENTS BUBBLE vs DO NOT BUBBLE:
  ──────────────────────────────────────
  Bubbles    — click, dblclick, mousedown, mouseup, mousemove, mouseover,
               mouseout, keydown, keyup, input, change, submit, scroll
  No bubble  — focus, blur, load, unload, mouseenter, mouseleave,
               DOMContentLoaded, resize
  Workaround — use focusin/focusout instead of focus/blur (they DO bubble)

  WHY DOES BUBBLING EXIST?
  ─────────────────────────
  So you can attach ONE listener on a container and handle events
  from ALL children — this is EVENT DELEGATION (Section 6).

  REAL TRAP — stopPropagation() overuse:
  ────────────────────────────────────────
  Calling stopPropagation() everywhere breaks:
  • Analytics event tracking (e.g., Google Analytics loses click data)
  • Third-party libraries listening on document
  • A11y tools that rely on event bubbling
  → Prefer event.target checks in delegation instead!
*/

// [BROWSER ONLY] Bubbling & Capturing demo
/*
  const gp  = document.getElementById('grandparent');
  const par = document.getElementById('parent');
  const btn = document.getElementById('btn');

  // Bubble (default)
  gp.addEventListener('click',  e => console.log('grandparent [BUBBLE]'));
  par.addEventListener('click', e => console.log('parent [BUBBLE]'));
  btn.addEventListener('click', e => console.log('btn [BUBBLE]'));

  // Capture
  gp.addEventListener('click',  e => console.log('grandparent [CAPTURE]'), true);
  par.addEventListener('click', e => console.log('parent [CAPTURE]'),      true);

  // When btn is clicked, output order:
  // grandparent [CAPTURE] → parent [CAPTURE] → btn [BUBBLE] → parent [BUBBLE] → grandparent [BUBBLE]

  // Stop at parent bubble:
  par.addEventListener('click', e => e.stopPropagation());
  // Now grandparent NEVER fires
*/

// [NODE] Simulate bubbling with function call chain
console.log("\n── Section 5: Simulated event bubbling ──");

function simulateBubbling(targetEl, eventType) {
  // DOM tree: grandparent > parent > target
  const domTree = ["grandparent", "parent", targetEl];
  const bubblePath = [...domTree].reverse(); // target first, then ancestors

  // Capture phase (top → target)
  console.log("  [CAPTURE phase]");
  domTree.forEach(el => console.log(`    ${el} capture listener`));

  // Bubble phase (target → top)
  console.log("  [BUBBLE phase]");
  bubblePath.forEach(el => console.log(`    ${el} bubble listener`));
}

simulateBubbling("btn", "click");
// Output mirrors actual DOM event propagation order

// ════════════════════════════════════════════════════════════
// SECTION 6 — EVENT DELEGATION
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  EVENT DELEGATION = attach ONE listener on a PARENT     │
  │  and handle events from MANY children by checking       │
  │  event.target                                           │
  └─────────────────────────────────────────────────────────┘

  WHY USE IT?
  ─────────────
  ❌ Without delegation — 1 listener per item = MEMORY WASTE
    const items = document.querySelectorAll('.item');  // 500 items
    items.forEach(item => {
      item.addEventListener('click', handleClick);  // 500 listeners!
    });

  ✅ With delegation — 1 listener on parent = EFFICIENT
    document.querySelector('#list').addEventListener('click', e => {
      if (e.target.matches('.item')) {
        handleClick(e.target);
      }
    });

  BENEFITS:
  1. Performance — fewer listeners = less memory
  2. Dynamic elements — handles elements added AFTER page load
  3. Simpler code — one listener, not N listeners

  PATTERN:
  ─────────
  container.addEventListener('click', function(e) {
    // Check what was clicked using .matches() or .closest()
    if (e.target.matches('.delete-btn')) {
      const item = e.target.closest('.todo-item');
      item.remove();
    }
  });

  .closest() TRICK:
  ──────────────────
  // User clicks on <span> INSIDE a <button class="delete-btn">
  // e.target is the <span>, NOT the button!
  // Use .closest() to walk UP and find the button:

  container.addEventListener('click', e => {
    const btn = e.target.closest('.delete-btn');
    if (btn) {
      btn.closest('.todo-item').remove();
    }
  });

  DELEGATION WITH data-* ATTRIBUTES:
  ─────────────────────────────────────
  <ul id="menu">
    <li data-action="save">Save</li>
    <li data-action="delete">Delete</li>
    <li data-action="export">Export</li>
  </ul>

  document.getElementById('menu').addEventListener('click', e => {
    const action = e.target.dataset.action;
    if (action) actions[action]?.();
  });

  const actions = {
    save:   () => console.log('Saving...'),
    delete: () => console.log('Deleting...'),
    export: () => console.log('Exporting...'),
  };

  WHEN NOT TO USE DELEGATION:
  ─────────────────────────────
  • Events that don't bubble (focus, blur) — use focusin/focusout instead
  • When you need to stop propagation in children
  • Complex selectors that are expensive to match on every event
*/

// [NODE] Simulate event delegation logic
console.log("\n── Section 6: Event delegation simulation ──");

// Simulated click events coming from various children
const simulatedClicks = [
  { target: { className: "delete-btn", dataset: { id: "1" }, closest: (sel) => sel === ".todo-item" ? { id: "item-1", remove: () => console.log("Removed item-1") } : null }},
  { target: { className: "edit-btn",   dataset: { id: "2" }, closest: (sel) => sel === ".todo-item" ? { id: "item-2" } : null }},
  { target: { className: "delete-btn", dataset: { id: "3" }, closest: (sel) => sel === ".todo-item" ? { id: "item-3", remove: () => console.log("Removed item-3") } : null }},
];

// ONE handler handles ALL clicks (delegation pattern)
function delegatedHandler(e) {
  if (e.target.className === "delete-btn") {
    const item = e.target.closest(".todo-item");
    if (item && item.remove) item.remove();
  } else if (e.target.className === "edit-btn") {
    console.log("✏️  Edit mode for id:", e.target.dataset.id);
  }
}

simulatedClicks.forEach(e => delegatedHandler(e));

// ════════════════════════════════════════════════════════════
// SECTION 7 — CUSTOM EVENTS
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  You can CREATE your own events and FIRE them manually  │
  │  using the CustomEvent API                              │
  └─────────────────────────────────────────────────────────┘

  CREATING A CUSTOM EVENT:
  ─────────────────────────
  const event = new CustomEvent('user-login', {
    bubbles: true,         // ← should the event bubble?
    cancelable: true,      // ← can it be cancelled?
    detail: {              // ← custom data payload ★
      username: 'Alice',
      role: 'admin',
    }
  });

  DISPATCHING:
  ─────────────
  element.dispatchEvent(event);
  // or
  document.dispatchEvent(event);

  LISTENING:
  ───────────
  document.addEventListener('user-login', e => {
    console.log('User logged in:', e.detail.username);
  });

  NAMING CONVENTIONS:
  ────────────────────
  • Use lowercase-with-dashes: 'user-login', 'cart-updated', 'modal-opened'
  • Prefix with namespace to avoid conflicts: 'app:user-login'

  Event vs CustomEvent:
  ─────────────────────
  new Event('name', { bubbles, cancelable })
    → Basic event, no custom data

  new CustomEvent('name', { bubbles, cancelable, detail: {...} })
    → Custom event WITH data payload (detail)

  USE CASES:
  ─────────────
  1. Component communication — notify parent when something happens in child
  2. Plugin/library API  — expose events for users to hook into
  3. Decoupled architecture — event bus pattern
  4. Testing — simulate events in unit tests

  CUSTOM EVENT BUS PATTERN:
  ──────────────────────────
  const EventBus = {
    on(event, callback) {
      document.addEventListener(event, e => callback(e.detail));
    },
    emit(event, data) {
      document.dispatchEvent(new CustomEvent(event, { detail: data }));
    },
    off(event, callback) {
      document.removeEventListener(event, callback);
    }
  };

  // Usage:
  EventBus.on('product-added', data => console.log('Product:', data.name));
  EventBus.emit('product-added', { name: 'Laptop', price: 999 });
*/

// [BROWSER ONLY] Custom event demo
/*
  // Listen for custom event
  document.addEventListener('cart-updated', e => {
    console.log('Cart updated! Items:', e.detail.count, 'Total:', e.detail.total);
  });

  // Dispatch custom event from anywhere
  function addToCart(product) {
    // ... add to cart logic ...
    document.dispatchEvent(new CustomEvent('cart-updated', {
      bubbles: true,
      detail: {
        count: cartItems.length,
        total: cartTotal,
        lastAdded: product.name,
      }
    }));
  }
*/

// [NODE] Custom EventEmitter mimics CustomEvent pattern
console.log("\n── Section 7: Custom events (Node.js EventEmitter) ──");

class EventBus extends EventEmitter {
  emit(event, detail) {
    super.emit(event, { detail, timeStamp: Date.now(), type: event });
  }
  on(event, handler) {
    super.on(event, e => handler(e));
    return this; // chainable
  }
}

const bus = new EventBus();

bus.on("cart-updated", e => {
  console.log("✅ cart-updated detail:", e.detail);
});

bus.on("user-login", e => {
  console.log("✅ user-login:", e.detail.username, "at", e.timeStamp);
});

bus.emit("cart-updated", { count: 3, total: 149.99 });
bus.emit("user-login",   { username: "Alice", role: "admin" });

// ════════════════════════════════════════════════════════════
// SECTION 8 — DEBOUNCE & THROTTLE (Performance with Events)
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  HIGH-FREQUENCY EVENTS: scroll, resize, mousemove,      │
  │  input — can fire 100s of times per second.             │
  │  DEBOUNCE and THROTTLE limit how often a handler runs.  │
  └─────────────────────────────────────────────────────────┘

  DEBOUNCE — "wait until they STOP, then fire ONCE"
  ───────────────────────────────────────────────────
  Use case: search-as-you-type (wait until user stops typing)

  function debounce(fn, delay) {
    let timer;
    return function(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  searchInput.addEventListener('input', debounce(fetchSuggestions, 300));
  // fetches ONLY after 300ms of silence (no typing)

  THROTTLE — "fire AT MOST once per interval"
  ─────────────────────────────────────────────
  Use case: scroll position tracking, resize handler

  function throttle(fn, interval) {
    let lastTime = 0;
    return function(...args) {
      const now = Date.now();
      if (now - lastTime >= interval) {
        lastTime = now;
        fn.apply(this, args);
      }
    };
  }

  window.addEventListener('scroll', throttle(updateScrollBar, 100));
  // updates at most every 100ms, no matter how fast user scrolls

  DEBOUNCE vs THROTTLE:
  ──────────────────────
  Debounce → fires AFTER the burst ends (last event + delay)
  Throttle → fires DURING the burst (every N ms)
*/

// [NODE] Debounce & throttle implementations
console.log("\n── Section 8: Debounce & Throttle implementations ──");

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, interval) {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= interval) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
}

// Test debounce
const debouncedLog = debounce((val) => console.log("  Debounced:", val), 200);
["a", "ab", "abc", "abcd"].forEach((v, i) =>
  setTimeout(() => debouncedLog(v), i * 50) // rapid fire — only last fires
);

// Test throttle
const throttledLog = throttle((n) => console.log("  Throttled:", n), 150);
[0, 60, 120, 180, 240].forEach((ms, i) =>
  setTimeout(() => throttledLog(i), ms)
);

// ════════════════════════════════════════════════════════════
// SECTION 9 — PASSIVE EVENT LISTENERS & PERFORMANCE
// ════════════════════════════════════════════════════════════
/*
  ┌─────────────────────────────────────────────────────────┐
  │  PASSIVE LISTENERS: tell browser "I won't preventDefault"│
  │  → browser can scroll immediately without waiting for JS │
  │  → huge performance win for scroll & touch events        │
  └─────────────────────────────────────────────────────────┘

  // ❌ Slow (browser must wait for JS to run before scrolling)
  window.addEventListener('scroll', onScroll);

  // ✅ Fast (browser scrolls immediately, JS runs independently)
  window.addEventListener('scroll', onScroll, { passive: true });

  // ❌ Calling preventDefault() in a passive listener throws a warning
  window.addEventListener('touchstart', e => {
    e.preventDefault(); // ← Warning! ignored in passive mode
  }, { passive: true });

  MODERN DEFAULT: Chrome/Firefox mark touchstart, touchmove, wheel
  as passive by default at document level for better scroll performance.
*/

// ════════════════════════════════════════════════════════════
// REAL-WORLD SCENARIOS
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  REAL-WORLD SCENARIOS");
console.log("════════════════════════════════════════════════");

/*
  ╔══════════════════════════════════════════════════════════╗
  ║  SCENARIO 1 — Search-as-you-type with debounce          ║
  ╚══════════════════════════════════════════════════════════╝
  Problem: User types in search box. Without debounce, every
  keystroke triggers an API call → 20+ API calls for "hello world".
  Solution: Debounce the input handler by 400ms.

  [BROWSER ONLY]
  searchInput.addEventListener('input', debounce(async (e) => {
    const results = await fetchSearchResults(e.target.value);
    renderResults(results);
  }, 400));

  ╔══════════════════════════════════════════════════════════╗
  ║  SCENARIO 2 — Dynamic list with delegation              ║
  ╚══════════════════════════════════════════════════════════╝
  Problem: E-commerce cart has 0–100 items. Each has Edit, Delete,
  Qty buttons. Attaching individual listeners is wasteful AND
  breaks when items are dynamically added.
  Solution: One 'click' listener on the cart container.

  [BROWSER ONLY]
  cartContainer.addEventListener('click', e => {
    const btn  = e.target.closest('[data-action]');
    if (!btn) return;
    const id     = btn.closest('.cart-item').dataset.id;
    const action = btn.dataset.action;
    if (action === 'delete') removeItem(id);
    if (action === 'edit')   openEditor(id);
    if (action === 'inc')    changeQty(id, +1);
    if (action === 'dec')    changeQty(id, -1);
  });

  ╔══════════════════════════════════════════════════════════╗
  ║  SCENARIO 3 — Keyboard shortcut system                  ║
  ╚══════════════════════════════════════════════════════════╝
  [BROWSER ONLY]
  const shortcuts = {
    'ctrl+s':     () => saveDocument(),
    'ctrl+z':     () => undo(),
    'ctrl+y':     () => redo(),
    'ctrl+shift+z': () => redo(),
    'escape':     () => closeModal(),
    'ctrl+/':     () => toggleHelp(),
  };

  document.addEventListener('keydown', e => {
    const parts = [];
    if (e.ctrlKey)  parts.push('ctrl');
    if (e.altKey)   parts.push('alt');
    if (e.shiftKey) parts.push('shift');
    parts.push(e.key.toLowerCase());
    const combo = parts.join('+');
    shortcuts[combo]?.();
  });

  ╔══════════════════════════════════════════════════════════╗
  ║  SCENARIO 4 — Custom event for component communication  ║
  ╚══════════════════════════════════════════════════════════╝
  Problem: A Checkout component needs to know when CartComponent
  adds an item. Without custom events, you'd need direct coupling.
  Solution: CartComponent dispatches 'cart:item-added' custom event.

  [BROWSER ONLY]
  // In CartComponent
  addButton.addEventListener('click', () => {
    cart.push(product);
    document.dispatchEvent(new CustomEvent('cart:item-added', {
      detail: { product, cartSize: cart.length }
    }));
  });

  // In CheckoutComponent (no direct coupling!)
  document.addEventListener('cart:item-added', e => {
    updateSummary(e.detail);
  });

  ╔══════════════════════════════════════════════════════════╗
  ║  SCENARIO 5 — Playwright & Events                       ║
  ╚══════════════════════════════════════════════════════════╝
  Understanding JS events is critical for Playwright automation:

  // Playwright simulates real browser events:
  await page.click('#btn');          // fires mousedown, mouseup, click
  await page.dblclick('#item');      // fires two clicks + dblclick
  await page.hover('#menu');         // fires mousemove, mouseenter, mouseover
  await page.fill('#search', 'text'); // fires focus, input events
  await page.press('#search', 'Enter'); // fires keydown, keypress, keyup

  // Waiting for custom events:
  await page.evaluate(() => {
    return new Promise(resolve => {
      document.addEventListener('cart:item-added', e => resolve(e.detail), { once: true });
    });
  });

  // Testing that form prevents default:
  const [response] = await Promise.all([
    page.waitForNavigation({ timeout: 500 }).catch(() => null),
    page.click('#submit-btn'),
  ]);
  expect(response).toBeNull(); // no navigation = preventDefault worked
*/

// [NODE] Real-world scenario: event bus with typed events
console.log("\n── Real-world: Typed event bus pattern ──");

class AppEventBus extends EventEmitter {
  // type-safe emit with schema validation
  emit(event, payload) {
    if (process.env.NODE_ENV === "development") {
      console.log(`[EventBus] '${event}':`, JSON.stringify(payload));
    }
    super.emit(event, payload);
    super.emit("*", { event, payload }); // wildcard listener
  }
}

const appBus = new AppEventBus();

// Register listeners
appBus.on("cart:updated",    p => console.log("  Cart now has", p.count, "items"));
appBus.on("user:login",      p => console.log("  Welcome,", p.username));
appBus.on("*", ({ event })   => console.log("  [audit]", event)); // catch-all

// Emit events
appBus.emit("user:login",   { username: "Animesh", role: "admin" });
appBus.emit("cart:updated", { count: 5, total: 299.99 });

// ════════════════════════════════════════════════════════════
// CODING CHALLENGES
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  CODING CHALLENGES");
console.log("════════════════════════════════════════════════");

// ── CHALLENGE 1: Implement a simple EventEmitter from scratch ──
console.log("\n── Challenge 1: Custom EventEmitter from scratch ──");

class MyEventEmitter {
  constructor() {
    this._events = {}; // { eventName: [handler1, handler2, ...] }
  }

  on(event, handler) {
    if (!this._events[event]) this._events[event] = [];
    this._events[event].push(handler);
    return this; // chainable
  }

  off(event, handler) {
    if (!this._events[event]) return this;
    this._events[event] = this._events[event].filter(h => h !== handler);
    return this;
  }

  once(event, handler) {
    const wrapper = (...args) => {
      handler.apply(this, args);
      this.off(event, wrapper); // auto-remove after first call
    };
    wrapper._original = handler; // store reference for off()
    return this.on(event, wrapper);
  }

  emit(event, ...args) {
    const handlers = this._events[event] || [];
    handlers.slice().forEach(h => h.apply(this, args)); // .slice() prevents mutation issues
    return this;
  }

  listenerCount(event) {
    return (this._events[event] || []).length;
  }

  removeAllListeners(event) {
    if (event) delete this._events[event];
    else this._events = {};
    return this;
  }
}

// Test
const myBus = new MyEventEmitter();
const handler1 = (x) => console.log("  handler1:", x);
const handler2 = (x) => console.log("  handler2:", x);

myBus.on("data", handler1).on("data", handler2);
myBus.emit("data", "hello"); // both fire

myBus.off("data", handler1);
myBus.emit("data", "world"); // only handler2

myBus.once("ping", () => console.log("  ping: fires once"));
myBus.emit("ping"); // fires
myBus.emit("ping"); // silent

console.log("  listeners remaining:", myBus.listenerCount("data")); // 1

// ── CHALLENGE 2: Debounce with immediate option ──
console.log("\n── Challenge 2: Debounce with 'leading edge' option ──");

function debounceAdvanced(fn, delay, { leading = false } = {}) {
  let timer;
  let called = false;
  return function (...args) {
    if (leading && !called) {
      called = true;
      fn.apply(this, args); // fire immediately on first call
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      called = false;
      if (!leading) fn.apply(this, args); // fire after delay (trailing)
    }, delay);
  };
}

// Test trailing (default)
const trailing = debounceAdvanced((v) => console.log("  trailing:", v), 100);
trailing("a"); trailing("b"); trailing("c"); // only "c" fires after 100ms

// Test leading
const leading = debounceAdvanced((v) => console.log("  leading:", v), 100, { leading: true });
leading("x"); // fires immediately
leading("y"); // debounced

// ── CHALLENGE 3: Once function utility (no EventEmitter) ──
console.log("\n── Challenge 3: once() utility function ──");

function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result; // always returns the first result
  };
}

const initApp = once(() => {
  console.log("  App initialized!");
  return "initialized";
});

console.log(" ", initApp()); // "App initialized!" + "initialized"
console.log(" ", initApp()); // silent + "initialized" (cached)
console.log(" ", initApp()); // silent + "initialized"

// ── CHALLENGE 4: Event delegation router ──
console.log("\n── Challenge 4: Event delegation action router ──");

function createActionRouter(actions) {
  return function delegatedHandler(event) {
    // Walk UP from target to find data-action
    let el = event.target;
    while (el && el !== event.currentTarget) {
      const action = el.dataset?.action;
      if (action && actions[action]) {
        actions[action](el, event);
        return;
      }
      el = el.parentElement;
    }
  };
}

// Simulate
const router = createActionRouter({
  save:   (el) => console.log("  Action: save, id:", el.dataset?.id),
  delete: (el) => console.log("  Action: delete, id:", el.dataset?.id),
  edit:   (el) => console.log("  Action: edit, id:", el.dataset?.id),
});

// Test with fake events
const fakeEvents = [
  { target: { dataset: { action: "save", id: "42" }, parentElement: null }, currentTarget: null },
  { target: { dataset: { action: "delete", id: "7" }, parentElement: null }, currentTarget: null },
  { target: { dataset: { action: "edit",   id: "15" }, parentElement: null }, currentTarget: null },
];

fakeEvents.forEach(e => router(e));

// ── CHALLENGE 5: Throttle with trailing call ──
console.log("\n── Challenge 5: Throttle with trailing call ──");

function throttleWithTrailing(fn, interval) {
  let lastTime = 0;
  let trailingTimer;
  return function (...args) {
    const now = Date.now();
    const remaining = interval - (now - lastTime);
    if (remaining <= 0) {
      clearTimeout(trailingTimer);
      lastTime = now;
      fn.apply(this, args);
    } else {
      clearTimeout(trailingTimer);
      trailingTimer = setTimeout(() => {
        lastTime = Date.now();
        fn.apply(this, args); // trailing edge: runs once after burst ends
      }, remaining);
    }
  };
}

const tv = throttleWithTrailing((n) => console.log("  throttle+trailing:", n), 200);
[0, 50, 100, 150, 300, 350].forEach((ms, i) => setTimeout(() => tv(i), ms));

// ── CHALLENGE 6: Custom event bus with wildcard & namespaces ──
console.log("\n── Challenge 6: Event bus with namespaces ──");

class NamespacedEventBus {
  constructor() { this._handlers = {}; }

  on(event, handler) {
    (this._handlers[event] = this._handlers[event] || []).push(handler);
    return this;
  }

  off(event, handler) {
    if (this._handlers[event])
      this._handlers[event] = this._handlers[event].filter(h => h !== handler);
    return this;
  }

  emit(event, data) {
    // Exact match
    (this._handlers[event] || []).forEach(h => h(data));

    // Namespace wildcard: 'cart:*' matches 'cart:add', 'cart:remove'
    const ns = event.split(":")[0] + ":*";
    if (this._handlers[ns])
      this._handlers[ns].forEach(h => h({ event, data }));

    // Global wildcard '*'
    (this._handlers["*"] || []).forEach(h => h({ event, data }));
  }
}

const nsBus = new NamespacedEventBus();
nsBus.on("cart:add",    d => console.log("  cart:add →", d.item));
nsBus.on("cart:*",      d => console.log("  cart:* wildcard →", d.event));
nsBus.on("*",           d => console.log("  global * →", d.event));

nsBus.emit("cart:add", { item: "Laptop" });

// ════════════════════════════════════════════════════════════
// TOP 20 INTERVIEW QUESTIONS
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  TOP 20 INTERVIEW QUESTIONS");
console.log("════════════════════════════════════════════════");

const interviewQA = [
  {
    q: "1. What is event bubbling?",
    a: `After an event fires on a target element, it propagates (bubbles) UP through all
   ancestor elements in the DOM — child → parent → grandparent → body → document → window.
   Example: click on a <button> inside a <div> — the div's click handler also fires.
   stopPropagation() halts this travel.`,
  },
  {
    q: "2. What is event capturing (trickling)?",
    a: `The FIRST phase of event propagation. The event travels from the root (window) DOWN
   to the target element before the bubbling phase begins. Handlers added with 
   addEventListener(type, fn, { capture: true }) or addEventListener(type, fn, true)
   run during this phase. Most developers use bubbling (default).`,
  },
  {
    q: "3. What is the difference between event.target and event.currentTarget?",
    a: `event.target       — the element that ORIGINALLY triggered the event (where it started).
   event.currentTarget — the element whose event LISTENER is currently executing.
   They are the same when the element that fired the event also has the listener.
   They differ when using event delegation (listener on parent, event from child).`,
  },
  {
    q: "4. What is event delegation and why use it?",
    a: `Attaching ONE event listener on a parent to handle events from ALL children 
   using event.target or event.target.closest(). Benefits:
   • Performance: fewer DOM listeners = less memory
   • Handles dynamically added elements automatically
   • Simpler code when many children need same behaviour
   Pattern: parent.addEventListener('click', e => { if (e.target.matches('.btn')) {...} })`,
  },
  {
    q: "5. What does preventDefault() do? Give examples.",
    a: `Cancels the browser's DEFAULT behaviour for an event, WITHOUT stopping propagation.
   Examples:
   • form submit → prevents page reload
   • anchor click → prevents navigation
   • keydown in input → prevents character being typed
   • contextmenu → prevents right-click menu
   Check event.cancelable before calling it; has no effect on non-cancelable events.`,
  },
  {
    q: "6. Difference between stopPropagation() and stopImmediatePropagation()?",
    a: `stopPropagation()          — stops event from propagating to parent elements.
                                   Other listeners on the SAME element still run.
   stopImmediatePropagation() — stops propagation AND prevents other listeners
                                   on the SAME element from running.
   Both are stronger than preventDefault() in terms of stopping event flow.`,
  },
  {
    q: "7. Which events do NOT bubble?",
    a: `focus, blur, load, unload, mouseenter, mouseleave, DOMContentLoaded, resize.
   Workarounds:
   • Use focusin / focusout instead of focus / blur (they DO bubble)
   • Attach load listener directly to window
   • Use mouseover / mouseout instead of mouseenter / mouseleave (they bubble)`,
  },
  {
    q: "8. What is the difference between addEventListener and onclick?",
    a: `onclick property:
   • Can only hold ONE handler — assigning a new one overwrites the old
   • Cannot specify capture/once/passive options
   • Can be set in HTML: <button onclick="fn()">

   addEventListener:
   • Supports MULTIPLE handlers for same event
   • Supports options: capture, once, passive, signal
   • Can be removed with removeEventListener()
   → Always prefer addEventListener for real applications.`,
  },
  {
    q: "9. How do you remove an event listener?",
    a: `element.removeEventListener(type, handler, options)
   RULES:
   • The handler MUST be the same function reference (same object in memory)
   • Anonymous functions CANNOT be removed — store handler in a variable
   • options.capture must MATCH the value used in addEventListener
   Modern approach: Use AbortController signal — call controller.abort() to
   remove all listeners registered with that signal at once.`,
  },
  {
    q: "10. What is the 'once' option in addEventListener?",
    a: `{ once: true } automatically removes the listener after it fires ONCE.
   Equivalent to:
     function handler(e) {
       el.removeEventListener('click', handler);
       // ... handle event
     }
     el.addEventListener('click', handler);
   Use for: initialization code, one-time animations, tutorial tooltips.`,
  },
  {
    q: "11. What is a passive event listener?",
    a: `{ passive: true } tells the browser that the handler will NOT call preventDefault().
   This allows the browser to immediately scroll/handle touch without waiting for
   the JS handler to complete — significant performance improvement for scroll/touch.
   Chrome marks touchstart, touchmove, wheel as passive by default at document level.
   Calling preventDefault() inside a passive listener throws a console warning and is ignored.`,
  },
  {
    q: "12. What is the difference between keydown, keyup, and keypress?",
    a: `keydown  — fires when key is pressed. Fires repeatedly if held. Use this.
   keyup    — fires when key is released.
   keypress — DEPRECATED. Don't use. Didn't fire for non-printable keys (Shift, Escape, F1).
   Use event.key for logical value ('a', 'Enter', 'ArrowUp').
   Use event.code for physical position ('KeyA', 'Enter') — layout-independent.`,
  },
  {
    q: "13. What is the difference between 'input' and 'change' events on a text input?",
    a: `input  — fires on EVERY change: keystroke, paste, cut, autocomplete.
              The most responsive option for real-time validation/counters.
   change — fires only when the value is "committed": user leaves the field (blur),
              or presses Enter. Less frequent.
   For <select>, <checkbox>, <radio>: input and change fire at the same time.`,
  },
  {
    q: "14. How do you create and dispatch a custom event?",
    a: `const event = new CustomEvent('cart:updated', {
     bubbles: true,        // event bubbles up the DOM
     cancelable: true,
     detail: { count: 5 } // custom data payload
   });
   document.dispatchEvent(event); // or any element

   Listen:
   document.addEventListener('cart:updated', e => console.log(e.detail.count));`,
  },
  {
    q: "15. What is the difference between DOMContentLoaded and load?",
    a: `DOMContentLoaded — fires when HTML is fully parsed and DOM is ready.
                      CSS, images, fonts may STILL be loading.
                      → Use for most DOM initialisation code.
   load              — fires when EVERYTHING is loaded: DOM, CSS, images, fonts.
                      → Use when you need image dimensions or font metrics.
   Best practice: listen to DOMContentLoaded on 'document', load on 'window'.`,
  },
  {
    q: "16. What is debouncing? When do you use it with events?",
    a: `Debouncing delays a function call until N ms AFTER the last invocation.
   Pattern: clearTimeout + setTimeout in each call.
   Use when: search-as-you-type, window resize, form auto-save — you want the
   function to run ONCE after the user STOPS triggering the event.
   Leading edge debounce fires immediately on first call, then ignores burst.`,
  },
  {
    q: "17. What is throttling? When do you use it?",
    a: `Throttling ensures a function runs AT MOST once per N ms, regardless of
   how many times the event fires.
   Use when: scroll position tracking, mouse coordinate logging, rate-limiting —
   you want REGULAR updates during an event burst.
   Debounce = fires AFTER burst; Throttle = fires DURING burst.`,
  },
  {
    q: "18. How does Playwright interact with DOM events?",
    a: `Playwright's actions fire real browser-level events:
   page.click()  → mousedown + mouseup + click (with coordinates)
   page.fill()   → focus + input events on every character
   page.hover()  → mousemove + mouseenter + mouseover
   page.press()  → keydown + keyup
   page.dispatchEvent(selector, 'custom-event') → dispatchEvent in browser
   This means event listeners in the page code run exactly as in real user interaction.`,
  },
  {
    q: "19. What is 'this' inside an event handler?",
    a: `With function keyword: 'this' === event.currentTarget (the element with the listener).
     btn.addEventListener('click', function() { console.log(this); }); // → <button>
   
   With arrow function: 'this' is inherited from outer lexical scope (NOT the element).
     btn.addEventListener('click', () => { console.log(this); }); // → outer 'this'
   
   → Use event.currentTarget to get the element reliably regardless of function type.`,
  },
  {
    q: "20. What is the Event Loop's role in event handling?",
    a: `JavaScript is single-threaded. When an event fires:
   1. The callback is placed in the TASK QUEUE (macrotask queue)
   2. The Event Loop picks it up ONLY when the Call Stack is empty
   3. The callback runs to completion (no interruption)
   This means event handlers that take too long BLOCK the UI (jank).
   Use async/await, setTimeout(fn, 0), or Web Workers to avoid blocking.`,
  },
];

interviewQA.forEach(({ q, a }) => {
  console.log("\n  Q:", q);
  console.log("  A:", a);
});

// ════════════════════════════════════════════════════════════
// ONE-WORD / SHORT ANSWER MASTER LIST
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  ONE-WORD & SHORT ANSWER MASTER LIST");
console.log("════════════════════════════════════════════════");

const oneWordList = [
  // Events Basics
  ["What is the modern method to attach event handlers?",               "addEventListener"],
  ["How many handlers can .onclick hold?",                               "one"],
  ["How many handlers can addEventListener() hold?",                     "unlimited"],
  ["What parameter makes a listener run only once?",                     "once"],
  ["What object is automatically passed to every event handler?",        "Event object"],
  ["What property holds the original element that fired the event?",     "target"],
  ["What property holds the element whose listener is running?",         "currentTarget"],
  ["What method cancels browser default behaviour?",                     "preventDefault"],
  ["What method stops an event from reaching parent elements?",          "stopPropagation"],
  ["What method stops all listeners on the same element?",               "stopImmediatePropagation"],

  // Phases
  ["What are the 3 phases of event propagation?",                        "capture, target, bubble"],
  ["What is event propagation from child to parent called?",             "bubbling"],
  ["What is event propagation from root to target called?",              "capturing"],
  ["What option in addEventListener enables capture phase?",             "capture: true  OR  true"],
  ["Which events do NOT bubble?",                                        "focus, blur, load, mouseenter"],
  ["What does event.eventPhase value 2 mean?",                          "AT_TARGET"],

  // Common Events
  ["Which mouse event does NOT bubble?",                                 "mouseenter / mouseleave"],
  ["Which mouse event fires for both element AND children?",             "mouseover / mouseout"],
  ["Which keyboard event is deprecated?",                                "keypress"],
  ["What event.key value represents pressing Enter?",                    "'Enter'"],
  ["What property gives the physical key position, not the character?",  "event.code"],
  ["What form event fires on every keystroke?",                          "input"],
  ["What form event fires when user leaves the field?",                  "change"],
  ["What form event bubbles (unlike focus)?",                            "focusin"],
  ["What event fires when HTML is parsed but before images load?",       "DOMContentLoaded"],
  ["What event fires after ALL resources including images load?",        "load"],
  ["What event fires just before a user leaves the page?",               "beforeunload"],

  // Delegation & Performance
  ["What pattern uses one parent listener for many children?",           "event delegation"],
  ["What method walks up the DOM to find a matching ancestor?",          "closest()"],
  ["What technique delays fn call until events stop?",                   "debounce"],
  ["What technique limits fn call to once per interval?",                "throttle"],
  ["What option prevents default AND unlocks scroll performance?",       "passive: true"],

  // Custom Events
  ["What API creates a custom event with data?",                         "CustomEvent"],
  ["What property holds custom data on a CustomEvent?",                  "detail"],
  ["What method fires a custom event on an element?",                    "dispatchEvent"],
  ["What boolean on CustomEvent controls bubbling?",                     "bubbles"],
  ["What property tells if an event was fired by a real user?",          "isTrusted"],

  // Misc
  ["What class is the base for all DOM events?",                         "Event"],
  ["What is 'this' inside an arrow function event handler?",             "outer lexical scope (NOT element)"],
  ["What is 'this' inside a function-keyword event handler?",            "event.currentTarget (the element)"],
  ["What AbortController method removes multiple listeners at once?",    "abort()"],
  ["What does event.bubbles return for a 'focus' event?",                "false"],
  ["What does event.defaultPrevented return after preventDefault()?",    "true"],
  ["What is the Node.js equivalent of browser's EventTarget?",           "EventEmitter"],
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
    q: "Which event propagation direction does addEventListener() use by default?",
    o: ["A) Capturing", "B) Bubbling", "C) Target only", "D) Both simultaneously"],
    ans: "B",
    exp: "Default is bubbling (capture: false). To use capturing, pass { capture: true } or true.",
  },
  {
    n: 2,
    q: "What does event.target refer to?",
    o: ["A) Element with the listener", "B) Parent element", "C) Element that fired the event", "D) document"],
    ans: "C",
    exp: "event.target is the element where the event originally occurred. event.currentTarget is where the listener is.",
  },
  {
    n: 3,
    q: "You click a <span> inside a <button id='btn'>. What is event.target?",
    o: ["A) button", "B) span", "C) document", "D) window"],
    ans: "B",
    exp: "event.target is always the innermost element clicked. Use .closest('button') to get the button.",
  },
  {
    n: 4,
    q: "Which of these events does NOT bubble?",
    o: ["A) click", "B) keydown", "C) mouseenter", "D) submit"],
    ans: "C",
    exp: "mouseenter and mouseleave do not bubble. Use mouseover/mouseout if you need bubbling.",
  },
  {
    n: 5,
    q: "What does calling preventDefault() on a 'submit' event do?",
    o: ["A) Stops event bubbling", "B) Prevents page from reloading", "C) Removes the form", "D) Blocks all listeners"],
    ans: "B",
    exp: "preventDefault() cancels the browser's default action. For submit, that's the page reload/navigation.",
  },
  {
    n: 6,
    q: "Which is the correct way to add a listener that auto-removes after one call?",
    o: [
      "A) el.addEventListener('click', fn, { one: true })",
      "B) el.addEventListener('click', fn, { once: true })",
      "C) el.addOnceListener('click', fn)",
      "D) el.addEventListener('click', fn, 1)",
    ],
    ans: "B",
    exp: "{ once: true } is the correct option name. It auto-removes the listener after first invocation.",
  },
  {
    n: 7,
    q: "Why can't you removeEventListener() on an anonymous function?",
    o: [
      "A) It's a syntax error",
      "B) Each function declaration creates a new reference",
      "C) Anonymous functions are not stored",
      "D) removeEventListener() only works with capture listeners",
    ],
    ans: "B",
    exp: "removeEventListener requires the exact same function reference. Each function() {} creates a new object.",
  },
  {
    n: 8,
    q: "What is the order of propagation phases?",
    o: ["A) Target → Bubble → Capture", "B) Capture → Bubble → Target", "C) Capture → Target → Bubble", "D) Bubble → Target → Capture"],
    ans: "C",
    exp: "Correct order: 1) Capture (root→target), 2) Target, 3) Bubble (target→root).",
  },
  {
    n: 9,
    q: "Which event fires on every keystroke in an <input> field?",
    o: ["A) change", "B) keypress", "C) input", "D) type"],
    ans: "C",
    exp: "input fires on every change. change fires only when user commits the value (leaves field). keypress is deprecated.",
  },
  {
    n: 10,
    q: "What is the main advantage of event delegation?",
    o: [
      "A) Events fire faster",
      "B) Works for dynamically added elements without re-binding",
      "C) Prevents event bubbling",
      "D) Adds capture phase automatically",
    ],
    ans: "B",
    exp: "Because the listener is on the parent, new children automatically benefit without needing new listeners.",
  },
  {
    n: 11,
    q: "What does { passive: true } in addEventListener do?",
    o: [
      "A) Prevents default behaviour automatically",
      "B) Allows browser to skip waiting for JS before scrolling",
      "C) Makes the listener fire passively (after others)",
      "D) Captures events before active listeners",
    ],
    ans: "B",
    exp: "passive: true signals that preventDefault() won't be called, allowing the browser to scroll immediately.",
  },
  {
    n: 12,
    q: "What does stopImmediatePropagation() do that stopPropagation() does NOT?",
    o: [
      "A) Prevents default action",
      "B) Removes all listeners on the element",
      "C) Also prevents other listeners on the same element from running",
      "D) Cancels the event entirely",
    ],
    ans: "C",
    exp: "stopPropagation stops bubbling but other handlers on same element still run. stopImmediatePropagation also blocks those.",
  },
  {
    n: 13,
    q: "What is 'this' inside an arrow function event handler?",
    o: [
      "A) The element with the listener",
      "B) The event object",
      "C) The outer lexical scope's 'this'",
      "D) undefined",
    ],
    ans: "C",
    exp: "Arrow functions don't have their own 'this'. They inherit it from the surrounding scope. Use event.currentTarget to get the element.",
  },
  {
    n: 14,
    q: "Which property gives the physical key position (not the character)?",
    o: ["A) event.key", "B) event.keyCode", "C) event.charCode", "D) event.code"],
    ans: "D",
    exp: "event.code returns 'KeyA', 'Enter', etc. — physical position. event.key returns 'a', 'A', 'Enter' — logical value.",
  },
  {
    n: 15,
    q: "When does DOMContentLoaded fire?",
    o: [
      "A) When all images are loaded",
      "B) When HTML is parsed and DOM is ready (before images/CSS)",
      "C) When window.onload fires",
      "D) After the first paint",
    ],
    ans: "B",
    exp: "DOMContentLoaded fires when HTML parsing is done and DOM is ready, before external resources (images, CSS) finish loading.",
  },
  {
    n: 16,
    q: "What does event.isTrusted === false indicate?",
    o: [
      "A) Event listener was removed",
      "B) Event was programmatically created by JavaScript, not a real user action",
      "C) Event is not cancelable",
      "D) Event originated from an iframe",
    ],
    ans: "B",
    exp: "isTrusted is true for real user-generated events, false for events created/dispatched by scripts.",
  },
  {
    n: 17,
    q: "What is debouncing used for?",
    o: [
      "A) Limiting events to fire once per interval",
      "B) Delaying execution until event stops firing",
      "C) Capturing events before they bubble",
      "D) Preventing event delegation",
    ],
    ans: "B",
    exp: "Debounce waits until the event stops (e.g., user stops typing) then fires once. Throttle fires at regular intervals.",
  },
  {
    n: 18,
    q: "What is the 'detail' property on a CustomEvent?",
    o: [
      "A) The element that dispatched the event",
      "B) Custom data payload passed when creating the event",
      "C) Description of the event type",
      "D) Timestamp of event creation",
    ],
    ans: "B",
    exp: "detail holds any custom data: new CustomEvent('name', { detail: { user: 'Alice' } }). Access via e.detail.user.",
  },
  {
    n: 19,
    q: "Which event fires when a user is ABOUT TO leave the page?",
    o: ["A) unload", "B) pagehide", "C) beforeunload", "D) visibilitychange"],
    ans: "C",
    exp: "beforeunload allows you to show 'Leave site?' prompt. unload fires AFTER navigation starts (limited functionality).",
  },
  {
    n: 20,
    q: "Inside a 'click' listener on a parent div, a user clicks a child button. What is event.currentTarget?",
    o: ["A) button", "B) div (the parent)", "C) document.body", "D) null"],
    ans: "B",
    exp: "currentTarget is always the element that HAS the listener. target is where the click originated.",
  },
  {
    n: 21,
    q: "What method walks UP the DOM tree to find the nearest matching ancestor?",
    o: ["A) querySelector()", "B) parentNode", "C) closest()", "D) matches()"],
    ans: "C",
    exp: "el.closest(selector) checks the element itself then walks up ancestors, returning the first match or null.",
  },
  {
    n: 22,
    q: "What focusin vs focus?",
    o: [
      "A) focusin fires before focus",
      "B) focusin bubbles, focus does not",
      "C) focus bubbles, focusin does not",
      "D) They are identical",
    ],
    ans: "B",
    exp: "focus does NOT bubble, making event delegation impossible. focusin does bubble — use it for delegation.",
  },
  {
    n: 23,
    q: "What is the correct way to prevent a right-click context menu?",
    o: [
      "A) document.addEventListener('rightclick', e => e.preventDefault())",
      "B) document.addEventListener('contextmenu', e => e.preventDefault())",
      "C) document.addEventListener('mousedown', e => e.button === 2 && e.preventDefault())",
      "D) window.oncontextmenu = false",
    ],
    ans: "B",
    exp: "The event name is 'contextmenu'. Calling preventDefault() on it suppresses the browser context menu.",
  },
  {
    n: 24,
    q: "How can you batch-remove multiple event listeners at once?",
    o: [
      "A) element.removeAllListeners()",
      "B) element.clearEvents()",
      "C) Use AbortController — call controller.abort()",
      "D) element.replaceWith(element.cloneNode(true))",
    ],
    ans: "C",
    exp: "Pass the same AbortSignal to multiple listeners. controller.abort() removes all of them at once.",
  },
  {
    n: 25,
    q: "What happens if you call event.stopPropagation() in a Google Analytics click handler?",
    o: [
      "A) Nothing — GA doesn't use bubbling",
      "B) GA stops tracking all events",
      "C) GA on document level won't receive the event for that click",
      "D) The page navigates backward",
    ],
    ans: "C",
    exp: "stopPropagation() prevents the event from reaching analytics listeners attached to document/window, breaking tracking.",
  },
];

mcqs.forEach(({ n, q, o, ans, exp }) => {
  console.log(`\n  MCQ ${n}: ${q}`);
  o.forEach(opt => console.log(`    ${opt}`));
  console.log(`  ✅ Answer: ${ans}  |  ${exp}`);
});

// ════════════════════════════════════════════════════════════
// PRACTICE EXERCISES (BROWSER — see companion HTML files)
// ════════════════════════════════════════════════════════════
console.log("\n════════════════════════════════════════════════");
console.log("  PRACTICE EXERCISES");
console.log("════════════════════════════════════════════════");

console.log(`
  EXERCISE 1 — Form Validation with Events
  ─────────────────────────────────────────
  Open: Day10_Events/form-validation.html
  Build a form with:
  ✔ Real-time validation on 'input' event (name, email, password, confirm)
  ✔ Submit prevention with error display
  ✔ Password strength indicator
  ✔ Focus/blur visual feedback with classList
  ✔ 'keydown' listener to submit with Enter
  DOM concepts used: addEventListener, preventDefault, classList,
                     textContent, querySelector, querySelectorAll

  EXERCISE 2 — Keyboard Shortcut Handler
  ───────────────────────────────────────
  Open: Day10_Events/keyboard-shortcuts.html
  Build a keyboard shortcut system:
  ✔ Ctrl+S  → save
  ✔ Ctrl+Z  → undo
  ✔ Ctrl+Y  → redo
  ✔ Ctrl+/  → toggle help
  ✔ Escape  → close modal
  ✔ Arrow keys → navigate list items
  ✔ Visual shortcut log display
  DOM concepts used: keydown event, event.key, event.ctrlKey,
                     event.shiftKey, preventDefault

  EXERCISE 3 — Drag & Drop Simulation
  ─────────────────────────────────────
  Open: Day10_Events/drag-drop.html
  Build drag-and-drop:
  ✔ HTML5 Drag API: dragstart, dragover, dragenter, dragleave, drop, dragend
  ✔ Mouse events fallback: mousedown, mousemove, mouseup
  ✔ Visual drag ghost and drop zone highlighting
  ✔ Move items between lists
  DOM concepts used: dataTransfer, dragstart, dragover, drop,
                     classList, closest, event delegation
`);

// ════════════════════════════════════════════════════════════
// KEY TAKEAWAYS
// ════════════════════════════════════════════════════════════
console.log("════════════════════════════════════════════════");
console.log("  KEY TAKEAWAYS — DAY 10");
console.log("════════════════════════════════════════════════");

console.log(`
  🔑 1. ALWAYS use addEventListener() — supports multiple handlers + options.
  🔑 2. event.target = where it happened; event.currentTarget = where listener is.
  🔑 3. preventDefault() cancels browser default. Doesn't stop propagation.
  🔑 4. stopPropagation() blocks parent listeners. Use sparingly.
  🔑 5. 80% of real apps use BUBBLING (default). Capture is rarely needed.
  🔑 6. EVENT DELEGATION = one listener on parent, check event.target.
         Uses .matches() or .closest() to identify clicked element.
         Critical for dynamic lists. Used everywhere in Playwright testing.
  🔑 7. Custom events (new CustomEvent + dispatchEvent) enable decoupled components.
  🔑 8. focus/blur don't bubble — use focusin/focusout for delegation.
  🔑 9. keypress is DEPRECATED — use keydown with event.key.
  🔑 10. DEBOUNCE scroll/input/resize handlers for performance.
  🔑 11. Use { passive: true } for scroll/touch listeners.
  🔑 12. Store named functions to remove listeners; anonymous functions can't be removed.
  🔑 13. AbortController is the modern way to remove multiple listeners at once.
  🔑 14. Arrow functions don't bind 'this' — use event.currentTarget instead.
  🔑 15. Playwright fires real browser events — understanding JS events = better automation.
`);

console.log("════════════════════════════════════════════════");
console.log("  Day 10 complete! Open the 3 HTML files in a");
console.log("  browser for full interactive practice.");
console.log("════════════════════════════════════════════════\n");
