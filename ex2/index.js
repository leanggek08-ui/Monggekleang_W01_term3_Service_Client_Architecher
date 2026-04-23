import Duration from './duration.js';

// Test 1 — Basic constructor
const d1 = new Duration(90);
console.log("Test 1 - Basic constructor:");
console.log(d1.toString()); // "1m 30s"

// Test 2 — Static builder method
const d2 = Duration.fromMinutesAndSeconds(2, 30);
console.log("\nTest 2 - fromMinutesAndSeconds:");
console.log(d2.toString()); // "2m 30s"

// Test 3 — Plus method
const d3 = d1.plus(d2);
console.log("\nTest 3 - Plus:");
console.log(`${d1.toString()} + ${d2.toString()} = ${d3.toString()}`); // "1m 30s + 2m 30s = 4m 0s"

// Test 4 — Minus method
const d4 = d2.minus(d1);
console.log("\nTest 4 - Minus:");
console.log(`${d2.toString()} - ${d1.toString()} = ${d4.toString()}`); // "2m 30s - 1m 30s = 1m 0s"

// Test 5 — Default constructor (0 seconds)
const d5 = new Duration();
console.log("\nTest 5 - Default constructor:");
console.log(d5.toString()); // "0m 0s"