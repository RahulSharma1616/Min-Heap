function findAllCombinations(arr, size) {
  const result = [];
  const currentCombination = [];

  combinationUtil(currentCombination, arr, result, 0, size);

  return result;
}

//Helper function
function combinationUtil(currentCombination, arr, result, index, size) {
  const arrLength = arr.length;

  // if size is reached pusht to result
  if (currentCombination.length >= size) {
    result.push([...currentCombination]);
    return;
  }

  for (let i = index; i < arrLength; i++) {
    currentCombination.push(arr[i]);
    combinationUtil(currentCombination, arr, result, i + 1, size);
    currentCombination.pop(); //backtrack to find other combinations
  }
}

// console.log("result: ", findAllCombinations([1, 2, 3, 4, 5], 3));

module.exports = findAllCombinations;
