// ============================================================
// DAY 16 - Modules, Closures & Design Patterns
// ============================================================
// Run: node Modules_Closures_and_Design_Patterns.js
// ============================================================

// ============================================================
// TOPIC 1: CommonJS Modules (require / module.exports) - Node.js
// ============================================================
// CommonJS is the default module system in Node.js.
// Each file is its own module with its own scope.
//
// SYNTAX (in a real multi-file setup):
//
//  --- math.js (module file) ---
//  function add(a, b) { return a + b; }
//  function subtract(a, b) { return a - b; }
//  const PI = 3.14159;
//
//  // Export a single value
//  module.exports = { add, subtract, PI };
//
//  // OR export one thing as default
//  module.exports = add;
//
//  --- app.js (consumer) ---
//  const math = require('./math');        // import whole object
//  const { add, PI } = require('./math'); // destructured import
//  const add = require('./math');         // if default export
//
//  console.log(math.add(2, 3));   // 5
//  console.log(add(2, 3));        // 5
//  console.log(PI);               // 3.14159
//
// KEY FACTS:
//  - require() is synchronous
//  - Modules are cached after first load (singleton behavior)
//  - __dirname  = absolute path to current file's directory
//  - __filename = absolute path to current file
//  - exports is a shorthand alias for module.exports

console.log("--- CommonJS module globals ---");
console.log("__dirname :", __dirname);
console.log("__filename:", __filename);

// Simulating a CommonJS module inline (same file, educational demo)
const mathModule = (() => {
  function add(a, b)      { return a + b; }
  function subtract(a, b) { return a - b; }
  function multiply(a, b) { return a * b; }
  function divide(a, b)   {
    if (b === 0) throw new Error("Division by zero");
    return a / b;
  }
  const PI = 3.14159265358979;

  return { add, subtract, multiply, divide, PI }; // module.exports equivalent
})();

console.log(mathModule.add(10, 5));      // 15
console.log(mathModule.multiply(4, 3));  // 12
console.log(mathModule.PI);              // 3.14159265358979

// ============================================================
// TOPIC 2: ES Modules (import / export)
// ============================================================
// ES Modules (ESM) is the modern standard (ES6+).
// Used natively in browsers and in Node.js with "type": "module"
// in package.json, or by using .mjs file extension.
//
// NAMED EXPORTS - export multiple things by name:
//
//  --- utils.js ---
//  export function greet(name)   { return `Hello, ${name}!`; }
//  export function farewell(name){ return `Goodbye, ${name}!`; }
//  export const VERSION = "1.0.0";
//
//  --- app.js ---
//  import { greet, farewell, VERSION } from './utils.js';
//  import { greet as sayHi } from './utils.js'; // rename on import
//  import * as utils from './utils.js';          // import everything
//
//  console.log(greet("Alice"));      // Hello, Alice!
//  console.log(utils.VERSION);       // 1.0.0
//
// DEFAULT EXPORTS - one default per file:
//
//  --- logger.js ---
//  export default class Logger {
//    log(msg)  { console.log(`[LOG] ${msg}`); }
//    error(msg){ console.error(`[ERR] ${msg}`); }
//  }
//
//  --- app.js ---
//  import Logger from './logger.js';   // any name for default
//  const logger = new Logger();
//  logger.log("App started");
//
// RE-EXPORTING (barrel exports):
//
//  --- index.js ---
//  export { greet, farewell } from './utils.js';
//  export { default as Logger }  from './logger.js';
//
//  --- app.js ---
//  import { greet, Logger } from './index.js'; // one import point
//
// CJS vs ESM comparison:
//  CommonJS (CJS)                    | ES Modules (ESM)
//  ----------------------------------|----------------------------------
//  require() / module.exports        | import / export
//  Synchronous loading               | Asynchronous (static analysis)
//  Dynamic (can require() anywhere)  | Static (top-level only*)
//  Works in Node.js by default       | Needs "type":"module" or .mjs
//  No tree-shaking support           | Tree-shakeable (bundlers)
//  *dynamic: import() is async ESM

// ============================================================
// TOPIC 3: Module Pattern using IIFE
// ============================================================
// Before ES6 modules, developers used IIFEs to create modules:
// encapsulated scope with a public API.

console.log("\n--- Module Pattern (IIFE) ---");

const ShoppingCart = (() => {
  // Private state - not accessible from outside
  let items  = [];
  let discount = 0;

  // Private helper
  function calculateSubtotal() {
    return items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  // Public API - returned object
  return {
    addItem(name, price, qty = 1) {
      const existing = items.find(i => i.name === name);
      if (existing) {
        existing.qty += qty;
      } else {
        items.push({ name, price, qty });
      }
      console.log(`Added: ${qty}x ${name} @ $${price}`);
    },

    removeItem(name) {
      const before = items.length;
      items = items.filter(i => i.name !== name);
      if (items.length < before) console.log(`Removed: ${name}`);
    },

    setDiscount(pct) {
      discount = pct;
    },

    getTotal() {
      const subtotal = calculateSubtotal();
      return +(subtotal * (1 - discount)).toFixed(2);
    },

    getItems() {
      return [...items]; // return a copy - protect private state
    },

    summary() {
      const subtotal = calculateSubtotal();
      console.log("\nCart Summary:");
      items.forEach(i =>
        console.log(`  ${i.name.padEnd(12)} x${i.qty}  $${(i.price * i.qty).toFixed(2)}`)
      );
      console.log(`  ${"Subtotal".padEnd(16)} $${subtotal.toFixed(2)}`);
      if (discount > 0)
        console.log(`  ${"Discount".padEnd(16)} -${(discount * 100).toFixed(0)}%`);
      console.log(`  ${"Total".padEnd(16)} $${this.getTotal()}`);
    },
  };
})();

ShoppingCart.addItem("Laptop",  999, 1);
ShoppingCart.addItem("Mouse",    29, 2);
ShoppingCart.addItem("Keyboard", 79, 1);
ShoppingCart.setDiscount(0.10);
ShoppingCart.summary();
// items is not directly accessible:
console.log(typeof ShoppingCart.items);      // undefined (private)
console.log(ShoppingCart.getItems().length); // 3 (via public API)

// ============================================================
// TOPIC 4: Closures - Advanced Use Cases
// ============================================================
// A closure gives a function access to its outer scope even after
// the outer function has returned.

console.log("\n--- Closures - Advanced Use Cases ---");

// Use case 1: Private counter with multiple methods
function createCounter(initialValue = 0, step = 1) {
  let count = initialValue; // private

  return {
    increment() { count += step; return count; },
    decrement() { count -= step; return count; },
    reset()     { count = initialValue; return count; },
    get value() { return count; },
  };
}

const counter1 = createCounter(0, 1);
const counter2 = createCounter(10, 5);

console.log(counter1.increment()); // 1
console.log(counter1.increment()); // 2
console.log(counter2.increment()); // 15
console.log(counter1.value);       // 2 (independent of counter2)
console.log(counter2.value);       // 15

// Use case 2: Memoization with closure
function memoize(fn) {
  const cache = new Map(); // private cache via closure
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      console.log(`[cache hit] memoize(${key})`);
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

function expensiveFactorial(n) {
  if (n <= 1) return 1;
  return n * expensiveFactorial(n - 1);
}

const fastFactorial = memoize(expensiveFactorial);
console.log(fastFactorial(10)); // 3628800 (computed)
console.log(fastFactorial(10)); // 3628800 [cache hit]
console.log(fastFactorial(5));  // 120

// Use case 3: Debounce - limit how often a function fires
function debounce(fn, delay) {
  let timerId; // private via closure
  return function(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Use case 4: Throttle - ensure function fires at most once per interval
function throttle(fn, interval) {
  let lastCall = 0; // private via closure
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= interval) {
      lastCall = now;
      return fn.apply(this, args);
    }
  };
}

const log = (msg) => console.log(`[${new Date().toISOString().slice(11,19)}] ${msg}`);
const throttledLog = throttle(log, 500);
throttledLog("fired 1"); // fires
throttledLog("fired 2"); // suppressed (too soon)
throttledLog("fired 3"); // suppressed (too soon)

// Use case 5: Partial application via closure
function partial(fn, ...presetArgs) {
  return function(...laterArgs) { // closure over presetArgs
    return fn(...presetArgs, ...laterArgs);
  };
}

const multiply = (a, b, c) => a * b * c;
const double   = partial(multiply, 2, 1);
const triple   = partial(multiply, 3, 1);
console.log(double(7));  // 14
console.log(triple(7));  // 21

// Use case 6: Once - run a function only once
function once(fn) {
  let ran = false, result; // private state via closure
  return function(...args) {
    if (!ran) { ran = true; result = fn(...args); }
    return result;
  };
}

const connectDB = once(() => {
  console.log("DB connected!");
  return { status: "connected" };
});
connectDB(); // DB connected!
connectDB(); // (silent - already ran)
connectDB(); // (silent)

// ============================================================
// TOPIC 5: Design Patterns
// ============================================================

// ------------------------------------------------------------
// PATTERN 1: Singleton Pattern
// ------------------------------------------------------------
// Ensures a class/object has only ONE instance throughout the app.
// Useful for: config, loggers, connection pools, caches.

console.log("\n--- Singleton Pattern ---");

const DatabaseConnection = (() => {
  let instance; // private - holds the single instance

  function createInstance(host, port) {
    let connected = false;
    const queries = [];

    return {
      host,
      port,
      connect() {
        if (!connected) {
          connected = true;
          console.log(`Connected to ${host}:${port}`);
        } else {
          console.log("Already connected.");
        }
      },
      query(sql) {
        queries.push({ sql, timestamp: new Date().toISOString() });
        return `Result of: ${sql}`;
      },
      getQueryLog() { return [...queries]; },
      disconnect() { connected = false; console.log("Disconnected."); },
    };
  }

  return {
    getInstance(host = "localhost", port = 5432) {
      if (!instance) {
        instance = createInstance(host, port);
      }
      return instance; // always returns the SAME instance
    },
  };
})();

const db1 = DatabaseConnection.getInstance("db.example.com", 5432);
const db2 = DatabaseConnection.getInstance(); // ignores new params - same instance

db1.connect(); // Connected to db.example.com:5432
db2.connect(); // Already connected.

console.log(db1 === db2); // true - same object

db1.query("SELECT * FROM users");
console.log(db2.getQueryLog()); // db2 sees db1's queries - same instance

// ES6 Class Singleton
class AppConfig {
  static #instance = null;

  #settings;

  constructor() {
    if (AppConfig.#instance) {
      return AppConfig.#instance; // return existing instance
    }
    this.#settings = {
      theme:    "light",
      language: "en",
      debug:    false,
    };
    AppConfig.#instance = this;
  }

  get(key)        { return this.#settings[key]; }
  set(key, value) { this.#settings[key] = value; }
  getAll()        { return { ...this.#settings }; }

  static getInstance() {
    if (!AppConfig.#instance) new AppConfig();
    return AppConfig.#instance;
  }
}

const config1 = new AppConfig();
const config2 = new AppConfig();
config1.set("theme", "dark");

console.log(config2.get("theme")); // "dark" - same instance
console.log(config1 === config2);  // true

// ------------------------------------------------------------
// PATTERN 2: Factory Pattern
// ------------------------------------------------------------
// A function/class that creates objects without using 'new' directly.
// Useful for: creating multiple objects of different types,
//             hiding construction complexity.

console.log("\n--- Factory Pattern ---");

// Simple factory function
function createUser({ name, email, role = "viewer" }) {
  const id          = `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const createdAt   = new Date().toISOString();
  const permissions = {
    viewer:  ["read"],
    editor:  ["read", "write"],
    admin:   ["read", "write", "delete", "manage"],
  };

  return Object.freeze({
    id,
    name,
    email: email.toLowerCase().trim(),
    role,
    permissions: permissions[role] ?? permissions.viewer,
    createdAt,
    toString() {
      return `[${this.role.toUpperCase()}] ${this.name} <${this.email}>`;
    },
  });
}

const alice = createUser({ name: "Alice",   email: "alice@example.com", role: "admin"  });
const bob   = createUser({ name: "Bob",     email: "BOB@EXAMPLE.COM",   role: "editor" });
const carol = createUser({ name: "Carol",   email: "carol@example.com"                 });

console.log(alice.toString());       // [ADMIN] Alice <alice@example.com>
console.log(bob.permissions);        // ["read", "write"]
console.log(carol.role);             // "viewer"

// Abstract Factory - creates families of related objects
const UIFactory = {
  button(label, onClick) {
    return {
      type: "button",
      label,
      render() { return `<button onclick="${onClick}">${label}</button>`; },
    };
  },
  input(name, placeholder, type = "text") {
    return {
      type: "input",
      name,
      render() { return `<input type="${type}" name="${name}" placeholder="${placeholder}">`; },
    };
  },
  select(name, options) {
    const opts = options.map(o => `<option value="${o.value}">${o.label}</option>`).join("");
    return {
      type: "select",
      name,
      render() { return `<select name="${name}">${opts}</select>`; },
    };
  },
};

const loginForm = [
  UIFactory.input("email",    "Enter email",    "email"),
  UIFactory.input("password", "Enter password", "password"),
  UIFactory.button("Login", "handleLogin()"),
];

loginForm.forEach(el => console.log(el.render()));

// ------------------------------------------------------------
// PATTERN 3: Observer Pattern
// ------------------------------------------------------------
// Defines a one-to-many dependency between objects.
// When one object (Subject) changes state, all its dependents
// (Observers) are notified automatically.
// Also known as: Pub/Sub, Event Emitter pattern.

console.log("\n--- Observer Pattern ---");

class EventEmitter {
  #events = new Map();

  on(event, listener) {
    if (!this.#events.has(event)) {
      this.#events.set(event, new Set());
    }
    this.#events.get(event).add(listener);
    return this; // enable chaining
  }

  off(event, listener) {
    if (this.#events.has(event)) {
      this.#events.get(event).delete(listener);
    }
    return this;
  }

  once(event, listener) {
    const wrapper = (...args) => {
      listener(...args);
      this.off(event, wrapper);
    };
    return this.on(event, wrapper);
  }

  emit(event, ...args) {
    if (this.#events.has(event)) {
      this.#events.get(event).forEach(listener => listener(...args));
    }
    return this;
  }

  listenerCount(event) {
    return this.#events.get(event)?.size ?? 0;
  }

  removeAllListeners(event) {
    if (event) {
      this.#events.delete(event);
    } else {
      this.#events.clear();
    }
    return this;
  }
}

const emitter = new EventEmitter();

const onLogin  = (user) => console.log(`[AUTH]  User logged in: ${user.name}`);
const onLogin2 = (user) => console.log(`[AUDIT] Login recorded for: ${user.email}`);
const onError  = (err)  => console.error(`[ERROR] ${err.message}`);

emitter
  .on("login",  onLogin)
  .on("login",  onLogin2)
  .on("error",  onError)
  .once("firstVisit", (user) => console.log(`[WELCOME] First visit for ${user.name}!`));

emitter.emit("login",      { name: "Alice", email: "alice@example.com" });
emitter.emit("firstVisit", { name: "Alice" }); // fires once
emitter.emit("firstVisit", { name: "Alice" }); // silent - already removed
emitter.emit("error",      new Error("Network timeout"));

console.log("login listener count:", emitter.listenerCount("login")); // 2
emitter.off("login", onLogin2);
console.log("login listener count:", emitter.listenerCount("login")); // 1

// ------------------------------------------------------------
// PATTERN 4: Module Pattern
// ------------------------------------------------------------
// Encapsulates related code into a single unit with public/private scope.
// Already shown via IIFE above - here's a richer example.

console.log("\n--- Module Pattern ---");

const NotificationModule = (() => {
  // Private
  const notifications = [];
  let   nextId = 1;
  const TYPES   = Object.freeze({ INFO: "info", SUCCESS: "success", WARNING: "warning", ERROR: "error" });

  function createNotification(type, message, duration = 3000) {
    return Object.freeze({
      id:        nextId++,
      type,
      message,
      duration,
      createdAt: new Date().toISOString(),
      read:      false,
    });
  }

  // Public API
  return {
    TYPES,

    add(type, message, duration) {
      if (!Object.values(TYPES).includes(type)) {
        throw new Error(`Invalid type. Use: ${Object.values(TYPES).join(", ")}`);
      }
      const n = createNotification(type, message, duration);
      notifications.push(n);
      console.log(`[${type.toUpperCase()}] ${message}`);
      return n.id;
    },

    info(msg, dur)    { return this.add(TYPES.INFO,    msg, dur); },
    success(msg, dur) { return this.add(TYPES.SUCCESS, msg, dur); },
    warning(msg, dur) { return this.add(TYPES.WARNING, msg, dur); },
    error(msg, dur)   { return this.add(TYPES.ERROR,   msg, dur); },

    getAll()   { return [...notifications]; },
    getUnread(){ return notifications.filter(n => !n.read); },
    count()    { return notifications.length; },

    markRead(id) {
      const n = notifications.find(n => n.id === id);
      if (n) Object.defineProperty(n, "read", { value: true, writable: false });
    },
  };
})();

const id1 = NotificationModule.success("Profile saved successfully!");
const id2 = NotificationModule.warning("Session expires in 5 minutes");
const id3 = NotificationModule.error("Failed to load data");

console.log("Total:", NotificationModule.count()); // 3
NotificationModule.markRead(id1);
console.log("Unread:", NotificationModule.getUnread().length); // 2

// ------------------------------------------------------------
// PATTERN 5: Revealing Module Pattern
// ------------------------------------------------------------
// A variation of the Module Pattern where ALL logic is private
// and we explicitly choose what to expose in the return object.
// Makes the public API very clear.

console.log("\n--- Revealing Module Pattern ---");

const PasswordManager = (() => {
  // ALL logic is private here
  const MIN_LENGTH   = 8;
  const stored       = new Map(); // { username -> hashedPassword }

  function hash(password) {
    // Simple (non-cryptographic) hash for demo purposes only
    let h = 0;
    for (let i = 0; i < password.length; i++) {
      h = (Math.imul(31, h) + password.charCodeAt(i)) | 0;
    }
    return `hashed_${Math.abs(h).toString(16)}`;
  }

  function validate(password) {
    const errors = [];
    if (password.length < MIN_LENGTH) errors.push(`Min ${MIN_LENGTH} chars`);
    if (!/[A-Z]/.test(password))      errors.push("Need uppercase");
    if (!/[0-9]/.test(password))      errors.push("Need number");
    return errors;
  }

  function register(username, password) {
    if (stored.has(username)) throw new Error(`User "${username}" already exists`);
    const errors = validate(password);
    if (errors.length) throw new Error(`Weak password: ${errors.join(", ")}`);
    stored.set(username, hash(password));
    console.log(`User "${username}" registered.`);
    return true;
  }

  function login(username, password) {
    if (!stored.has(username)) throw new Error("User not found");
    const match = stored.get(username) === hash(password);
    console.log(`Login "${username}": ${match ? "SUCCESS" : "FAILED"}`);
    return match;
  }

  function changePassword(username, oldPwd, newPwd) {
    if (!login(username, oldPwd)) throw new Error("Current password incorrect");
    const errors = validate(newPwd);
    if (errors.length) throw new Error(`Weak new password: ${errors.join(", ")}`);
    stored.set(username, hash(newPwd));
    console.log(`Password changed for "${username}".`);
    return true;
  }

  function userExists(username) { return stored.has(username); }
  function userCount()          { return stored.size; }

  // Revealing: explicitly map public names to private functions
  return {
    register,
    login,
    changePassword,
    userExists,
    userCount,
    validateStrength: validate, // expose under a different name
  };
  // Notice: hash() and stored are NOT revealed - truly private
})();

PasswordManager.register("alice", "SecurePass1");
PasswordManager.register("bob",   "MyPassword9");
PasswordManager.login("alice", "SecurePass1"); // SUCCESS
PasswordManager.login("alice", "wrongpass");   // FAILED
PasswordManager.changePassword("alice", "SecurePass1", "NewSecure2!");
console.log("Users:", PasswordManager.userCount()); // 2

try {
  PasswordManager.register("alice", "AnotherPass1"); // already exists
} catch (e) {
  console.log("Error:", e.message);
}

const strength = PasswordManager.validateStrength("weak");
console.log("Strength errors:", strength); // ["Min 8 chars", "Need uppercase", "Need number"]

// console.log(PasswordManager.stored); // undefined - private
// console.log(PasswordManager.hash);   // undefined - private

// ============================================================
// ============================================================
// PRACTICE EXERCISES
// ============================================================
// ============================================================

// ============================================================
// PRACTICE 1: Event Emitter (Observer Pattern) - Full implementation
// ============================================================

console.log("\n=============================");
console.log("PRACTICE 1: Event Emitter");
console.log("=============================");

class EventEmitterFull {
  #events   = new Map();
  #maxListeners = 10;

  setMaxListeners(n) {
    this.#maxListeners = n;
    return this;
  }

  on(event, listener) {
    if (typeof listener !== "function") throw new TypeError("Listener must be a function");
    if (!this.#events.has(event)) this.#events.set(event, []);

    const listeners = this.#events.get(event);
    if (listeners.length >= this.#maxListeners) {
      console.warn(`Warning: Possible memory leak - ${listeners.length + 1} listeners for "${event}"`);
    }
    listeners.push({ fn: listener, once: false });
    return this;
  }

  once(event, listener) {
    if (typeof listener !== "function") throw new TypeError("Listener must be a function");
    if (!this.#events.has(event)) this.#events.set(event, []);
    this.#events.get(event).push({ fn: listener, once: true });
    return this;
  }

  off(event, listener) {
    if (!this.#events.has(event)) return this;
    const filtered = this.#events.get(event).filter(l => l.fn !== listener);
    this.#events.set(event, filtered);
    return this;
  }

  emit(event, ...args) {
    if (!this.#events.has(event)) return false;

    const listeners = [...this.#events.get(event)]; // snapshot
    const remaining = [];

    listeners.forEach(({ fn, once }) => {
      fn(...args);
      if (!once) remaining.push({ fn, once });
    });

    this.#events.set(event, remaining); // remove once listeners
    return listeners.length > 0;
  }

  eventNames() {
    return [...this.#events.keys()];
  }

  listenerCount(event) {
    return this.#events.get(event)?.length ?? 0;
  }

  rawListeners(event) {
    return (this.#events.get(event) ?? []).map(l => l.fn);
  }

  removeAllListeners(event) {
    if (event) this.#events.delete(event);
    else       this.#events.clear();
    return this;
  }

  // Helper: returns a Promise that resolves on the next emit of event
  waitFor(event, timeout = 5000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error(`Timeout waiting for "${event}"`)),
        timeout
      );
      this.once(event, (...args) => {
        clearTimeout(timer);
        resolve(args);
      });
    });
  }
}

// --- Demo: Stock price monitor using EventEmitter ---
class StockMonitor extends EventEmitterFull {
  #prices = {};
  #thresholds = {};

  constructor() {
    super();
  }

  updatePrice(symbol, price) {
    const oldPrice = this.#prices[symbol];
    this.#prices[symbol] = price;

    this.emit("priceUpdate", { symbol, price, oldPrice });

    if (oldPrice !== undefined) {
      const change = ((price - oldPrice) / oldPrice) * 100;
      if (Math.abs(change) >= 5) {
        this.emit("bigMove", { symbol, price, change: +change.toFixed(2) });
      }
    }

    const threshold = this.#thresholds[symbol];
    if (threshold) {
      if (price >= threshold.high) this.emit("alert", { symbol, price, type: "HIGH"  });
      if (price <= threshold.low)  this.emit("alert", { symbol, price, type: "LOW"   });
    }
  }

  setThreshold(symbol, low, high) {
    this.#thresholds[symbol] = { low, high };
  }

  getPrice(symbol) { return this.#prices[symbol]; }
}

const monitor = new StockMonitor();

monitor.on("priceUpdate", ({ symbol, price }) =>
  console.log(`  ${symbol}: $${price}`)
);

monitor.on("bigMove", ({ symbol, price, change }) =>
  console.log(`  !! BIG MOVE ${symbol}: $${price} (${change > 0 ? "+" : ""}${change}%)`)
);

monitor.once("alert", ({ symbol, price, type }) =>
  console.log(`  ALERT: ${symbol} hit ${type} threshold at $${price}`)
);

monitor.setThreshold("AAPL", 150, 200);

console.log("\nStock price updates:");
monitor.updatePrice("AAPL", 175);
monitor.updatePrice("AAPL", 185); // +5.7% - big move
monitor.updatePrice("AAPL", 205); // alert: HIGH threshold
monitor.updatePrice("TSLA", 300);

console.log("Events tracked:", monitor.eventNames());
console.log("priceUpdate listeners:", monitor.listenerCount("priceUpdate"));

// ============================================================
// PRACTICE 2: Singleton Configuration Manager
// ============================================================

console.log("\n=============================");
console.log("PRACTICE 2: Singleton Config Manager");
console.log("=============================");

class ConfigManager {
  static #instance = null;

  #config   = {};
  #defaults = {};
  #locked   = new Set(); // keys that cannot be changed
  #onChange  = new EventEmitterFull();

  constructor(defaults = {}) {
    if (ConfigManager.#instance) {
      return ConfigManager.#instance;
    }
    this.#defaults = Object.freeze({ ...defaults });
    this.#config   = { ...defaults };
    ConfigManager.#instance = this;
  }

  static getInstance(defaults) {
    if (!ConfigManager.#instance) {
      new ConfigManager(defaults);
    }
    return ConfigManager.#instance;
  }

  static reset() {
    ConfigManager.#instance = null; // for testing only
  }

  get(key, fallback = undefined) {
    return key in this.#config ? this.#config[key] : fallback;
  }

  set(key, value) {
    if (this.#locked.has(key)) {
      throw new Error(`Config key "${key}" is locked and cannot be changed.`);
    }
    const old = this.#config[key];
    this.#config[key] = value;
    if (old !== value) {
      this.#onChange.emit("change", { key, oldValue: old, newValue: value });
    }
    return this;
  }

  setMany(entries) {
    Object.entries(entries).forEach(([k, v]) => this.set(k, v));
    return this;
  }

  lock(key) {
    this.#locked.add(key);
    return this;
  }

  reset(key) {
    if (key) {
      this.set(key, this.#defaults[key]);
    } else {
      const lockedKeys = [...this.#locked];
      this.#config = { ...this.#defaults };
      lockedKeys.forEach(k => this.#locked.add(k)); // re-lock
    }
    return this;
  }

  has(key)   { return key in this.#config; }
  getAll()   { return { ...this.#config }; }
  onChange(fn){ this.#onChange.on("change", fn); return this; }

  toJSON() {
    return JSON.stringify(this.#config, null, 2);
  }
}

// Initialize with defaults
const appConfig = ConfigManager.getInstance({
  env:        "development",
  debug:      true,
  apiBaseUrl: "http://localhost:3000",
  timeout:    5000,
  maxRetries: 3,
  theme:      "light",
});

// Listen for changes
appConfig.onChange(({ key, oldValue, newValue }) =>
  console.log(`  Config changed: ${key} = ${JSON.stringify(oldValue)} → ${JSON.stringify(newValue)}`)
);

appConfig.lock("env"); // env cannot be changed

appConfig.setMany({
  debug:      false,
  apiBaseUrl: "https://api.production.com",
  theme:      "dark",
});

console.log("env:",        appConfig.get("env"));
console.log("debug:",      appConfig.get("debug"));
console.log("apiBaseUrl:", appConfig.get("apiBaseUrl"));
console.log("missing key with fallback:", appConfig.get("nonexistent", "default_val"));

try {
  appConfig.set("env", "production"); // locked!
} catch (e) {
  console.log("Error:", e.message);
}

// Singleton test - different variable, same instance
const anotherRef = ConfigManager.getInstance();
console.log("Same instance?", appConfig === anotherRef); // true
console.log("theme via anotherRef:", anotherRef.get("theme")); // "dark"

// ============================================================
// PRACTICE 3: Factory Function for User Creation
// ============================================================

console.log("\n=============================");
console.log("PRACTICE 3: User Factory");
console.log("=============================");

// Role definitions
const ROLES = Object.freeze({
  GUEST:   { name: "guest",   permissions: ["view"]                              },
  USER:    { name: "user",    permissions: ["view", "comment", "like"]           },
  AUTHOR:  { name: "author",  permissions: ["view", "comment", "like", "post"]   },
  EDITOR:  { name: "editor",  permissions: ["view", "comment", "like", "post", "edit", "delete"] },
  ADMIN:   { name: "admin",   permissions: ["*"]                                 },
});

// Base user factory
function createBaseUser({ id, name, email, role = "USER" }) {
  const roleConfig = ROLES[role.toUpperCase()] ?? ROLES.GUEST;
  const createdAt  = new Date().toISOString();

  // Private state via closure
  let _active   = true;
  let _lastLogin = null;

  return {
    id,
    name,
    email:       email.toLowerCase().trim(),
    role:        roleConfig.name,
    permissions: [...roleConfig.permissions],
    createdAt,

    get active()    { return _active; },
    get lastLogin() { return _lastLogin; },

    activate()   { _active = true;  console.log(`${name} activated.`);   },
    deactivate() { _active = false; console.log(`${name} deactivated.`); },

    login() {
      if (!_active) throw new Error(`Account "${name}" is deactivated.`);
      _lastLogin = new Date().toISOString();
      console.log(`${name} logged in at ${_lastLogin}`);
      return true;
    },

    can(permission) {
      return this.permissions.includes("*") || this.permissions.includes(permission);
    },

    toJSON() {
      return {
        id: this.id, name: this.name, email: this.email,
        role: this.role, active: _active, lastLogin: _lastLogin,
      };
    },

    toString() {
      return `[${role.toUpperCase()}] ${name} <${email}>`;
    },
  };
}

// Specialized factories that extend the base
function createAdminUser(data) {
  const base = createBaseUser({ ...data, role: "ADMIN" });
  return {
    ...base,
    // Admin-specific methods
    banUser(targetUser) {
      if (!this.can("*")) throw new Error("Insufficient permissions");
      targetUser.deactivate();
      console.log(`${this.name} banned ${targetUser.name}`);
    },
    resetPassword(targetUser) {
      console.log(`${this.name} reset password for ${targetUser.name}`);
      return `temp_${Math.random().toString(36).slice(2, 10)}`;
    },
  };
}

function createAuthorUser(data) {
  const base = createBaseUser({ ...data, role: "AUTHOR" });
  const posts = [];

  return {
    ...base,
    get postCount() { return posts.length; },

    createPost(title, content) {
      if (!this.can("post")) throw new Error("No post permission");
      const post = {
        id:        posts.length + 1,
        title,
        content,
        author:    this.name,
        createdAt: new Date().toISOString(),
      };
      posts.push(post);
      console.log(`${this.name} created post: "${title}"`);
      return post;
    },

    getPosts() { return [...posts]; },
  };
}

// User Factory - decides which type to create
const UserFactory = {
  create(type, data) {
    const id = `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    switch (type.toLowerCase()) {
      case "admin":  return createAdminUser({ id, ...data });
      case "author": return createAuthorUser({ id, ...data });
      default:       return createBaseUser({ id, role: type, ...data });
    }
  },

  // Batch create users from an array of data
  createMany(usersData) {
    return usersData.map(({ type = "user", ...data }) => this.create(type, data));
  },
};

// Create users
const admin  = UserFactory.create("admin",  { name: "Admin Sue",  email: "sue@example.com" });
const author = UserFactory.create("author", { name: "Bob Writer", email: "bob@example.com" });
const user1  = UserFactory.create("user",   { name: "Carol",      email: "carol@example.com" });
const guest  = UserFactory.create("guest",  { name: "Visitor",    email: "guest@example.com" });

// Test permissions
admin.login();
console.log("Admin can delete?",  admin.can("delete"));   // true  (has *)
console.log("User can delete?",   user1.can("delete"));   // false
console.log("Author can post?",   author.can("post"));    // true
console.log("Guest can comment?", guest.can("comment"));  // false

// Author creates posts
author.login();
author.createPost("Intro to FP",  "Functional programming is...");
author.createPost("OOP vs FP",    "Let's compare...");
console.log("Author post count:", author.postCount); // 2

// Admin manages users
admin.banUser(guest);
console.log("Guest active?", guest.active); // false

try {
  guest.login(); // deactivated
} catch (e) {
  console.log("Error:", e.message);
}

// Batch create
const team = UserFactory.createMany([
  { type: "author", name: "Dave",  email: "dave@co.com" },
  { type: "user",   name: "Eve",   email: "eve@co.com"  },
  { type: "user",   name: "Frank", email: "frank@co.com"},
]);

console.log("Team created:", team.map(u => u.toString()));
console.log("\nAll practice exercises complete!");
