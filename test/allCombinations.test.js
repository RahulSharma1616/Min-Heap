const findAllCombinations = require("../src/allCombinations");

describe("findAllCombinations", () => {
  test("returns all combinations of size 3", () => {
    expect(findAllCombinations([1, 2, 3, 4, 5], 3)).toEqual([
      [1, 2, 3],
      [1, 2, 4],
      [1, 2, 5],
      [1, 3, 4],
      [1, 3, 5],
      [1, 4, 5],
      [2, 3, 4],
      [2, 3, 5],
      [2, 4, 5],
      [3, 4, 5],
    ]);
  });

  test("returns all combinations of size 2", () => {
    expect(findAllCombinations([1, 2, 3, 4], 2)).toEqual([
      [1, 2],
      [1, 3],
      [1, 4],
      [2, 3],
      [2, 4],
      [3, 4],
    ]);
  });

  test("returns single-element combinations", () => {
    expect(findAllCombinations([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
  });

  test("returns entire array when size equals array length", () => {
    expect(findAllCombinations([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  test("returns empty array when size is greater than array length", () => {
    expect(findAllCombinations([1, 2, 3], 4)).toEqual([]);
  });

  test("returns empty array for an empty input array", () => {
    expect(findAllCombinations([], 3)).toEqual([]);
  });

  test("returns one empty combination when size is 0", () => {
    expect(findAllCombinations([1, 2, 3], 0)).toEqual([[]]);
  });

  test("works with strings", () => {
    expect(findAllCombinations(["a", "b", "c"], 2)).toEqual([
      ["a", "b"],
      ["a", "c"],
      ["b", "c"],
    ]);
  });

  test("works with duplicate values", () => {
    expect(findAllCombinations([1, 1, 2], 2)).toEqual([
      [1, 1],
      [1, 2],
      [1, 2],
    ]);
  });

  test("returns empty array when input array is empty and size is 1", () => {
    expect(findAllCombinations([], 1)).toEqual([]);
  });

  test("returns one empty combination for empty array and size 0", () => {
    expect(findAllCombinations([], 0)).toEqual([[]]);
  });
});
