"use strict";

/**
 * Practice 1 — Debug a Buggy Script
 * ====================================
 * This file has 6 INTENTIONAL BUGS for debugging practice.
 *
 * HOW TO DEBUG IN VS CODE:
 *   1. Run first:  node buggy_script.js  (see which tests FAIL)
 *   2. Open in VS Code
 *   3. Click the gutter (left of line numbers) to set breakpoints
 *      near each failing function
 *   4. Press F5 → select "Node.js"
 *   5. Use F10 (Step Over) to move line by line
 *   6. Watch the VARIABLES panel to inspect values
 *   7. Use the WATCH panel to add expressions like: sum, largest, count
 *   8. Fix the bug, save, re-run to verify
 *
 * EXPECTED RESULTS (all should be ✓ PASS after fixes):
 *   calculateAverage([10, 20, 30, 40, 50])   → 30
 *   findLargest([3, 1, 4, 1, 5, 9, 2, 6])    → 9
 *   countEvenNumbers([1, 2, 3, 4, 5, 6])     → 3
 *   reverseString("hello")                   → "olleh"
 *   isPrime(17)                              → true
 *   isPrime(4)                               → false
 *   isPrime(1)                               → false
 *   sumNested([[1, 2], [3, 4], [5]])         → 15
 */

// ──────────────────────────────────────────────────────────────
// BUG 1: Off-by-one error in loop condition
// ──────────────────────────────────────────────────────────────
// Expected: calculateAverage([10, 20, 30, 40, 50]) → 30
// Actual:   NaN  (accessing arr[5] returns undefined, NaN propagates)
function calculateAverage(numbers) {
  let sum = 0;
  // BUG: should be i < numbers.length (not <=)
  // When i === numbers.length, numbers[i] is undefined → NaN in sum
  for (let i = 0; i <= numbers.length; i++) {   // <── BUG HERE
    sum += numbers[i];
  }
  return sum / numbers.length;
}

// ──────────────────────────────────────────────────────────────
// BUG 2: Wrong comparison operator — finds smallest, not largest
// ──────────────────────────────────────────────────────────────
// Expected: findLargest([3, 1, 4, 1, 5, 9, 2, 6]) → 9
// Actual:   1  (finds the minimum instead)
function findLargest(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    // BUG: should be > to keep track of the LARGEST value seen
    if (arr[i] < largest) {   // <── BUG HERE  (< should be >)
      largest = arr[i];
    }
  }
  return largest;
}

// ──────────────────────────────────────────────────────────────
// BUG 3: Wrong remainder check — counts ODD numbers, not EVEN
// ──────────────────────────────────────────────────────────────
// Expected: countEvenNumbers([1, 2, 3, 4, 5, 6]) → 3
// Actual:   3  ... wait, it's 3 because [1,3,5] are odd — coincidence!
// Try with [2, 4, 6] → expected 3, actual 0
function countEvenNumbers(arr) {
  let count = 0;
  for (const num of arr) {
    // BUG: % 2 === 1 checks for ODD numbers, not even
    if (num % 2 === 1) {   // <── BUG HERE  (=== 1 should be === 0)
      count++;
    }
  }
  return count;
}

// ──────────────────────────────────────────────────────────────
// BUG 4: Off-by-one in loop start index
// ──────────────────────────────────────────────────────────────
// Expected: reverseString("hello") → "olleh"
// Actual:   "undefinedolleh"  (str[5] is undefined, stringified as "undefined")
function reverseString(str) {
  let result = "";
  // BUG: should start at str.length - 1 (last valid index)
  // str.length = 5, but str[5] is undefined (valid indices are 0–4)
  for (let i = str.length; i >= 0; i--) {   // <── BUG HERE  (str.length → str.length - 1)
    result += str[i];
  }
  return result;
}

// ──────────────────────────────────────────────────────────────
// BUG 5: Wrong return value for non-prime numbers ≤ 1
// ──────────────────────────────────────────────────────────────
// Expected: isPrime(1) → false, isPrime(0) → false
// Actual:   isPrime(1) → true  (1 is NOT prime by definition)
function isPrime(n) {
  // BUG: n <= 1 should return FALSE (0 and 1 are not prime)
  if (n <= 1) return true;   // <── BUG HERE  (true should be false)
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// ──────────────────────────────────────────────────────────────
// BUG 6: Result of reduce() is not returned from the function
// ──────────────────────────────────────────────────────────────
// Expected: sumNested([[1,2],[3,4],[5]]) → 15
// Actual:   undefined  (the reduce runs but its value is discarded)
function sumNested(arrays) {
  // BUG: missing `return` keyword — the reduce result is thrown away
  arrays.reduce((total, subArr) => {   // <── BUG HERE  (add `return` before `arrays`)
    return total + subArr.reduce((s, n) => s + n, 0);
  }, 0);
}

// ──────────────────────────────────────────────────────────────
// TEST RUNNER — shows which functions are passing / failing
// ──────────────────────────────────────────────────────────────
const GREEN  = "\x1b[32m";
const RED    = "\x1b[31m";
const YELLOW = "\x1b[33m";
const RESET  = "\x1b[0m";
const BOLD   = "\x1b[1m";

function check(label, actual, expected) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  const icon = pass ? `${GREEN}✓ PASS${RESET}` : `${RED}✗ FAIL${RESET}`;
  console.log(`${icon}  ${label}`);
  if (!pass) {
    console.log(`       Got:      ${JSON.stringify(actual)}`);
    console.log(`       Expected: ${JSON.stringify(expected)}`);
  }
}

console.log(`\n${BOLD}Bug Hunt Results:${RESET}`);
console.log("─".repeat(55));
check("calculateAverage([10,20,30,40,50]) === 30", calculateAverage([10, 20, 30, 40, 50]), 30);
check("findLargest([3,1,4,1,5,9,2,6]) === 9",      findLargest([3, 1, 4, 1, 5, 9, 2, 6]),  9);
check("countEvenNumbers([2,4,6]) === 3",           countEvenNumbers([2, 4, 6]),             3);
check("countEvenNumbers([1,2,3,4,5,6]) === 3",     countEvenNumbers([1, 2, 3, 4, 5, 6]),   3);
check("reverseString('hello') === 'olleh'",        reverseString("hello"),                 "olleh");
check("isPrime(17) === true",                      isPrime(17),                            true);
check("isPrime(4) === false",                      isPrime(4),                             false);
check("isPrime(1) === false",                      isPrime(1),                             false);
check("isPrime(0) === false",                      isPrime(0),                             false);
check("sumNested([[1,2],[3,4],[5]]) === 15",       sumNested([[1, 2], [3, 4], [5]]),       15);

console.log();
console.log(`${YELLOW}Fix all bugs and re-run: node buggy_script.js${RESET}`);
console.log(`${YELLOW}All 10 checks should show ✓ PASS after your fixes.${RESET}`);

/*
 * ════════════════════════════════════════════════════════
 *  SOLUTIONS — reveal after completing the debugging exercise
 * ════════════════════════════════════════════════════════
 *
 * BUG 1 FIX: Change  i <= numbers.length  →  i < numbers.length
 * BUG 2 FIX: Change  arr[i] < largest     →  arr[i] > largest
 * BUG 3 FIX: Change  num % 2 === 1        →  num % 2 === 0
 * BUG 4 FIX: Change  i = str.length       →  i = str.length - 1
 * BUG 5 FIX: Change  return true          →  return false  (in the n<=1 guard)
 * BUG 6 FIX: Add `return` before `arrays.reduce(...)`
 */
