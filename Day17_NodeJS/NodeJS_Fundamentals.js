// ============================================================
// DAY 17 - Node.js Fundamentals
// ============================================================
// Run: node NodeJS_Fundamentals.js
// ============================================================

const fs      = require("fs");
const fsP     = require("fs").promises; // Promise-based fs
const path    = require("path");
const os      = require("os");
const { EventEmitter } = require("events");

// ============================================================
// TOPIC 1: What is Node.js? How it differs from Browser JS
// ============================================================
// Node.js is a runtime environment that lets you run JavaScript
// OUTSIDE the browser, on the server/command-line.
//
// Powered by: V8 engine (same as Chrome) + libuv (async I/O)
//
// Browser JS vs Node.js:
// ┌─────────────────────────┬──────────────────────────────┐
// │      Browser JS         │          Node.js             │
// ├─────────────────────────┼──────────────────────────────┤
// │ Runs in a browser tab   │ Runs on server / terminal    │
// │ Has window, document    │ Has process, global          │
// │ Has DOM / BOM APIs      │ Has fs, os, http, path, etc. │
// │ Cannot access files     │ Can read/write files         │
// │ Sandboxed (security)    │ Full OS access               │
// │ Built-in fetch / XHR    │ fetch (v18+), http module    │
// │ localStorage/cookies    │ No browser storage           │
// │ ES Modules by default   │ CommonJS by default          │
// └─────────────────────────┴──────────────────────────────┘
//
// Node.js is used for:
//   - REST API / web servers (Express, Fastify)
//   - CLI tools (npm, jest, playwright, webpack)
//   - File processing scripts
//   - Real-time apps (chat, live updates via WebSocket)
//   - Test automation frameworks (Jest, Playwright, Cypress)

// ============================================================
// TOPIC 2: Node.js Event Loop Deep Dive
// ============================================================
// The Event Loop lets Node.js do non-blocking I/O despite being
// single-threaded - by offloading work to the OS/libuv thread pool.
//
// Execution Order (phases):
//
//  ┌─────────────────────────────────────┐
//  │           Call Stack                │ ← Sync code runs here first
//  └─────────────────────────────────────┘
//            ↓ (when stack is empty)
//  ┌─────────────────────────────────────┐
//  │  1. Microtask Queue                 │ ← Promise.then(), queueMicrotask()
//  │     (highest priority after sync)   │   process.nextTick() runs BEFORE this
//  └─────────────────────────────────────┘
//            ↓
//  ┌─────────────────────────────────────┐
//  │  Event Loop Phases (macrotasks):    │
//  │  2. timers      setTimeout/Interval │
//  │  3. pending     I/O callbacks       │
//  │  4. idle/prepare (internal)         │
//  │  5. poll        incoming I/O        │
//  │  6. check       setImmediate()      │
//  │  7. close       socket.on('close')  │
//  └─────────────────────────────────────┘

console.log("=== Event Loop Order Demo ===");

console.log("1. Sync - start");                           // runs first

process.nextTick(() =>
  console.log("3. process.nextTick")                      // before microtasks
);

Promise.resolve().then(() =>
  console.log("4. Promise microtask")                     // microtask queue
);

setTimeout(() =>
  console.log("6. setTimeout(0)"), 0                      // timer phase
);

setImmediate(() =>
  console.log("7. setImmediate")                          // check phase
);

console.log("2. Sync - end");                             // still sync

// Output order: 1 → 2 → 3 → 4 → 6 → 7
// (process.nextTick before Promise; setTimeout vs setImmediate order
//  can vary slightly depending on system load when not inside I/O)

// ============================================================
// TOPIC 3: Global Objects
// ============================================================

console.log("\n=== Global Objects ===");

// __dirname  - absolute path to the directory containing this file
// __filename - absolute path to this file
console.log("__dirname :", __dirname);
console.log("__filename:", __filename);

// process - info about the current Node.js process
console.log("\n--- process ---");
console.log("Node version  :", process.version);
console.log("Platform      :", process.platform);       // win32 / linux / darwin
console.log("Architecture  :", process.arch);           // x64 / arm64
console.log("PID           :", process.pid);
console.log("Working dir   :", process.cwd());
console.log("Uptime (sec)  :", process.uptime().toFixed(3));

// process.env - environment variables
process.env.APP_NAME = "Day17Demo";                     // set a variable
console.log("APP_NAME      :", process.env.APP_NAME);
console.log("NODE_ENV      :", process.env.NODE_ENV ?? "not set");

// process.memoryUsage()
const mem = process.memoryUsage();
console.log("Heap Used     :", (mem.heapUsed  / 1024 / 1024).toFixed(2) + " MB");
console.log("Heap Total    :", (mem.heapTotal / 1024 / 1024).toFixed(2) + " MB");

// process.exit() - terminate with exit code (0 = success, non-zero = error)
// process.exit(0); // Don't run here - would stop the script

// global - Node.js equivalent of window in browsers
global.myAppVersion = "1.0.0";
console.log("global.myAppVersion:", global.myAppVersion);

// ============================================================
// TOPIC 4A: Built-in Module - fs (File System)
// ============================================================

console.log("\n=== fs Module ===");

// Ensure a temp folder exists for our practice files
const tempDir = path.join(__dirname, "temp");
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
  console.log("Created temp directory:", tempDir);
}

// ---- Synchronous fs (blocks the thread - use only for scripts/startup) ----

// writeFileSync - create or overwrite a file
const syncFile = path.join(tempDir, "sync_demo.txt");
fs.writeFileSync(syncFile, "Hello from writeFileSync!\nLine 2\nLine 3", "utf8");
console.log("writeFileSync: file written");

// readFileSync - read entire file content
const syncContent = fs.readFileSync(syncFile, "utf8");
console.log("readFileSync:", syncContent.split("\n")[0]); // first line

// appendFileSync - add content without erasing
fs.appendFileSync(syncFile, "\nLine 4 (appended)", "utf8");

// statSync - get file metadata
const stats = fs.statSync(syncFile);
console.log("File size     :", stats.size, "bytes");
console.log("Is file?      :", stats.isFile());
console.log("Is directory? :", stats.isDirectory());

// readdirSync - list directory contents
const dirContents = fs.readdirSync(__dirname);
console.log("Dir contents  :", dirContents);

// ---- Asynchronous fs with callbacks (old style, non-blocking) ----

const callbackFile = path.join(tempDir, "callback_demo.txt");

fs.writeFile(callbackFile, "Written with callback style\n", "utf8", (err) => {
  if (err) {
    console.error("writeFile error:", err.message);
    return;
  }
  console.log("writeFile (callback): done");

  // Read inside the callback to ensure write completed first
  fs.readFile(callbackFile, "utf8", (err, data) => {
    if (err) { console.error("readFile error:", err.message); return; }
    console.log("readFile  (callback):", data.trim());

    // appendFile
    fs.appendFile(callbackFile, "Appended line\n", "utf8", (err) => {
      if (err) { console.error("appendFile error:", err.message); return; }
      console.log("appendFile (callback): done");
    });
  });
});

// ---- Promise-based fs (modern, clean - use with async/await) ----

async function demoFsPromises() {
  const promiseFile = path.join(tempDir, "promise_demo.txt");

  try {
    // writeFile
    await fsP.writeFile(promiseFile, "Line A\nLine B\nLine C\n", "utf8");
    console.log("\nfsP.writeFile: done");

    // readFile
    const content = await fsP.readFile(promiseFile, "utf8");
    console.log("fsP.readFile lines:", content.trim().split("\n").length);

    // appendFile
    await fsP.appendFile(promiseFile, "Line D\n", "utf8");

    // rename a file
    const renamedFile = path.join(tempDir, "promise_renamed.txt");
    await fsP.rename(promiseFile, renamedFile);
    console.log("fsP.rename: done");

    // copyFile
    const copiedFile = path.join(tempDir, "promise_copy.txt");
    await fsP.copyFile(renamedFile, copiedFile);
    console.log("fsP.copyFile: done");

    // readdir
    const files = await fsP.readdir(tempDir);
    console.log("temp/ contents:", files);

    // unlink (delete a file)
    await fsP.unlink(copiedFile);
    console.log("fsP.unlink: deleted copy");

  } catch (err) {
    console.error("fs promise error:", err.message);
  }
}

// ---- Streams - for large files (memory efficient) ----

function demoStreams() {
  const src  = path.join(tempDir, "sync_demo.txt");
  const dest = path.join(tempDir, "stream_copy.txt");

  const readable = fs.createReadStream(src,  { encoding: "utf8" });
  const writable = fs.createWriteStream(dest, { encoding: "utf8" });

  // Pipe: automatically manages backpressure
  readable.pipe(writable);

  readable.on("data",  chunk  => console.log(`\nStream chunk (${chunk.length} bytes): "${chunk.slice(0,20)}..."`));
  readable.on("end",   ()     => console.log("Stream read complete"));
  writable.on("finish",()     => console.log("Stream write complete"));
  readable.on("error", err    => console.error("Stream read error:", err.message));
}

// ============================================================
// TOPIC 4B: Built-in Module - path
// ============================================================

console.log("\n=== path Module ===");

const samplePath = "C:\\Users\\Alice\\projects\\app\\src\\index.js";
const posixPath  = "/home/alice/projects/app/src/index.js";

// path.basename - filename with or without extension
console.log("basename      :", path.basename(samplePath));           // index.js
console.log("basename(noext):", path.basename(samplePath, ".js"));   // index

// path.extname - file extension
console.log("extname       :", path.extname(samplePath));            // .js

// path.dirname - directory portion
console.log("dirname       :", path.dirname(samplePath));

// path.join - joins path segments (OS-aware separator)
const joined = path.join("users", "alice", "docs", "file.txt");
console.log("join          :", joined);

// path.resolve - resolves to an absolute path
const resolved = path.resolve("Day17_NodeJS", "temp", "test.txt");
console.log("resolve       :", resolved);

// path.parse - break path into components
const parsed = path.parse(samplePath);
console.log("parse         :", parsed);
// { root: 'C:\\', dir: '...', base: 'index.js', ext: '.js', name: 'index' }

// path.format - build path from components (inverse of parse)
const formatted = path.format({ dir: "C:\\Users\\Alice", name: "app", ext: ".js" });
console.log("format        :", formatted);                           // C:\Users\Alice\app.js

// path.isAbsolute
console.log("isAbsolute    :", path.isAbsolute(samplePath));         // true
console.log("isAbsolute    :", path.isAbsolute("relative/path"));    // false

// path.relative - relative path between two paths
const from = "/home/alice/projects";
const to   = "/home/alice/projects/app/src/index.js";
console.log("relative      :", path.relative(from, to));            // app/src/index.js

// path.sep / path.delimiter
console.log("sep           :", JSON.stringify(path.sep));           // "\\" on Windows, "/" on Unix
console.log("delimiter     :", JSON.stringify(path.delimiter));     // ";" on Windows, ":" on Unix

// ============================================================
// TOPIC 4C: Built-in Module - os
// ============================================================

console.log("\n=== os Module ===");

console.log("platform      :", os.platform());   // win32 / linux / darwin
console.log("type          :", os.type());        // Windows_NT / Linux / Darwin
console.log("arch          :", os.arch());        // x64 / arm64
console.log("release       :", os.release());     // OS version string
console.log("hostname      :", os.hostname());    // machine name

// Memory
const totalMem  = (os.totalmem()  / 1024 / 1024 / 1024).toFixed(2);
const freeMem   = (os.freemem()   / 1024 / 1024 / 1024).toFixed(2);
console.log(`memory        : ${freeMem} GB free / ${totalMem} GB total`);

// CPUs
const cpus = os.cpus();
console.log("cpu count     :", cpus.length);
console.log("cpu model     :", cpus[0].model);
console.log("cpu speed     :", cpus[0].speed, "MHz");

// User / home directory
const userInfo = os.userInfo();
console.log("username      :", userInfo.username);
console.log("home dir      :", os.homedir());
console.log("temp dir      :", os.tmpdir());

// Network interfaces
const nets = os.networkInterfaces();
Object.entries(nets).forEach(([name, ifaces]) => {
  ifaces.forEach(iface => {
    if (iface.family === "IPv4" && !iface.internal) {
      console.log(`network       : [${name}] ${iface.address}`);
    }
  });
});

// Uptime
const upSecs = os.uptime();
const hours  = Math.floor(upSecs / 3600);
const mins   = Math.floor((upSecs % 3600) / 60);
console.log(`os uptime     : ${hours}h ${mins}m`);

// EOL (end-of-line character)
console.log("EOL           :", JSON.stringify(os.EOL)); // \r\n on Windows, \n on Unix

// ============================================================
// TOPIC 4D: Built-in Module - events (EventEmitter)
// ============================================================

console.log("\n=== events Module ===");

// Node.js EventEmitter is the foundation of its async pattern.
// Many core modules (fs streams, http, net) extend EventEmitter.

const myEmitter = new EventEmitter();

// on() - register a persistent listener
myEmitter.on("data", (payload) => {
  console.log("on('data') received:", payload);
});

// once() - fires only on the first emit, then auto-removes
myEmitter.once("connected", (server) => {
  console.log("once('connected'):", server, "(will not fire again)");
});

// emit() - trigger an event
myEmitter.emit("data", { id: 1, value: "Hello" });
myEmitter.emit("data", { id: 2, value: "World" });

myEmitter.emit("connected", "db.example.com:5432");
myEmitter.emit("connected", "db.example.com:5432"); // silent

// off() / removeListener() - unsubscribe
const onError = (err) => console.error("Error event:", err.message);
myEmitter.on("error", onError);
myEmitter.emit("error", new Error("Connection refused"));
myEmitter.off("error", onError);
// Note: unhandled 'error' events crash Node.js - always handle them!

// listenerCount / eventNames
console.log("Listener count for 'data':", myEmitter.listenerCount("data"));
console.log("Registered events        :", myEmitter.eventNames());

// setMaxListeners - default is 10; increase to avoid warnings
myEmitter.setMaxListeners(20);

// Extending EventEmitter - the proper Node.js way
class FileWatcher extends EventEmitter {
  #watchInterval = null;
  #filePath;
  #lastSize;

  constructor(filePath) {
    super();
    this.#filePath = filePath;
    this.#lastSize = 0;
  }

  start(intervalMs = 1000) {
    if (this.#watchInterval) return this;

    this.emit("start", this.#filePath);

    this.#watchInterval = setInterval(() => {
      try {
        if (!fs.existsSync(this.#filePath)) {
          this.emit("missing", this.#filePath);
          return;
        }
        const stats    = fs.statSync(this.#filePath);
        const newSize  = stats.size;

        if (newSize !== this.#lastSize) {
          const diff = newSize - this.#lastSize;
          this.emit("change", {
            file:     this.#filePath,
            oldSize:  this.#lastSize,
            newSize,
            diff:     diff > 0 ? `+${diff}` : `${diff}`,
          });
          this.#lastSize = newSize;
        }
      } catch (err) {
        this.emit("error", err);
      }
    }, intervalMs);

    return this;
  }

  stop() {
    clearInterval(this.#watchInterval);
    this.#watchInterval = null;
    this.emit("stop", this.#filePath);
    return this;
  }
}

// Demo FileWatcher
const watchTarget = path.join(tempDir, "sync_demo.txt");
const watcher = new FileWatcher(watchTarget);

watcher
  .on("start",   (file)   => console.log(`\nWatcher started: ${path.basename(file)}`))
  .on("change",  (info)   => console.log(`Watcher change : size ${info.oldSize}→${info.newSize} (${info.diff} bytes)`))
  .on("missing", (file)   => console.log(`Watcher missing: ${file}`))
  .on("stop",    (file)   => console.log(`Watcher stopped: ${path.basename(file)}`))
  .on("error",   (err)    => console.error("Watcher error  :", err.message));

watcher.start(200);

// Modify the watched file after a delay to trigger "change"
setTimeout(() => {
  fs.appendFileSync(watchTarget, "\nWatcher detected this change!");
}, 400);

// Stop watcher after demo
setTimeout(() => watcher.stop(), 900);

// ============================================================
// TOPIC 5: npm & package.json
// ============================================================

console.log("\n=== npm & package.json ===");

// package.json is the project manifest - tracks metadata,
// dependencies, and scripts.
//
// COMMANDS:
//   npm init              - interactive setup (prompts)
//   npm init -y           - skip prompts, use defaults
//
// INSTALLING PACKAGES:
//   npm install lodash              - production dependency
//   npm install -D jest             - devDependency (--save-dev)
//   npm install -g typescript       - global install
//   npm install lodash@4.17.21      - specific version
//   npm install                     - install all from package.json
//
// UNINSTALLING:
//   npm uninstall lodash
//   npm uninstall -D jest
//
// VERSION SPECIFIERS in package.json:
//   "^4.17.21"  - compatible: 4.x.x (minor + patch updates ok)
//   "~4.17.21"  - patch only: 4.17.x
//   "4.17.21"   - exact version, no updates
//   "*"         - latest (dangerous - avoid in production)
//
// SAMPLE package.json:
const packageJsonExample = {
  name:        "day17-nodejs-demo",
  version:     "1.0.0",
  description: "Node.js fundamentals training",
  main:        "NodeJS_Fundamentals.js",
  scripts: {
    start:     "node NodeJS_Fundamentals.js",
    dev:       "nodemon NodeJS_Fundamentals.js",
    test:      "jest",
    "test:watch": "jest --watch",
    lint:      "eslint .",
    build:     "tsc",
  },
  keywords:    ["nodejs", "training"],
  author:      "Trainee",
  license:     "MIT",
  dependencies: {
    "axios":   "^1.6.0",
  },
  devDependencies: {
    "jest":      "^29.0.0",
    "nodemon":   "^3.0.0",
    "eslint":    "^8.0.0",
  },
};
console.log("package.json structure:\n", JSON.stringify(packageJsonExample, null, 2));

// Reading your own package.json at runtime
try {
  const pkgPath = path.join(__dirname, "..", "package.json");
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    console.log("\nProject package.json name   :", pkg.name);
    console.log("Project package.json version:", pkg.version);
  } else {
    console.log("\n(No package.json found in parent - run npm init to create one)");
  }
} catch (e) {
  console.log("(package.json not readable)");
}

// ============================================================
// TOPIC 6: Reading Command-Line Arguments (process.argv)
// ============================================================

console.log("\n=== process.argv ===");

// process.argv is an array:
//   [0] = path to node executable
//   [1] = path to script file
//   [2+] = arguments passed by user
//
// Example: node script.js hello world --flag value
//   process.argv[2] = "hello"
//   process.argv[3] = "world"
//   process.argv[4] = "--flag"
//   process.argv[5] = "value"

console.log("Full argv:", process.argv);
console.log("Node path:", process.argv[0]);
console.log("Script   :", process.argv[1]);
console.log("Args     :", process.argv.slice(2)); // user-provided args

// Simple argv parser
function parseArgs(argv) {
  const args = argv.slice(2); // skip node + script path
  const result = { _: [] };   // _: positional args

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      // If next arg exists and isn't a flag, treat as value
      if (args[i + 1] && !args[i + 1].startsWith("-")) {
        result[key] = args[++i];
      } else {
        result[key] = true; // boolean flag
      }
    } else if (arg.startsWith("-")) {
      const key = arg.slice(1);
      result[key] = args[i + 1] && !args[i + 1].startsWith("-")
        ? args[++i]
        : true;
    } else {
      result._.push(arg); // positional
    }
  }
  return result;
}

const parsed = parseArgs(process.argv);
console.log("Parsed args:", parsed);
// Run: node NodeJS_Fundamentals.js greet --name Alice --verbose
// → { _: ["greet"], name: "Alice", verbose: true }

// ============================================================
// ============================================================
// PRACTICE EXERCISES
// ============================================================
// ============================================================

// ============================================================
// PRACTICE 1: Read and Write Files using fs module
// ============================================================

async function practiceFileSystem() {
  console.log("\n=============================");
  console.log("PRACTICE 1: File System Operations");
  console.log("=============================");

  const dataDir = path.join(tempDir, "data");
  await fsP.mkdir(dataDir, { recursive: true });

  // --- 1. Write a JSON data file ---
  const students = [
    { id: 1, name: "Alice",  score: 92, grade: "A" },
    { id: 2, name: "Bob",    score: 78, grade: "B" },
    { id: 3, name: "Carol",  score: 88, grade: "B+" },
    { id: 4, name: "Dave",   score: 65, grade: "D" },
    { id: 5, name: "Eve",    score: 95, grade: "A+" },
  ];

  const studentsFile = path.join(dataDir, "students.json");
  await fsP.writeFile(studentsFile, JSON.stringify(students, null, 2), "utf8");
  console.log("Written:", studentsFile);

  // --- 2. Read and process the JSON file ---
  const raw     = await fsP.readFile(studentsFile, "utf8");
  const loaded  = JSON.parse(raw);
  const passing = loaded.filter(s => s.score >= 70);
  const avg     = (loaded.reduce((sum, s) => sum + s.score, 0) / loaded.length).toFixed(1);

  console.log(`Loaded ${loaded.length} students. Average score: ${avg}`);
  console.log("Passing:", passing.map(s => s.name).join(", "));

  // --- 3. Append a log entry ---
  const logFile = path.join(dataDir, "app.log");
  const entries = [
    `[${new Date().toISOString()}] INFO  App started`,
    `[${new Date().toISOString()}] INFO  Loaded ${loaded.length} students`,
    `[${new Date().toISOString()}] INFO  Average score: ${avg}`,
    `[${new Date().toISOString()}] WARN  ${loaded.length - passing.length} student(s) below passing`,
  ];

  for (const entry of entries) {
    await fsP.appendFile(logFile, entry + "\n", "utf8");
  }
  console.log("Log written:", logFile);

  // --- 4. Read log back and display ---
  const logContent = await fsP.readFile(logFile, "utf8");
  console.log("\nLog file contents:");
  logContent.trim().split("\n").forEach(line => console.log(" ", line));

  // --- 5. Copy a file ---
  const backupFile = path.join(dataDir, "students.backup.json");
  await fsP.copyFile(studentsFile, backupFile);
  console.log("\nBackup created:", backupFile);

  // --- 6. Read directory and print file sizes ---
  const files = await fsP.readdir(dataDir);
  console.log("\nFiles in data/:");
  for (const file of files) {
    const stat = await fsP.stat(path.join(dataDir, file));
    console.log(`  ${file.padEnd(30)} ${stat.size} bytes`);
  }

  // --- 7. Update a record and re-save ---
  const updatedStudents = loaded.map(s =>
    s.name === "Dave"
      ? { ...s, score: 72, grade: "C", note: "Re-graded after appeal" }
      : s
  );
  await fsP.writeFile(studentsFile, JSON.stringify(updatedStudents, null, 2), "utf8");
  console.log("\nUpdated Dave's record and re-saved.");

  // --- 8. Watch a file for changes (brief demo) ---
  console.log("\nWatching students.json for 1 second...");
  const ac = new AbortController();
  const watchPromise = (async () => {
    try {
      const watcher2 = fsP.watch(studentsFile, { signal: ac.signal });
      for await (const event of watcher2) {
        console.log(`  File event: ${event.eventType} on ${event.filename}`);
      }
    } catch (err) {
      if (err.name !== "AbortError") throw err;
    }
  })();

  // Trigger a change
  setTimeout(async () => {
    await fsP.appendFile(studentsFile, "", "utf8"); // touch
  }, 300);

  setTimeout(() => ac.abort(), 1000);
  await watchPromise;

  console.log("File watch demo complete.");
}

// ============================================================
// PRACTICE 3: Custom EventEmitter
// ============================================================
// (Practice 2 - the CLI tool - is in the separate cli_tool.js file)

function practiceEventEmitter() {
  console.log("\n=============================");
  console.log("PRACTICE 3: Custom EventEmitter");
  console.log("=============================");

  // Build a TaskQueue that emits events as tasks run
  class TaskQueue extends EventEmitter {
    #queue    = [];
    #running  = false;
    #concurrency;
    #active   = 0;
    #completed = 0;
    #failed   = 0;

    constructor(concurrency = 1) {
      super();
      this.#concurrency = concurrency;
    }

    add(name, taskFn) {
      this.#queue.push({ name, taskFn });
      this.emit("queued", { name, queueSize: this.#queue.length });
      this.#drain();
      return this;
    }

    #drain() {
      while (this.#active < this.#concurrency && this.#queue.length > 0) {
        const { name, taskFn } = this.#queue.shift();
        this.#active++;
        this.emit("start", { name, active: this.#active });

        const startTime = Date.now();

        Promise.resolve()
          .then(() => taskFn())
          .then(result => {
            this.#active--;
            this.#completed++;
            const duration = Date.now() - startTime;
            this.emit("done", { name, result, duration, completed: this.#completed });
            this.#drain();
            if (this.#active === 0 && this.#queue.length === 0) {
              this.emit("idle", { completed: this.#completed, failed: this.#failed });
            }
          })
          .catch(err => {
            this.#active--;
            this.#failed++;
            this.emit("error", { name, error: err.message, failed: this.#failed });
            this.#drain();
            if (this.#active === 0 && this.#queue.length === 0) {
              this.emit("idle", { completed: this.#completed, failed: this.#failed });
            }
          });
      }
    }

    get stats() {
      return {
        queued:    this.#queue.length,
        active:    this.#active,
        completed: this.#completed,
        failed:    this.#failed,
      };
    }
  }

  // Create a task queue with concurrency of 2
  const queue = new TaskQueue(2);

  queue
    .on("queued", ({ name, queueSize }) =>
      console.log(`  [QUEUED]  ${name} (queue size: ${queueSize})`)
    )
    .on("start", ({ name, active }) =>
      console.log(`  [START]   ${name} (active: ${active})`)
    )
    .on("done", ({ name, result, duration }) =>
      console.log(`  [DONE]    ${name} → "${result}" (${duration}ms)`)
    )
    .on("error", ({ name, error }) =>
      console.log(`  [ERROR]   ${name} → ${error}`)
    )
    .on("idle", ({ completed, failed }) =>
      console.log(`  [IDLE]    All done! Completed: ${completed}, Failed: ${failed}`)
    );

  // Simulate async tasks
  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  queue.add("Task A", async () => { await delay(50);  return "A complete"; });
  queue.add("Task B", async () => { await delay(80);  return "B complete"; });
  queue.add("Task C", async () => { await delay(30);  return "C complete"; });
  queue.add("Task D", async () => { throw new Error("D failed intentionally"); });
  queue.add("Task E", async () => { await delay(40);  return "E complete"; });

  // Also demonstrate Node's built-in EventEmitter patterns

  // --- HTTPServer-like emitter ---
  class MockServer extends EventEmitter {
    #port;
    #requests = 0;
    #interval = null;

    listen(port) {
      this.#port = port;
      this.emit("listening", { port, pid: process.pid });

      // Simulate incoming requests
      let count = 0;
      this.#interval = setInterval(() => {
        count++;
        this.#requests++;
        const methods = ["GET", "POST", "PUT", "DELETE"];
        const paths   = ["/api/users", "/api/products", "/health", "/api/orders"];
        const method  = methods[Math.floor(Math.random() * methods.length)];
        const urlPath = paths[Math.floor(Math.random() * paths.length)];

        this.emit("request", {
          id:     this.#requests,
          method,
          path:   urlPath,
          time:   new Date().toISOString(),
        });

        if (count >= 4) {
          clearInterval(this.#interval);
          this.emit("close", { totalRequests: this.#requests });
        }
      }, 150);

      return this;
    }
  }

  console.log("\n--- MockServer EventEmitter ---");
  const server = new MockServer();

  server
    .on("listening", ({ port, pid }) =>
      console.log(`  Server listening on :${port} (PID ${pid})`)
    )
    .on("request", ({ id, method, path }) =>
      console.log(`  ${String(id).padStart(3)}. ${method.padEnd(6)} ${path}`)
    )
    .on("close",    ({ totalRequests }) =>
      console.log(`  Server closed after ${totalRequests} requests`)
    );

  server.listen(3000);
}

// ============================================================
// Run all async demos
// ============================================================

async function main() {
  // Run fs promises demo
  await demoFsPromises();

  // Run streams demo (sync setup, async completion)
  demoStreams();

  // Run practices
  await practiceFileSystem();

  // EventEmitter practice (has internal timers - runs async)
  practiceEventEmitter();
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});
