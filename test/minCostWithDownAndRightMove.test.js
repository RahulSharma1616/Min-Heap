const minCostWithDownAndRightMove = require("../src/minCostWithDownAndRightMove.js");

describe("minCostWithDownAndRightMove", () => {
  test("multi-row, multi-col grid (more cols than rows) — exercises both loops and both Math.min branches", () => {
    const cost = [
      [1, 3, 5, 8],
      [4, 2, 1, 7],
      [4, 3, 2, 3],
    ];
    expect(minCostWithDownAndRightMove(cost)).toBe(12);
  });

  test("multi-row, multi-col grid (more rows than cols) — confirms row/col loop bounds aren't swapped", () => {
    const cost = [
      [1, 2],
      [1, 1],
      [1, 1],
      [1, 1],
    ];
    expect(minCostWithDownAndRightMove(cost)).toBe(5);
  });

  test("single row — outer loop body never runs", () => {
    const cost = [[1, 2, 3]];
    expect(minCostWithDownAndRightMove(cost)).toBe(6);
  });

  test("single column — first loop and inner loop never run", () => {
    const cost = [[1], [2], [3]];
    expect(minCostWithDownAndRightMove(cost)).toBe(6);
  });

  test("single cell (1x1) — both loops skipped entirely", () => {
    const cost = [[5]];
    expect(minCostWithDownAndRightMove(cost)).toBe(5);
  });

  test("grid with zero costs — sanity check on Math.min tie-breaking", () => {
    const cost = [
      [0, 0],
      [0, 0],
    ];
    expect(minCostWithDownAndRightMove(cost)).toBe(0);
  });
});
