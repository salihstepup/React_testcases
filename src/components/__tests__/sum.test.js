// import { sum } from "../sum";
// test("Sum function calculates the sum of two numbers correctly", () => {
//   const result = sum(3, 4);

//   expect(result).toBe(7);
// });

// src/components/__tests__/sum.test.js
const sum = require("../sum");

test("Sum function calculates the sum of two numbers correctly", () => {
  const result = sum(3, 4);
  expect(result).toBe(7);
});
