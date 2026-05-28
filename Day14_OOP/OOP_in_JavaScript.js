// ============================================================
// DAY 14 - Object-Oriented Programming (OOP) in JavaScript
// ============================================================

// ============================================================
// TOPIC 1: What is OOP? Four Pillars
// ============================================================
// OOP is a programming paradigm that organizes code around objects
// rather than functions and logic.
//
// Four Pillars:
//   1. Encapsulation  - Bundling data and methods together, hiding internals
//   2. Inheritance    - A class can inherit properties/methods from another class
//   3. Polymorphism   - Same method name, different behavior in different classes
//   4. Abstraction    - Hiding complex implementation, exposing only what's needed

// ============================================================
// TOPIC 2: Constructor Functions (Old Way - Pre-ES6)
// ============================================================

function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Methods added to prototype (shared across all instances)
Person.prototype.greet = function () {
  return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
};

const person1 = new Person("Alice", 30);
const person2 = new Person("Bob", 25);

console.log("--- Constructor Functions ---");
console.log(person1.greet()); // Hi, I'm Alice and I'm 30 years old.
console.log(person2.greet()); // Hi, I'm Bob and I'm 25 years old.

// ============================================================
// TOPIC 3: Prototype & Prototype Chain
// ============================================================
// Every object has a hidden [[Prototype]] property pointing to another object.
// Property lookup travels up the prototype chain until found or null is reached.

console.log("\n--- Prototype Chain ---");
console.log(person1.__proto__ === Person.prototype);       // true
console.log(Person.prototype.__proto__ === Object.prototype); // true
console.log(Object.prototype.__proto__);                   // null (end of chain)

// hasOwnProperty - checks only own properties, not prototype
console.log(person1.hasOwnProperty("name"));   // true
console.log(person1.hasOwnProperty("greet"));  // false (it's on prototype)

// ============================================================
// TOPIC 4: Classes (ES6)
// ============================================================
// Classes are syntactic sugar over constructor functions + prototype

class Animal {
  // Instance property (set in constructor)
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }

  // Instance method (shared via prototype)
  speak() {
    return `${this.name} says ${this.sound}!`;
  }

  // Static method (called on the class, not instances)
  static kingdom() {
    return "Animalia";
  }

  // Static property (ES2022+)
  static category = "Living Being";
}

console.log("\n--- Classes ---");
const cat = new Animal("Cat", "Meow");
const dog = new Animal("Dog", "Woof");

console.log(cat.speak());          // Cat says Meow!
console.log(dog.speak());          // Dog says Woof!
console.log(Animal.kingdom());     // Animalia  (called on class)
console.log(Animal.category);      // Living Being
// console.log(cat.kingdom());     // TypeError - static methods not on instances

// ============================================================
// TOPIC 5: Inheritance with extends & super()
// ============================================================

class Vehicle {
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  describe() {
    return `${this.year} ${this.make} ${this.model}`;
  }

  start() {
    return `${this.make} engine started.`;
  }
}

class Car extends Vehicle {
  constructor(make, model, year, doors) {
    super(make, model, year); // Must call super() before using 'this'
    this.doors = doors;
  }

  // Adding a new method specific to Car
  info() {
    return `${this.describe()} - ${this.doors} doors`;
  }
}

class ElectricCar extends Car {
  constructor(make, model, year, doors, range) {
    super(make, model, year, doors);
    this.range = range;
  }

  batteryInfo() {
    return `${this.describe()} | Range: ${this.range} miles`;
  }
}

console.log("\n--- Inheritance ---");
const myCar = new Car("Toyota", "Camry", 2022, 4);
const myEV = new ElectricCar("Tesla", "Model 3", 2023, 4, 358);

console.log(myCar.info());        // 2022 Toyota Camry - 4 doors
console.log(myCar.start());       // Toyota engine started. (inherited)
console.log(myEV.batteryInfo());  // Tesla Model 3 2023 | Range: 358 miles
console.log(myEV.start());        // Tesla engine started. (inherited from Vehicle)

// ============================================================
// TOPIC 6: Method Overriding (Polymorphism)
// ============================================================
// Child class redefines a method from the parent class

class Shape {
  area() {
    return 0;
  }

  toString() {
    return `Shape with area: ${this.area()}`;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  // Override area()
  area() {
    return +(Math.PI * this.radius ** 2).toFixed(2);
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  // Override area()
  area() {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  // Override area()
  area() {
    return 0.5 * this.base * this.height;
  }
}

console.log("\n--- Method Overriding (Polymorphism) ---");
const shapes = [new Circle(5), new Rectangle(4, 6), new Triangle(3, 8)];

shapes.forEach((shape) => {
  console.log(`${shape.constructor.name}: area = ${shape.area()}`);
});
// Circle: area = 78.54
// Rectangle: area = 24
// Triangle: area = 12

// ============================================================
// TOPIC 7: Getters & Setters
// ============================================================
// get / set allow you to define computed or validated properties

class Temperature {
  #celsius; // private field

  constructor(celsius) {
    this.#celsius = celsius;
  }

  // Getter - accessed like a property (no parentheses)
  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32;
  }

  get celsius() {
    return this.#celsius;
  }

  // Setter - called when assigning a value
  set celsius(value) {
    if (value < -273.15) {
      throw new RangeError("Temperature below absolute zero is not possible.");
    }
    this.#celsius = value;
  }
}

console.log("\n--- Getters & Setters ---");
const temp = new Temperature(100);
console.log(temp.fahrenheit); // 212 (getter)
console.log(temp.celsius);    // 100 (getter)

temp.celsius = 0;             // setter
console.log(temp.fahrenheit); // 32

try {
  temp.celsius = -300;        // triggers setter validation
} catch (e) {
  console.log(e.message);     // Temperature below absolute zero is not possible.
}

// ============================================================
// TOPIC 8: Private Fields (#field) - ES2022
// ============================================================
// Private fields are truly private - cannot be accessed outside the class

class Counter {
  #count = 0;         // private field with default value
  #step;

  constructor(step = 1) {
    this.#step = step;
  }

  increment() {
    this.#count += this.#step;
  }

  decrement() {
    this.#count -= this.#step;
  }

  reset() {
    this.#count = 0;
  }

  get value() {
    return this.#count;
  }
}

console.log("\n--- Private Fields ---");
const counter = new Counter(2);
counter.increment();
counter.increment();
counter.increment();
console.log(counter.value); // 6
counter.decrement();
console.log(counter.value); // 4
// console.log(counter.#count); // SyntaxError: private field '#count' must be declared in an enclosing class

// ============================================================
// TOPIC 9: instanceof Operator
// ============================================================
// Checks if an object is an instance of a class (walks the prototype chain)

console.log("\n--- instanceof ---");
const circle = new Circle(10);

console.log(circle instanceof Circle);    // true
console.log(circle instanceof Shape);     // true  (Circle extends Shape)
console.log(circle instanceof Object);    // true  (everything extends Object)
console.log(circle instanceof Rectangle); // false

console.log(myEV instanceof ElectricCar); // true
console.log(myEV instanceof Car);         // true
console.log(myEV instanceof Vehicle);     // true

// ============================================================
// TOPIC 10: Object.create() Pattern
// ============================================================
// Creates a new object with the specified prototype object

const animalProto = {
  speak() {
    return `${this.name} makes a sound.`;
  },
  eat() {
    return `${this.name} is eating.`;
  },
};

const rabbit = Object.create(animalProto);
rabbit.name = "Rabbit";
rabbit.sound = "squeak";

console.log("\n--- Object.create() ---");
console.log(rabbit.speak());                            // Rabbit makes a sound.
console.log(rabbit.eat());                              // Rabbit is eating.
console.log(Object.getPrototypeOf(rabbit) === animalProto); // true

// Factory function pattern using Object.create()
function createAnimal(name, sound) {
  const animal = Object.create(animalProto);
  animal.name = name;
  animal.sound = sound;
  return animal;
}

const frog = createAnimal("Frog", "Ribbit");
console.log(frog.speak()); // Frog makes a sound.

// ============================================================
// ============================================================
// PRACTICE EXERCISES
// ============================================================
// ============================================================

// ============================================================
// PRACTICE 1: Animal Class Hierarchy (Animal > Dog > GuideDog)
// ============================================================

class AnimalBase {
  #name;
  #age;

  constructor(name, age) {
    this.#name = name;
    this.#age = age;
  }

  get name() { return this.#name; }
  get age()  { return this.#age; }

  speak() {
    return `${this.#name} makes a generic animal sound.`;
  }

  describe() {
    return `${this.#name} is ${this.#age} year(s) old.`;
  }

  toString() {
    return `[${this.constructor.name}] ${this.describe()}`;
  }
}

class Dog extends AnimalBase {
  #breed;

  constructor(name, age, breed) {
    super(name, age);
    this.#breed = breed;
  }

  get breed() { return this.#breed; }

  // Override speak()
  speak() {
    return `${this.name} barks: Woof! Woof!`;
  }

  fetch(item) {
    return `${this.name} fetches the ${item}!`;
  }

  describe() {
    return `${super.describe()} Breed: ${this.#breed}.`;
  }
}

class GuideDog extends Dog {
  #owner;
  #certificationId;

  constructor(name, age, breed, owner, certificationId) {
    super(name, age, breed);
    this.#owner = owner;
    this.#certificationId = certificationId;
  }

  get owner()           { return this.#owner; }
  get certificationId() { return this.#certificationId; }

  guide() {
    return `${this.name} is guiding ${this.#owner} safely.`;
  }

  // Override speak() again
  speak() {
    return `${this.name} barks gently: Woof! (trained guide dog)`;
  }

  describe() {
    return `${super.describe()} Owner: ${this.#owner}. Cert ID: ${this.#certificationId}.`;
  }
}

console.log("\n=============================");
console.log("PRACTICE 1: Animal Hierarchy");
console.log("=============================");

const genericAnimal = new AnimalBase("Lion", 5);
const myDog = new Dog("Rex", 3, "German Shepherd");
const guideDog = new GuideDog("Buddy", 4, "Labrador", "John", "GD-2024-001");

console.log(genericAnimal.toString());   // [AnimalBase] Lion is 5 year(s) old.
console.log(genericAnimal.speak());      // Lion makes a generic animal sound.

console.log(myDog.toString());           // [Dog] Rex is 3 year(s) old. Breed: German Shepherd.
console.log(myDog.speak());              // Rex barks: Woof! Woof!
console.log(myDog.fetch("ball"));        // Rex fetches the ball!

console.log(guideDog.toString());        // [GuideDog] ...
console.log(guideDog.speak());           // Buddy barks gently: Woof! (trained guide dog)
console.log(guideDog.guide());           // Buddy is guiding John safely.
console.log(guideDog.fetch("stick"));    // Buddy fetches the stick! (inherited from Dog)

// instanceof checks
console.log(guideDog instanceof GuideDog);  // true
console.log(guideDog instanceof Dog);       // true
console.log(guideDog instanceof AnimalBase);// true

// ============================================================
// PRACTICE 2: BankAccount Class with deposit/withdraw
// ============================================================

class BankAccount {
  #accountNumber;
  #owner;
  #balance;
  #transactionHistory;

  constructor(owner, initialDeposit = 0) {
    this.#accountNumber = `ACC-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    this.#owner = owner;
    this.#balance = 0;
    this.#transactionHistory = [];

    if (initialDeposit > 0) {
      this.deposit(initialDeposit, "Initial deposit");
    }
  }

  get accountNumber() { return this.#accountNumber; }
  get owner()         { return this.#owner; }
  get balance()       { return this.#balance; }

  deposit(amount, description = "Deposit") {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Deposit amount must be a positive number.");
    }
    this.#balance += amount;
    this.#transactionHistory.push({
      type: "CREDIT",
      amount,
      description,
      balance: this.#balance,
      date: new Date().toLocaleDateString(),
    });
    return `Deposited $${amount.toFixed(2)}. New balance: $${this.#balance.toFixed(2)}`;
  }

  withdraw(amount, description = "Withdrawal") {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Withdrawal amount must be a positive number.");
    }
    if (amount > this.#balance) {
      throw new Error(`Insufficient funds. Available balance: $${this.#balance.toFixed(2)}`);
    }
    this.#balance -= amount;
    this.#transactionHistory.push({
      type: "DEBIT",
      amount,
      description,
      balance: this.#balance,
      date: new Date().toLocaleDateString(),
    });
    return `Withdrawn $${amount.toFixed(2)}. New balance: $${this.#balance.toFixed(2)}`;
  }

  getStatement() {
    console.log(`\n--- Statement for ${this.#owner} (${this.#accountNumber}) ---`);
    if (this.#transactionHistory.length === 0) {
      console.log("No transactions found.");
      return;
    }
    this.#transactionHistory.forEach((tx, i) => {
      const sign = tx.type === "CREDIT" ? "+" : "-";
      console.log(
        `${i + 1}. [${tx.date}] ${tx.type.padEnd(6)} | ${sign}$${tx.amount.toFixed(2).padStart(8)} | Balance: $${tx.balance.toFixed(2)} | ${tx.description}`
      );
    });
    console.log(`Current Balance: $${this.#balance.toFixed(2)}`);
  }

  // Static factory method
  static createSavingsAccount(owner, initialDeposit) {
    const account = new BankAccount(owner, initialDeposit);
    console.log(`Savings account created for ${owner}.`);
    return account;
  }
}

// SavingsAccount extending BankAccount
class SavingsAccount extends BankAccount {
  #interestRate;

  constructor(owner, initialDeposit, interestRate = 0.05) {
    super(owner, initialDeposit);
    this.#interestRate = interestRate;
  }

  applyInterest() {
    const interest = +(this.balance * this.#interestRate).toFixed(2);
    return this.deposit(interest, `Interest applied (${(this.#interestRate * 100).toFixed(1)}%)`);
  }
}

console.log("\n=============================");
console.log("PRACTICE 2: BankAccount");
console.log("=============================");

const account = new BankAccount("Alice", 1000);
console.log(account.deposit(500, "Salary"));          // Deposited $500.00. New balance: $1500.00
console.log(account.withdraw(200, "Groceries"));       // Withdrawn $200.00. New balance: $1300.00
console.log(account.withdraw(100, "Utilities"));       // Withdrawn $100.00. New balance: $1200.00
account.getStatement();

try {
  account.withdraw(5000); // Should throw insufficient funds error
} catch (e) {
  console.log(`Error: ${e.message}`);
}

const savings = new SavingsAccount("Bob", 2000, 0.04);
console.log(savings.applyInterest()); // Deposited $80.00. New balance: $2080.00
savings.getStatement();

// ============================================================
// PRACTICE 3: Shape class with area() - overridden in Circle, Rectangle
// ============================================================
// (Extended version of the polymorphism example above)

class ShapeBase {
  #color;

  constructor(color = "white") {
    if (new.target === ShapeBase) {
      throw new Error("ShapeBase is an abstract class and cannot be instantiated directly.");
    }
    this.#color = color;
  }

  get color() { return this.#color; }

  // To be overridden by subclasses
  area() {
    throw new Error(`${this.constructor.name} must implement area()`);
  }

  perimeter() {
    throw new Error(`${this.constructor.name} must implement perimeter()`);
  }

  describe() {
    return `${this.constructor.name} [color: ${this.#color}] | Area: ${this.area().toFixed(2)} | Perimeter: ${this.perimeter().toFixed(2)}`;
  }
}

class CircleShape extends ShapeBase {
  #radius;

  constructor(radius, color) {
    super(color);
    if (radius <= 0) throw new RangeError("Radius must be positive.");
    this.#radius = radius;
  }

  get radius() { return this.#radius; }

  area() {
    return Math.PI * this.#radius ** 2;
  }

  perimeter() {
    return 2 * Math.PI * this.#radius; // circumference
  }
}

class RectangleShape extends ShapeBase {
  #width;
  #height;

  constructor(width, height, color) {
    super(color);
    if (width <= 0 || height <= 0) throw new RangeError("Width and height must be positive.");
    this.#width = width;
    this.#height = height;
  }

  get width()  { return this.#width; }
  get height() { return this.#height; }

  area() {
    return this.#width * this.#height;
  }

  perimeter() {
    return 2 * (this.#width + this.#height);
  }
}

class SquareShape extends RectangleShape {
  constructor(side, color) {
    super(side, side, color); // Square is a Rectangle with equal sides
  }
}

class TriangleShape extends ShapeBase {
  #a; #b; #c; // three sides

  constructor(a, b, c, color) {
    super(color);
    if (a + b <= c || a + c <= b || b + c <= a) {
      throw new Error("Invalid triangle sides.");
    }
    this.#a = a;
    this.#b = b;
    this.#c = c;
  }

  perimeter() {
    return this.#a + this.#b + this.#c;
  }

  // Heron's formula
  area() {
    const s = this.perimeter() / 2;
    return Math.sqrt(s * (s - this.#a) * (s - this.#b) * (s - this.#c));
  }
}

console.log("\n=============================");
console.log("PRACTICE 3: Shapes");
console.log("=============================");

const allShapes = [
  new CircleShape(7, "red"),
  new RectangleShape(5, 10, "blue"),
  new SquareShape(4, "green"),
  new TriangleShape(3, 4, 5, "yellow"),
];

allShapes.forEach((shape) => console.log(shape.describe()));

// Abstract class guard test
try {
  const s = new ShapeBase("purple"); // Should throw
} catch (e) {
  console.log(`Error: ${e.message}`); // ShapeBase is an abstract class...
}

// instanceof checks
const myCircle = new CircleShape(3, "pink");
console.log(myCircle instanceof CircleShape);  // true
console.log(myCircle instanceof ShapeBase);    // true

const mySquare = new SquareShape(6, "orange");
console.log(mySquare instanceof SquareShape);       // true
console.log(mySquare instanceof RectangleShape);    // true
console.log(mySquare instanceof ShapeBase);         // true
