// ============================================================
// DAY 17 - PRACTICE 2: Simple CLI Tool
// ============================================================
// A command-line tool for managing a to-do list stored as JSON.
//
// Usage:
//   node cli_tool.js <command> [options]
//
// Commands:
//   add    <task>            Add a new task
//   list   [--filter done|pending|all]
//   done   <id>             Mark task as complete
//   remove <id>             Delete a task
//   clear                   Remove all completed tasks
//   stats                   Show summary stats
//
// Examples:
//   node cli_tool.js add "Buy groceries"
//   node cli_tool.js add "Write report" --priority high
//   node cli_tool.js list
//   node cli_tool.js list --filter done
//   node cli_tool.js done 1
//   node cli_tool.js remove 2
//   node cli_tool.js stats
//   node cli_tool.js clear
// ============================================================

"use strict";

const fs   = require("fs");
const path = require("path");

// ============================================================
// Configuration
// ============================================================

const DATA_FILE = path.join(__dirname, "temp", "todo_data.json");
const COLORS = {
  reset:  "\x1b[0m",
  bold:   "\x1b[1m",
  dim:    "\x1b[2m",
  red:    "\x1b[31m",
  green:  "\x1b[32m",
  yellow: "\x1b[33m",
  blue:   "\x1b[34m",
  cyan:   "\x1b[36m",
  white:  "\x1b[37m",
};

// Colorize output helper
const c = (color, text) => `${COLORS[color]}${text}${COLORS.reset}`;

// ============================================================
// Argument Parser
// ============================================================

function parseArgs(argv) {
  const args = argv.slice(2);
  const result = {
    command:    args[0] ?? null,
    positional: [],
    flags:      {},
  };

  for (let i = 1; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      result.flags[key] = (args[i + 1] && !args[i + 1].startsWith("-"))
        ? args[++i]
        : true;
    } else if (arg.startsWith("-")) {
      const key = arg.slice(1);
      result.flags[key] = (args[i + 1] && !args[i + 1].startsWith("-"))
        ? args[++i]
        : true;
    } else {
      result.positional.push(arg);
    }
  }

  return result;
}

// ============================================================
// Data Layer - load/save tasks from JSON file
// ============================================================

function ensureDataDir() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadTasks() {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), "utf8");
}

function generateId(tasks) {
  return tasks.length === 0
    ? 1
    : Math.max(...tasks.map(t => t.id)) + 1;
}

// ============================================================
// CLI Commands
// ============================================================

const commands = {

  // ---- add <task text> [--priority low|medium|high] [--due YYYY-MM-DD] ----
  add({ positional, flags }, tasks) {
    const text = positional.join(" ").trim();
    if (!text) {
      return error("Usage: node cli_tool.js add <task text> [--priority high|medium|low]");
    }

    const priority = ["high", "medium", "low"].includes(flags.priority)
      ? flags.priority
      : "medium";

    const task = {
      id:        generateId(tasks),
      text,
      done:      false,
      priority,
      due:       flags.due ?? null,
      createdAt: new Date().toISOString(),
      doneAt:    null,
    };

    tasks.push(task);
    saveTasks(tasks);

    const priorityColor = { high: "red", medium: "yellow", low: "cyan" }[priority];
    console.log(
      c("green", "✓") + " Added task " +
      c("bold",  `#${task.id}`) + ": " +
      text +
      " [" + c(priorityColor, priority) + "]"
    );
    return tasks;
  },

  // ---- list [--filter all|done|pending] [--sort priority|id|created] ----
  list({ flags }, tasks) {
    const filter = flags.filter ?? "all";
    const sort   = flags.sort   ?? "id";

    let filtered = tasks.filter(t => {
      if (filter === "done")    return  t.done;
      if (filter === "pending") return !t.done;
      return true;
    });

    filtered.sort((a, b) => {
      if (sort === "priority") {
        const order = { high: 0, medium: 1, low: 2 };
        return order[a.priority] - order[b.priority];
      }
      if (sort === "created") return new Date(a.createdAt) - new Date(b.createdAt);
      return a.id - b.id;
    });

    if (filtered.length === 0) {
      console.log(c("dim", `No tasks found (filter: ${filter})`));
      return tasks;
    }

    console.log(c("bold", `\n  Tasks (filter: ${filter}, sort: ${sort})`));
    console.log(c("dim", "  " + "─".repeat(60)));

    filtered.forEach(task => {
      const status   = task.done
        ? c("green",  "✓")
        : c("yellow", "○");
      const idStr    = c("dim", `#${String(task.id).padStart(3)}`);
      const textStr  = task.done
        ? c("dim", task.text)
        : c("white", task.text);
      const priColor = { high: "red", medium: "yellow", low: "cyan" }[task.priority];
      const priStr   = c(priColor, `[${task.priority}]`);
      const dueStr   = task.due ? c("blue", ` due:${task.due}`) : "";
      const doneStr  = task.doneAt
        ? c("dim", ` ✓${task.doneAt.slice(0, 10)}`)
        : "";

      console.log(`  ${status} ${idStr} ${textStr} ${priStr}${dueStr}${doneStr}`);
    });

    const done    = tasks.filter(t =>  t.done).length;
    const pending = tasks.filter(t => !t.done).length;
    console.log(c("dim", "  " + "─".repeat(60)));
    console.log(c("dim", `  Total: ${tasks.length} | `) +
                c("green", `Done: ${done}`) + c("dim", " | ") +
                c("yellow", `Pending: ${pending}`));
    return tasks;
  },

  // ---- done <id> ----
  done({ positional }, tasks) {
    const id = parseInt(positional[0]);
    if (!id) return error("Usage: node cli_tool.js done <id>");

    const task = tasks.find(t => t.id === id);
    if (!task) return error(`Task #${id} not found`);
    if (task.done) {
      console.log(c("yellow", `Task #${id} is already done: "${task.text}"`));
      return tasks;
    }

    task.done   = true;
    task.doneAt = new Date().toISOString();
    saveTasks(tasks);

    console.log(c("green", "✓") + ` Task #${id} marked as done: "${task.text}"`);
    return tasks;
  },

  // ---- remove <id> ----
  remove({ positional }, tasks) {
    const id = parseInt(positional[0]);
    if (!id) return error("Usage: node cli_tool.js remove <id>");

    const idx = tasks.findIndex(t => t.id === id);
    if (idx === -1) return error(`Task #${id} not found`);

    const [removed] = tasks.splice(idx, 1);
    saveTasks(tasks);

    console.log(c("red", "✗") + ` Removed task #${id}: "${removed.text}"`);
    return tasks;
  },

  // ---- clear ----
  clear(_, tasks) {
    const before  = tasks.length;
    const updated = tasks.filter(t => !t.done);
    const removed = before - updated.length;

    if (removed === 0) {
      console.log(c("dim", "No completed tasks to clear."));
      return tasks;
    }

    saveTasks(updated);
    console.log(c("green", "✓") + ` Cleared ${removed} completed task(s). ${updated.length} remaining.`);
    return updated;
  },

  // ---- stats ----
  stats(_, tasks) {
    const total   = tasks.length;
    const done    = tasks.filter(t =>  t.done).length;
    const pending = tasks.filter(t => !t.done).length;
    const high    = tasks.filter(t => !t.done && t.priority === "high").length;
    const overdue = tasks.filter(t => !t.done && t.due && new Date(t.due) < new Date()).length;

    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const bar = "█".repeat(Math.round(pct / 5)) + "░".repeat(20 - Math.round(pct / 5));

    console.log(c("bold", "\n  📊 Task Statistics"));
    console.log(c("dim", "  " + "─".repeat(40)));
    console.log(`  Total tasks    : ${c("bold",  String(total))}`);
    console.log(`  Completed      : ${c("green", String(done))}`);
    console.log(`  Pending        : ${c("yellow",String(pending))}`);
    console.log(`  High priority  : ${high > 0 ? c("red", String(high)) : c("dim", "0")}`);
    console.log(`  Overdue        : ${overdue > 0 ? c("red", String(overdue)) : c("dim", "0")}`);
    console.log(`  Progress       : [${c("green", bar)}] ${pct}%`);
    console.log(c("dim", "  " + "─".repeat(40)));
    console.log(`  Data file      : ${c("dim", DATA_FILE)}`);
    return tasks;
  },

  // ---- help ----
  help() {
    console.log(`
${c("bold", "  📋 CLI Todo Manager")}
${c("dim",  "  " + "─".repeat(50))}

  ${c("cyan", "Commands:")}

  ${c("yellow", "add")} <task> ${c("dim", "[--priority high|medium|low] [--due YYYY-MM-DD]")}
      Add a new task

  ${c("yellow", "list")} ${c("dim", "[--filter all|done|pending] [--sort id|priority|created]")}
      List tasks (default: all, sorted by id)

  ${c("yellow", "done")} <id>
      Mark a task as completed

  ${c("yellow", "remove")} <id>
      Permanently delete a task

  ${c("yellow", "clear")}
      Remove all completed tasks

  ${c("yellow", "stats")}
      Show task statistics

  ${c("yellow", "help")}
      Show this help message

  ${c("cyan", "Examples:")}
  ${c("dim", "  node cli_tool.js add \"Buy groceries\"")}
  ${c("dim", "  node cli_tool.js add \"Finish report\" --priority high --due 2026-06-01")}
  ${c("dim", "  node cli_tool.js list --filter pending --sort priority")}
  ${c("dim", "  node cli_tool.js done 3")}
  ${c("dim", "  node cli_tool.js stats")}
    `);
  },
};

// ============================================================
// Utilities
// ============================================================

function error(message) {
  console.error(c("red", "✗ Error: ") + message);
  process.exit(1);
}

function unknownCommand(cmd) {
  console.error(c("red", `✗ Unknown command: "${cmd}"`));
  console.log(`Run ${c("cyan", "node cli_tool.js help")} to see available commands.`);
  process.exit(1);
}

// ============================================================
// Main entry point
// ============================================================

function main() {
  const { command, positional, flags } = parseArgs(process.argv);

  if (!command || command === "help") {
    commands.help();
    return;
  }

  if (!commands[command]) {
    unknownCommand(command);
    return;
  }

  const tasks = loadTasks();
  commands[command]({ positional, flags }, tasks);
}

main();
