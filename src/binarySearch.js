function binarySearch(arr, x) {
  //empty array
  if (!arr.length) {
    return -1;
  }

  // no element provided
  if (!x) {
    return null;
  }

  let start = 0;
  let end = arr.length - 1;
  let mid;

  // loop till all elements covered
  while (end >= start) {
    mid = start + Math.floor((end - start) / 2);

    if (arr[mid] < x) {
      start = mid + 1;
    } else if (arr[mid] > x) {
      end = mid - 1;
    } else {
      return mid;
    }
  }

  return -1;
}

module.exports = binarySearch;
