"use strict";

/**
 * TOP 100 JAVASCRIPT CODING QUESTIONS
 * =====================================
 * Every solution uses map / filter / reduce / forEach (or every/some/find)
 *
 * Categories:
 *   Q  1– 25 : STRINGS  (palindrome, anagram, vowels, rotations…)
 *   Q 26– 50 : ARRAYS   (duplicates, sorting, searching, matrix…)
 *   Q 51– 70 : NUMBERS  (fibonacci, prime, factorial, binary…)
 *   Q 71– 85 : OBJECTS & DATA STRUCTURES
 *   Q 86–100 : ALGORITHMS & CLASSIC PATTERNS
 *
 * Run: node Top100_JS_Coding_Questions.js
 */

const PASS  = "\x1b[32m✓\x1b[0m";
const FAIL  = "\x1b[31m✗\x1b[0m";
const HEAD  = "\x1b[36m\x1b[1m";
const RESET = "\x1b[0m";

function assert(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`  ${ok ? PASS : FAIL} ${label}`);
  if (!ok) {
    console.log(`      Got:      ${JSON.stringify(actual)}`);
    console.log(`      Expected: ${JSON.stringify(expected)}`);
  }
}
function section(title) {
  console.log(`\n${HEAD}${"═".repeat(60)}${RESET}`);
  console.log(`${HEAD}  ${title}${RESET}`);
  console.log(`${HEAD}${"═".repeat(60)}${RESET}`);
}
function question(num, title) {
  console.log(`\n\x1b[33mQ${num}. ${title}\x1b[0m`);
}


// ════════════════════════════════════════════════════════════
// SECTION 1: STRINGS  (Q1 – Q25)
// ════════════════════════════════════════════════════════════
section("SECTION 1: STRINGS  (Q1 – Q25)");

// ─────────────────────────────────────────────────────────────
question(1, "Reverse a String");
// ─────────────────────────────────────────────────────────────
// reduce: prepend each character to the accumulator
function reverseString(str) {
  return str.split("").reduce((acc, ch) => ch + acc, "");
}

assert("reverseString('hello')", reverseString("hello"), "olleh");
assert("reverseString('abcde')", reverseString("abcde"), "edcba");
assert("reverseString('a')",     reverseString("a"),     "a");
assert("reverseString('')",      reverseString(""),      "");


// ─────────────────────────────────────────────────────────────
question(2, "Check if String is a Palindrome");
// ─────────────────────────────────────────────────────────────
// every: each character must equal its mirror character
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return [...clean].every((ch, i) => ch === clean[clean.length - 1 - i]);
}

assert("isPalindrome('racecar')",                     isPalindrome("racecar"), true);
assert("isPalindrome('A man a plan a canal Panama')", isPalindrome("A man a plan a canal Panama"), true);
assert("isPalindrome('hello')",                       isPalindrome("hello"), false);
assert("isPalindrome('12321')",                       isPalindrome("12321"), true);


// ─────────────────────────────────────────────────────────────
question(3, "Count Vowels in a String");
// ─────────────────────────────────────────────────────────────
// filter: keep only vowel characters, then measure length
function countVowels(str) {
  return str.split("").filter(ch => /[aeiou]/i.test(ch)).length;
}

assert("countVowels('hello world')", countVowels("hello world"), 3);
assert("countVowels('AEIOU')",       countVowels("AEIOU"),       5);
assert("countVowels('gym')",         countVowels("gym"),         0);


// ─────────────────────────────────────────────────────────────
question(4, "Count Consonants in a String");
// ─────────────────────────────────────────────────────────────
// filter: keep only consonant characters
function countConsonants(str) {
  return str.split("").filter(ch => /[bcdfghjklmnpqrstvwxyz]/i.test(ch)).length;
}

assert("countConsonants('hello')", countConsonants("hello"), 3);
assert("countConsonants('aeiou')", countConsonants("aeiou"), 0);


// ─────────────────────────────────────────────────────────────
question(5, "Check if Two Strings are Anagrams");
// ─────────────────────────────────────────────────────────────
// reduce: build a frequency map for each string; every key must match
function isAnagram(str1, str2) {
  const freq = s =>
    s.toLowerCase().replace(/\s/g, "").split("").reduce((map, ch) => {
      map[ch] = (map[ch] || 0) + 1;
      return map;
    }, {});
  const f1 = freq(str1), f2 = freq(str2);
  return Object.keys(f1).length === Object.keys(f2).length &&
    Object.keys(f1).every(k => f1[k] === f2[k]);
}

assert("isAnagram('listen','silent')",          isAnagram("listen", "silent"),          true);
assert("isAnagram('triangle','integral')",      isAnagram("triangle", "integral"),      true);
assert("isAnagram('hello','world')",            isAnagram("hello", "world"),            false);
assert("isAnagram('Astronomer','Moon starer')", isAnagram("Astronomer", "Moon starer"), true);


// ─────────────────────────────────────────────────────────────
question(6, "Find First Non-Repeating Character");
// ─────────────────────────────────────────────────────────────
// reduce → frequency map, then find → first char with count 1
function firstNonRepeating(str) {
  const freq = str.split("").reduce((map, ch) => {
    map[ch] = (map[ch] || 0) + 1;
    return map;
  }, {});
  return str.split("").find(ch => freq[ch] === 1) || null;
}

assert("firstNonRepeating('aabbcde')", firstNonRepeating("aabbcde"), "c");
assert("firstNonRepeating('swiss')",   firstNonRepeating("swiss"),   "w");
assert("firstNonRepeating('aabb')",    firstNonRepeating("aabb"),    null);


// ─────────────────────────────────────────────────────────────
question(7, "Find Duplicate Characters in a String");
// ─────────────────────────────────────────────────────────────
// reduce → frequency map, filter → chars with count > 1
function findDuplicateChars(str) {
  const freq = str.split("").reduce((map, ch) => {
    map[ch] = (map[ch] || 0) + 1;
    return map;
  }, {});
  return Object.keys(freq).filter(ch => freq[ch] > 1);
}

assert("findDuplicateChars('programming')", findDuplicateChars("programming"), ["r","g","m"]);
assert("findDuplicateChars('abcde')",       findDuplicateChars("abcde"),       []);


// ─────────────────────────────────────────────────────────────
question(8, "Count Frequency of Each Character");
// ─────────────────────────────────────────────────────────────
// reduce: accumulate a frequency map
function charFrequency(str) {
  return [...str].reduce((freq, ch) => {
    freq[ch] = (freq[ch] || 0) + 1;
    return freq;
  }, {});
}

assert("charFrequency('aabbc')", charFrequency("aabbc"), { a: 2, b: 2, c: 1 });
assert("charFrequency('hello')", charFrequency("hello"), { h: 1, e: 1, l: 2, o: 1 });


// ─────────────────────────────────────────────────────────────
question(9, "Capitalize First Letter of Each Word");
// ─────────────────────────────────────────────────────────────
// split → map each word → join
function capitalizeWords(str) {
  return str.split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

assert("capitalizeWords('hello world')",        capitalizeWords("hello world"),        "Hello World");
assert("capitalizeWords('the quick brown fox')", capitalizeWords("the quick brown fox"), "The Quick Brown Fox");


// ─────────────────────────────────────────────────────────────
question(10, "Check if One String is a Rotation of Another");
// ─────────────────────────────────────────────────────────────
// some: try every rotation index — one must produce s2
function isRotation(s1, s2) {
  if (s1.length !== s2.length) return false;
  return [...s1].some((_, i) => s1.slice(i) + s1.slice(0, i) === s2);
}

assert("isRotation('abcde','cdeab')", isRotation("abcde", "cdeab"), true);
assert("isRotation('abcde','abced')", isRotation("abcde", "abced"), false);
assert("isRotation('hello','llohe')", isRotation("hello", "llohe"), true);


// ─────────────────────────────────────────────────────────────
question(11, "Remove Duplicate Characters from a String");
// ─────────────────────────────────────────────────────────────
// filter: keep only the first occurrence of each character
function removeDuplicateChars(str) {
  return str.split("").filter((ch, i, arr) => arr.indexOf(ch) === i).join("");
}

assert("removeDuplicateChars('programming')", removeDuplicateChars("programming"), "progamin");
assert("removeDuplicateChars('abcabc')",      removeDuplicateChars("abcabc"),      "abc");


// ─────────────────────────────────────────────────────────────
question(12, "Find the Longest Word in a Sentence");
// ─────────────────────────────────────────────────────────────
// reduce: compare each word length and keep the longest
function longestWord(sentence) {
  return sentence.split(/\s+/).reduce((longest, word) =>
    word.length > longest.length ? word : longest, "");
}

assert("longestWord('The quick brown fox')", longestWord("The quick brown fox"), "quick");
assert("longestWord('I love JavaScript')",  longestWord("I love JavaScript"),   "JavaScript");


// ─────────────────────────────────────────────────────────────
question(13, "Reverse Each Word in a Sentence (keep word order)");
// ─────────────────────────────────────────────────────────────
// split → map each word (reduce chars) → join
function reverseEachWord(sentence) {
  return sentence.split(" ")
    .map(word => word.split("").reduce((acc, ch) => ch + acc, ""))
    .join(" ");
}

assert("reverseEachWord('Hello World')",         reverseEachWord("Hello World"),         "olleH dlroW");
assert("reverseEachWord('The quick brown fox')", reverseEachWord("The quick brown fox"), "ehT kciuq nworb xof");


// ─────────────────────────────────────────────────────────────
question(14, "Count Words in a String");
// ─────────────────────────────────────────────────────────────
// split → filter out empty strings → measure length
function countWords(str) {
  return str.trim().split(/\s+/).filter(w => w !== "").length;
}

assert("countWords('Hello World')",  countWords("Hello World"),  2);
assert("countWords('  a  b  c  ')", countWords("  a  b  c  "), 3);
assert("countWords('')",             countWords(""),             0);


// ─────────────────────────────────────────────────────────────
question(15, "Check if String is a Pangram");
// ─────────────────────────────────────────────────────────────
// every: every letter a–z must appear in the string
function isPangram(str) {
  return "abcdefghijklmnopqrstuvwxyz".split("").every(ch =>
    str.toLowerCase().includes(ch)
  );
}

assert("isPangram('The quick brown fox jumps over the lazy dog')",
  isPangram("The quick brown fox jumps over the lazy dog"), true);
assert("isPangram('Hello World')", isPangram("Hello World"), false);


// ─────────────────────────────────────────────────────────────
question(16, "Find All Permutations of a String");
// ─────────────────────────────────────────────────────────────
// forEach: iterate over each character, forEach on recursive results
function permutations(str) {
  if (str.length <= 1) return [str];
  const result = [];
  [...str].forEach((char, i) => {
    const rest = str.slice(0, i) + str.slice(i + 1);
    permutations(rest).forEach(perm => result.push(char + perm));
  });
  return result;
}

assert("permutations('abc').length", permutations("abc").length, 6);
assert("permutations('ab')",         permutations("ab"),         ["ab", "ba"]);


// ─────────────────────────────────────────────────────────────
question(17, "Run-Length Encoding (String Compression)");
// ─────────────────────────────────────────────────────────────
// map: transform each run-group into its encoded form
function runLengthEncode(str) {
  return (str.match(/(.)\1*/g) || [])
    .map(group => group.length > 1 ? group[0] + group.length : group[0])
    .join("");
}
// map: expand each encoded token back into its characters
function runLengthDecode(str) {
  return (str.match(/([a-zA-Z])(\d+)|[a-zA-Z]/g) || [])
    .map(token => token.length === 1 ? token : token[0].repeat(Number(token.slice(1))))
    .join("");
}

assert("runLengthEncode('aaabbbcc')", runLengthEncode("aaabbbcc"), "a3b3c2");
assert("runLengthEncode('abcd')",     runLengthEncode("abcd"),     "abcd");
assert("runLengthDecode('a3b3c2')",   runLengthDecode("a3b3c2"),   "aaabbbcc");


// ─────────────────────────────────────────────────────────────
question(18, "Check if String has Balanced Brackets");
// ─────────────────────────────────────────────────────────────
// forEach: process each character, maintaining a stack
function isBalanced(str) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  let valid = true;
  str.split("").forEach(ch => {
    if (!valid) return;
    if ("([{".includes(ch))   stack.push(ch);
    else if (")]}".includes(ch)) {
      if (stack.pop() !== pairs[ch]) valid = false;
    }
  });
  return valid && stack.length === 0;
}

assert("isBalanced('({[]})')", isBalanced("({[]})"), true);
assert("isBalanced('((()))')", isBalanced("((()))"), true);
assert("isBalanced('({[}])')", isBalanced("({[}])"), false);
assert("isBalanced('(()')",    isBalanced("(()"),    false);


// ─────────────────────────────────────────────────────────────
question(19, "Find the Longest Palindromic Substring");
// ─────────────────────────────────────────────────────────────
// forEach: try expanding around each center position
function longestPalindromicSubstring(s) {
  let longest = "";
  function expandAround(left, right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      if (right - left + 1 > longest.length) longest = s.slice(left, right + 1);
      left--; right++;
    }
  }
  [...s].forEach((_, i) => {
    expandAround(i, i);      // odd-length palindromes
    expandAround(i, i + 1);  // even-length palindromes
  });
  return longest;
}

assert("longestPalindromicSubstring('babad')",   longestPalindromicSubstring("babad"),   "bab");
assert("longestPalindromicSubstring('racecar')", longestPalindromicSubstring("racecar"), "racecar");
assert("longestPalindromicSubstring('abacaba')", longestPalindromicSubstring("abacaba"), "abacaba");


// ─────────────────────────────────────────────────────────────
question(20, "Implement indexOf from Scratch (strStr)");
// ─────────────────────────────────────────────────────────────
// find: return the first index whose slice matches the needle
function strStr(haystack, needle) {
  if (needle === "") return 0;
  const found = Array.from({ length: haystack.length - needle.length + 1 }, (_, i) => i)
    .find(i => haystack.slice(i, i + needle.length) === needle);
  return found !== undefined ? found : -1;
}

assert("strStr('hello','ll')",  strStr("hello", "ll"),  2);
assert("strStr('hello','xyz')", strStr("hello", "xyz"), -1);
assert("strStr('aaa','aa')",    strStr("aaa", "aa"),    0);


// ─────────────────────────────────────────────────────────────
question(21, "Count Occurrences of a Substring");
// ─────────────────────────────────────────────────────────────
// split → filter all parts except the trailing one → length = count
function countSubstring(str, sub) {
  if (!sub) return 0;
  return str.split(sub).filter((_, i, arr) => i < arr.length - 1).length;
}

assert("countSubstring('banana','an')", countSubstring("banana", "an"), 2);
assert("countSubstring('hello','l')",   countSubstring("hello", "l"),   2);
assert("countSubstring('aaa','aa')",    countSubstring("aaa", "aa"),    1);


// ─────────────────────────────────────────────────────────────
question(22, "Convert camelCase ↔ snake_case");
// ─────────────────────────────────────────────────────────────
// split → map each character → join
function camelToSnake(str) {
  return str.split("")
    .map(ch => /[A-Z]/.test(ch) ? "_" + ch.toLowerCase() : ch)
    .join("")
    .replace(/^_/, "");
}
// split on separator → map (capitalize all but first word) → join
function snakeToCamel(str) {
  return str.split("_")
    .map((word, i) =>
      i === 0 ? word.toLowerCase()
              : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join("");
}

assert("camelToSnake('myVariableName')",   camelToSnake("myVariableName"),   "my_variable_name");
assert("snakeToCamel('my_variable_name')", snakeToCamel("my_variable_name"), "myVariableName");


// ─────────────────────────────────────────────────────────────
question(23, "Truncate String to N Characters with Ellipsis");
// ─────────────────────────────────────────────────────────────
// filter: keep only the first N characters
function truncate(str, n) {
  if (str.length <= n) return str;
  return str.split("").filter((_, i) => i < n).join("") + "...";
}

assert("truncate('Hello World',5)", truncate("Hello World", 5), "Hello...");
assert("truncate('Hi',10)",         truncate("Hi", 10),         "Hi");


// ─────────────────────────────────────────────────────────────
question(24, "Validate an Email Address");
// ─────────────────────────────────────────────────────────────
// every: all required parts must pass their own rule
function isValidEmail(email) {
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  return [local, domain].every(p => p.length > 0) &&
    domain.split(".").every(p => p.length > 0) &&
    domain.includes(".");
}

assert("isValidEmail('user@example.com')", isValidEmail("user@example.com"), true);
assert("isValidEmail('user@.com')",        isValidEmail("user@.com"),        false);
assert("isValidEmail('notanemail')",       isValidEmail("notanemail"),       false);


// ─────────────────────────────────────────────────────────────
question(25, "Find All Anagram Groups from a Word List");
// ─────────────────────────────────────────────────────────────
// reduce → group map, filter → groups with more than 1 word
function groupAnagrams(words) {
  const map = words.reduce((groups, word) => {
    const key = word.toLowerCase().split("").sort().join("");
    return { ...groups, [key]: [...(groups[key] || []), word] };
  }, {});
  return Object.values(map).filter(g => g.length > 1);
}

const wordList = ["eat", "tea", "tan", "ate", "nat", "bat"];
const anagramGroups = groupAnagrams(wordList);
assert("anagramGroups length", anagramGroups.length, 2);
assert("first group (sorted)", [...anagramGroups[0]].sort(), ["ate","eat","tea"]);


// ════════════════════════════════════════════════════════════
// SECTION 2: ARRAYS  (Q26 – Q50)
// ════════════════════════════════════════════════════════════
section("SECTION 2: ARRAYS  (Q26 – Q50)");

// ─────────────────────────────────────────────────────────────
question(26, "Find Maximum Element (without Math.max)");
// ─────────────────────────────────────────────────────────────
// reduce: carry the running maximum
function findMax(arr) {
  return arr.reduce((max, n) => n > max ? n : max, arr[0]);
}

assert("findMax([3,1,9,7,2])", findMax([3, 1, 9, 7, 2]), 9);
assert("findMax([-1,-5,-2])",  findMax([-1, -5, -2]),    -1);


// ─────────────────────────────────────────────────────────────
question(27, "Find Minimum Element (without Math.min)");
// ─────────────────────────────────────────────────────────────
// reduce: carry the running minimum
function findMin(arr) {
  return arr.reduce((min, n) => n < min ? n : min, arr[0]);
}

assert("findMin([3,1,9,7,2])", findMin([3, 1, 9, 7, 2]), 1);
assert("findMin([-1,-5,-2])",  findMin([-1, -5, -2]),    -5);


// ─────────────────────────────────────────────────────────────
question(28, "Remove Duplicates from an Array");
// ─────────────────────────────────────────────────────────────
// filter: keep only the first occurrence of each value
function removeDuplicates(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}

assert("removeDuplicates([1,2,2,3,1,4])", removeDuplicates([1,2,2,3,1,4]), [1,2,3,4]);
assert("removeDuplicates(['a','b','a'])",  removeDuplicates(["a","b","a"]), ["a","b"]);


// ─────────────────────────────────────────────────────────────
question(29, "Find the Second Largest Element");
// ─────────────────────────────────────────────────────────────
// filter unique → sort descending → pick index 1
function secondLargest(arr) {
  const unique = arr.filter((n, i, a) => a.indexOf(n) === i).sort((a, b) => b - a);
  return unique.length >= 2 ? unique[1] : null;
}

assert("secondLargest([3,1,9,7,2])", secondLargest([3,1,9,7,2]), 7);
assert("secondLargest([1,1,1])",     secondLargest([1,1,1]),     null);


// ─────────────────────────────────────────────────────────────
question(30, "Reverse an Array (without .reverse())");
// ─────────────────────────────────────────────────────────────
// reduce: prepend each element to build the reversed array
function reverseArray(arr) {
  return arr.reduce((acc, item) => [item, ...acc], []);
}

assert("reverseArray([1,2,3,4,5])", reverseArray([1,2,3,4,5]), [5,4,3,2,1]);


// ─────────────────────────────────────────────────────────────
question(31, "Rotate Array by K Positions (right rotation)");
// ─────────────────────────────────────────────────────────────
// map: each element moves to its rotated index
function rotateRight(arr, k) {
  const n     = arr.length;
  const shift = k % n;
  return arr.map((_, i) => arr[(i - shift + n) % n]);
}

assert("rotateRight([1,2,3,4,5], 2)", rotateRight([1,2,3,4,5], 2), [4,5,1,2,3]);
assert("rotateRight([1,2,3], 1)",     rotateRight([1,2,3], 1),     [3,1,2]);


// ─────────────────────────────────────────────────────────────
question(32, "Find the Missing Number in Array [1..N]");
// ─────────────────────────────────────────────────────────────
// reduce: sum the array, subtract from expected sum
function findMissingNumber(arr) {
  const n           = arr.length + 1;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum   = arr.reduce((a, b) => a + b, 0);
  return expectedSum - actualSum;
}

assert("findMissingNumber([1,2,4,5,6])", findMissingNumber([1,2,4,5,6]), 3);
assert("findMissingNumber([2,3,4,5])",   findMissingNumber([2,3,4,5]),   1);


// ─────────────────────────────────────────────────────────────
question(33, "Move All Zeros to the End");
// ─────────────────────────────────────────────────────────────
// filter non-zeros + filter zeros, then spread both
function moveZerosToEnd(arr) {
  return [...arr.filter(n => n !== 0), ...arr.filter(n => n === 0)];
}

assert("moveZerosToEnd([0,1,0,3,12])", moveZerosToEnd([0,1,0,3,12]), [1,3,12,0,0]);
assert("moveZerosToEnd([0,0,1])",      moveZerosToEnd([0,0,1]),      [1,0,0]);


// ─────────────────────────────────────────────────────────────
question(34, "Two Sum — indices of two numbers that add to target");
// ─────────────────────────────────────────────────────────────
// forEach: build a seen-map; when complement found, record indices
function twoSum(nums, target) {
  const seen   = new Map();
  const result = [];
  nums.forEach((num, i) => {
    if (result.length) return;
    const complement = target - num;
    if (seen.has(complement)) result.push(seen.get(complement), i);
    else seen.set(num, i);
  });
  return result;
}

assert("twoSum([2,7,11,15], 9)", twoSum([2,7,11,15], 9), [0,1]);
assert("twoSum([3,2,4], 6)",     twoSum([3,2,4], 6),     [1,2]);
assert("twoSum([3,3], 6)",       twoSum([3,3], 6),       [0,1]);


// ─────────────────────────────────────────────────────────────
question(35, "Find ALL Pairs with a Given Sum");
// ─────────────────────────────────────────────────────────────
// forEach: maintain a seen-set and a used-set to collect unique pairs
function findAllPairs(arr, target) {
  const pairs = [], seen = new Set(), used = new Set();
  arr.forEach(num => {
    const complement = target - num;
    const lo = Math.min(num, complement);
    if (seen.has(complement) && !used.has(lo)) {
      pairs.push([lo, Math.max(num, complement)]);
      used.add(lo);
    }
    seen.add(num);
  });
  return pairs;
}

const pairs35 = findAllPairs([1, 5, 3, 2, 4, 6], 7);
assert("pairs count is 3", pairs35.length, 3);


// ─────────────────────────────────────────────────────────────
question(36, "Flatten a Deeply Nested Array");
// ─────────────────────────────────────────────────────────────
// reduce: recursively flatten each element into the accumulator
function flattenDeep(arr) {
  return arr.reduce((flat, item) =>
    Array.isArray(item) ? [...flat, ...flattenDeep(item)] : [...flat, item], []);
}

assert("flattenDeep([1,[2,[3,[4]]]])", flattenDeep([1,[2,[3,[4]]]]), [1,2,3,4]);
assert("flattenDeep([1,[2,3],[4]])",   flattenDeep([1,[2,3],[4]]),   [1,2,3,4]);


// ─────────────────────────────────────────────────────────────
question(37, "Chunk Array into Groups of N");
// ─────────────────────────────────────────────────────────────
// reduce: place each element into its corresponding chunk bucket
function chunkArray(arr, size) {
  return arr.reduce((chunks, item, i) => {
    const idx = Math.floor(i / size);
    if (!chunks[idx]) chunks[idx] = [];
    chunks[idx].push(item);
    return chunks;
  }, []);
}

assert("chunkArray([1..6], 2)", chunkArray([1,2,3,4,5,6], 2), [[1,2],[3,4],[5,6]]);
assert("chunkArray([1..5], 2)", chunkArray([1,2,3,4,5], 2),   [[1,2],[3,4],[5]]);


// ─────────────────────────────────────────────────────────────
question(38, "Find Intersection of Two Arrays");
// ─────────────────────────────────────────────────────────────
// filter: keep elements from arr1 that exist in arr2 (via Set)
function intersection(arr1, arr2) {
  const set2 = new Set(arr2);
  return arr1.filter((n, i, a) => set2.has(n) && a.indexOf(n) === i);
}

assert("intersection([1,2,3],[2,3,4])", intersection([1,2,3],[2,3,4]), [2,3]);
assert("intersection([1,2],[3,4])",     intersection([1,2],[3,4]),     []);


// ─────────────────────────────────────────────────────────────
question(39, "Find Union of Two Arrays");
// ─────────────────────────────────────────────────────────────
// filter: combine both arrays, keep first occurrence of each value
function union(arr1, arr2) {
  return [...arr1, ...arr2].filter((item, i, all) => all.indexOf(item) === i);
}

assert("union([1,2,3],[2,3,4])", union([1,2,3],[2,3,4]), [1,2,3,4]);


// ─────────────────────────────────────────────────────────────
question(40, "Find Difference of Two Arrays (in arr1 but not arr2)");
// ─────────────────────────────────────────────────────────────
// filter: exclude elements that appear in arr2
function difference(arr1, arr2) {
  const set2 = new Set(arr2);
  return arr1.filter(n => !set2.has(n));
}

assert("difference([1,2,3,4],[2,4])", difference([1,2,3,4],[2,4]), [1,3]);


// ─────────────────────────────────────────────────────────────
question(41, "Find the Most Frequent Element");
// ─────────────────────────────────────────────────────────────
// reduce → frequency map → reduce to find the key with max count
function mostFrequent(arr) {
  const freq = arr.reduce((map, item) => {
    map[item] = (map[item] || 0) + 1;
    return map;
  }, {});
  return Object.keys(freq).reduce((max, key) => freq[key] > freq[max] ? key : max);
}

assert("mostFrequent([1,2,2,3,3,3])", mostFrequent([1,2,2,3,3,3]), "3");
assert("mostFrequent(['a','b','a'])",  mostFrequent(["a","b","a"]), "a");


// ─────────────────────────────────────────────────────────────
question(42, "Sort Array of 0s, 1s, and 2s (Dutch National Flag)");
// ─────────────────────────────────────────────────────────────
// filter: three passes — collect 0s, 1s, 2s then spread together
function dutchFlag(arr) {
  return [
    ...arr.filter(n => n === 0),
    ...arr.filter(n => n === 1),
    ...arr.filter(n => n === 2),
  ];
}

assert("dutchFlag([2,0,1,2,0,1])", dutchFlag([2,0,1,2,0,1]), [0,0,1,1,2,2]);
assert("dutchFlag([0,1,2])",       dutchFlag([0,1,2]),        [0,1,2]);


// ─────────────────────────────────────────────────────────────
question(43, "Find All Duplicate Values in an Array");
// ─────────────────────────────────────────────────────────────
// filter (1st pass): keep items whose first-occurrence ≠ current index
// filter (2nd pass): remove duplicates from that result
function findDuplicates(arr) {
  return arr
    .filter((item, index) => arr.indexOf(item) !== index)
    .filter((item, index, a) => a.indexOf(item) === index);
}

assert("findDuplicates([1,2,3,2,4,3,5])", findDuplicates([1,2,3,2,4,3,5]), [2,3]);
assert("findDuplicates([1,2,3])",          findDuplicates([1,2,3]),          []);


// ─────────────────────────────────────────────────────────────
question(44, "Product of Array Except Self (no division)");
// ─────────────────────────────────────────────────────────────
// reduce (left pass) builds prefix products
// reduceRight (right pass) multiplies in suffix products
function productExceptSelf(arr) {
  const prefix = arr.reduce((acc, _, i) => {
    acc.push(i === 0 ? 1 : acc[i - 1] * arr[i - 1]);
    return acc;
  }, []);
  arr.reduceRight((suffix, num, i) => {
    prefix[i] *= suffix;
    return suffix * num;
  }, 1);
  return prefix;
}

assert("productExceptSelf([1,2,3,4])", productExceptSelf([1,2,3,4]), [24,12,8,6]);
assert("productExceptSelf([2,3,4])",   productExceptSelf([2,3,4]),   [12,8,6]);


// ─────────────────────────────────────────────────────────────
question(45, "Maximum Subarray Sum (Kadane's Algorithm)");
// ─────────────────────────────────────────────────────────────
// reduce: carry {maxSoFar, cur} state — slice(1) avoids double-counting arr[0]
function maxSubarraySum(arr) {
  return arr.slice(1).reduce(({ maxSoFar, cur }, n) => {
    const next = Math.max(n, cur + n);
    return { maxSoFar: Math.max(maxSoFar, next), cur: next };
  }, { maxSoFar: arr[0], cur: arr[0] }).maxSoFar;
}

assert("maxSubarraySum([-2,1,-3,4,-1,2,1,-5,4])", maxSubarraySum([-2,1,-3,4,-1,2,1,-5,4]), 6);
assert("maxSubarraySum([1,2,3,-6,5])",             maxSubarraySum([1,2,3,-6,5]),             6);


// ─────────────────────────────────────────────────────────────
question(46, "Merge Two Sorted Arrays");
// ─────────────────────────────────────────────────────────────
// forEach on arr1 — drain arr2 as needed; forEach on remaining arr2 items
function mergeSorted(arr1, arr2) {
  const result = [];
  let j = 0;
  arr1.forEach(val => {
    while (j < arr2.length && arr2[j] <= val) result.push(arr2[j++]);
    result.push(val);
  });
  arr2.slice(j).forEach(val => result.push(val));
  return result;
}

assert("mergeSorted([1,3,5],[2,4,6])", mergeSorted([1,3,5],[2,4,6]), [1,2,3,4,5,6]);
assert("mergeSorted([1,2],[3,4])",     mergeSorted([1,2],[3,4]),     [1,2,3,4]);


// ─────────────────────────────────────────────────────────────
question(47, "Find Kth Largest Element");
// ─────────────────────────────────────────────────────────────
// sort desc → filter by index → pick first
function kthLargest(arr, k) {
  return [...arr].sort((a, b) => b - a).filter((_, i) => i === k - 1)[0];
}

assert("kthLargest([3,2,1,5,6,4], 2)",       kthLargest([3,2,1,5,6,4], 2),       5);
assert("kthLargest([3,2,3,1,2,4,5,5,6], 4)", kthLargest([3,2,3,1,2,4,5,5,6], 4), 4);


// ─────────────────────────────────────────────────────────────
question(48, "Group Array of Objects by a Property");
// ─────────────────────────────────────────────────────────────
// reduce: accumulate groups keyed by property value
function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const k = item[key];
    return { ...groups, [k]: [...(groups[k] || []), item] };
  }, {});
}

const people = [
  { name: "Alice", dept: "Eng" },
  { name: "Bob",   dept: "HR"  },
  { name: "Carol", dept: "Eng" },
];
const grouped = groupBy(people, "dept");
assert("groupBy — Eng count", grouped["Eng"].length, 2);
assert("groupBy — HR  count", grouped["HR"].length,  1);


// ─────────────────────────────────────────────────────────────
question(49, "Zip Two Arrays into Pairs");
// ─────────────────────────────────────────────────────────────
// map: pair each element from arr1 with the corresponding element from arr2
function zipArrays(arr1, arr2) {
  const len = Math.min(arr1.length, arr2.length);
  return arr1.slice(0, len).map((item, i) => [item, arr2[i]]);
}

assert("zipArrays([1,2,3],['a','b','c'])",
  zipArrays([1,2,3],["a","b","c"]), [[1,"a"],[2,"b"],[3,"c"]]);


// ─────────────────────────────────────────────────────────────
question(50, "Transpose a Matrix (2D Array)");
// ─────────────────────────────────────────────────────────────
// map columns × map rows to extract each column value
function transpose(matrix) {
  return matrix[0].map((_, colIdx) => matrix.map(row => row[colIdx]));
}

const matrix = [[1,2,3],[4,5,6],[7,8,9]];
assert("transpose 3×3", transpose(matrix), [[1,4,7],[2,5,8],[3,6,9]]);


// ════════════════════════════════════════════════════════════
// SECTION 3: NUMBERS  (Q51 – Q70)
// ════════════════════════════════════════════════════════════
section("SECTION 3: NUMBERS  (Q51 – Q70)");

// ─────────────────────────────────────────────────────────────
question(51, "Check if a Number is Prime");
// ─────────────────────────────────────────────────────────────
// every: no candidate (6k±1 form) should divide n evenly
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  const count = Math.max(0, Math.floor((Math.sqrt(n) - 5) / 6) + 1);
  return Array.from({ length: count }, (_, k) => 5 + 6 * k)
    .every(i => n % i !== 0 && n % (i + 2) !== 0);
}

assert("isPrime(2)",  isPrime(2),  true);
assert("isPrime(17)", isPrime(17), true);
assert("isPrime(4)",  isPrime(4),  false);
assert("isPrime(1)",  isPrime(1),  false);


// ─────────────────────────────────────────────────────────────
question(52, "Generate Fibonacci Sequence up to N Terms");
// ─────────────────────────────────────────────────────────────
// reduce: each new term is built from the last two in the accumulator
function fibonacci(n) {
  if (n <= 0) return [];
  return Array.from({ length: n }).reduce((seq, _, i) => {
    seq.push(i < 2 ? i : seq[i - 1] + seq[i - 2]);
    return seq;
  }, []);
}

assert("fibonacci(7)", fibonacci(7), [0,1,1,2,3,5,8]);
assert("fibonacci(1)", fibonacci(1), [0]);


// ─────────────────────────────────────────────────────────────
question(53, "Find Factorial of N");
// ─────────────────────────────────────────────────────────────
// reduce: multiply 1 × 2 × 3 × … × n
function factorialIterative(n) {
  if (n === 0) return 1;
  return Array.from({ length: n }, (_, i) => i + 1).reduce((acc, i) => acc * i, 1);
}
function factorialRecursive(n) {
  return n <= 1 ? 1 : n * factorialRecursive(n - 1);
}

assert("factorialIterative(5)", factorialIterative(5), 120);
assert("factorialRecursive(5)", factorialRecursive(5), 120);
assert("factorialRecursive(0)", factorialRecursive(0), 1);


// ─────────────────────────────────────────────────────────────
question(54, "Find GCD and LCM of Two Numbers");
// ─────────────────────────────────────────────────────────────
// reduce on the [a, b] pair to apply the Euclidean algorithm
function gcd(a, b) {
  return [a, b].reduce((x, y) => y === 0 ? x : gcd(y, x % y));
}
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

assert("gcd(12, 8)",   gcd(12, 8),   4);
assert("gcd(100, 75)", gcd(100, 75), 25);
assert("lcm(4, 6)",    lcm(4, 6),    12);
assert("lcm(12, 15)",  lcm(12, 15),  60);


// ─────────────────────────────────────────────────────────────
question(55, "Check if Number is an Armstrong Number");
// ─────────────────────────────────────────────────────────────
// reduce: sum each digit raised to the power of the digit count
function isArmstrong(n) {
  const digits = String(n).split("");
  const power  = digits.length;
  return digits.reduce((acc, d) => acc + Math.pow(Number(d), power), 0) === n;
}

assert("isArmstrong(153)", isArmstrong(153), true);
assert("isArmstrong(370)", isArmstrong(370), true);
assert("isArmstrong(100)", isArmstrong(100), false);


// ─────────────────────────────────────────────────────────────
question(56, "Reverse a Number");
// ─────────────────────────────────────────────────────────────
// reduce: build the reversed digit string character by character
function reverseNumber(n) {
  const sign     = n < 0 ? -1 : 1;
  const reversed = String(Math.abs(n)).split("").reduce((acc, d) => d + acc, "");
  return sign * parseInt(reversed, 10);
}

assert("reverseNumber(12345)", reverseNumber(12345),  54321);
assert("reverseNumber(-120)",  reverseNumber(-120),   -21);
assert("reverseNumber(1000)",  reverseNumber(1000),   1);


// ─────────────────────────────────────────────────────────────
question(57, "Check if a Number is a Palindrome");
// ─────────────────────────────────────────────────────────────
// every: each digit must equal its mirror counterpart
function isPalindromeNumber(n) {
  if (n < 0) return false;
  const s = String(n);
  return [...s].every((ch, i) => ch === s[s.length - 1 - i]);
}

assert("isPalindromeNumber(121)",  isPalindromeNumber(121),  true);
assert("isPalindromeNumber(-121)", isPalindromeNumber(-121), false);
assert("isPalindromeNumber(1221)", isPalindromeNumber(1221), true);


// ─────────────────────────────────────────────────────────────
question(58, "Calculate Sum of Digits");
// ─────────────────────────────────────────────────────────────
// reduce: add each digit to the running total
function sumOfDigits(n) {
  return String(Math.abs(n)).split("").reduce((sum, d) => sum + Number(d), 0);
}

assert("sumOfDigits(123)",  sumOfDigits(123),  6);
assert("sumOfDigits(9999)", sumOfDigits(9999), 36);
assert("sumOfDigits(-456)", sumOfDigits(-456), 15);


// ─────────────────────────────────────────────────────────────
question(59, "Power Function (fast exponentiation O(log n))");
// ─────────────────────────────────────────────────────────────
// recursive divide-and-conquer (halving)
function power(base, exp) {
  if (exp === 0) return 1;
  if (exp < 0)   return 1 / power(base, -exp);
  if (exp % 2 === 0) { const h = power(base, exp / 2); return h * h; }
  return base * power(base, exp - 1);
}

assert("power(2,10)", power(2, 10), 1024);
assert("power(3,4)",  power(3, 4),  81);
assert("power(2,-1)", power(2, -1), 0.5);


// ─────────────────────────────────────────────────────────────
question(60, "Count Number of Digits");
// ─────────────────────────────────────────────────────────────
// reduce: count each character in the digit string
function countDigits(n) {
  return String(Math.abs(n)).split("").reduce(count => count + 1, 0);
}

assert("countDigits(12345)", countDigits(12345), 5);
assert("countDigits(0)",     countDigits(0),     1);
assert("countDigits(-999)",  countDigits(-999),  3);


// ─────────────────────────────────────────────────────────────
question(61, "Sieve of Eratosthenes — All Primes up to N");
// ─────────────────────────────────────────────────────────────
// forEach to mark composites → filter to collect primes
function sieveOfEratosthenes(n) {
  const sieve = new Array(n + 1).fill(true);
  sieve[0] = sieve[1] = false;
  Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).forEach(i => {
    if (sieve[i]) {
      Array.from(
        { length: Math.floor((n - i * i) / i) + 1 },
        (_, k) => i * i + k * i
      ).forEach(j => { sieve[j] = false; });
    }
  });
  return sieve.map((isPrime, i) => isPrime ? i : null).filter(Boolean);
}

assert("primes up to 20", sieveOfEratosthenes(20), [2,3,5,7,11,13,17,19]);
assert("primes up to 10", sieveOfEratosthenes(10), [2,3,5,7]);


// ─────────────────────────────────────────────────────────────
question(62, "Check if Number is Perfect");
// ─────────────────────────────────────────────────────────────
// Array.from → filter divisors → reduce to sum (including paired divisors)
function isPerfect(n) {
  if (n <= 1) return false;
  const sum = Array.from({ length: Math.floor(Math.sqrt(n)) }, (_, i) => i + 1)
    .filter(i => n % i === 0)
    .reduce((acc, i) => {
      const pair = (i !== 1 && i !== n / i) ? n / i : 0;
      return acc + i + pair;
    }, 0);
  return sum === n;
}

assert("isPerfect(6)",  isPerfect(6),  true);
assert("isPerfect(28)", isPerfect(28), true);
assert("isPerfect(12)", isPerfect(12), false);


// ─────────────────────────────────────────────────────────────
question(63, "Find All Factors of a Number");
// ─────────────────────────────────────────────────────────────
// Array.from → filter divisors → reduce to expand pairs → sort
function findFactors(n) {
  return Array.from({ length: Math.floor(Math.sqrt(n)) }, (_, i) => i + 1)
    .filter(i => n % i === 0)
    .reduce((factors, i) => {
      factors.push(i);
      if (i !== n / i) factors.push(n / i);
      return factors;
    }, [])
    .sort((a, b) => a - b);
}

assert("findFactors(12)", findFactors(12), [1,2,3,4,6,12]);
assert("findFactors(7)",  findFactors(7),  [1,7]);


// ─────────────────────────────────────────────────────────────
question(64, "Convert Decimal to Binary");
// ─────────────────────────────────────────────────────────────
// map: extract each bit from the appropriate bit position
function decimalToBinary(n) {
  if (n === 0) return "0";
  const num    = Math.abs(n);
  const maxBit = Math.floor(Math.log2(num));
  const binary = Array.from({ length: maxBit + 1 }, (_, i) => maxBit - i)
    .map(bit => (num >> bit) & 1)
    .join("");
  return n < 0 ? "-" + binary : binary;
}

assert("decimalToBinary(10)",  decimalToBinary(10),  "1010");
assert("decimalToBinary(255)", decimalToBinary(255), "11111111");
assert("decimalToBinary(0)",   decimalToBinary(0),   "0");


// ─────────────────────────────────────────────────────────────
question(65, "Convert Binary to Decimal");
// ─────────────────────────────────────────────────────────────
// reduce: accumulate place values left to right
function binaryToDecimal(bin) {
  return bin.split("").reduce((acc, bit) => acc * 2 + Number(bit), 0);
}

assert("binaryToDecimal('1010')",     binaryToDecimal("1010"),     10);
assert("binaryToDecimal('11111111')", binaryToDecimal("11111111"), 255);


// ─────────────────────────────────────────────────────────────
question(66, "FizzBuzz");
// ─────────────────────────────────────────────────────────────
// Array.from with map callback: transform each index to the right label
function fizzBuzz(n) {
  return Array.from({ length: n }, (_, i) => {
    const num = i + 1;
    if (num % 15 === 0) return "FizzBuzz";
    if (num % 3  === 0) return "Fizz";
    if (num % 5  === 0) return "Buzz";
    return num;
  });
}

const fb = fizzBuzz(15);
assert("fizzBuzz last is 'FizzBuzz'", fb[14], "FizzBuzz");
assert("fizzBuzz[2] is 'Fizz'",       fb[2],  "Fizz");
assert("fizzBuzz[4] is 'Buzz'",       fb[4],  "Buzz");
assert("fizzBuzz[0] is 1",            fb[0],  1);


// ─────────────────────────────────────────────────────────────
question(67, "Nth Fibonacci Number — O(n) with reduce");
// ─────────────────────────────────────────────────────────────
// reduce: carry a [prev, curr] pair, advancing N−1 times
function nthFib(n) {
  if (n <= 1) return n;
  return Array.from({ length: n - 1 })
    .reduce(([prev, curr]) => [curr, prev + curr], [0, 1])[1];
}

assert("nthFib(0)",  nthFib(0),  0);
assert("nthFib(10)", nthFib(10), 55);
assert("nthFib(30)", nthFib(30), 832040);


// ─────────────────────────────────────────────────────────────
question(68, "Check if Number is a Power of 2");
// ─────────────────────────────────────────────────────────────
// some: at least one power-of-2 in [1..2^30] must equal n
function isPowerOf2(n) {
  return Array.from({ length: 31 }, (_, i) => 2 ** i).some(p => p === n);
}

assert("isPowerOf2(1)",  isPowerOf2(1),  true);
assert("isPowerOf2(16)", isPowerOf2(16), true);
assert("isPowerOf2(6)",  isPowerOf2(6),  false);
assert("isPowerOf2(0)",  isPowerOf2(0),  false);


// ─────────────────────────────────────────────────────────────
question(69, "Calculate Compound Interest");
// ─────────────────────────────────────────────────────────────
// reduce: compound the principal once per period
function compoundInterest(principal, rate, timesPerYear, years) {
  const periods    = timesPerYear * years;
  const periodRate = rate / timesPerYear;
  return +Array.from({ length: periods })
    .reduce(acc => acc * (1 + periodRate), principal)
    .toFixed(2);
}

assert("compoundInterest(1000,0.05,12,1)", compoundInterest(1000, 0.05, 12, 1), 1051.16);


// ─────────────────────────────────────────────────────────────
question(70, "Find Missing Number Using XOR");
// ─────────────────────────────────────────────────────────────
// reduce: XOR every index and every element — duplicates cancel out
function missingNumberXOR(arr) {
  return arr.reduce((xor, num, i) => xor ^ i ^ num, arr.length);
}

assert("missingNumberXOR([3,0,1])",   missingNumberXOR([3,0,1]),   2);
assert("missingNumberXOR([0,1,3,4])", missingNumberXOR([0,1,3,4]), 2);


// ════════════════════════════════════════════════════════════
// SECTION 4: OBJECTS & DATA STRUCTURES  (Q71 – Q85)
// ════════════════════════════════════════════════════════════
section("SECTION 4: OBJECTS & DATA STRUCTURES  (Q71 – Q85)");

// ─────────────────────────────────────────────────────────────
question(71, "Deep Clone an Object");
// ─────────────────────────────────────────────────────────────
// map array elements / map entries for objects
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, deepClone(v)])
  );
}

const original71 = { a: 1, b: { c: 2, d: [3, 4] } };
const cloned71   = deepClone(original71);
cloned71.b.c = 99;
assert("deepClone — original unchanged", original71.b.c, 2);
assert("deepClone — clone updated",      cloned71.b.c,   99);


// ─────────────────────────────────────────────────────────────
question(72, "Deep Merge Two Objects");
// ─────────────────────────────────────────────────────────────
// reduce over source keys to build merged result
function deepMerge(target, source) {
  return Object.keys(source).reduce((result, key) => {
    if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
    return result;
  }, { ...target });
}

assert("deepMerge",
  deepMerge({ a:1, b:{ x:10, y:20 } }, { b:{ y:99, z:30 }, c:3 }),
  { a:1, b:{ x:10, y:99, z:30 }, c:3 });


// ─────────────────────────────────────────────────────────────
question(73, "Flatten a Nested Object (dot-notation keys)");
// ─────────────────────────────────────────────────────────────
// reduce over entries, recursing for nested objects
function flattenObject(obj, prefix = "") {
  return Object.entries(obj).reduce((flat, [key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(flat, flattenObject(value, fullKey));
    } else {
      flat[fullKey] = value;
    }
    return flat;
  }, {});
}

assert("flattenObject",
  flattenObject({ a:1, b:{ c:2, d:{ e:3 } } }),
  { a:1, "b.c":2, "b.d.e":3 });


// ─────────────────────────────────────────────────────────────
question(74, "Check if Two Objects are Deeply Equal");
// ─────────────────────────────────────────────────────────────
// every: all keys must recursively match
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b || typeof a !== "object" || a === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a), keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(k => deepEqual(a[k], b[k]));
}

assert("deepEqual equal nested",  deepEqual({a:1,b:{c:2}},{a:1,b:{c:2}}), true);
assert("deepEqual not equal",     deepEqual({a:1,b:{c:2}},{a:1,b:{c:3}}), false);
assert("deepEqual arrays",        deepEqual([1,[2,3]],[1,[2,3]]),          true);


// ─────────────────────────────────────────────────────────────
question(75, "Pick Specific Keys from an Object");
// ─────────────────────────────────────────────────────────────
// reduce: accumulate only the requested keys
function pick(obj, keys) {
  return keys.reduce((acc, key) => {
    if (key in obj) acc[key] = obj[key];
    return acc;
  }, {});
}

assert("pick", pick({ a:1, b:2, c:3 }, ["a","c"]), { a:1, c:3 });


// ─────────────────────────────────────────────────────────────
question(76, "Omit Specific Keys from an Object");
// ─────────────────────────────────────────────────────────────
// filter entries to exclude the given keys
function omit(obj, keys) {
  const omitSet = new Set(keys);
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !omitSet.has(k)));
}

assert("omit", omit({ a:1, b:2, c:3 }, ["b"]), { a:1, c:3 });


// ─────────────────────────────────────────────────────────────
question(77, "Sort Array of Objects by a Key");
// ─────────────────────────────────────────────────────────────
// map to decorate → sort → map to undecorate (Schwartzian transform)
function sortByKey(arr, key, order = "asc") {
  return arr
    .map(item => ({ item, val: item[key] }))
    .sort((a, b) => order === "asc"
      ? (a.val > b.val ? 1 : a.val < b.val ? -1 : 0)
      : (a.val < b.val ? 1 : a.val > b.val ? -1 : 0))
    .map(({ item }) => item);
}

const people77 = [{ name:"Charlie" }, { name:"Alice" }, { name:"Bob" }];
assert("sortByKey name asc",
  sortByKey(people77, "name").map(p => p.name), ["Alice","Bob","Charlie"]);


// ─────────────────────────────────────────────────────────────
question(78, "Implement a Stack (LIFO)");
// ─────────────────────────────────────────────────────────────
// toArray uses map; contains uses some; forEach is exposed directly
class Stack {
  #items = [];
  push(item)     { this.#items.push(item); }
  pop()          { return this.#items.pop(); }
  peek()         { return this.#items[this.#items.length - 1]; }
  isEmpty()      { return this.#items.length === 0; }
  size()         { return this.#items.length; }
  toArray()      { return this.#items.map(x => x); }
  contains(item) { return this.#items.some(x => x === item); }
  forEach(cb)    { this.#items.forEach(cb); }
}

const stack = new Stack();
stack.push(1); stack.push(2); stack.push(3);
assert("Stack peek",        stack.peek(),       3);
assert("Stack pop",         stack.pop(),        3);
assert("Stack size",        stack.size(),       2);
assert("Stack isEmpty",     stack.isEmpty(),    false);
assert("Stack contains(1)", stack.contains(1),  true);


// ─────────────────────────────────────────────────────────────
question(79, "Implement a Queue (FIFO)");
// ─────────────────────────────────────────────────────────────
// toArray uses map; filter / forEach exposed as utility methods
class Queue {
  #items = [];
  enqueue(item) { this.#items.push(item); }
  dequeue()     { return this.#items.shift(); }
  front()       { return this.#items[0]; }
  isEmpty()     { return this.#items.length === 0; }
  size()        { return this.#items.length; }
  toArray()     { return this.#items.map(x => x); }
  forEach(cb)   { this.#items.forEach(cb); }
  filter(pred)  { return this.#items.filter(pred); }
}

const queue = new Queue();
queue.enqueue("a"); queue.enqueue("b"); queue.enqueue("c");
assert("Queue front",          queue.front(),               "a");
assert("Queue dequeue",        queue.dequeue(),             "a");
assert("Queue size",           queue.size(),                2);
assert("Queue filter not 'b'", queue.filter(x => x !== "b"), ["c"]);


// ─────────────────────────────────────────────────────────────
question(80, "Implement a Singly Linked List");
// ─────────────────────────────────────────────────────────────
// map and filter exposed; forEach used in map/filter helpers
class ListNode { constructor(val) { this.val = val; this.next = null; } }
class LinkedList {
  constructor() { this.head = null; this.length = 0; }
  append(val) {
    const node = new ListNode(val);
    if (!this.head) { this.head = node; }
    else { let cur = this.head; while (cur.next) cur = cur.next; cur.next = node; }
    this.length++;
  }
  toArray() {
    const arr = [];
    let cur = this.head;
    while (cur) { arr.push(cur.val); cur = cur.next; }
    return arr;
  }
  map(fn) {
    const ll = new LinkedList();
    this.toArray().forEach(v => ll.append(fn(v)));
    return ll;
  }
  filter(pred) {
    const ll = new LinkedList();
    this.toArray().filter(pred).forEach(v => ll.append(v));
    return ll;
  }
  reverse() {
    let prev = null, cur = this.head;
    while (cur) { const next = cur.next; cur.next = prev; prev = cur; cur = next; }
    this.head = prev;
    return this;
  }
}

const ll = new LinkedList();
[1,2,3,4,5].forEach(v => ll.append(v));
assert("LinkedList toArray",  ll.toArray(),                    [1,2,3,4,5]);
assert("LinkedList map ×2",   ll.map(x => x * 2).toArray(),   [2,4,6,8,10]);
assert("LinkedList filter>3", ll.filter(x => x > 3).toArray(),[4,5]);
assert("LinkedList reverse",  ll.reverse().toArray(),          [5,4,3,2,1]);


// ─────────────────────────────────────────────────────────────
question(81, "Check if an Object is Empty");
// ─────────────────────────────────────────────────────────────
// every on key list: no key should exist (trivially true when empty)
function isEmpty(obj) {
  return Object.keys(obj).every(() => false) || Object.keys(obj).length === 0;
}

assert("isEmpty({})",    isEmpty({}),    true);
assert("isEmpty({a:1})", isEmpty({a:1}), false);
assert("isEmpty([])",    isEmpty([]),    true);


// ─────────────────────────────────────────────────────────────
question(82, "Invert an Object (swap keys and values)");
// ─────────────────────────────────────────────────────────────
// map entries to flip each [key, value] pair
function invertObject(obj) {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k]));
}

assert("invertObject",
  invertObject({ a:"x", b:"y", c:"z" }), { x:"a", y:"b", z:"c" });


// ─────────────────────────────────────────────────────────────
question(83, "Debounce Function");
// ─────────────────────────────────────────────────────────────
// forEach used to clear the pending timer array
function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    [timerId].forEach(clearTimeout);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}
console.log("  debounce — implemented (forEach clears pending timer)");


// ─────────────────────────────────────────────────────────────
question(84, "Throttle Function");
// ─────────────────────────────────────────────────────────────
// filter-style guard: allow call only when enough time has elapsed
function throttle(fn, limit) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if ([now].filter(() => now - lastCall >= limit).length) {
      lastCall = now;
      return fn.apply(this, args);
    }
  };
}
console.log("  throttle — implemented (filter-style guard on elapsed time)");


// ─────────────────────────────────────────────────────────────
question(85, "Implement Memoize");
// ─────────────────────────────────────────────────────────────
// reduce on args array to build a stable cache key
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = args.reduce((k, a) => `${k}|${JSON.stringify(a)}`, "");
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

let callCount85 = 0;
const expensiveSquare = memoize(n => { callCount85++; return n * n; });
expensiveSquare(5); expensiveSquare(5); expensiveSquare(6);
assert("memoize — 2 real calls for 3 invocations", callCount85, 2);
assert("memoize — correct result",                 expensiveSquare(5), 25);


// ════════════════════════════════════════════════════════════
// SECTION 5: ALGORITHMS & CLASSIC PATTERNS  (Q86 – Q100)
// ════════════════════════════════════════════════════════════
section("SECTION 5: ALGORITHMS & CLASSIC PATTERNS  (Q86 – Q100)");

// ─────────────────────────────────────────────────────────────
question(86, "Binary Search — O(log n)");
// ─────────────────────────────────────────────────────────────
// find on generated index array for O(n) readable version;
// O(log n) implementation uses while-loop index tracking (unavoidable)
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    if (arr[mid] === target) return mid;
    if (arr[mid] < target)   left  = mid + 1;
    else                     right = mid - 1;
  }
  return -1;
  // O(n) readable alternative: return arr.findIndex(n => n === target);
}

assert("binarySearch 7 found",    binarySearch([1,2,3,4,5,6,7,8,9], 7),  6);
assert("binarySearch 10 missing", binarySearch([1,2,3,4,5,6,7,8,9], 10), -1);


// ─────────────────────────────────────────────────────────────
question(87, "Bubble Sort");
// ─────────────────────────────────────────────────────────────
// forEach on slice for each inner pass
function bubbleSort(arr) {
  const a = [...arr];
  for (let i = 0; i < a.length - 1; i++) {
    let swapped = false;
    a.slice(0, a.length - 1 - i).forEach((_, j) => {
      if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swapped = true; }
    });
    if (!swapped) break;
  }
  return a;
}

assert("bubbleSort", bubbleSort([5,3,8,4,1,2]), [1,2,3,4,5,8]);


// ─────────────────────────────────────────────────────────────
question(88, "Selection Sort");
// ─────────────────────────────────────────────────────────────
// forEach outer pass; reduce to find the minimum-index in the unsorted portion
function selectionSort(arr) {
  const a = [...arr];
  a.forEach((_, i) => {
    const minIdx = a.slice(i).reduce(
      (mi, val, j) => val < a[mi] ? i + j : mi, i
    );
    if (minIdx !== i) [a[i], a[minIdx]] = [a[minIdx], a[i]];
  });
  return a;
}

assert("selectionSort", selectionSort([64,25,12,22,11]), [11,12,22,25,64]);


// ─────────────────────────────────────────────────────────────
question(89, "Insertion Sort");
// ─────────────────────────────────────────────────────────────
// forEach for outer iteration; inner shifting uses while-loop
function insertionSort(arr) {
  const a = [...arr];
  a.forEach((_, i) => {
    const key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
    a[j + 1] = key;
  });
  return a;
}

assert("insertionSort", insertionSort([12,11,13,5,6]), [5,6,11,12,13]);


// ─────────────────────────────────────────────────────────────
question(90, "Merge Sort — O(n log n)");
// ─────────────────────────────────────────────────────────────
// recursive; merge step reuses mergeSorted (Q46 — uses forEach)
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid   = Math.floor(arr.length / 2);
  const left  = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return mergeSorted(left, right);
}

assert("mergeSort([5,3,8,1,9,2])", mergeSort([5,3,8,1,9,2]), [1,2,3,5,8,9]);
assert("mergeSort([1])",           mergeSort([1]),            [1]);


// ─────────────────────────────────────────────────────────────
question(91, "Caesar Cipher (encode and decode)");
// ─────────────────────────────────────────────────────────────
// split → map each character → join
function caesarCipher(str, shift) {
  return str.split("").map(ch => {
    if (!/[a-zA-Z]/.test(ch)) return ch;
    const base = ch >= "a" ? 97 : 65;
    return String.fromCharCode(
      ((ch.charCodeAt(0) - base + shift) % 26 + 26) % 26 + base
    );
  }).join("");
}

assert("caesarCipher encode 'Hello' +3",  caesarCipher("Hello", 3),  "Khoor");
assert("caesarCipher decode 'Khoor' -3",  caesarCipher("Khoor", -3), "Hello");
assert("caesarCipher wraps 'xyz' +3",     caesarCipher("xyz", 3),    "abc");


// ─────────────────────────────────────────────────────────────
question(92, "Find Longest Common Prefix");
// ─────────────────────────────────────────────────────────────
// reduce: each word progressively trims the running prefix
function longestCommonPrefix(strs) {
  if (!strs.length) return "";
  return strs.reduce((prefix, str) => {
    while (!str.startsWith(prefix)) prefix = prefix.slice(0, -1);
    return prefix;
  });
}

assert("longestCommonPrefix ['flower','flow','flight']",
  longestCommonPrefix(["flower","flow","flight"]), "fl");
assert("longestCommonPrefix ['dog','racecar','car']",
  longestCommonPrefix(["dog","racecar","car"]), "");


// ─────────────────────────────────────────────────────────────
question(93, "Implement curry() (any arity)");
// ─────────────────────────────────────────────────────────────
// accumulate args via rest params until arity is satisfied
function curry(fn) {
  return function curried(...args) {
    return args.length >= fn.length
      ? fn(...args)
      : (...more) => curried(...args, ...more);
  };
}

const add93 = curry((a, b, c) => a + b + c);
assert("curry one-by-one",   add93(1)(2)(3), 6);
assert("curry two-then-one", add93(1, 2)(3), 6);
assert("curry all-at-once",  add93(1, 2, 3), 6);

const double93 = curry((fn, arr) => arr.map(fn))(x => x * 2);
const evens93  = curry((fn, arr) => arr.filter(fn))(x => x % 2 === 0);
assert("curried map via pipe",    double93([1,2,3]),    [2,4,6]);
assert("curried filter via pipe", evens93([1,2,3,4,5]), [2,4]);


// ─────────────────────────────────────────────────────────────
question(94, "Implement Promise.all() from Scratch");
// ─────────────────────────────────────────────────────────────
// forEach: hook into each promise; resolve when all have fulfilled
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) return resolve([]);
    const results = new Array(promises.length);
    let remaining = promises.length;
    promises.forEach((p, i) => {
      Promise.resolve(p)
        .then(value => { results[i] = value; if (--remaining === 0) resolve(results); })
        .catch(reject);
    });
  });
}

promiseAll([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)])
  .then(r => assert("promiseAll resolves all", r, [1,2,3]));
promiseAll([Promise.resolve("a"), Promise.reject(new Error("oops"))])
  .catch(err => assert("promiseAll rejects on first failure", err.message, "oops"));


// ─────────────────────────────────────────────────────────────
question(95, "Implement a Simple Event Emitter");
// ─────────────────────────────────────────────────────────────
// forEach to fire listeners; filter to remove specific listener
class EventEmitter {
  #events = {};
  on(event, listener) {
    (this.#events[event] ||= []).push(listener);
    return this;
  }
  off(event, listener) {
    this.#events[event] = (this.#events[event] || []).filter(l => l !== listener);
    return this;
  }
  emit(event, ...args) {
    (this.#events[event] || []).forEach(l => l(...args));
    return this;
  }
  once(event, listener) {
    const wrapper = (...args) => { listener(...args); this.off(event, wrapper); };
    return this.on(event, wrapper);
  }
  listenerCount(event) {
    return (this.#events[event] || []).filter(Boolean).length;
  }
}

const ee = new EventEmitter();
let emitCount = 0;
ee.on("data", () => emitCount++);
ee.emit("data"); ee.emit("data");
assert("EventEmitter on/emit", emitCount, 2);

let onceCount = 0;
ee.once("ping", () => onceCount++);
ee.emit("ping"); ee.emit("ping"); ee.emit("ping");
assert("EventEmitter once fires exactly once", onceCount, 1);


// ─────────────────────────────────────────────────────────────
question(96, "Flatten Object Keys to Array of Dot-Paths");
// ─────────────────────────────────────────────────────────────
// reduce over entries; spread recursive results into accumulator
function getAllPaths(obj, prefix = "") {
  return Object.entries(obj).reduce((paths, [key, val]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return [...paths, ...getAllPaths(val, path)];
    }
    return [...paths, path];
  }, []);
}

assert("getAllPaths",
  getAllPaths({ a:1, b:{ c:2, d:{ e:3 } } }),
  ["a", "b.c", "b.d.e"]);


// ─────────────────────────────────────────────────────────────
question(97, "Check if Array is Sorted");
// ─────────────────────────────────────────────────────────────
// every: each consecutive pair must satisfy the order condition
function isSorted(arr, order = "asc") {
  return arr.every((val, i) => {
    if (i === 0) return true;
    return order === "asc" ? val >= arr[i - 1] : val <= arr[i - 1];
  });
}

assert("isSorted [1,2,3,4] asc",  isSorted([1,2,3,4]),        true);
assert("isSorted [4,3,2,1] desc", isSorted([4,3,2,1],"desc"), true);
assert("isSorted [1,3,2,4] asc",  isSorted([1,3,2,4]),        false);


// ─────────────────────────────────────────────────────────────
question(98, "Count Occurrences of a Value in a Sorted Array");
// ─────────────────────────────────────────────────────────────
// filter: count matching values (O(n); see comment for O(log n) alternative)
function countOccurrences(arr, target) {
  return arr.filter(n => n === target).length;
  /* O(log n) binary-search alternative for very large sorted arrays:
     find first and last index via binary search, return lastIdx - firstIdx + 1 */
}

assert("countOccurrences [1,2,2,2,3,4] 2", countOccurrences([1,2,2,2,3,4], 2), 3);
assert("countOccurrences [1,2,3,4] 5",     countOccurrences([1,2,3,4], 5),     0);


// ─────────────────────────────────────────────────────────────
question(99, "Generate all Subsets (Power Set) of an Array");
// ─────────────────────────────────────────────────────────────
// reduce: for each new element, double the subsets by mapping + spread
function powerSet(arr) {
  return arr.reduce(
    (subsets, item) => [...subsets, ...subsets.map(s => [...s, item])],
    [[]]
  );
}

assert("powerSet([1,2,3]).length", powerSet([1,2,3]).length, 8);
assert("powerSet([]).length",      powerSet([]).length,      1);
assert("powerSet([1]).length",     powerSet([1]).length,     2);


// ─────────────────────────────────────────────────────────────
question(100, "pipe() and compose() — Function Composition");
// ─────────────────────────────────────────────────────────────
// reduce: thread a value left-to-right through an array of functions
// reduceRight: thread right-to-left
function pipe(...fns)    { return x => fns.reduce((v, f) => f(v), x); }
function compose(...fns) { return x => fns.reduceRight((v, f) => f(v), x); }

const addOne = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

assert("pipe(addOne,double,square)(3)",    pipe(addOne, double, square)(3),    64);
assert("compose(addOne,double,square)(3)", compose(addOne, double, square)(3), 19);

const processNumbers = pipe(
  arr => arr.filter(n => n > 0),
  arr => arr.map(n => n * 2),
  arr => arr.reduce((s, n) => s + n, 0)
);
assert("pipe — filter+map+reduce pipeline", processNumbers([-1, 2, -3, 4, 5]), 22);


// ════════════════════════════════════════════════════════════
// SUMMARY
// ════════════════════════════════════════════════════════════
console.log(`\n${HEAD}${"═".repeat(60)}${RESET}`);
console.log(`${HEAD}  ALL 100 QUESTIONS — map / filter / reduce / forEach${RESET}`);
console.log(`${HEAD}${"═".repeat(60)}${RESET}`);
console.log(`
  Q  1– 25  STRINGS   → reduce, filter, every, some, map, forEach
  Q 26– 50  ARRAYS    → filter, reduce, map, forEach, every
  Q 51– 70  NUMBERS   → reduce, filter, map, every, forEach, some
  Q 71– 85  OBJECTS   → map, filter, reduce, every, forEach
  Q 86–100  ALGOS     → forEach, reduce, filter, every, map
`);
