const minCost = require("../src/minCost.js");

describe("minCost", () => {
  test("3x3 matrix example", () => {
    const cost = [
      [1, 2, 3],
      [4, 8, 2],
      [1, 5, 3],
    ];

    expect(minCost(cost)).toBe(8);
  });

  test("single cell matrix", () => {
    const cost = [[5]];

    expect(minCost(cost)).toBe(5);
  });

  test("single row matrix", () => {
    const cost = [[1, 2, 3, 4]];

    expect(minCost(cost)).toBe(10);
  });

  test("single column matrix", () => {
    const cost = [[1], [2], [3], [4]];

    expect(minCost(cost)).toBe(10);
  });

  test("2x2 matrix", () => {
    const cost = [
      [1, 2],
      [3, 4],
    ];

    expect(minCost(cost)).toBe(5); // 1 -> 4 (diagonal)
  });

  test("all zeros", () => {
    const cost = [
      [0, 0],
      [0, 0],
    ];

    expect(minCost(cost)).toBe(0);
  });

  test("larger matrix", () => {
    const cost = [
      [1, 3, 5, 8],
      [4, 2, 1, 7],
      [4, 3, 2, 3],
    ];

    expect(minCost(cost)).toBe(7);
  });

  test("matrix with equal values", () => {
    const cost = [
      [1, 1, 1],
      [1, 1, 1],
      [1, 1, 1],
    ];

    expect(minCost(cost)).toBe(3);
  });

  test("empty matrix should throw", () => {
    expect(() => minCost([])).toThrow();
  });
});
