const findNextLargestElement = require("../src/next-greater-element.js");

describe("findNextLargestElement", () => {
  test("empty array", () => {
    expect(findNextLargestElement([])).toEqual([]);
  });

  test("single element", () => {
    expect(findNextLargestElement([42])).toEqual([-1]);
  });

  test("strictly increasing", () => {
    expect(findNextLargestElement([1, 2, 3, 4, 5])).toEqual([2, 3, 4, 5, -1]);
  });

  test("strictly decreasing", () => {
    expect(findNextLargestElement([5, 4, 3, 2, 1])).toEqual([
      -1, -1, -1, -1, -1,
    ]);
  });

  test("alternating highs and lows", () => {
    expect(findNextLargestElement([4, 1, 5, 2, 6])).toEqual([5, 5, 6, 6, -1]);
  });

  test("all duplicates", () => {
    expect(findNextLargestElement([7, 7, 7, 7])).toEqual([-1, -1, -1, -1]);
  });

  test("duplicates with next greater value", () => {
    expect(findNextLargestElement([2, 2, 3, 3, 4])).toEqual([3, 3, 4, 4, -1]);
  });

  test("negative numbers", () => {
    expect(findNextLargestElement([-10, -5, -8, -1])).toEqual([-5, -1, -1, -1]);
  });

  test("mixed positive and negative", () => {
    expect(findNextLargestElement([-1, 5, -3, 10])).toEqual([5, 10, 10, -1]);
  });

  test("peak in the middle", () => {
    expect(findNextLargestElement([1, 10, 2, 3])).toEqual([10, -1, 3, -1]);
  });

  test("multiple valid candidates uses first greater element", () => {
    expect(findNextLargestElement([2, 8, 5, 6, 9])).toEqual([8, 9, 6, 9, -1]);
  });

  test("zeros", () => {
    expect(findNextLargestElement([0, 0, 1, 0])).toEqual([1, 1, -1, -1]);
  });

  test("large values", () => {
    expect(
      findNextLargestElement([
        Number.MAX_SAFE_INTEGER - 2,
        Number.MAX_SAFE_INTEGER - 1,
        Number.MAX_SAFE_INTEGER,
      ]),
    ).toEqual([Number.MAX_SAFE_INTEGER - 1, Number.MAX_SAFE_INTEGER, -1]);
  });
});
