// ============================================================
// DAY 7 — Objects & Object Methods
// JavaScript + Playwright Training: Zero to Interview-Ready
// Trainer: Animesh Kumar
// ============================================================
// Run this file: node Day07_Objects/Objects_and_Object_Methods.js
// ============================================================

console.log("========== DAY 7: Objects & Object Methods ==========\n");

// ============================================================
// SECTION 1: What is an Object? Key-Value Pairs
// ============================================================
/*
  WHAT IS AN OBJECT?
  ───────────────────
  An object is a collection of KEY-VALUE pairs (also called properties).
  • Keys (property names) are always strings (or Symbols)
  • Values can be ANY type: string, number, boolean, array, function, another object
  • Objects are the most fundamental data structure in JavaScript
  • Almost EVERYTHING in JavaScript is an object (arrays, functions, dates, etc.)
  • Objects are REFERENCE types — variables hold a reference, not the value itself

  WHY USE OBJECTS?
  ─────────────────
  • Group related data and behavior together
  • Represent real-world entities (person, car, product, user)
  • Replace multiple related variables with one structured unit

  COMPARISON: Variables vs Object
  ────────────────────────────────
  ❌ Without object:
      let name = "Alice";
      let age  = 28;
      let city = "Mumbai";

  ✅ With object:
      const person = { name: "Alice", age: 28, city: "Mumbai" };

  MEMORY MODEL:
  ─────────────
  const person = { name: "Alice", age: 28 };

  Stack:         Heap:
  ┌────────┐     ┌──────────────────────┐
  │ person │────▶│ { name: "Alice",     │
  │ (ref)  │     │   age: 28 }          │
  └────────┘     └──────────────────────┘

  When you do: let other = person;
  Both 'other' and 'person' point to the SAME object in heap!

  OBJECT TERMINOLOGY:
  ────────────────────
  const car = {
    brand: "Toyota",      ← property (key: "brand", value: "Toyota")
    year: 2022,           ← property
    start() { ... }       ← method (a property whose value is a function)
  };
*/

console.log("--- 1. What is an Object ---");

const person = {
  name: "Alice",
  age: 28,
  city: "Mumbai",
  isEmployed: true,
  hobbies: ["reading", "coding", "hiking"],
  greet() {
    return `Hi, I'm ${this.name} from ${this.city}`;
  }
};

console.log("Person object:", person);
console.log("Type:", typeof person);       // "object"
console.log("Greeting:", person.greet());

// Reference type demonstration
const a = { x: 1 };
const b = a;         // b references SAME object
b.x = 99;
console.log("a.x after b.x=99:", a.x);  // 99 — same reference!

const c = { x: 1 };
const d = { x: 1 };
console.log("Two separate objects equal?", c === d);  // false — different references

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between primitive and reference types?
  A: Primitives (string, number, boolean, etc.) are stored by VALUE — copying creates
     an independent copy. Objects are stored by REFERENCE — copying just copies the
     memory address, so both variables point to the same object.

  Q: Are arrays and functions objects in JavaScript?
  A: Yes. typeof [] is "object", typeof function(){} is "function" but functions
     are also objects (they can have properties). Use Array.isArray() for arrays.

  MCQ:
  Q: const x={a:1}; const y=x; y.a=5; console.log(x.a)?
  a) 1   b) 5   c) undefined   d) Error
  Answer: b — same reference

  One-Word / Short:
  Q: Data structure for key-value pairs?    A: Object
  Q: typeof {} returns?                     A: "object"
  Q: Object property with function value?  A: Method
*/

// ============================================================
// SECTION 2: Creating Objects
// ============================================================
/*
  WAYS TO CREATE OBJECTS
  ──────────────────────
  ┌──────────────────────────┬──────────────────────────────────────────┐
  │ Method                   │ Description                              │
  ├──────────────────────────┼──────────────────────────────────────────┤
  │ Object literal {}        │ Most common, simplest syntax             │
  │ new Object()             │ Equivalent to {}, but verbose            │
  │ Object.create(proto)     │ Creates with specific prototype          │
  │ Constructor function     │ Pre-ES6 pattern (covered in OOP day)     │
  │ class (ES6)              │ Modern OOP syntax (covered in OOP day)   │
  │ Factory function         │ Returns new object from function         │
  └──────────────────────────┴──────────────────────────────────────────┘
*/

console.log("\n--- 2. Creating Objects ---");

// 1. Object literal — most common
const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2022,
  color: "silver"
};
console.log("Object literal:", car);

// 2. new Object() — same result, less preferred
const car2 = new Object();
car2.brand = "Honda";
car2.model = "Civic";
console.log("new Object():", car2);

// 3. Object.create(prototype)
const animalProto = {
  speak() { return `${this.name} makes a sound`; }
};
const dog = Object.create(animalProto);
dog.name = "Rex";
dog.breed = "Labrador";
console.log("Object.create:", dog.speak()); // Rex makes a sound
console.log("dog has own 'name':", dog.hasOwnProperty("name"));    // true
console.log("dog has own 'speak':", dog.hasOwnProperty("speak"));  // false (on prototype)

// 4. Factory function — returns new object each call
function createUser(name, email, role = "user") {
  return {
    name,
    email,
    role,
    createdAt: new Date().toISOString(),
    isAdmin() { return this.role === "admin"; }
  };
}
const user1 = createUser("Alice", "alice@test.com", "admin");
const user2 = createUser("Bob", "bob@test.com");
console.log("Factory user1:", user1.name, "isAdmin:", user1.isAdmin());
console.log("Factory user2:", user2.name, "isAdmin:", user2.isAdmin());
console.log("Are they the same object?", user1 === user2);  // false — each call creates new

// 5. Empty object and build up
const config = {};
config.host = "localhost";
config.port = 3000;
config.debug = true;
console.log("Built-up object:", config);

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between object literal and new Object()?
  A: Both create plain objects. Object literal {} is preferred — it's shorter,
     cleaner, and slightly more performant. new Object() is verbose and rarely used.

  Q: What does Object.create() do?
  A: Creates a new object with the specified object as its prototype.
     Useful for implementing inheritance without classes.

  MCQ:
  Q: Which is the preferred way to create objects in modern JS?
  a) new Object()   b) Object.create()   c) Object literal {}   d) constructor()
  Answer: c

  One-Word / Short:
  Q: Most common way to create object?       A: Object literal {}
  Q: Object.create() sets what on new obj?   A: Prototype
*/

// ============================================================
// SECTION 3: Accessing Properties — Dot vs Bracket Notation
// ============================================================
/*
  DOT NOTATION: obj.property
  ────────────────────────────
  • Simple, readable, preferred for static known keys
  • Key must be a valid JavaScript identifier (no spaces, no special chars, no starting digit)
  • Does NOT work with: dynamic keys, keys with spaces, number keys

  BRACKET NOTATION: obj["property"] or obj[variable]
  ────────────────────────────────────────────────────
  • Works with ANY key (string expression or variable)
  • Necessary for: dynamic keys, keys with spaces/hyphens, computed keys
  • More flexible but slightly less readable

  ┌──────────────────────────────────────────────────────────┐
  │  Use DOT when:          Use BRACKET when:                │
  │  • Key is known         • Key has spaces/special chars   │
  │  • Key is identifier    • Key is in a variable           │
  │  • Reading simple prop  • Key is computed dynamically    │
  └──────────────────────────────────────────────────────────┘
*/

console.log("\n--- 3. Dot Notation vs Bracket Notation ---");

const employee = {
  name: "Charlie",
  age: 35,
  "job title": "Senior Developer",   // key with space — needs bracket
  "project-name": "Phoenix",          // key with hyphen — needs bracket
  1: "first",                          // numeric key — needs bracket
  department: "Engineering"
};

// Dot notation
console.log("Dot - name:", employee.name);
console.log("Dot - age:", employee.age);
// employee."job title"  // SyntaxError!

// Bracket notation
console.log('Bracket - "job title":', employee["job title"]);
console.log('Bracket - "project-name":', employee["project-name"]);
console.log('Bracket - 1:', employee[1]);
console.log("Bracket - name:", employee["name"]);  // works for any key

// Dynamic key access — bracket is REQUIRED
const fields = ["name", "age", "department"];
fields.forEach(field => {
  console.log(`  ${field}: ${employee[field]}`);
});

// Dynamic key based on user input / runtime value
function getProperty(obj, key) {
  return obj[key]; // bracket is essential here — cannot use dot with variable
}
console.log("Dynamic access:", getProperty(employee, "department")); // "Engineering"

// Accessing non-existent property
console.log("Non-existent:", employee.salary);         // undefined (no error)
console.log("Optional chain:", employee?.salary);      // undefined
console.log("Nullish fallback:", employee.salary ?? "Not set"); // "Not set"

/*
  INTERVIEW Q&A
  ─────────────
  Q: When must you use bracket notation instead of dot notation?
  A: When the key has spaces, hyphens, or special characters; when the key name
     is stored in a variable; when the key is a number; when accessing dynamic keys.

  Q: What does accessing a non-existent property return?
  A: undefined — JavaScript doesn't throw an error for missing properties.
     Use optional chaining (?.) for nested access to avoid TypeError.

  MCQ:
  Q: const obj={"first name":"Alice"}; access the name?
  a) obj.first name   b) obj."first name"   c) obj["first name"]   d) obj.firstName
  Answer: c

  Q: const key="age"; obj[key] is equivalent to?
  a) obj.age   b) obj["key"]   c) obj[age]   d) Error
  Answer: a

  One-Word / Short:
  Q: Notation needed for keys with spaces?        A: Bracket
  Q: What does obj.missing return?                A: undefined
  Q: Access object property stored in variable?   A: Bracket notation
*/

// ============================================================
// SECTION 4: Adding, Updating, and Deleting Properties
// ============================================================
/*
  ADDING PROPERTIES
  ──────────────────
  • Simply assign to a new key: obj.newKey = value
  • Works even after object creation
  • Works with both dot and bracket notation

  UPDATING PROPERTIES
  ────────────────────
  • Same as adding: obj.existingKey = newValue

  DELETING PROPERTIES
  ────────────────────
  • delete operator: delete obj.key
  • Removes property completely (key + value)
  • Returns true even if property didn't exist
  • Sets property to undefined vs delete:
      obj.key = undefined → key still exists, value is undefined
      delete obj.key      → key completely removed from object

  CHECKING EXISTENCE
  ───────────────────
  • 'key' in obj     → true if key exists (even if value is undefined)
  • obj.hasOwnProperty('key') → true if OWN property (not inherited)
  • obj.key !== undefined → unreliable (key might exist with undefined value)
*/

console.log("\n--- 4. Adding, Updating, Deleting Properties ---");

const student = {
  name: "Diana",
  grade: "A",
  score: 92
};
console.log("Initial:", student);

// Adding
student.email = "diana@school.com";
student["phone"] = "9876543210";
console.log("After adding:", student);

// Updating
student.score = 95;
student["grade"] = "A+";
console.log("After updating:", student);

// Deleting
delete student.phone;
console.log("After deleting phone:", student);
console.log("delete returns:", delete student.nonExistent);  // true (even for missing keys)

// undefined vs delete
const obj1 = { a: 1, b: 2, c: 3 };
obj1.b = undefined;
delete obj1.c;
console.log("obj1 after:", obj1);           // { a: 1, b: undefined }
console.log("'b' in obj1:", "b" in obj1);   // true (key exists with undefined value)
console.log("'c' in obj1:", "c" in obj1);   // false (key deleted)

// 'in' operator vs hasOwnProperty
function Animal(name) { this.name = name; }
Animal.prototype.type = "animal";
const cat = new Animal("Whiskers");
console.log("'name' in cat:", "name" in cat);               // true (own)
console.log("'type' in cat:", "type" in cat);               // true (inherited!)
console.log("cat.hasOwnProperty('name'):", cat.hasOwnProperty("name")); // true
console.log("cat.hasOwnProperty('type'):", cat.hasOwnProperty("type")); // false (inherited)

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is the difference between obj.key = undefined and delete obj.key?
  A: Setting to undefined keeps the key in the object (it shows up in Object.keys(),
     loops, etc.) but the value is undefined. delete removes the key-value pair
     entirely — the key no longer exists in the object.

  Q: How do you check if a property exists on an object?
  A: 'key' in obj → checks own + inherited properties
     obj.hasOwnProperty('key') → only own properties
     obj.key !== undefined → UNRELIABLE (fails when value is intentionally undefined)

  MCQ:
  Q: const o={a:1}; delete o.b; result?
  a) Error   b) false   c) true   d) undefined
  Answer: c (delete returns true for non-existent keys too)

  One-Word / Short:
  Q: Operator to remove a property?                    A: delete
  Q: Check if key exists (own + inherited)?            A: 'in' operator
  Q: Check if own property only?                       A: hasOwnProperty()
  Q: delete returns what type?                         A: boolean
*/

// ============================================================
// SECTION 5: Nested Objects
// ============================================================
/*
  NESTED OBJECTS
  ───────────────
  Objects can contain other objects (and arrays) as values — this creates
  nested (hierarchical) data structures. Very common for representing
  complex real-world data (API responses, config files, user profiles).

  ACCESS PATTERN: obj.level1.level2.level3
  or:             obj["level1"]["level2"]

  SAFE ACCESS with Optional Chaining (?.):
  ─────────────────────────────────────────
  If any intermediate property is null/undefined, normal access throws TypeError.
  Optional chaining stops and returns undefined gracefully.

  obj.a?.b?.c  → safe: returns undefined instead of TypeError if a or b is null/undefined
*/

console.log("\n--- 5. Nested Objects ---");

const company = {
  name: "TechCorp",
  founded: 2010,
  address: {
    street: "123 MG Road",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560001",
    coordinates: {
      lat: 12.9716,
      lng: 77.5946
    }
  },
  ceo: {
    name: "Ravi Kumar",
    age: 45,
    contact: {
      email: "ravi@techcorp.com",
      phone: "9876543210"
    }
  },
  departments: ["Engineering", "Marketing", "HR", "Finance"],
  employees: [
    { id: 1, name: "Alice", role: "Developer" },
    { id: 2, name: "Bob", role: "Designer" }
  ]
};

// Accessing nested properties
console.log("Company:", company.name);
console.log("City:", company.address.city);
console.log("Latitude:", company.address.coordinates.lat);
console.log("CEO email:", company.ceo.contact.email);
console.log("First dept:", company.departments[0]);
console.log("First employee:", company.employees[0].name);

// Safe access with optional chaining
console.log("CFO name:", company.cfo?.name);            // undefined (no error)
console.log("CFO email:", company.cfo?.contact?.email); // undefined (no error)
// Without ?.: company.cfo.name → TypeError: Cannot read property of undefined

// Update nested property
company.address.city = "Mumbai";
company.ceo.contact.phone = "8765432109";
console.log("Updated city:", company.address.city);

// Add new nested structure
company.hrDept = {
  head: "Priya Sharma",
  teamSize: 10
};
console.log("HR head:", company.hrDept.head);

// Destructure nested object (covered in detail in Section 6)
const { name: compName, address: { city, state } } = company;
console.log("Destructured:", compName, city, state);

/*
  INTERVIEW Q&A
  ─────────────
  Q: How do you safely access deeply nested properties?
  A: Use optional chaining (?.) — obj?.a?.b?.c returns undefined instead of
     throwing TypeError when any intermediate value is null or undefined.

  Q: What does obj?.missing?.deep return?
  A: undefined — optional chaining short-circuits at the first null/undefined,
     preventing the TypeError that would occur with regular property access.

  MCQ:
  Q: const o={a:{b:{c:42}}}; o.a?.b?.c = ?
  a) TypeError   b) undefined   c) null   d) 42
  Answer: d

  One-Word / Short:
  Q: Operator for safe nested access?       A: ?. (optional chaining)
  Q: What error does obj.a.b throw when a is undefined?  A: TypeError
*/

// ============================================================
// SECTION 6: Object Destructuring
// ============================================================
/*
  OBJECT DESTRUCTURING
  ─────────────────────
  Extract properties from objects into variables by KEY NAME.
  Unlike array destructuring (position-based), object destructuring is NAME-based.

  Syntax: const { key1, key2 } = object;

  FEATURES:
  ┌─────────────────────────────────────────────────────────────┐
  │ Basic          const { name, age } = person;               │
  │ Rename         const { name: fullName } = person;          │
  │ Default value  const { score = 0 } = student;              │
  │ Rest           const { a, ...rest } = obj;                  │
  │ Nested         const { address: { city } } = person;       │
  │ In params      function fn({ name, age }) { }               │
  │ In loops       for (const { id, name } of users) { }       │
  └─────────────────────────────────────────────────────────────┘
*/

console.log("\n--- 6. Object Destructuring ---");

const profile = {
  firstName: "Animesh",
  lastName: "Kumar",
  age: 32,
  role: "Trainer",
  location: "Pune",
  skills: ["JavaScript", "Playwright", "Node.js"]
};

// Basic destructuring
const { firstName, lastName, age } = profile;
console.log("Basic:", firstName, lastName, age);

// Rename on destructure
const { firstName: fName, lastName: lName, role: jobTitle } = profile;
console.log("Renamed:", fName, lName, jobTitle);

// Default values
const { firstName: fn, salary = 100000, level = "Senior" } = profile;
console.log("With defaults:", fn, salary, level);  // salary & level use defaults

// Rest in destructuring
const { firstName: f1, lastName: l1, ...remaining } = profile;
console.log("Rest object:", remaining);  // { age, role, location, skills }

// Nested destructuring
const user = {
  id: 101,
  name: "Eve",
  address: {
    city: "Delhi",
    zip: "110001"
  },
  preferences: {
    theme: "dark",
    language: "en"
  }
};
const { name: uName, address: { city: uCity, zip }, preferences: { theme } } = user;
console.log("Nested:", uName, uCity, zip, theme);

// Destructuring in function parameters — very clean pattern
function displayUser({ name, role = "user", age, location = "Unknown" }) {
  console.log(`  ${name} | ${role} | Age: ${age} | Location: ${location}`);
}
displayUser(profile);
displayUser({ name: "Bob", age: 25 }); // uses defaults for role and location

// Destructuring in for...of loops
const team = [
  { id: 1, name: "Alice", dept: "Eng" },
  { id: 2, name: "Bob", dept: "HR" },
  { id: 3, name: "Charlie", dept: "Eng" }
];
console.log("Team loop:");
for (const { id, name: empName, dept } of team) {
  console.log(`  #${id} ${empName} - ${dept}`);
}

// Swap object properties (unusual but valid)
let config2 = { host: "localhost", port: 3000 };
({ host: config2.port, port: config2.host } = { host: 8080, port: "remote" });
console.log("After swap:", config2); // { host: 8080, port: "remote" }

/*
  INTERVIEW Q&A
  ─────────────
  Q: How is object destructuring different from array destructuring?
  A: Object destructuring uses KEY NAMES — order doesn't matter.
     Array destructuring uses POSITION — order matters.
     const {b, a} = {a:1, b:2} → a=1, b=2 (names match)
     const [x, y] = [1, 2]     → x=1, y=2 (position match)

  Q: How do you rename a variable while destructuring?
  A: const { originalKey: newName } = obj;
     e.g., const { firstName: fName } = user;

  MCQ:
  Q: const {a: x, b: y} = {a:10, b:20}; what is x?
  a) undefined   b) 10   c) 20   d) "a"
  Answer: b

  Q: const {p = 5} = {p: undefined}; what is p?
  a) undefined   b) 5   c) null   d) Error
  Answer: b (default applies when value is undefined)

  One-Word / Short:
  Q: Destructuring uses key name or position?      A: Key name
  Q: Syntax to rename while destructuring?         A: {key: newName}
  Q: Default value syntax in destructuring?        A: {key = defaultVal}
*/

// ============================================================
// SECTION 7: Spread Operator with Objects
// ============================================================
/*
  SPREAD OPERATOR: {...obj}
  ──────────────────────────
  The spread operator expands own enumerable properties of an object
  into another object literal.

  USE CASES:
  ┌─────────────────────────────────────────────────────────────┐
  │ 1. Shallow copy            const copy = {...original}      │
  │ 2. Merge objects           {...obj1, ...obj2}               │
  │ 3. Override properties     {...defaults, ...overrides}      │
  │ 4. Add properties          {...obj, newKey: newValue}       │
  │ 5. Clone + update (React)  {...state, count: state.count+1}│
  └─────────────────────────────────────────────────────────────┘

  ORDER MATTERS FOR MERGE:
  Later spread wins (rightmost override takes precedence)
  {...base, ...override} → override properties win over base

  SHALLOW COPY WARNING:
  Spread creates a SHALLOW copy. Nested objects still share references!
*/

console.log("\n--- 7. Spread Operator with Objects ---");

const defaults = { theme: "light", fontSize: 14, language: "en", notifications: true };
const userPrefs = { theme: "dark", fontSize: 16 };

// Merge with override (userPrefs wins for conflicting keys)
const finalPrefs = { ...defaults, ...userPrefs };
console.log("Merged prefs:", finalPrefs);
// { theme:"dark", fontSize:16, language:"en", notifications:true }

console.log("defaults unchanged:", defaults); // original untouched

// Shallow copy
const original = { name: "Alice", scores: [90, 85, 92] };
const copied = { ...original };
copied.name = "Bob";         // primitive — independent copy
copied.scores.push(88);       // object/array — SAME reference!
console.log("original.name:", original.name);         // "Alice" (unchanged)
console.log("original.scores:", original.scores);     // [90,85,92,88] — changed! (shared ref)

// Add new property immutably
const product = { id: 1, name: "Laptop", price: 1200 };
const withDiscount = { ...product, price: 1080, discount: "10%" };
console.log("Original product:", product);     // unchanged
console.log("With discount:", withDiscount);   // new object with updated price

// Remove a property using spread + destructuring
const { price: removedPrice, ...productWithoutPrice } = product;
console.log("Without price:", productWithoutPrice);  // { id:1, name:"Laptop" }

// Override order demonstration
const base = { a: 1, b: 2, c: 3 };
console.log("{...base, b:99}:", { ...base, b: 99 });  // b=99 (later wins)
console.log("{b:99, ...base}:", { b: 99, ...base });  // b=2 (base wins)

// Deep clone with JSON (workaround for nested objects)
const nested3 = { name: "Alice", address: { city: "Mumbai", zip: "400001" } };
const deepCopy = JSON.parse(JSON.stringify(nested3));
deepCopy.address.city = "Delhi";
console.log("Original city:", nested3.address.city);  // "Mumbai" (truly independent)
console.log("DeepCopy city:", deepCopy.address.city); // "Delhi"

// structuredClone (ES2022) — best deep clone method
const deepCopy2 = structuredClone(nested3);
deepCopy2.address.zip = "110001";
console.log("structuredClone original zip:", nested3.address.zip); // "400001" (unchanged)

/*
  INTERVIEW Q&A
  ─────────────
  Q: How does object spread differ from Object.assign()?
  A: Both perform shallow copies/merges. Spread: {...obj1, ...obj2} creates new object.
     Object.assign(target, source) MUTATES the target object.
     In practice, spread is preferred for immutability.

  Q: What does {...obj1, ...obj2} do when both have the same key?
  A: The rightmost (later) value wins. obj2's value overrides obj1's value.

  Q: How do you deep clone an object?
  A: Simple/serializable data: JSON.parse(JSON.stringify(obj))
     Modern/recommended: structuredClone(obj) (ES2022)
     Limitation of JSON: loses functions, Date objects become strings, undefined ignored.

  MCQ:
  Q: const a={x:1,y:2}; const b={...a,y:99}; b.y = ?
  a) 1   b) 2   c) 99   d) undefined
  Answer: c

  One-Word / Short:
  Q: Spread creates shallow or deep copy?              A: Shallow
  Q: Later spread overrides earlier — true/false?      A: True
  Q: Best modern method for deep cloning objects?      A: structuredClone()
  Q: Remove a property using spread?                   A: Destructure + rest: {key, ...rest}
*/

// ============================================================
// SECTION 8: Object Methods
// ============================================================

// ─────────────────────────────────
// 8a. Object.keys(), Object.values(), Object.entries()
// ─────────────────────────────────
/*
  Object.keys(obj)    → Array of own enumerable PROPERTY NAMES (keys)
  Object.values(obj)  → Array of own enumerable PROPERTY VALUES
  Object.entries(obj) → Array of [key, value] pairs

  All three:
  • Only return OWN enumerable properties (not inherited)
  • Return arrays — so all array methods can be used on them
  • Pairs perfectly with destructuring and for...of loops
*/

console.log("\n--- 8a. Object.keys / values / entries ---");

const laptop = {
  brand: "Dell",
  model: "XPS 15",
  ram: "16GB",
  storage: "512GB SSD",
  price: 95000
};

console.log("Keys:", Object.keys(laptop));
console.log("Values:", Object.values(laptop));
console.log("Entries:", Object.entries(laptop));

// Iterate using Object.entries (cleaner than for...in for own properties)
console.log("\nLaptop specs:");
Object.entries(laptop).forEach(([key, value]) => {
  console.log(`  ${key}: ${value}`);
});

// Count properties
console.log("Number of properties:", Object.keys(laptop).length);  // 5

// Check if object is empty
const empty = {};
console.log("Is empty?", Object.keys(empty).length === 0);  // true

// Transform object: filter properties below 5 chars key
const filtered = Object.fromEntries(
  Object.entries(laptop).filter(([key]) => key.length > 4)
);
console.log("Filtered entries:", filtered);

// Convert values to uppercase
const shoutout = Object.fromEntries(
  Object.entries(laptop).map(([k, v]) => [k, String(v).toUpperCase()])
);
console.log("Shouted:", shoutout);

// Sum all numeric values
const totals = Object.values(laptop).reduce((sum, val) =>
  typeof val === "number" ? sum + val : sum, 0);
console.log("Numeric sum:", totals);  // 95000

// ─────────────────────────────────
// 8b. Object.assign()
// ─────────────────────────────────
/*
  Object.assign(target, source1, source2, ...)
  ─────────────────────────────────────────────
  • MUTATES the target object by copying own enumerable properties from sources
  • Returns the modified target
  • Later sources override earlier ones (same key conflict)
  • Creates SHALLOW copy (like spread)
  • Useful for: merging, cloning (assign to {})

  Common patterns:
  Clone: Object.assign({}, source)        → new object, source unchanged
  Merge: Object.assign({}, obj1, obj2)    → new merged object
  Update: Object.assign(existing, updates) → mutates existing
*/

console.log("\n--- 8b. Object.assign() ---");

const obj_a = { x: 1, y: 2 };
const obj_b = { y: 99, z: 3 };

// Merge into new object (use {} as target to avoid mutation)
const merged = Object.assign({}, obj_a, obj_b);
console.log("Merged:", merged);          // { x:1, y:99, z:3 }
console.log("obj_a unchanged:", obj_a);  // { x:1, y:2 }

// Clone
const clone = Object.assign({}, laptop);
clone.brand = "HP";
console.log("Clone brand:", clone.brand);    // "HP"
console.log("Original brand:", laptop.brand); // "Dell" (unchanged)

// MUTATING target (assign to existing object)
const settings = { debug: false, timeout: 3000 };
Object.assign(settings, { debug: true, retries: 3 });  // MUTATES settings
console.log("Mutated settings:", settings);

// Spread vs assign — functional difference
const target = { a: 1 };
const source = { b: 2 };
Object.assign(target, source); // mutates target
console.log("assign mutates target:", target); // { a:1, b:2 }

const spreadResult = { ...{ a: 1 }, ...{ b: 2 } }; // creates new object
console.log("spread creates new:", spreadResult); // { a:1, b:2 }

// ─────────────────────────────────
// 8c. Object.freeze() and Object.seal()
// ─────────────────────────────────
/*
  Object.freeze(obj)
  ───────────────────
  • FULLY locks the object — no add, no update, no delete
  • Properties become read-only and non-configurable
  • SHALLOW freeze (nested objects remain mutable!)
  • In strict mode: throws TypeError on mutation
  • In non-strict (default): silently fails (no error, no change)
  • Use for true constants (config, enums, lookup tables)

  Object.seal(obj)
  ─────────────────
  • Can UPDATE existing properties (values can change)
  • CANNOT add new properties
  • CANNOT delete existing properties
  • Use when you want a fixed shape but mutable values

  ┌───────────────┬─────────────┬──────────────┬────────────────┐
  │               │ Add new?    │ Update val?  │ Delete prop?   │
  ├───────────────┼─────────────┼──────────────┼────────────────┤
  │ Normal object │ ✅ Yes       │ ✅ Yes        │ ✅ Yes          │
  │ Object.seal() │ ❌ No        │ ✅ Yes        │ ❌ No           │
  │ Object.freeze()│ ❌ No       │ ❌ No         │ ❌ No           │
  └───────────────┴─────────────┴──────────────┴────────────────┘

  Check state:
  Object.isFrozen(obj)  → boolean
  Object.isSealed(obj)  → boolean
*/

console.log("\n--- 8c. Object.freeze() and Object.seal() ---");

// freeze
const CONFIG = Object.freeze({
  API_URL: "https://api.example.com",
  TIMEOUT: 5000,
  MAX_RETRIES: 3
});

CONFIG.API_URL = "HACKED";   // silently fails in non-strict mode
CONFIG.newProp = "added";    // silently fails
delete CONFIG.TIMEOUT;       // silently fails
console.log("After freeze attempts:", CONFIG);
// All original values unchanged!
console.log("Is frozen:", Object.isFrozen(CONFIG));  // true

// SHALLOW freeze gotcha!
const shallowFrozen = Object.freeze({
  name: "Alice",
  address: { city: "Mumbai" }
});
shallowFrozen.name = "Bob";           // fails (primitive — frozen)
shallowFrozen.address.city = "Delhi"; // SUCCEEDS (nested object not frozen!)
console.log("name (frozen):", shallowFrozen.name);         // "Alice"
console.log("city (not frozen):", shallowFrozen.address.city); // "Delhi" — changed!

// seal
const sealedUser = Object.seal({ name: "Bob", role: "user" });
sealedUser.name = "Robert";  // ALLOWED (update existing)
sealedUser.age = 30;         // fails silently (add new)
delete sealedUser.role;      // fails silently (delete)
console.log("Sealed user:", sealedUser); // { name:"Robert", role:"user" }
console.log("Is sealed:", Object.isSealed(sealedUser));  // true

// ─────────────────────────────────
// 8d. hasOwnProperty() and 'in' operator
// ─────────────────────────────────
/*
  hasOwnProperty(key)
  ─────────────────────
  • Returns true if key is an OWN property (not inherited from prototype)
  • Critical for safe iteration over object properties
  • Modern alternative: Object.hasOwn(obj, key) — ES2022 (more reliable)

  'in' operator
  ─────────────
  • Returns true if key exists on object OR its prototype chain
  • Includes inherited properties (like toString, hasOwnProperty, etc.)
*/

console.log("\n--- 8d. hasOwnProperty() ---");

const base2 = { type: "vehicle" };
const myCar = Object.create(base2);
myCar.brand = "BMW";
myCar.model = "X5";

console.log("'brand' in myCar:", "brand" in myCar);           // true (own)
console.log("'type' in myCar:", "type" in myCar);             // true (inherited)
console.log("'toString' in myCar:", "toString" in myCar);     // true (from Object.prototype)

console.log("hasOwnProperty 'brand':", myCar.hasOwnProperty("brand"));  // true
console.log("hasOwnProperty 'type':", myCar.hasOwnProperty("type"));    // false
console.log("hasOwnProperty 'toString':", myCar.hasOwnProperty("toString")); // false

// Object.hasOwn — modern, safer (ES2022)
console.log("Object.hasOwn brand:", Object.hasOwn(myCar, "brand"));  // true
console.log("Object.hasOwn type:", Object.hasOwn(myCar, "type"));    // false

// Safe for...in loop (use hasOwnProperty to skip inherited)
const baseObj = { inherited: true };
const childObj = Object.create(baseObj);
childObj.own1 = "A";
childObj.own2 = "B";

console.log("\nfor...in (all — own + inherited):");
for (const key in childObj) {
  console.log(`  ${key}: ${childObj[key]}`);  // own1, own2, inherited
}

console.log("for...in (own only with hasOwnProperty):");
for (const key in childObj) {
  if (childObj.hasOwnProperty(key)) {
    console.log(`  ${key}: ${childObj[key]}`);  // own1, own2 only
  }
}

// Preferred modern approach: Object.keys() already returns own only
console.log("Object.keys (own only):", Object.keys(childObj)); // ["own1","own2"]

/*
  INTERVIEW Q&A
  ─────────────
  Q: Difference between 'in' operator and hasOwnProperty()?
  A: 'in' checks the entire prototype chain (own + inherited properties).
     hasOwnProperty() checks only own properties directly on the object.
     For safe object iteration, use hasOwnProperty or Object.keys().

  Q: Why is Object.keys() preferred over for...in for own properties?
  A: for...in also iterates inherited enumerable properties, which can
     cause bugs. Object.keys() only returns own enumerable properties.

  MCQ:
  Q: const o=Object.create({a:1}); o.b=2; Object.keys(o) = ?
  a) ["a","b"]   b) ["a"]   c) ["b"]   d) []
  Answer: c (only own property)

  One-Word / Short:
  Q: Method to check own property only?        A: hasOwnProperty()
  Q: 'in' checks own + what?                   A: Prototype chain (inherited)
  Q: Modern ES2022 alternative to hasOwnProperty? A: Object.hasOwn()
*/

// ============================================================
// SECTION 9: Computed Property Names
// ============================================================
/*
  COMPUTED PROPERTY NAMES (ES6)
  ──────────────────────────────
  Use an expression in square brackets [] as a property name inside
  an object literal. The expression is evaluated at runtime.

  Syntax: { [expression]: value }

  USE CASES:
  • Property names from variables
  • Dynamic configuration objects
  • Unique keys from API data
  • Reducing repetitive code (replace if/else chains)
*/

console.log("\n--- 9. Computed Property Names ---");

// Basic — variable as key
const propName = "username";
const user3 = {
  [propName]: "animesh_kumar",  // same as { username: "animesh_kumar" }
  ["user" + "Id"]: 42,          // expression: "userId"
  [1 + 2]: "three"              // expression: 3
};
console.log("Computed:", user3);

// Dynamic API response builder
function buildResponse(status, data) {
  return {
    [status === "success" ? "data" : "error"]: data,
    timestamp: new Date().toISOString(),
    status
  };
}
console.log("Success response:", buildResponse("success", { id: 1 }));
console.log("Error response:", buildResponse("error", "Not found"));

// Replace if/else with computed property
const field = "email";
const value = "test@example.com";

// Old way (verbose):
// if (field === "name") obj.name = value;
// else if (field === "email") obj.email = value;

// New way (elegant):
const dynamicUpdate = { [field]: value };
console.log("Dynamic update:", dynamicUpdate);  // { email: "test@example.com" }

// CSS-in-JS style (React pattern)
const isActive = true;
const styles = {
  color: "red",
  ...(isActive && { backgroundColor: "blue", fontWeight: "bold" })
};
console.log("Conditional styles:", styles);

// Unique key generation
const prefix = "item";
const items = [10, 20, 30].reduce((acc, val, idx) => {
  acc[`${prefix}_${idx}`] = val;
  return acc;
}, {});
console.log("Generated keys:", items);  // { item_0:10, item_1:20, item_2:30 }

/*
  INTERVIEW Q&A
  ─────────────
  Q: What are computed property names and when do you use them?
  A: Computed property names allow using expressions (variables, function calls,
     string concatenation) as property keys in object literals using [].
     Useful for dynamic keys based on runtime values — common in React state updates,
     API response builders, and configuration objects.

  MCQ:
  Q: const key="a"; const obj={[key]:1}; obj.a = ?
  a) undefined   b) 1   c) "a"   d) Error
  Answer: b

  One-Word / Short:
  Q: Syntax for computed property name?          A: [expression]
  Q: Computed names are evaluated at?            A: Runtime
*/

// ============================================================
// SECTION 10: Shorthand Property & Method Syntax (ES6)
// ============================================================
/*
  SHORTHAND PROPERTY SYNTAX
  ──────────────────────────
  When variable name === property name, you can omit the value:
  Before ES6:  { name: name, age: age }
  ES6 shorthand: { name, age }

  SHORTHAND METHOD SYNTAX
  ────────────────────────
  Before ES6:  { greet: function() { } }
  ES6 shorthand: { greet() { } }

  BENEFITS:
  • Cleaner, less repetitive code
  • Industry standard — you'll see this everywhere
  • Works with destructured variables too
*/

console.log("\n--- 10. Shorthand Property & Method Syntax ---");

const firstName2 = "Ravi";
const lastName2 = "Verma";
const score2 = 88;
const department2 = "Engineering";

// Old way (ES5)
const studentES5 = {
  firstName2: firstName2,
  lastName2: lastName2,
  score2: score2,
  department2: department2,
  getFullName: function () {
    return this.firstName2 + " " + this.lastName2;
  }
};

// New way (ES6 shorthand)
const studentES6 = {
  firstName2,     // shorthand: key name === variable name
  lastName2,
  score2,
  department2,
  getFullName() {   // shorthand method
    return `${this.firstName2} ${this.lastName2}`;
  },
  getGrade() {
    return this.score2 >= 90 ? "A" : this.score2 >= 80 ? "B" : "C";
  }
};

console.log("ES6 object:", studentES6.getFullName(), "| Grade:", studentES6.getGrade());

// Real-world: building object from function parameters
function createProduct(name, price, category, inStock = true) {
  return {
    name,      // shorthand — same as name: name
    price,
    category,
    inStock,
    id: Math.floor(Math.random() * 10000),
    getPriceWithTax(taxRate = 0.18) {
      return (this.price * (1 + taxRate)).toFixed(2);
    },
    toString() {
      return `${this.name} (${this.category}) - ₹${this.price}`;
    }
  };
}

const p1 = createProduct("Keyboard", 800, "Electronics");
const p2 = createProduct("Notebook", 60, "Stationery");
console.log(p1.toString());
console.log(`${p1.name} price with tax: ₹${p1.getPriceWithTax()}`);

// Shorthand in destructuring + return
function getStats(numbers) {
  const sum = numbers.reduce((a, b) => a + b, 0);
  const count = numbers.length;
  const avg = sum / count;
  const max = Math.max(...numbers);
  const min = Math.min(...numbers);
  return { sum, count, avg, max, min }; // all shorthand!
}
console.log("Stats:", getStats([10, 20, 30, 40, 50]));

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is shorthand property syntax in ES6?
  A: When the variable name and property key name are identical, you can write
     just the variable name once: { name } instead of { name: name }.
     The property key is automatically set to the variable name.

  MCQ:
  Q: const x=1,y=2; const obj={x,y}; obj = ?
  a) {x:undefined}   b) {1:x, 2:y}   c) {x:1, y:2}   d) Error
  Answer: c

  One-Word / Short:
  Q: ES6 feature to write {name} instead of {name:name}?   A: Shorthand property
  Q: ES6 shorthand method: greet(){} instead of?           A: greet: function(){}
*/

// ============================================================
// SECTION 11: 'this' Keyword in Objects
// ============================================================
/*
  'this' KEYWORD
  ───────────────
  'this' refers to the object that is CALLING the method.
  Its value depends on HOW the function is called, not WHERE it is defined.

  ┌────────────────────────────────────────────────────────────────────┐
  │ Context                     │ 'this' refers to                    │
  ├────────────────────────────────────────────────────────────────────┤
  │ Regular method call         │ The object before the dot           │
  │ Standalone function         │ undefined (strict) / global (sloppy)│
  │ Arrow function              │ Lexical 'this' (from enclosing scope)│
  │ Constructor (new)           │ The newly created instance          │
  │ Event listener              │ The DOM element (browser)           │
  │ call() / apply() / bind()   │ Whatever you specify                │
  └────────────────────────────────────────────────────────────────────┘

  CRITICAL ARROW FUNCTION RULE:
  Arrow functions do NOT have their own 'this'.
  They inherit 'this' from the lexical (enclosing) scope.
  → Do NOT use arrow functions as object methods!
  → DO use arrow functions inside methods (for callbacks/setTimeout/etc.)
*/

console.log("\n--- 11. 'this' Keyword ---");

// Regular method — 'this' = the object
const counter = {
  count: 0,
  increment() {
    this.count++;
    return this.count;
  },
  reset() {
    this.count = 0;
  },
  getValue() {
    return this.count;
  }
};
console.log("increment:", counter.increment());  // 1
console.log("increment:", counter.increment());  // 2
console.log("getValue:", counter.getValue());    // 2
counter.reset();
console.log("After reset:", counter.getValue()); // 0

// 'this' in regular function — loses context when assigned to variable!
const bankAccount = {
  owner: "Alice",
  balance: 5000,
  deposit(amount) {
    this.balance += amount;
    console.log(`${this.owner}: Deposited ₹${amount}. Balance: ₹${this.balance}`);
  }
};
bankAccount.deposit(1000);  // 'this' = bankAccount (works correctly)

const fn = bankAccount.deposit; // detaching method from object
// fn(500);  // 'this' becomes undefined/global — would crash or give wrong result

// Arrow function PROBLEM as object method
const obj2 = {
  name: "TestObj",
  arrowMethod: () => {
    // 'this' here is NOT obj2 — it's the outer (module/global) scope
    console.log("Arrow 'this':", typeof this); // undefined (in Node.js module) or Window
  },
  regularMethod() {
    console.log("Regular 'this'.name:", this.name); // "TestObj" ✓
  }
};
obj2.arrowMethod();   // 'this' is wrong
obj2.regularMethod(); // 'this' is correct

// Arrow IS correct inside a regular method (preserves outer 'this')
const timer = {
  name: "MyTimer",
  seconds: 0,
  start() {
    // In a real browser: setInterval(() => { this.seconds++; }, 1000)
    // Arrow captures 'this' from start() → refers to timer object
    const tick = () => {
      this.seconds++;
      return `${this.name}: ${this.seconds}s`;
    };
    return [tick(), tick(), tick()];  // simulate 3 ticks
  }
};
console.log("Timer ticks:", timer.start());  // ["MyTimer: 1s", "MyTimer: 2s", "MyTimer: 3s"]

// Method chaining with 'this' — builder pattern
const query = {
  table: "",
  conditions: [],
  fields: "*",
  from(tableName) {
    this.table = tableName;
    return this; // return this to allow chaining
  },
  select(...cols) {
    this.fields = cols.join(", ");
    return this;
  },
  where(condition) {
    this.conditions.push(condition);
    return this;
  },
  build() {
    const where = this.conditions.length
      ? ` WHERE ${this.conditions.join(" AND ")}`
      : "";
    return `SELECT ${this.fields} FROM ${this.table}${where}`;
  }
};

const sql = query.from("users").select("id", "name", "email").where("age > 18").where("active = true").build();
console.log("Built query:", sql);

/*
  INTERVIEW Q&A
  ─────────────
  Q: What is 'this' in JavaScript?
  A: 'this' refers to the execution context — the object that is calling the
     current function. Its value is determined by how the function is called,
     not where it is defined.

  Q: Why shouldn't you use arrow functions as object methods?
  A: Arrow functions don't have their own 'this'. They inherit it from the
     lexical (enclosing) scope at definition time. Inside an object method,
     you need 'this' to refer to the object — regular functions provide this,
     arrow functions do not.

  Q: When IS it correct to use an arrow function inside an object?
  A: Inside a REGULAR method, as a callback (setTimeout, setInterval, array HOFs).
     The arrow captures the correct 'this' from the enclosing regular method.

  Q: What is method chaining and how does 'this' enable it?
  A: Method chaining allows calling multiple methods on the same object in one
     expression. It works by returning 'this' at the end of each method,
     so the next method call operates on the same object.

  MCQ:
  Q: const o={val:10, fn:()=>this.val}; o.fn() = ?
  a) 10   b) undefined   c) TypeError   d) null
  Answer: b (arrow 'this' is outer scope, not o)

  Q: Which returns 'this' correctly inside an object method?
  a) Arrow function   b) Regular function   c) Both   d) Neither
  Answer: b

  One-Word / Short:
  Q: 'this' in object method refers to?               A: The object calling the method
  Q: Arrow functions have own 'this'? (Yes/No)         A: No
  Q: Pattern that returns 'this' for chaining?        A: Builder/Fluent pattern
  Q: call/apply/bind used to set?                     A: 'this' explicitly
*/

// ============================================================
// REAL-WORLD SCENARIOS
// ============================================================

console.log("\n========== REAL-WORLD SCENARIOS ==========\n");

// ─── Scenario 1: User Profile Management System ───
console.log("--- Scenario 1: User Profile Management ---");

function createUserProfile(data) {
  // Merge defaults with provided data
  const defaults = {
    role: "viewer",
    isActive: true,
    preferences: { theme: "light", language: "en", notifications: true },
    createdAt: new Date().toISOString()
  };

  // Deep merge (one level of nesting)
  const profile2 = {
    ...defaults,
    ...data,
    preferences: { ...defaults.preferences, ...(data.preferences || {}) }
  };

  return {
    ...profile2,
    getDisplayName() {
      return `${this.firstName} ${this.lastName}`;
    },
    hasPermission(permission) {
      const permissions = {
        admin: ["read", "write", "delete", "manage"],
        editor: ["read", "write"],
        viewer: ["read"]
      };
      return (permissions[this.role] || []).includes(permission);
    },
    toJSON() {
      const { getDisplayName, hasPermission, toJSON, ...data } = this;
      return data;
    }
  };
}

const adminUser = createUserProfile({
  firstName: "Animesh", lastName: "Kumar",
  email: "animesh@training.com", role: "admin",
  preferences: { theme: "dark" }
});

const viewerUser = createUserProfile({
  firstName: "Student", lastName: "One",
  email: "student@training.com"
});

console.log("Admin display name:", adminUser.getDisplayName());
console.log("Admin can delete:", adminUser.hasPermission("delete"));   // true
console.log("Viewer can delete:", viewerUser.hasPermission("delete")); // false
console.log("Admin theme:", adminUser.preferences.theme);  // "dark" (merged)
console.log("Viewer theme:", viewerUser.preferences.theme); // "light" (default)

// ─── Scenario 2: Product Catalog with Object Methods ───
console.log("\n--- Scenario 2: Product Catalog ---");

const catalog = {
  products: [
    { id: 1, name: "Laptop", category: "Electronics", price: 75000, stock: 10 },
    { id: 2, name: "Mouse", category: "Electronics", price: 1500, stock: 50 },
    { id: 3, name: "Notebook", category: "Stationery", price: 100, stock: 200 },
    { id: 4, name: "Pen", category: "Stationery", price: 20, stock: 500 },
    { id: 5, name: "Webcam", category: "Electronics", price: 3500, stock: 0 }
  ],

  getByCategory(category) {
    return this.products.filter(p => p.category === category);
  },

  getInStock() {
    return this.products.filter(p => p.stock > 0);
  },

  getCategoryStats() {
    return this.products.reduce((acc, p) => {
      if (!acc[p.category]) acc[p.category] = { count: 0, totalValue: 0 };
      acc[p.category].count++;
      acc[p.category].totalValue += p.price * p.stock;
      return acc;
    }, {});
  },

  findById(id) {
    return this.products.find(p => p.id === id);
  },

  updateStock(id, newStock) {
    const product = this.findById(id);
    if (product) {
      product.stock = newStock;
      return true;
    }
    return false;
  }
};

const electronics = catalog.getByCategory("Electronics");
console.log("Electronics:", electronics.map(p => p.name));

const stats = catalog.getCategoryStats();
Object.entries(stats).forEach(([cat, data]) => {
  console.log(`  ${cat}: ${data.count} products, value ₹${data.totalValue.toLocaleString()}`);
});

catalog.updateStock(5, 15);
console.log("Webcam stock updated:", catalog.findById(5)?.stock);

// ─── Scenario 3: Configuration Manager with freeze ───
console.log("\n--- Scenario 3: Configuration Manager ---");

const AppConfig = Object.freeze({
  APP_NAME: "PlaywrightTrainer",
  VERSION: "1.0.0",
  API: Object.freeze({
    BASE_URL: "https://api.playwrighttrainer.com",
    TIMEOUT: 10000,
    RETRIES: 3
  }),
  ENVIRONMENTS: Object.freeze(["development", "staging", "production"])
});

// All attempts to modify are silently ignored
AppConfig.VERSION = "2.0.0";   // fails
AppConfig.API.TIMEOUT = 1;     // fails (nested also frozen)
console.log("Config version:", AppConfig.VERSION);       // "1.0.0"
console.log("API timeout:", AppConfig.API.TIMEOUT);      // 10000
console.log("Env list:", AppConfig.ENVIRONMENTS.join(", "));

// ─── Scenario 4: Playwright Test Config Object ───
console.log("\n--- Scenario 4: Playwright Test Configuration ---");

function createTestConfig(env = "staging") {
  const envConfigs = {
    development: { baseURL: "http://localhost:3000", headless: false, slowMo: 500 },
    staging: { baseURL: "https://staging.app.com", headless: true, slowMo: 0 },
    production: { baseURL: "https://app.com", headless: true, slowMo: 0 }
  };

  const baseConfig = {
    timeout: 30000,
    retries: 2,
    workers: 4,
    reporter: "html",
    use: {
      screenshot: "only-on-failure",
      video: "retain-on-failure",
      trace: "on-first-retry"
    }
  };

  const envConfig = envConfigs[env] || envConfigs.staging;

  return Object.freeze({
    ...baseConfig,
    use: {
      ...baseConfig.use,
      ...envConfig
    },
    environment: env
  });
}

const stagingConfig = createTestConfig("staging");
const devConfig = createTestConfig("development");
console.log("Staging baseURL:", stagingConfig.use.baseURL);
console.log("Dev headless:", devConfig.use.headless);
console.log("Dev slowMo:", devConfig.use.slowMo);
console.log("Both share timeout:", stagingConfig.timeout, devConfig.timeout);

// ─── Scenario 5: API Response Transformer ───
console.log("\n--- Scenario 5: API Response Transformer ---");

// Simulate raw API response (snake_case keys)
const apiResponse = {
  user_id: 12345,
  first_name: "Priya",
  last_name: "Sharma",
  email_address: "priya@example.com",
  phone_number: "9876543210",
  is_active: true,
  created_at: "2024-01-15T10:30:00Z",
  last_login_at: "2024-12-01T08:00:00Z"
};

// Transform snake_case keys to camelCase
function toCamelCase(str) {
  return str.replace(/_([a-z])/g, (_, char) => char.toUpperCase());
}

function transformResponse(obj) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [toCamelCase(key), value])
  );
}

const transformed = transformResponse(apiResponse);
console.log("Transformed:", transformed);
console.log("userId:", transformed.userId);
console.log("firstName:", transformed.firstName);

// ============================================================
// CODING CHALLENGES
// ============================================================

console.log("\n========== CODING CHALLENGES ==========\n");

// ─── Challenge 1: Deep Clone an Object ───
console.log("--- Challenge 1: Deep Clone ---");

function deepClone(obj) {
  // Handle null, primitives, Date, Array
  if (obj === null || typeof obj !== "object") return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (Array.isArray(obj)) return obj.map(deepClone);

  // Plain object
  return Object.fromEntries(
    Object.entries(obj).map(([key, val]) => [key, deepClone(val)])
  );
}

const original3 = {
  name: "Alice",
  scores: [90, 85, 92],
  address: { city: "Mumbai", zip: "400001" },
  createdAt: new Date("2024-01-01")
};

const cloned = deepClone(original3);
cloned.scores.push(100);
cloned.address.city = "Delhi";
console.log("Original scores:", original3.scores);     // [90,85,92] unchanged!
console.log("Original city:", original3.address.city); // "Mumbai" unchanged!
console.log("Cloned scores:", cloned.scores);          // [90,85,92,100]
console.log("Cloned city:", cloned.address.city);      // "Delhi"

// ─── Challenge 2: Merge Two Objects (Deep) ───
console.log("\n--- Challenge 2: Deep Merge ---");

function deepMerge(target, source) {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (
      source[key] && typeof source[key] === "object" && !Array.isArray(source[key]) &&
      target[key] && typeof target[key] === "object" && !Array.isArray(target[key])
    ) {
      result[key] = deepMerge(target[key], source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

const config_a = { db: { host: "localhost", port: 5432 }, app: { debug: false } };
const config_b = { db: { port: 5433, name: "mydb" }, app: { debug: true }, log: true };
const merged2 = deepMerge(config_a, config_b);
console.log("Deep merged:", JSON.stringify(merged2, null, 2));

// ─── Challenge 3: Loop Through All Keys and Values ───
console.log("\n--- Challenge 3: Object Inspector ---");

function inspect(obj, indent = 0) {
  const pad = "  ".repeat(indent);
  Object.entries(obj).forEach(([key, val]) => {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      console.log(`${pad}${key}:`);
      inspect(val, indent + 1);
    } else {
      console.log(`${pad}${key}: ${Array.isArray(val) ? JSON.stringify(val) : val}`);
    }
  });
}

const sampleObj = {
  name: "TechCorp",
  address: { city: "Bangalore", pin: "560001" },
  employees: 250,
  active: true
};
inspect(sampleObj);

// ─── Challenge 4: Build a Student Object with Methods ───
console.log("\n--- Challenge 4: Student Object ---");

function createStudent(name, rollNo, subjects) {
  return {
    name,
    rollNo,
    subjects,
    scores: {},

    addScore(subject, score) {
      if (!this.subjects.includes(subject)) {
        console.log(`  ${subject} not in student's subjects`);
        return this;
      }
      this.scores[subject] = score;
      return this; // enable chaining
    },

    getAverage() {
      const vals = Object.values(this.scores);
      if (!vals.length) return 0;
      return +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
    },

    getGrade() {
      const avg = this.getAverage();
      if (avg >= 90) return "A";
      if (avg >= 80) return "B";
      if (avg >= 70) return "C";
      if (avg >= 60) return "D";
      return "F";
    },

    getReport() {
      console.log(`\n  Student: ${this.name} (Roll: ${this.rollNo})`);
      console.log("  Scores:");
      Object.entries(this.scores).forEach(([sub, score]) => {
        console.log(`    ${sub}: ${score}`);
      });
      console.log(`  Average: ${this.getAverage()} | Grade: ${this.getGrade()}`);
      return this;
    },

    toJSON() {
      return {
        name: this.name,
        rollNo: this.rollNo,
        scores: { ...this.scores },
        average: this.getAverage(),
        grade: this.getGrade()
      };
    }
  };
}

const student2 = createStudent("Rahul Sharma", "CS001", ["Maths", "Science", "English", "CS"]);
student2
  .addScore("Maths", 88)
  .addScore("Science", 92)
  .addScore("English", 75)
  .addScore("CS", 95)
  .addScore("History", 80) // not in subjects
  .getReport();

console.log("  JSON:", JSON.stringify(student2.toJSON()));

// ─── Challenge 5: Count Frequency of Each Key Value ───
console.log("\n--- Challenge 5: Frequency Counter ---");

function frequencyCounter(arr, key) {
  return arr.reduce((acc, item) => {
    const val = typeof key === "function" ? key(item) : item[key];
    acc[val] = (acc[val] || 0) + 1;
    return acc;
  }, {});
}

const orders = [
  { status: "delivered", amount: 500 },
  { status: "pending", amount: 200 },
  { status: "delivered", amount: 800 },
  { status: "cancelled", amount: 300 },
  { status: "pending", amount: 150 },
  { status: "delivered", amount: 1200 }
];

console.log("Order status frequency:", frequencyCounter(orders, "status"));
// Range grouping using function key
const numbers2 = [5, 12, 3, 45, 67, 23, 8, 91, 55, 30];
const rangeFreq = frequencyCounter(numbers2, n => {
  if (n < 10) return "0-9";
  if (n < 50) return "10-49";
  return "50+";
});
console.log("Range frequency:", rangeFreq);

// ─── Challenge 6: Object to Query String and Back ───
console.log("\n--- Challenge 6: Query String Converter ---");

function toQueryString(params) {
  return Object.entries(params)
    .filter(([_, v]) => v !== null && v !== undefined)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");
}

function fromQueryString(qs) {
  return Object.fromEntries(
    qs.split("&")
      .map(pair => pair.split("=").map(decodeURIComponent))
  );
}

const params = { page: 1, limit: 10, search: "laptop", sort: "price", order: "asc", filter: null };
const qs = toQueryString(params);
console.log("Query string:", qs);
console.log("Parsed back:", fromQueryString(qs));

// ─── Challenge 7: Flatten Nested Object ───
console.log("\n--- Challenge 7: Flatten Nested Object ---");

function flattenObject(obj, prefix = "") {
  return Object.entries(obj).reduce((acc, [key, val]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (val && typeof val === "object" && !Array.isArray(val)) {
      Object.assign(acc, flattenObject(val, fullKey));
    } else {
      acc[fullKey] = val;
    }
    return acc;
  }, {});
}

const deepObj = {
  name: "Alice",
  address: {
    city: "Mumbai",
    geo: { lat: 19.076, lng: 72.877 }
  },
  scores: [90, 85]
};
console.log("Flattened:", flattenObject(deepObj));
// { "name":"Alice", "address.city":"Mumbai", "address.geo.lat":19.076, ... }

// ─── Challenge 8: Pick and Omit ───
console.log("\n--- Challenge 8: Pick and Omit ---");

function pick(obj, keys) {
  return keys.reduce((acc, key) => {
    if (Object.hasOwn(obj, key)) acc[key] = obj[key];
    return acc;
  }, {});
}

function omit(obj, keys) {
  return Object.fromEntries(
    Object.entries(obj).filter(([k]) => !keys.includes(k))
  );
}

const fullUser = { id: 1, name: "Alice", email: "alice@test.com", password: "secret123", role: "admin", age: 28 };
console.log("pick(id,name,role):", pick(fullUser, ["id", "name", "role"]));
console.log("omit(password,age):", omit(fullUser, ["password", "age"]));

// ─── Challenge 9: Object Equality Check ───
console.log("\n--- Challenge 9: Deep Equality ---");

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (typeof a !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  const keysA = Object.keys(a), keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => deepEqual(a[key], b[key]));
}

console.log("deepEqual result 1:", deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })); // true
console.log("deepEqual result 2:", deepEqual({ a: 1 }, { a: 2 })); // false
console.log("deepEqual result 3:", deepEqual([1, [2]], [1, [2]])); // true
console.log("Ref equal ({}) === ({}):", {} === {}); // false — different references

// ─── Challenge 10: Transform Array of Objects ───
console.log("\n--- Challenge 10: Data Transformation Pipeline ---");

const rawEmployees = [
  { emp_id: "E001", full_name: "Alice Johnson", dept_code: "ENG", annual_ctc: 1200000, years_exp: 5 },
  { emp_id: "E002", full_name: "Bob Smith", dept_code: "MKT", annual_ctc: 800000, years_exp: 3 },
  { emp_id: "E003", full_name: "Charlie Brown", dept_code: "ENG", annual_ctc: 1500000, years_exp: 8 },
  { emp_id: "E004", full_name: "Diana Prince", dept_code: "HR", annual_ctc: 700000, years_exp: 2 },
  { emp_id: "E005", full_name: "Eve Wilson", dept_code: "ENG", annual_ctc: 1100000, years_exp: 6 }
];

const deptNames = { ENG: "Engineering", MKT: "Marketing", HR: "Human Resources" };

const processedEmployees = rawEmployees
  .map(({ emp_id: id, full_name: name, dept_code: deptCode, annual_ctc: ctc, years_exp: exp }) => ({
    id,
    name,
    department: deptNames[deptCode] || deptCode,
    monthlySalary: Math.round(ctc / 12),
    experience: `${exp} years`,
    seniorityLevel: exp >= 7 ? "Senior" : exp >= 4 ? "Mid" : "Junior"
  }))
  .sort((a, b) => b.monthlySalary - a.monthlySalary);

console.log("Processed employees:");
processedEmployees.forEach(({ id, name, department, monthlySalary, seniorityLevel }) => {
  console.log(`  ${id} | ${name} | ${department} | ₹${monthlySalary.toLocaleString()} | ${seniorityLevel}`);
});

// ============================================================
// TOP 20 INTERVIEW QUESTIONS
// ============================================================

console.log("\n========== TOP 20 INTERVIEW QUESTIONS ==========\n");

const interviewQuestions = [
  {
    q: "1. What is the difference between primitive and reference types in JS?",
    a: `Primitives (string, number, boolean, null, undefined, symbol, bigint) are stored
       by VALUE — copying creates a fully independent copy.
       Objects (including arrays and functions) are stored by REFERENCE — the variable
       holds a memory address, so multiple variables can point to the same object.
       Consequence: const obj = {a:1}; const b = obj; b.a = 99; → obj.a is also 99.`
  },
  {
    q: "2. How do you create a shallow copy vs deep copy of an object?",
    a: `Shallow copy (nested objects share references):
         • Spread: const copy = {...obj}
         • Object.assign({}, obj)
       Deep copy (fully independent):
         • JSON.parse(JSON.stringify(obj)) — loses functions, Dates become strings
         • structuredClone(obj) — ES2022, recommended for modern environments
         • Custom recursive function for complex types`
  },
  {
    q: "3. What is the difference between Object.freeze() and Object.seal()?",
    a: `Object.freeze(): Cannot ADD, UPDATE, or DELETE properties. Object becomes immutable.
       Object.seal(): Cannot ADD or DELETE properties. Can still UPDATE existing values.
       Both are shallow — nested objects remain mutable unless also frozen/sealed.
       Check: Object.isFrozen() / Object.isSealed()`
  },
  {
    q: "4. What is the difference between 'in' operator and hasOwnProperty()?",
    a: `'in' checks entire prototype chain — returns true for inherited properties too.
       hasOwnProperty() checks only own properties directly on the object.
       Example: 'toString' in {} → true (inherited), {}.hasOwnProperty('toString') → false.
       Modern: use Object.hasOwn(obj, key) — safer than hasOwnProperty (works even if
       the method is overridden on the object).`
  },
  {
    q: "5. Explain object destructuring with renaming and default values.",
    a: `Renaming: const { firstName: fName } = user; → fName = user.firstName
       Default:  const { role = 'viewer' } = user; → role = 'viewer' if user.role is undefined
       Combined: const { role: userRole = 'viewer' } = user;
       Nested:   const { address: { city } } = user;
       Function params: function fn({ name, age = 18 }) { }`
  },
  {
    q: "6. What does Object.entries() return and how is it used?",
    a: `Object.entries(obj) returns an array of [key, value] pairs for own enumerable properties.
       Perfect for: iterating with destructuring, transforming objects with Map, converting to Map.
       Usage: Object.entries(obj).forEach(([key, val]) => console.log(key, val))
       Transform: Object.fromEntries(Object.entries(obj).map(([k,v]) => [k, transform(v)]))`
  },
  {
    q: "7. What is 'this' in JavaScript and how does it behave in different contexts?",
    a: `'this' is the execution context — the object calling the current method.
       Object method: this = the object before the dot
       Standalone function: this = undefined (strict) or global (non-strict)
       Arrow function: this = lexically inherited from enclosing scope (no own 'this')
       constructor/new: this = the newly created instance
       call()/apply()/bind(): this = explicitly specified value`
  },
  {
    q: "8. Why should you NOT use arrow functions as object methods?",
    a: `Arrow functions don't have their own 'this'. When used as an object method,
       'this' refers to the outer (lexical) scope — not the object.
       const obj = { name: 'test', fn: () => this.name }; obj.fn() → undefined
       Use regular methods (function or shorthand) for object methods.
       Use arrow functions INSIDE regular methods for callbacks where you want
       to preserve the method's 'this'.`
  },
  {
    q: "9. What is optional chaining (?.) and when do you use it?",
    a: `Optional chaining safely accesses nested properties. If any part of the chain
       is null or undefined, it stops and returns undefined instead of throwing TypeError.
       obj?.a?.b?.c — returns undefined if obj, obj.a, or obj.a.b is null/undefined.
       Works with methods: obj?.method?.()
       Works with bracket notation: obj?.['key']
       Use when: API responses with optional nested data, user preferences, config objects`
  },
  {
    q: "10. How do you merge two objects, and what happens with duplicate keys?",
    a: `Using spread: { ...obj1, ...obj2 } — rightmost (later) wins for conflicts.
       Using Object.assign({}, obj1, obj2) — later sources win (same as spread).
       For deep merge (nested objects): requires a recursive function or libraries.
       const merged = { ...defaults, ...userConfig }; // userConfig overrides defaults`
  },
  {
    q: "11. What is the difference between Object.assign() and spread?",
    a: `Functionally similar for shallow merges, but key difference:
       Object.assign(target, source) MUTATES the target object.
       Spread: {...obj} creates a NEW object without mutation.
       For immutability (functional programming, React state): always use spread.
       Object.assign is useful when you intentionally want to mutate an existing object.`
  },
  {
    q: "12. What are computed property names? Give a use case.",
    a: `Computed property names use [expression] as the key in an object literal.
       const key = 'name'; const obj = { [key]: 'Alice' }; // same as { name: 'Alice' }
       Use case: React forms — update any field dynamically:
       setState(prev => ({ ...prev, [fieldName]: fieldValue }))
       Another use: building API responses, dynamic config objects, enum-like objects.`
  },
  {
    q: "13. How do you loop through all properties of an object?",
    a: `1. for...in — iterates own + inherited enumerable properties
          Use with hasOwnProperty() to filter only own properties
       2. Object.keys(obj).forEach(key => ...) — own only (recommended)
       3. Object.values(obj).forEach(val => ...) — own values
       4. Object.entries(obj).forEach(([k,v]) => ...) — own key-value pairs
       Best practice: use Object.keys/values/entries for own properties only.`
  },
  {
    q: "14. What is Object.create() and how is it different from object literal?",
    a: `Object.create(proto) creates a new object with the specified object as its prototype.
       obj = {} is equivalent to Object.create(Object.prototype).
       Object.create(null) creates an object with NO prototype (no toString, hasOwnProperty, etc.)
       — useful for pure hash maps without inherited properties.
       Object.create(myProto) sets up inheritance without using classes.`
  },
  {
    q: "15. What does delete operator do? What are its limitations?",
    a: `delete obj.key removes a property (key + value) from the object.
       Returns true (even if property doesn't exist).
       Limitations:
       • Cannot delete variables declared with var/let/const
       • Cannot delete non-configurable properties
       • Cannot delete inherited properties
       • For frozen objects, delete silently fails
       • After delete, accessing the key returns undefined`
  },
  {
    q: "16. How do you check if an object is empty?",
    a: `Most common: Object.keys(obj).length === 0
       Also works: Object.values(obj).length === 0
       Checking for null/undefined too: !obj || Object.keys(obj).length === 0
       JSON trick: JSON.stringify(obj) === '{}' (but misses non-serializable props)
       Note: Object.keys() ignores inherited and Symbol properties.`
  },
  {
    q: "17. Explain property descriptors — writable, enumerable, configurable.",
    a: `Each property has a descriptor with attributes:
       writable: can value be changed? (false in frozen objects)
       enumerable: shows in for...in, Object.keys()? (false = hidden from loops)
       configurable: can property be deleted/redefined? (false in frozen/sealed)
       Check: Object.getOwnPropertyDescriptor(obj, 'key')
       Set: Object.defineProperty(obj, 'key', { value: 42, writable: false, enumerable: false })`
  },
  {
    q: "18. What is method chaining and how do you implement it?",
    a: `Method chaining allows calling multiple methods on the same object in sequence.
       Implementation: each method returns 'this' (the current object).
       queryBuilder.from('users').where('age>18').select('name').build()
       Common in: jQuery, Lodash, Mongoose, query builders, test frameworks.
       Builder pattern — each method mutates and returns the same object.`
  },
  {
    q: "19. What is the difference between null and undefined in object properties?",
    a: `undefined: property doesn't exist OR was explicitly set to undefined.
         Object.keys() includes it, but the value shows as undefined.
       null: property EXISTS with the intentional value of 'no value'.
       In practice: use null to intentionally empty a property (user.address = null).
       Use delete or don't set at all for non-existent properties.
       JSON.stringify: null → "null", undefined → key is omitted entirely.`
  },
  {
    q: "20. How does the spread operator handle prototype chain properties?",
    a: `Spread {...obj} only copies OWN ENUMERABLE properties — it does NOT copy
     inherited (prototype chain) properties.
     const proto = { inherited: true }; const obj = Object.create(proto);
     obj.own = 1; const copy = {...obj}; // only { own: 1 } — 'inherited' not copied!
     Same behavior as Object.assign() and Object.keys().
     Symbol properties are also not copied by spread.`
  }
];

interviewQuestions.forEach(({ q, a }) => {
  console.log(`Q: ${q}`);
  console.log(`A: ${a}\n`);
});

// ============================================================
// ONE-WORD / SHORT ANSWER MASTER LIST
// ============================================================

console.log("========== ONE-WORD / SHORT ANSWER MASTER LIST ==========\n");

const oneWordList = [
  // Object Basics
  ["Data structure using key-value pairs?", "Object"],
  ["typeof {} returns?", '"object"'],
  ["Type of object variable (stored as)?", "Reference"],
  ["Property with function value?", "Method"],
  ["Check two object literals are equal?", "false (different references)"],
  // Creating
  ["Most common way to create object?", "Object literal {}"],
  ["Create object with specific prototype?", "Object.create()"],
  ["Function returning a new object?", "Factory function"],
  // Accessing
  ["Notation to access keys with spaces?", "Bracket notation"],
  ["Access property via variable key?", "Bracket notation: obj[variable]"],
  ["Non-existent property access returns?", "undefined"],
  ["Operator for safe nested access?", "?. (optional chaining)"],
  // Add / Update / Delete
  ["Operator to delete a property?", "delete"],
  ["delete returns what type?", "boolean (true)"],
  ["Check key exists (own + inherited)?", "'key' in obj"],
  ["Check own property only?", "hasOwnProperty() or Object.hasOwn()"],
  ["obj.key = undefined vs delete obj.key?", "undefined keeps key; delete removes it"],
  // Destructuring
  ["Object destructuring uses name or position?", "Key name"],
  ["Rename on destructure syntax?", "{ oldKey: newName }"],
  ["Default in destructuring?", "{ key = defaultValue }"],
  // Spread
  ["Spread creates shallow or deep copy?", "Shallow"],
  ["Later spread wins — true/false?", "True"],
  ["Remove property immutably with spread?", "Destructure + rest: { key, ...rest }"],
  ["Best deep clone method (ES2022)?", "structuredClone()"],
  // Object Methods
  ["Own enumerable keys as array?", "Object.keys()"],
  ["Own enumerable values as array?", "Object.values()"],
  ["Own enumerable [key,val] pairs?", "Object.entries()"],
  ["Merge mutating target?", "Object.assign(target, source)"],
  ["Merge without mutation?", "Spread: { ...obj1, ...obj2 }"],
  ["Make object fully immutable?", "Object.freeze()"],
  ["Allow update, prevent add/delete?", "Object.seal()"],
  ["Check if object is frozen?", "Object.isFrozen()"],
  ["Check if object is sealed?", "Object.isSealed()"],
  // Computed / Shorthand
  ["Computed property name syntax?", "{ [expression]: value }"],
  ["ES6 shorthand: {name:name} shortened to?", "{ name }"],
  ["ES6 shorthand method: fn:function(){} to?", "fn() {}"],
  // this
  ["'this' in arrow function?", "Lexically inherited (no own 'this')"],
  ["'this' in regular method?", "The calling object"],
  ["'this' in standalone function (strict)?", "undefined"],
  ["Pattern that returns 'this' for chaining?", "Builder/Fluent pattern"],
  // for...in
  ["for...in iterates own + inherited?", "Yes (use hasOwnProperty to filter)"],
  ["Preferred loop for own properties?", "Object.keys() + forEach"],
  // Misc
  ["How to check if object is empty?", "Object.keys(obj).length === 0"],
  ["JSON.stringify skips what values?", "undefined, functions, Symbol"],
  ["Object.create(null) creates?", "Object with no prototype"],
];

oneWordList.forEach(([q, a]) => console.log(`  Q: ${q}\n  A: ${a}\n`));

// ============================================================
// QUICK REVISION MCQs (25 Questions)
// ============================================================

console.log("========== QUICK REVISION MCQs ==========\n");

const mcqList = [
  {
    q: "1. const a={x:1}; const b=a; b.x=99; console.log(a.x)?",
    opts: ["a) 1", "b) 99", "c) undefined", "d) Error"],
    ans: "b) 99 (same reference)"
  },
  {
    q: "2. typeof {} returns?",
    opts: ["a) 'array'", "b) 'null'", "c) 'object'", "d) 'undefined'"],
    ans: "c) 'object'"
  },
  {
    q: "3. const o={'full name':'Alice'}; access it with?",
    opts: ["a) o.full name", "b) o.fullName", "c) o['full name']", "d) o.full_name"],
    ans: "c) o['full name']"
  },
  {
    q: "4. const o={a:1}; delete o.a; 'a' in o?",
    opts: ["a) true", "b) false", "c) undefined", "d) Error"],
    ans: "b) false"
  },
  {
    q: "5. Object.keys({a:1,b:2,c:3}) returns?",
    opts: ["a) [1,2,3]", "b) ['a','b','c']", "c) {a:1,b:2,c:3}", "d) 3"],
    ans: "b) ['a','b','c']"
  },
  {
    q: "6. const {a:x} = {a:10,b:20}; x = ?",
    opts: ["a) undefined", "b) 'a'", "c) 10", "d) 20"],
    ans: "c) 10"
  },
  {
    q: "7. const {p=5} = {p:undefined}; p = ?",
    opts: ["a) undefined", "b) null", "c) 5", "d) Error"],
    ans: "c) 5 (default applies to undefined)"
  },
  {
    q: "8. const a={x:1,y:2}; const b={...a,y:99}; b.y = ?",
    opts: ["a) 1", "b) 2", "c) 99", "d) undefined"],
    ans: "c) 99 (later spread wins)"
  },
  {
    q: "9. Object.freeze(obj) — can you update values?",
    opts: ["a) Yes", "b) No", "c) Only primitives", "d) Only nested"],
    ans: "b) No — freeze prevents all updates"
  },
  {
    q: "10. Object.seal(obj) — what CAN you do?",
    opts: ["a) Add new properties", "b) Delete properties", "c) Update existing values", "d) None"],
    ans: "c) Update existing values only"
  },
  {
    q: "11. 'toString' in {} returns?",
    opts: ["a) false", "b) true", "c) undefined", "d) Error"],
    ans: "b) true (inherited from Object.prototype)"
  },
  {
    q: "12. {}.hasOwnProperty('toString') returns?",
    opts: ["a) true", "b) false", "c) undefined", "d) Error"],
    ans: "b) false (inherited, not own)"
  },
  {
    q: "13. const key='id'; const obj={[key]:42}; obj.id = ?",
    opts: ["a) undefined", "b) 'id'", "c) 42", "d) Error"],
    ans: "c) 42 (computed property name)"
  },
  {
    q: "14. const n='Alice'; const obj={n}; obj = ?",
    opts: ["a) {n:'n'}", "b) {'Alice':'Alice'}", "c) {n:'Alice'}", "d) Error"],
    ans: "c) {n:'Alice'} (shorthand property)"
  },
  {
    q: "15. Object.entries({a:1,b:2}) returns?",
    opts: ["a) ['a','b']", "b) [1,2]", "c) [['a',1],['b',2]]", "d) {a:1,b:2}"],
    ans: "c) [['a',1],['b',2]]"
  },
  {
    q: "16. Object.assign(target, {b:2}) mutates target?",
    opts: ["a) No, returns new object", "b) Yes, mutates target", "c) Depends", "d) Error"],
    ans: "b) Yes, mutates target"
  },
  {
    q: "17. const o={name:'T',fn:()=>this.name}; o.fn()?",
    opts: ["a) 'T'", "b) undefined", "c) TypeError", "d) null"],
    ans: "b) undefined (arrow 'this' is outer scope)"
  },
  {
    q: "18. structuredClone() creates?",
    opts: ["a) Shallow copy", "b) Deep copy", "c) Reference copy", "d) Frozen copy"],
    ans: "b) Deep copy (ES2022)"
  },
  {
    q: "19. for...in on an object iterates?",
    opts: ["a) Own props only", "b) Inherited only", "c) Own + inherited enumerable", "d) None"],
    ans: "c) Own + inherited enumerable properties"
  },
  {
    q: "20. Object.keys({}) returns?",
    opts: ["a) null", "b) undefined", "c) []", "d) 0"],
    ans: "c) [] (empty array)"
  },
  {
    q: "21. How to check if an object is empty?",
    opts: ["a) obj === {}", "b) obj.length === 0", "c) Object.keys(obj).length === 0", "d) !obj"],
    ans: "c) Object.keys(obj).length === 0"
  },
  {
    q: "22. const {a, ...rest} = {a:1,b:2,c:3}; rest = ?",
    opts: ["a) {a:1}", "b) {b:2,c:3}", "c) [2,3]", "d) Error"],
    ans: "b) {b:2,c:3}"
  },
  {
    q: "23. Object.create(null) creates an object with?",
    opts: ["a) Empty prototype", "b) No prototype", "c) Array prototype", "d) Error"],
    ans: "b) No prototype (not even Object.prototype)"
  },
  {
    q: "24. JSON.stringify skips which type of values in objects?",
    opts: ["a) null", "b) 0 and ''", "c) functions and undefined", "d) false"],
    ans: "c) functions and undefined (also Symbols)"
  },
  {
    q: "25. Which Object method is used to create [key,val] pairs and reconstruct object?",
    opts: ["a) Object.keys + Object.values", "b) Object.entries + Object.fromEntries", "c) Object.assign", "d) Object.create"],
    ans: "b) Object.entries + Object.fromEntries"
  }
];

mcqList.forEach(({ q, opts, ans }) => {
  console.log(q);
  opts.forEach(o => console.log("  " + o));
  console.log("  ✓ Answer:", ans, "\n");
});

// ============================================================
// PRACTICE EXERCISES (with Solutions)
// ============================================================

console.log("========== PRACTICE EXERCISES ==========\n");

// ─── Exercise 1: Build a Student Object with Methods ───
console.log("--- Exercise 1: Complete Student System ---");
/*
  Build a student record system with:
  1. Create students from raw data
  2. Add/update/remove courses
  3. Calculate GPA
  4. Generate report card
  5. Sort students by GPA
*/
class StudentSystem {
  constructor() {
    this.students = {};
  }

  enroll(id, name, year) {
    this.students[id] = { id, name, year, courses: {}, enrolledAt: new Date().toISOString() };
    return this;
  }

  addGrade(id, course, grade) {
    if (!this.students[id]) return this;
    this.students[id].courses[course] = grade;
    return this;
  }

  removeStudent(id) {
    delete this.students[id];
    return this;
  }

  calculateGPA(id) {
    const student = this.students[id];
    if (!student) return 0;
    const grades = Object.values(student.courses);
    if (!grades.length) return 0;
    return +(grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(2);
  }

  getReport(id) {
    const student = this.students[id];
    if (!student) return "Student not found";
    const gpa = this.calculateGPA(id);
    return {
      ...pick(student, ["id", "name", "year"]),
      courses: { ...student.courses },
      gpa,
      standing: gpa >= 3.5 ? "Honors" : gpa >= 3.0 ? "Good" : gpa >= 2.0 ? "Satisfactory" : "Probation"
    };
  }

  getRanking() {
    return Object.values(this.students)
      .map(s => ({ name: s.name, gpa: this.calculateGPA(s.id) }))
      .sort((a, b) => b.gpa - a.gpa);
  }
}

const sys = new StudentSystem();
sys.enroll("S001", "Alice", 2)
   .enroll("S002", "Bob", 3)
   .enroll("S003", "Charlie", 1);

sys.addGrade("S001", "Maths", 3.7).addGrade("S001", "CS", 4.0).addGrade("S001", "English", 3.3);
sys.addGrade("S002", "Maths", 3.0).addGrade("S002", "CS", 2.7).addGrade("S002", "English", 3.5);
sys.addGrade("S003", "Maths", 4.0).addGrade("S003", "CS", 3.7).addGrade("S003", "English", 3.9);

console.log("Alice report:", JSON.stringify(sys.getReport("S001")));
console.log("Ranking:", sys.getRanking());

// ─── Exercise 2: Clone and Merge Configuration Objects ───
console.log("\n--- Exercise 2: Config Merger ---");

const defaultConfig = Object.freeze({
  server: { host: "localhost", port: 3000, timeout: 5000 },
  database: { host: "localhost", port: 5432, name: "app_db", pool: 5 },
  logging: { level: "info", format: "json", file: "app.log" }
});

function mergeConfig(base, override) {
  const result = {};
  const allKeys = new Set([...Object.keys(base), ...Object.keys(override)]);
  for (const key of allKeys) {
    if (key in base && key in override &&
        typeof base[key] === "object" && typeof override[key] === "object") {
      result[key] = { ...base[key], ...override[key] };
    } else if (key in override) {
      result[key] = typeof override[key] === "object" ? { ...override[key] } : override[key];
    } else {
      result[key] = typeof base[key] === "object" ? { ...base[key] } : base[key];
    }
  }
  return result;
}

const prodOverride = {
  server: { host: "prod-server.com", port: 443 },
  database: { host: "prod-db.com", name: "prod_db", pool: 20 },
  logging: { level: "error" }
};

const prodConfig = mergeConfig(defaultConfig, prodOverride);
console.log("Server host:", prodConfig.server.host);   // "prod-server.com"
console.log("Server timeout:", prodConfig.server.timeout); // 5000 (from default)
console.log("DB pool:", prodConfig.database.pool);     // 20 (from override)
console.log("Log level:", prodConfig.logging.level);   // "error"
console.log("Log format:", prodConfig.logging.format); // "json" (from default)

// ─── Exercise 3: Predict the Output ───
console.log("\n--- Exercise 3: Predict the Output ---");

// Output 1
const obj3 = { a: 1 };
const obj4 = Object.create(obj3);
obj4.b = 2;
console.log("1. Object.keys:", Object.keys(obj4));       // ["b"] (own only)
console.log("2. 'a' in obj4:", "a" in obj4);             // true (inherited)
console.log("3. hasOwnProperty a:", obj4.hasOwnProperty("a")); // false

// Output 2
const frozen2 = Object.freeze({ name: "Alice", addr: { city: "Mumbai" } });
frozen2.name = "Bob";            // silent fail
frozen2.addr.city = "Delhi";     // SUCCEEDS (nested not frozen)
console.log("4. frozen name:", frozen2.name);       // "Alice"
console.log("5. nested city:", frozen2.addr.city);  // "Delhi"

// Output 3 — this context
const obj5 = {
  val: 42,
  get: function () { return this.val; },
  getArrow: () => this?.val
};
console.log("6. get():", obj5.get());        // 42
console.log("7. getArrow():", obj5.getArrow()); // undefined (arrow 'this' = outer scope)

// Output 4
const { a: aa = 10, b: bb = 20 } = { a: undefined, b: null };
console.log("8. aa:", aa);  // 10 (undefined triggers default)
console.log("9. bb:", bb);  // null (null does NOT trigger default!)

// Output 5
const o = { x: 1, y: 2 };
const { x, ...rest2 } = o;
rest2.z = 99;
console.log("10. o has z?", "z" in o);  // false — rest is new object
console.log("11. rest2:", rest2);         // { y:2, z:99 }

console.log("\n========== END OF DAY 7 ==========");
console.log("\nKEY TAKEAWAYS:");
console.log("  1.  Objects store key-value pairs; variables hold REFERENCES not values");
console.log("  2.  Dot notation for known keys; bracket for dynamic/special keys");
console.log("  3.  delete removes the property; = undefined keeps the key");
console.log("  4.  Spread creates SHALLOW copies — nested objects share references");
console.log("  5.  structuredClone() for deep copy; JSON trick for simple serializable data");
console.log("  6.  Object.freeze → no add/update/delete; Object.seal → only update");
console.log("  7.  Object.keys/values/entries return OWN enumerable properties only");
console.log("  8.  'in' checks prototype chain; hasOwnProperty checks own only");
console.log("  9.  Arrow functions have NO 'this' — don't use as object methods");
console.log(" 10.  Computed property names [expr] allow dynamic keys at runtime");
console.log(" 11.  Shorthand properties {name} and methods greet(){} are ES6 standard");
console.log(" 12.  Method chaining works by returning 'this' from each method");
console.log("\nNEXT: Day 8 — Functions (Deep Dive)");
