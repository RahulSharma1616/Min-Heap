// Maximum Sum of a Subarray with K Elements

function maxSum(arr, k) {
  if (!k || !arr || !arr.length || k > arr.length) {
    return null;
  }

  let max = 0;
  let curr = 0;

  // find first window sum
  for (let i = 0; i < k; i++) {
    curr += arr[i];
  }

  max = curr;

  // slide window by one element
  for (let i = 0, j = k; j < arr.length; i++, j++) {
    curr -= arr[i];
    curr += arr[j];

    if (max < curr) {
      max = curr;
    }
  }

  return max;
}

module.exports = maxSum;
