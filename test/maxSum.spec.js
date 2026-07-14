const maxSum = require("../src/sliding-window.js");

describe("maxSumInWindowSizeK", () => {
  test("basic test", () => {
    expect(maxSum([1, 4, 2, 10, 23, 3, 1, 0, 20], 4)).toEqual(39);
  });

  test("window size equals 1", () => {
    expect(maxSum([1, 4, 2, 10], 1)).toEqual(10);
  });

  test("window size equals array length", () => {
    expect(maxSum([1, 2, 3, 4], 4)).toEqual(10);
  });

  test("all positive numbers", () => {
    expect(maxSum([2, 3, 5, 1, 6], 2)).toEqual(8);
  });

  test("all negative numbers", () => {
    expect(maxSum([-1, -2, -3, -4], 2)).toEqual(-3);
  });

  test("mix of positive and negative numbers", () => {
    expect(maxSum([4, -1, 2, 1, -5, 4], 3)).toEqual(5);
  });

  test("array contains zeros", () => {
    expect(maxSum([0, 0, 0, 5, 0], 2)).toEqual(5);
  });

  test("single element array with k = 1", () => {
    expect(maxSum([5], 1)).toEqual(5);
  });

  test("repeated values", () => {
    expect(maxSum([5, 5, 5, 5, 5], 3)).toEqual(15);
  });

  test("maximum sum occurs at beginning", () => {
    expect(maxSum([10, 9, 1, 1, 1], 2)).toEqual(19);
  });

  test("maximum sum occurs in middle", () => {
    expect(maxSum([1, 2, 10, 10, 2, 1], 2)).toEqual(20);
  });

  test("maximum sum occurs at end", () => {
    expect(maxSum([1, 1, 1, 10, 20], 2)).toEqual(30);
  });

  test("k greater than array length", () => {
    expect(maxSum([1, 2, 3], 5)).toBeNull();
    // or expect(maxSum([1,2,3],5)).toBeUndefined()
  });

  test("empty array", () => {
    expect(maxSum([], 3)).toBeNull();
  });

  test("empty array and k = 0", () => {
    expect(maxSum([], 0)).toBeNull();
  });

  test("k equals 0", () => {
    expect(maxSum([1, 2, 3], 0)).toBeNull();
  });

  test("large numbers", () => {
    expect(maxSum([1000000, 2000000, 3000000, 4000000], 2)).toEqual(7000000);
  });

  test("decimal numbers", () => {
    expect(maxSum([1.5, 2.5, 3.5, 4.5], 2)).toEqual(8);
  });

  test("negative and zero values", () => {
    expect(maxSum([-5, 0, -2, 0, -1], 2)).toEqual(-1);
  });
});
