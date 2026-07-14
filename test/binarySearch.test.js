const binarySearch = require("../src/binarySearch.js");

describe("binarySearch", () => {
  test("basic test", () => {
    expect(binarySearch([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 23)).toEqual(5);
  });

  test("finds first element", () => {
    expect(binarySearch([2, 5, 8, 12, 16], 2)).toEqual(0);
  });

  test("finds last element", () => {
    expect(binarySearch([2, 5, 8, 12, 16], 16)).toEqual(4);
  });

  test("finds middle element", () => {
    expect(binarySearch([1, 3, 5, 7, 9], 5)).toEqual(2);
  });

  test("returns -1 when target is not found", () => {
    expect(binarySearch([2, 5, 8, 12, 16], 10)).toEqual(-1);
  });

  test("works for single-element array when target exists", () => {
    expect(binarySearch([5], 5)).toEqual(0);
  });

  test("works for single-element array when target does not exist", () => {
    expect(binarySearch([5], 10)).toEqual(-1);
  });

  test("returns -1 for empty array", () => {
    expect(binarySearch([], 5)).toEqual(-1);
  });

  test("handles negative numbers", () => {
    expect(binarySearch([-20, -10, -5, 0, 5, 10], -5)).toEqual(2);
  });

  test("handles target smaller than smallest element", () => {
    expect(binarySearch([2, 5, 8, 12], 1)).toEqual(-1);
  });

  test("handles target larger than largest element", () => {
    expect(binarySearch([2, 5, 8, 12], 20)).toEqual(-1);
  });

  test("handles duplicate values", () => {
    const result = binarySearch([1, 2, 2, 2, 3, 4], 2);
    expect([1, 2, 3]).toContain(result);
  });

  test("handles decimal values", () => {
    expect(binarySearch([1.1, 2.2, 3.3, 4.4], 3.3)).toEqual(2);
  });

  test("works with large sorted arrays", () => {
    const arr = Array.from({ length: 1000 }, (_, i) => i + 1);
    expect(binarySearch(arr, 750)).toEqual(749);
  });
});
