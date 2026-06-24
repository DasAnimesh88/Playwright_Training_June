// ============================================================
// DAY 18 - Working with JSON & APIs
// ============================================================
// Run: node JSON_and_APIs.js
// Requires Node.js 18+ for built-in fetch()
// Optional: npm install axios  (for Axios demos)
// ============================================================

"use strict";

const fs   = require("fs");
const fsP  = require("fs").promises;
const path = require("path");
const http = require("http");
const url  = require("url");

const DATA_DIR = path.join(__dirname, "temp");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ============================================================
// TOPIC 1: What is JSON?
// ============================================================
// JSON = JavaScript Object Notation
// A lightweight, text-based data interchange format.
// Language-independent but based on JS object syntax.
//
// RULES:
//  - Keys MUST be double-quoted strings
//  - Values can be: string, number, boolean, null, array, object
//  - No trailing commas
//  - No comments
//  - No undefined, functions, or Symbol
//
// Valid JSON value types:
//  "text"        ← string (double quotes only)
//  42 / 3.14     ← number
//  true / false  ← boolean
//  null          ← null (NOT undefined)
//  [1, 2, 3]     ← array
//  { "k": "v" }  ← object
//
// WHERE JSON IS USED:
//  - REST API request / response bodies
//  - Configuration files (package.json, tsconfig.json)
//  - Data storage (NoSQL databases like MongoDB)
//  - Inter-service communication
//  - LocalStorage / sessionStorage in browsers

console.log("=== TOPIC 1: JSON Introduction ===");

// Valid JSON string
const validJSON = `{
  "name": "Alice",
  "age": 30,
  "active": true,
  "score": null,
  "tags": ["developer", "tester"],
  "address": {
    "city": "New York",
    "zip": "10001"
  }
}`;

console.log("Valid JSON string (first 50 chars):", validJSON.slice(0, 50) + "...");

// ============================================================
// TOPIC 2: JSON.parse() and JSON.stringify()
// ============================================================

console.log("\n=== TOPIC 2: JSON.parse() and JSON.stringify() ===");

// ---- JSON.parse() - converts a JSON string → JavaScript value ----

const parsed = JSON.parse(validJSON);
console.log("Parsed type          :", typeof parsed);             // object
console.log("parsed.name          :", parsed.name);               // Alice
console.log("parsed.tags          :", parsed.tags);               // ["developer","tester"]
console.log("parsed.address.city  :", parsed.address.city);       // New York
console.log("parsed.active        :", parsed.active, typeof parsed.active); // true boolean

// Parsing primitives
console.log(JSON.parse("42"));        // 42      (number)
console.log(JSON.parse('"hello"'));   // hello   (string)
console.log(JSON.parse("true"));      // true    (boolean)
console.log(JSON.parse("null"));      // null
console.log(JSON.parse("[1,2,3]"));   // [1,2,3] (array)

// JSON.parse with reviver function - transform values during parsing
const jsonWithDates = `{
  "title": "Meeting",
  "createdAt": "2026-01-15T09:00:00.000Z",
  "updatedAt": "2026-03-20T14:30:00.000Z"
}`;

const withReviver = JSON.parse(jsonWithDates, (key, value) => {
  // Convert ISO date strings back to Date objects
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return new Date(value);
  }
  return value;
});
console.log("createdAt is Date?", withReviver.createdAt instanceof Date); // true
console.log("createdAt year    :", withReviver.createdAt.getFullYear());   // 2026

// ---- JSON.stringify() - converts a JS value → JSON string ----

const user = {
  id:       1,
  name:     "Bob",
  email:    "bob@example.com",
  password: "secret123",    // we'll filter this out
  age:      25,
  active:   true,
  score:    undefined,      // undefined is omitted in JSON
  greet:    function() {},  // functions are omitted in JSON
  createdAt: new Date("2026-01-01"),
};

// Basic stringify
console.log("\nBasic stringify:", JSON.stringify(user));

// With indentation (human-readable)
console.log("With indent (2):\n", JSON.stringify({ name: user.name, age: user.age }, null, 2));

// With replacer ARRAY - whitelist which keys to include
const safeUser = JSON.stringify(user, ["id", "name", "email", "age", "active"], 2);
console.log("Whitelist replacer:\n", safeUser);
// Note: password, greet are excluded

// With replacer FUNCTION - transform values during stringify
const withReplacer = JSON.stringify(user, (key, value) => {
  if (key === "password") return undefined;   // omit sensitive fields
  if (key === "email") return value.toLowerCase();
  if (value instanceof Date) return value.toISOString().slice(0, 10); // date only
  return value;
}, 2);
console.log("Function replacer:\n", withReplacer);

// ---- Gotchas ----
console.log("\n--- JSON Gotchas ---");
console.log(JSON.stringify(undefined));           // undefined (not "undefined")
console.log(JSON.stringify(NaN));                 // "null"
console.log(JSON.stringify(Infinity));            // "null"
console.log(JSON.stringify({ a: undefined }));    // "{}"  (key dropped)
console.log(JSON.stringify([undefined, 1, 2]));   // "[null,1,2]" (replaced with null)

// Handling circular references
function safeStringify(obj, indent = 2) {
  const seen = new WeakSet();
  return JSON.stringify(obj, (key, value) => {
    if (typeof value === "object" && value !== null) {
      if (seen.has(value)) return "[Circular]";
      seen.add(value);
    }
    return value;
  }, indent);
}

const circular = { name: "root" };
circular.self = circular; // circular reference
console.log("Safe circular stringify:", safeStringify(circular));
// { "name": "root", "self": "[Circular]" }

// Deep clone via JSON (simple objects only - loses Date, undefined, functions)
const original = { a: 1, b: { c: 2, d: [3, 4] } };
const clone     = JSON.parse(JSON.stringify(original));
clone.b.c = 99;
console.log("Original unchanged:", original.b.c); // 2

// ============================================================
// TOPIC 3: Reading/Writing JSON Files in Node.js
// ============================================================

console.log("\n=== TOPIC 3: JSON Files in Node.js ===");

// ---- Synchronous (good for startup/config loading) ----
const configFile = path.join(DATA_DIR, "config.json");

// Write
const config = {
  appName:    "TrainingApp",
  version:    "1.0.0",
  port:       3000,
  debug:      true,
  database: {
    host: "localhost",
    port: 5432,
    name: "training_db",
  },
  allowedOrigins: ["http://localhost:3000", "https://app.example.com"],
};

fs.writeFileSync(configFile, JSON.stringify(config, null, 2), "utf8");
console.log("Config written:", configFile);

// Read
const loadedConfig = JSON.parse(fs.readFileSync(configFile, "utf8"));
console.log("Config loaded - port:", loadedConfig.port);
console.log("Config db host      :", loadedConfig.database.host);

// ---- Async (recommended for runtime operations) ----
async function demoJSONFiles() {
  // Write a products JSON file
  const products = [
    { id: 1, name: "Laptop",     price: 999,  category: "electronics", stock: 15 },
    { id: 2, name: "Mouse",      price: 29,   category: "electronics", stock: 100 },
    { id: 3, name: "Desk",       price: 350,  category: "furniture",   stock: 8  },
    { id: 4, name: "Notebook",   price: 5,    category: "stationery",  stock: 200 },
    { id: 5, name: "Headphones", price: 149,  category: "electronics", stock: 42 },
  ];

  const productsFile = path.join(DATA_DIR, "products.json");
  await fsP.writeFile(productsFile, JSON.stringify(products, null, 2), "utf8");
  console.log("\nProducts file written.");

  // Read and parse
  const raw      = await fsP.readFile(productsFile, "utf8");
  const loaded   = JSON.parse(raw);

  // Transform: add computed fields
  const enriched = loaded.map(p => ({
    ...p,
    inStock:    p.stock > 0,
    priceRange: p.price < 50 ? "budget" : p.price < 200 ? "mid" : "premium",
  }));

  // Update: apply a price increase to electronics
  const updated = enriched.map(p =>
    p.category === "electronics"
      ? { ...p, price: +(p.price * 1.05).toFixed(2), note: "5% price adjustment" }
      : p
  );

  await fsP.writeFile(productsFile, JSON.stringify(updated, null, 2), "utf8");
  console.log("Products updated with price adjustment.");

  // Read back and summarize
  const final = JSON.parse(await fsP.readFile(productsFile, "utf8"));
  const byCategory = final.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  }, {});
  console.log("Products by category:", byCategory);
  console.log("Total products:", final.length);
}

// ============================================================
// TOPIC 4: HTTP Module in Node.js (Basic Server)
// ============================================================

console.log("\n=== TOPIC 4: HTTP Module ===");

// In-memory data store for the demo server
const booksDB = [
  { id: 1, title: "Clean Code",         author: "Robert Martin",  year: 2008, genre: "tech" },
  { id: 2, title: "The Pragmatic Programmer", author: "Hunt & Thomas", year: 1999, genre: "tech" },
  { id: 3, title: "JavaScript: The Good Parts", author: "Douglas Crockford", year: 2008, genre: "tech" },
];
let nextBookId = 4;

// ---- Helper: parse request body ----
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => { body += chunk.toString(); });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

// ---- Helper: send JSON response ----
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type":                "application/json",
    "X-Powered-By":                "Node.js",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify(data, null, 2));
}

// ---- Create HTTP server ----
const httpServer = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname  = parsedUrl.pathname;
  const method    = req.method;

  console.log(`  [${method}] ${pathname}`);

  try {
    // Route: GET /
    if (method === "GET" && pathname === "/") {
      return sendJSON(res, 200, {
        message: "Books API",
        version: "1.0",
        endpoints: [
          "GET  /books",
          "GET  /books/:id",
          "POST /books",
          "PUT  /books/:id",
          "DELETE /books/:id",
        ],
      });
    }

    // Route: GET /books
    if (method === "GET" && pathname === "/books") {
      const { genre, search } = parsedUrl.query;
      let results = [...booksDB];
      if (genre)  results = results.filter(b => b.genre === genre);
      if (search) results = results.filter(b =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
      );
      return sendJSON(res, 200, { count: results.length, data: results });
    }

    // Route: GET /books/:id
    const bookIdMatch = pathname.match(/^\/books\/(\d+)$/);
    if (method === "GET" && bookIdMatch) {
      const book = booksDB.find(b => b.id === parseInt(bookIdMatch[1]));
      if (!book) return sendJSON(res, 404, { error: "Book not found" });
      return sendJSON(res, 200, book);
    }

    // Route: POST /books
    if (method === "POST" && pathname === "/books") {
      const body = await parseBody(req);
      if (!body.title || !body.author) {
        return sendJSON(res, 400, { error: "title and author are required" });
      }
      const newBook = { id: nextBookId++, ...body };
      booksDB.push(newBook);
      return sendJSON(res, 201, newBook);
    }

    // Route: PUT /books/:id
    const putMatch = pathname.match(/^\/books\/(\d+)$/);
    if (method === "PUT" && putMatch) {
      const idx  = booksDB.findIndex(b => b.id === parseInt(putMatch[1]));
      if (idx === -1) return sendJSON(res, 404, { error: "Book not found" });
      const body = await parseBody(req);
      booksDB[idx] = { ...booksDB[idx], ...body, id: booksDB[idx].id };
      return sendJSON(res, 200, booksDB[idx]);
    }

    // Route: DELETE /books/:id
    const delMatch = pathname.match(/^\/books\/(\d+)$/);
    if (method === "DELETE" && delMatch) {
      const idx = booksDB.findIndex(b => b.id === parseInt(delMatch[1]));
      if (idx === -1) return sendJSON(res, 404, { error: "Book not found" });
      const [deleted] = booksDB.splice(idx, 1);
      return sendJSON(res, 200, { message: "Book deleted", deleted });
    }

    // 404 fallback
    sendJSON(res, 404, { error: `Route not found: ${method} ${pathname}` });

  } catch (err) {
    sendJSON(res, 500, { error: "Internal server error", detail: err.message });
  }
});

// ============================================================
// TOPIC 5: fetch() API in modern Node.js (v18+)
// ============================================================
// fetch() is the modern standard for HTTP requests.
// Built into browsers AND Node.js (v18+).
// Returns a Promise that resolves to a Response object.

console.log("\n=== TOPIC 5: fetch() API ===");

// fetch() syntax:
// fetch(url, options?)
//   options: { method, headers, body, signal, credentials, ... }
//
// Response methods:
//   response.ok          → true if status 200-299
//   response.status      → status code (200, 404, etc.)
//   response.statusText  → "OK", "Not Found", etc.
//   response.headers     → Headers object
//   response.json()      → parse body as JSON (returns Promise)
//   response.text()      → body as text  (returns Promise)
//   response.blob()      → body as Blob  (returns Promise)

async function demoFetch(baseUrl) {
  console.log("\n--- fetch() demos against local server ---");

  // ---- GET request ----
  const listRes  = await fetch(`${baseUrl}/books`);
  const listData = await listRes.json();
  console.log(`GET /books → ${listRes.status} | count: ${listData.count}`);

  // ---- GET with query params ----
  const searchRes  = await fetch(`${baseUrl}/books?search=code`);
  const searchData = await searchRes.json();
  console.log(`GET /books?search=code → ${searchRes.status} | found: ${searchData.count}`);

  // ---- POST request ----
  const postRes = await fetch(`${baseUrl}/books`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ title: "You Don't Know JS", author: "Kyle Simpson", year: 2015, genre: "tech" }),
  });
  const newBook = await postRes.json();
  console.log(`POST /books → ${postRes.status} | id: ${newBook.id}, title: "${newBook.title}"`);

  // ---- GET single resource ----
  const getOneRes  = await fetch(`${baseUrl}/books/1`);
  const getOneData = await getOneRes.json();
  console.log(`GET /books/1 → ${getOneRes.status} | "${getOneData.title}"`);

  // ---- PUT request (full update) ----
  const putRes  = await fetch(`${baseUrl}/books/2`, {
    method:  "PUT",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ title: "The Pragmatic Programmer", author: "Hunt & Thomas", year: 2019, genre: "tech", edition: "20th Anniversary" }),
  });
  const putData = await putRes.json();
  console.log(`PUT /books/2 → ${putRes.status} | edition: "${putData.edition}"`);

  // ---- DELETE request ----
  const delRes  = await fetch(`${baseUrl}/books/3`, { method: "DELETE" });
  const delData = await delRes.json();
  console.log(`DELETE /books/3 → ${delRes.status} | deleted: "${delData.deleted.title}"`);

  // ---- Error handling ----
  const notFoundRes = await fetch(`${baseUrl}/books/999`);
  if (!notFoundRes.ok) {
    const errData = await notFoundRes.json();
    console.log(`GET /books/999 → ${notFoundRes.status} | error: "${errData.error}"`);
  }

  // ---- Reading response headers ----
  const headersRes = await fetch(`${baseUrl}/books`);
  console.log("Content-Type header:", headersRes.headers.get("Content-Type"));
  console.log("X-Powered-By header:", headersRes.headers.get("X-Powered-By"));

  // ---- AbortController: request timeout ----
  const controller = new AbortController();
  const timeoutId  = setTimeout(() => controller.abort(), 5000); // 5s timeout

  try {
    const res = await fetch(`${baseUrl}/books`, { signal: controller.signal });
    clearTimeout(timeoutId);
    const data = await res.json();
    console.log(`Fetch with timeout → ${res.status} | count: ${data.count}`);
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === "AbortError") {
      console.log("Request timed out!");
    } else {
      console.error("Fetch error:", err.message);
    }
  }
}

// ============================================================
// TOPIC 6: Axios Library (intro)
// ============================================================
// Axios is a popular HTTP client library.
// Works in both Node.js and browsers.
// Install: npm install axios
//
// Advantages over fetch():
//  - Automatic JSON parsing (no .json() call needed)
//  - Interceptors (transform requests/responses globally)
//  - Automatic request cancellation
//  - Better error objects (includes response data)
//  - Older Node.js support
//  - Progress tracking for uploads/downloads

console.log("\n=== TOPIC 6: Axios ===");

async function demoAxios(baseUrl) {
  let axios;
  try {
    axios = require("axios");
  } catch {
    console.log("Axios not installed. Install with: npm install axios");
    console.log("Showing Axios syntax examples only:\n");
    showAxiosSyntaxExamples(baseUrl);
    return;
  }

  console.log("Axios is available! Running live demos...\n");

  // ---- axios.get() ----
  const listRes = await axios.get(`${baseUrl}/books`);
  // axios auto-parses JSON → listRes.data is already an object
  console.log(`axios GET /books → ${listRes.status} | count: ${listRes.data.count}`);
  console.log("response.headers content-type:", listRes.headers["content-type"]);

  // ---- axios.post() ----
  const postRes = await axios.post(`${baseUrl}/books`, {
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    year: 2018,
    genre: "tech",
  });
  console.log(`axios POST /books → ${postRes.status} | id: ${postRes.data.id}`);

  // ---- axios.put() ----
  const putRes = await axios.put(`${baseUrl}/books/1`, {
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
    genre: "tech",
    pages: 431,
  });
  console.log(`axios PUT /books/1 → ${putRes.status} | pages: ${putRes.data.pages}`);

  // ---- axios.delete() ----
  const delRes = await axios.delete(`${baseUrl}/books/2`);
  console.log(`axios DELETE /books/2 → ${delRes.status}`);

  // ---- Axios with config object ----
  const configRes = await axios({
    method:  "GET",
    url:     `${baseUrl}/books`,
    headers: { "Accept": "application/json", "X-Custom-Header": "training" },
    params:  { genre: "tech" },     // query string: ?genre=tech
    timeout: 5000,                  // ms
  });
  console.log(`axios config-style GET → ${configRes.status} | count: ${configRes.data.count}`);

  // ---- Axios error handling ----
  try {
    await axios.get(`${baseUrl}/books/9999`);
  } catch (err) {
    if (err.response) {
      // Server responded with a non-2xx status
      console.log(`axios 404 error → status: ${err.response.status} | msg: ${err.response.data.error}`);
    } else if (err.request) {
      console.log("No response received:", err.message);
    } else {
      console.log("Axios config error:", err.message);
    }
  }

  // ---- Axios Instance (shared config - used in real apps) ----
  const apiClient = axios.create({
    baseURL: baseUrl,
    timeout: 5000,
    headers: {
      "Content-Type": "application/json",
      "Accept":       "application/json",
    },
  });

  // Add request interceptor (e.g., attach auth token)
  apiClient.interceptors.request.use(config => {
    config.headers["Authorization"] = "Bearer demo-token-123";
    console.log(`  [Interceptor] Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  });

  // Add response interceptor (e.g., log all responses)
  apiClient.interceptors.response.use(
    response => {
      console.log(`  [Interceptor] Response: ${response.status} ${response.config.url}`);
      return response;
    },
    error => {
      console.log(`  [Interceptor] Error: ${error.response?.status} ${error.config?.url}`);
      return Promise.reject(error);
    }
  );

  const instanceRes = await apiClient.get("/books");
  console.log(`Instance GET /books → ${instanceRes.status} | books: ${instanceRes.data.count}`);
}

function showAxiosSyntaxExamples(baseUrl) {
  const examples = `
// --- Install ---
// npm install axios

// --- Basic usage ---
const axios = require("axios");

// GET
const res = await axios.get("${baseUrl}/books");
console.log(res.data);     // auto-parsed JSON
console.log(res.status);   // 200

// POST
const newBook = await axios.post("${baseUrl}/books", {
  title: "Clean Code", author: "Robert Martin"
});
console.log(newBook.data); // created book

// PUT
await axios.put("${baseUrl}/books/1", { title: "Updated Title" });

// DELETE
await axios.delete("${baseUrl}/books/1");

// --- Axios instance ---
const api = axios.create({
  baseURL: "${baseUrl}",
  timeout: 5000,
  headers: { Authorization: "Bearer <token>" }
});
const data = await api.get("/books");

// --- Interceptors ---
api.interceptors.request.use(config => {
  config.headers["X-Request-ID"] = Date.now();
  return config;
});
`;
  console.log(examples);
}

// ============================================================
// TOPIC 7: REST API Concepts (GET, POST, PUT, PATCH, DELETE)
// ============================================================

console.log("\n=== TOPIC 7: REST API Concepts ===");
console.log(`
REST = REpresentational State Transfer
A set of architectural principles for designing networked APIs.

KEY PRINCIPLES:
  1. Client-Server     - UI and data are separate concerns
  2. Stateless         - Each request contains all needed info (no server session)
  3. Cacheable         - Responses can be cached
  4. Uniform Interface - Consistent URL structure and HTTP methods
  5. Layered System    - Client doesn't know about backend layers

HTTP METHODS (CRUD mapping):
  ┌────────┬──────────────────────────────────┬──────────────────────────────────┐
  │ Method │ Purpose                          │ Example                          │
  ├────────┼──────────────────────────────────┼──────────────────────────────────┤
  │ GET    │ Read resource(s)                  │ GET /users         → list all    │
  │        │ Safe + Idempotent                 │ GET /users/1       → get one     │
  ├────────┼──────────────────────────────────┼──────────────────────────────────┤
  │ POST   │ Create a new resource             │ POST /users        → create      │
  │        │ Not idempotent (creates new each) │ body: { name, email }            │
  ├────────┼──────────────────────────────────┼──────────────────────────────────┤
  │ PUT    │ Full update (replace entire item) │ PUT /users/1       → replace     │
  │        │ Idempotent                        │ body: all fields required        │
  ├────────┼──────────────────────────────────┼──────────────────────────────────┤
  │ PATCH  │ Partial update (only changed)     │ PATCH /users/1     → update part │
  │        │ Idempotent                        │ body: { email: "new@email.com" } │
  ├────────┼──────────────────────────────────┼──────────────────────────────────┤
  │ DELETE │ Remove a resource                 │ DELETE /users/1    → delete one  │
  │        │ Idempotent                        │                                  │
  └────────┴──────────────────────────────────┴──────────────────────────────────┘

RESOURCE NAMING CONVENTIONS:
  /users             ← collection (plural noun)
  /users/42          ← single resource (by ID)
  /users/42/posts    ← nested resource (posts belonging to user 42)
  /users?role=admin  ← filtering via query string
  /users?page=2&limit=10 ← pagination

IDEMPOTENT = calling the same request multiple times has same result as once
  GET, PUT, PATCH, DELETE are idempotent
  POST is NOT (each call may create a new resource)
`);

// ============================================================
// TOPIC 8: Headers and Status Codes
// ============================================================

console.log("\n=== TOPIC 8: Headers and Status Codes ===");
console.log(`
HTTP STATUS CODES:
  1xx - Informational
    100 Continue

  2xx - Success ✓
    200 OK              - Standard success (GET, PUT, PATCH, DELETE)
    201 Created         - Resource created (POST)
    204 No Content      - Success, no body (DELETE sometimes)

  3xx - Redirection
    301 Moved Permanently
    304 Not Modified    - Cached response still valid

  4xx - Client Errors (your fault)
    400 Bad Request     - Invalid input / malformed JSON
    401 Unauthorized    - Not authenticated (no token)
    403 Forbidden       - Authenticated but not allowed
    404 Not Found       - Resource doesn't exist
    405 Method Not Allowed
    409 Conflict        - e.g., email already registered
    422 Unprocessable   - Validation failed
    429 Too Many Requests - Rate limited

  5xx - Server Errors (server's fault)
    500 Internal Server Error - Unexpected crash
    502 Bad Gateway
    503 Service Unavailable - Down for maintenance
    504 Gateway Timeout

COMMON REQUEST HEADERS:
  Content-Type: application/json       - body format
  Accept: application/json             - expected response format
  Authorization: Bearer <token>        - JWT auth
  Authorization: Basic <base64>        - Basic auth
  X-API-Key: <key>                     - API key auth
  User-Agent: MyApp/1.0                - client identifier
  Cache-Control: no-cache              - caching directive
  Accept-Language: en-US               - preferred language

COMMON RESPONSE HEADERS:
  Content-Type: application/json       - body format
  Content-Length: 1024                 - body size
  Cache-Control: max-age=3600          - cache for 1 hour
  ETag: "abc123"                       - resource version
  Location: /users/42                  - URL of created resource (201)
  X-RateLimit-Remaining: 99           - rate limit info
  Access-Control-Allow-Origin: *      - CORS
`);

// ============================================================
// ============================================================
// PRACTICE EXERCISES
// ============================================================
// ============================================================

// ============================================================
// PRACTICE 1: Parse a JSON file and extract data
// ============================================================

async function practiceParseJSON() {
  console.log("\n=============================");
  console.log("PRACTICE 1: Parse JSON File & Extract Data");
  console.log("=============================");

  // Create a richer sample JSON file
  const employees = {
    company:   "TechCorp Inc.",
    updatedAt: "2026-01-15T00:00:00.000Z",
    employees: [
      { id: 1,  name: "Alice Johnson",  dept: "Engineering", role: "Senior Dev",    salary: 95000, active: true,  skills: ["JS","Node","React"],   hiredDate: "2021-03-15" },
      { id: 2,  name: "Bob Smith",      dept: "Marketing",   role: "SEO Specialist",salary: 65000, active: true,  skills: ["SEO","Analytics","HTML"],hiredDate: "2020-07-01" },
      { id: 3,  name: "Carol White",    dept: "Engineering", role: "Lead Dev",      salary: 110000,active: true,  skills: ["JS","Python","AWS"],    hiredDate: "2019-01-20" },
      { id: 4,  name: "Dave Brown",     dept: "HR",          role: "HR Manager",    salary: 72000, active: false, skills: ["Recruiting","HRIS"],    hiredDate: "2018-09-10" },
      { id: 5,  name: "Eve Davis",      dept: "Engineering", role: "Junior Dev",    salary: 68000, active: true,  skills: ["JS","CSS","HTML"],      hiredDate: "2023-06-01" },
      { id: 6,  name: "Frank Wilson",   dept: "Marketing",   role: "Content Writer",salary: 55000, active: true,  skills: ["Writing","SEO"],        hiredDate: "2022-02-14" },
      { id: 7,  name: "Grace Lee",      dept: "Engineering", role: "DevOps",        salary: 98000, active: true,  skills: ["Docker","K8s","AWS"],   hiredDate: "2020-11-30" },
      { id: 8,  name: "Henry Chen",     dept: "QA",          role: "QA Lead",       salary: 80000, active: true,  skills: ["Playwright","Jest","Selenium"], hiredDate: "2021-08-05" },
    ],
  };

  const empFile = path.join(DATA_DIR, "employees.json");
  await fsP.writeFile(empFile, JSON.stringify(employees, null, 2), "utf8");
  console.log("Sample employees.json created.\n");

  // ---- Parse and extract ----
  const raw    = await fsP.readFile(empFile, "utf8");
  const data   = JSON.parse(raw);

  console.log(`Company: ${data.company}`);
  console.log(`Total employees: ${data.employees.length}`);

  // Active employees only
  const active = data.employees.filter(e => e.active);
  console.log(`Active: ${active.length} | Inactive: ${data.employees.length - active.length}`);

  // Group by department
  const byDept = data.employees.reduce((acc, e) => {
    acc[e.dept] = (acc[e.dept] ?? []);
    acc[e.dept].push(e.name);
    return acc;
  }, {});
  console.log("\nBy department:");
  Object.entries(byDept).forEach(([dept, names]) =>
    console.log(`  ${dept.padEnd(15)}: ${names.join(", ")}`)
  );

  // Salary stats per department
  console.log("\nDept salary stats:");
  Object.entries(
    data.employees.reduce((acc, e) => {
      if (!acc[e.dept]) acc[e.dept] = [];
      acc[e.dept].push(e.salary);
      return acc;
    }, {})
  ).forEach(([dept, salaries]) => {
    const avg = Math.round(salaries.reduce((s, n) => s + n, 0) / salaries.length);
    const max = Math.max(...salaries);
    console.log(`  ${dept.padEnd(15)}: avg $${avg.toLocaleString()}, max $${max.toLocaleString()}`);
  });

  // Top earners
  const topEarners = [...data.employees]
    .sort((a, b) => b.salary - a.salary)
    .slice(0, 3)
    .map(e => `${e.name} ($${e.salary.toLocaleString()})`);
  console.log("\nTop 3 earners:", topEarners.join(" | "));

  // All unique skills
  const allSkills = [...new Set(data.employees.flatMap(e => e.skills))].sort();
  console.log("All skills:", allSkills.join(", "));

  // Engineers with JS skill
  const jsEngineers = data.employees
    .filter(e => e.dept === "Engineering" && e.skills.includes("JS"))
    .map(e => e.name);
  console.log("JS Engineers:", jsEngineers.join(", "));

  // ---- Write a summary report ----
  const report = {
    generatedAt:   new Date().toISOString(),
    company:       data.company,
    totalEmployees: data.employees.length,
    activeCount:   active.length,
    departments:   Object.fromEntries(
      Object.entries(byDept).map(([dept, names]) => [dept, names.length])
    ),
    topEarner: data.employees.reduce((top, e) => e.salary > top.salary ? e : top),
    skills:    allSkills,
  };

  const reportFile = path.join(DATA_DIR, "employee_report.json");
  await fsP.writeFile(reportFile, JSON.stringify(report, null, 2), "utf8");
  console.log(`\nReport written to: ${reportFile}`);
}

// ============================================================
// PRACTICE 2: Make API calls using fetch (and axios if available)
// ============================================================

async function practiceAPICalls(baseUrl) {
  console.log("\n=============================");
  console.log("PRACTICE 2: API Calls with fetch");
  console.log("=============================");

  // --- Internal API (local server) ---
  console.log("\n[Local Server API]");

  // Fetch all books
  const allBooks = await fetch(`${baseUrl}/books`).then(r => r.json());
  console.log(`All books: ${allBooks.count} found`);
  allBooks.data.forEach(b => console.log(`  #${b.id} ${b.title} (${b.year})`));

  // Create multiple books via POST
  const newBooks = [
    { title: "Refactoring",           author: "Martin Fowler",   year: 2018, genre: "tech" },
    { title: "Design Patterns",       author: "Gang of Four",    year: 1994, genre: "tech" },
    { title: "The Mythical Man-Month",author: "Fred Brooks",     year: 1975, genre: "management" },
  ];

  console.log("\nAdding books:");
  for (const book of newBooks) {
    const res  = await fetch(`${baseUrl}/books`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(book),
    });
    const data = await res.json();
    console.log(`  Created #${data.id}: "${data.title}" → ${res.status}`);
  }

  // Fetch with query string
  const techBooks = await fetch(`${baseUrl}/books?genre=tech`).then(r => r.json());
  console.log(`\nTech books: ${techBooks.count}`);

  const search = await fetch(`${baseUrl}/books?search=pattern`).then(r => r.json());
  console.log(`Search "pattern": ${search.count} result(s)`);

  // Try public API (JSONPlaceholder) - with error handling
  console.log("\n[External API - JSONPlaceholder]");
  try {
    const controller = new AbortController();
    const timeout    = setTimeout(() => controller.abort(), 8000);

    const [usersRes, postsRes] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users?_limit=3",  { signal: controller.signal }),
      fetch("https://jsonplaceholder.typicode.com/posts?_limit=5",  { signal: controller.signal }),
    ]);

    clearTimeout(timeout);

    if (!usersRes.ok || !postsRes.ok) throw new Error("API returned error status");

    const [users, posts] = await Promise.all([usersRes.json(), postsRes.json()]);

    console.log(`Fetched ${users.length} users:`);
    users.forEach(u => console.log(`  ${u.name} <${u.email}>`));

    console.log(`\nFetched ${posts.length} posts:`);
    posts.slice(0, 3).forEach(p =>
      console.log(`  [${p.id}] ${p.title.slice(0, 40)}...`)
    );

    // POST to jsonplaceholder
    const newPost = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ title: "Test Post", body: "Hello API!", userId: 1 }),
    }).then(r => r.json());

    console.log(`\nPOST /posts → id: ${newPost.id} (simulated - JSONPlaceholder doesn't persist)`);

  } catch (err) {
    if (err.name === "AbortError") {
      console.log("External API call timed out (8s). Check internet connection.");
    } else {
      console.log("External API unavailable:", err.message);
      console.log("(This is OK - JSONPlaceholder requires internet access)");
    }
  }
}

// ============================================================
// PRACTICE 3: Build a JSON data reader/writer utility
// ============================================================

class JsonStore {
  #filePath;
  #schema;
  #data = null;
  #dirty = false;

  constructor(filePath, schema = null) {
    this.#filePath = filePath;
    this.#schema   = schema;
    this.#ensureDir();
  }

  #ensureDir() {
    const dir = path.dirname(this.#filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  // ---- Load data from file ----
  load() {
    if (!fs.existsSync(this.#filePath)) {
      this.#data = { records: [], meta: { created: new Date().toISOString(), count: 0 } };
      return this;
    }
    try {
      this.#data = JSON.parse(fs.readFileSync(this.#filePath, "utf8"));
    } catch (err) {
      throw new Error(`Failed to parse ${this.#filePath}: ${err.message}`);
    }
    return this;
  }

  async loadAsync() {
    if (!fs.existsSync(this.#filePath)) {
      this.#data = { records: [], meta: { created: new Date().toISOString(), count: 0 } };
      return this;
    }
    const raw  = await fsP.readFile(this.#filePath, "utf8");
    this.#data = JSON.parse(raw);
    return this;
  }

  // ---- Save data to file ----
  save(indent = 2) {
    if (!this.#data) throw new Error("No data loaded. Call load() first.");
    this.#data.meta.updatedAt = new Date().toISOString();
    this.#data.meta.count     = this.#data.records.length;
    fs.writeFileSync(this.#filePath, JSON.stringify(this.#data, null, indent), "utf8");
    this.#dirty = false;
    return this;
  }

  async saveAsync(indent = 2) {
    if (!this.#data) throw new Error("No data loaded. Call loadAsync() first.");
    this.#data.meta.updatedAt = new Date().toISOString();
    this.#data.meta.count     = this.#data.records.length;
    await fsP.writeFile(this.#filePath, JSON.stringify(this.#data, null, indent), "utf8");
    this.#dirty = false;
    return this;
  }

  // ---- CRUD Operations ----

  // CREATE
  insert(record) {
    if (!this.#data) this.load();
    const id        = this.#data.records.length > 0
      ? Math.max(...this.#data.records.map(r => r.id ?? 0)) + 1
      : 1;
    const newRecord = { id, ...record, createdAt: new Date().toISOString() };
    this.#validate(newRecord);
    this.#data.records.push(newRecord);
    this.#dirty = true;
    return newRecord;
  }

  // READ - find all (with optional filter)
  findAll(filterFn = null) {
    if (!this.#data) this.load();
    const records = this.#data.records;
    return filterFn ? records.filter(filterFn) : [...records];
  }

  // READ - find one by id
  findById(id) {
    if (!this.#data) this.load();
    return this.#data.records.find(r => r.id === id) ?? null;
  }

  // READ - find one by condition
  findOne(filterFn) {
    if (!this.#data) this.load();
    return this.#data.records.find(filterFn) ?? null;
  }

  // UPDATE - partial update by id
  updateById(id, updates) {
    if (!this.#data) this.load();
    const idx = this.#data.records.findIndex(r => r.id === id);
    if (idx === -1) throw new Error(`Record with id ${id} not found`);
    this.#data.records[idx] = {
      ...this.#data.records[idx],
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };
    this.#dirty = true;
    return this.#data.records[idx];
  }

  // DELETE by id
  deleteById(id) {
    if (!this.#data) this.load();
    const idx = this.#data.records.findIndex(r => r.id === id);
    if (idx === -1) throw new Error(`Record with id ${id} not found`);
    const [deleted] = this.#data.records.splice(idx, 1);
    this.#dirty = true;
    return deleted;
  }

  // DELETE many
  deleteWhere(filterFn) {
    if (!this.#data) this.load();
    const before  = this.#data.records.length;
    this.#data.records = this.#data.records.filter(r => !filterFn(r));
    const deleted = before - this.#data.records.length;
    if (deleted > 0) this.#dirty = true;
    return deleted;
  }

  // COUNT
  count(filterFn = null) {
    return this.findAll(filterFn).length;
  }

  // Bulk insert
  insertMany(records) {
    return records.map(r => this.insert(r));
  }

  // Export as different formats
  toArray()  { return this.findAll(); }
  toMap(key = "id") {
    return this.findAll().reduce((map, r) => ({ ...map, [r[key]]: r }), {});
  }

  // Simple schema validation
  #validate(record) {
    if (!this.#schema) return;
    for (const [field, rules] of Object.entries(this.#schema)) {
      if (rules.required && !(field in record)) {
        throw new Error(`Validation: field "${field}" is required`);
      }
      if (field in record && rules.type && typeof record[field] !== rules.type) {
        throw new Error(`Validation: "${field}" must be ${rules.type}`);
      }
      if (rules.minLength && typeof record[field] === "string" && record[field].length < rules.minLength) {
        throw new Error(`Validation: "${field}" must be at least ${rules.minLength} chars`);
      }
    }
  }

  get isDirty() { return this.#dirty; }
  get filePath(){ return this.#filePath; }
  get meta()    { return this.#data?.meta ?? null; }
}

async function practiceJSONUtility() {
  console.log("\n=============================");
  console.log("PRACTICE 3: JSON Data Reader/Writer Utility");
  console.log("=============================");

  // ---- Use the JsonStore with a schema ----
  const contactsFile = path.join(DATA_DIR, "contacts.json");

  const contactSchema = {
    name:  { required: true, type: "string", minLength: 2 },
    email: { required: true, type: "string" },
    phone: { required: false, type: "string" },
  };

  const store = new JsonStore(contactsFile, contactSchema);
  await store.loadAsync();

  // INSERT
  console.log("\nInserting contacts:");
  const contacts = [
    { name: "Alice Johnson", email: "alice@example.com", phone: "555-1001", city: "NYC"  },
    { name: "Bob Smith",     email: "bob@example.com",   phone: "555-1002", city: "LA"   },
    { name: "Carol White",   email: "carol@example.com", phone: "555-1003", city: "NYC"  },
    { name: "Dave Brown",    email: "dave@example.com",                     city: "Chicago" },
    { name: "Eve Davis",     email: "eve@example.com",   phone: "555-1005", city: "NYC"  },
  ];

  const inserted = store.insertMany(contacts);
  inserted.forEach(c => console.log(`  Inserted #${c.id}: ${c.name}`));

  await store.saveAsync();
  console.log(`Saved to: ${contactsFile}`);

  // FIND ALL
  console.log(`\nTotal contacts: ${store.count()}`);

  // FIND with filter
  const nycContacts = store.findAll(c => c.city === "NYC");
  console.log(`NYC contacts: ${nycContacts.map(c => c.name).join(", ")}`);

  // FIND BY ID
  const contact1 = store.findById(1);
  console.log(`FindById(1): ${contact1.name} <${contact1.email}>`);

  // FIND ONE
  const withPhone = store.findOne(c => c.phone === "555-1002");
  console.log(`FindOne(phone=555-1002): ${withPhone?.name}`);

  // UPDATE
  const updated = store.updateById(4, { phone: "555-1004", city: "Chicago Updated" });
  console.log(`\nUpdated #4: phone=${updated.phone}, city=${updated.city}`);

  // DELETE
  const deleted = store.deleteById(5);
  console.log(`Deleted #5: ${deleted.name}`);

  // DELETE WHERE
  // const removedCount = store.deleteWhere(c => c.city === "LA");
  // console.log(`Deleted ${removedCount} LA contact(s)`);

  // Validation error test
  try {
    store.insert({ name: "X", email: "short@test.com" }); // name too short
  } catch (err) {
    console.log(`\nValidation error: ${err.message}`);
  }

  await store.saveAsync();

  // Export formats
  const asMap = store.toMap("email");
  console.log(`\nToMap by email - alice exists: ${"alice@example.com" in asMap}`);
  console.log(`Store meta:`, store.meta);

  // ---- Reload from disk to verify persistence ----
  const reloaded = new JsonStore(contactsFile);
  await reloaded.loadAsync();
  console.log(`\nReloaded from disk: ${reloaded.count()} contacts`);
  reloaded.toArray().forEach(c =>
    console.log(`  #${c.id} ${c.name.padEnd(15)} ${c.email}`)
  );

  console.log("\nAll practices complete!");
}

// ============================================================
// Orchestrate everything using the local HTTP server
// ============================================================

async function main() {
  // Run sync/simple topics
  await demoJSONFiles();

  // Start HTTP server on a random available port
  await new Promise((resolve, reject) => {
    httpServer.listen(0, "127.0.0.1", resolve);
    httpServer.once("error", reject);
  });

  const { port } = httpServer.address();
  const BASE_URL = `http://127.0.0.1:${port}`;
  console.log(`\nHTTP Server listening on ${BASE_URL}`);

  try {
    // Topic 4 - HTTP server is now running, fetch demos use it
    await demoFetch(BASE_URL);
    await demoAxios(BASE_URL);

    // Practices
    await practiceParseJSON();
    await practiceAPICalls(BASE_URL);
    await practiceJSONUtility();

  } finally {
    // Always close the server when done
    httpServer.close(() => console.log("\nHTTP Server closed."));
  }
}

main().catch(err => {
  console.error("Fatal:", err.message);
  httpServer.close();
  process.exit(1);
});
