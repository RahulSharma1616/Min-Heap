function findNextLargestElement(arr) {
  const arrayLength = arr.length;
  const result = Array(arrayLength).fill(-1);
  const stack = [];

  // Run loop from right to left on the arr
  for (let i = arrayLength - 1; i >= 0; i--) {
    while (stack.length > 0 && stack[stack.length - 1] <= arr[i]) {
      stack.pop();
    }

    if (stack.length > 0) {
      result[i] = stack[stack.length - 1];
    }
    stack.push(arr[i]);
  }

  return result;
}

module.exports = findNextLargestElement;
