/**
 * Returns the first index at which a given element can be found in the array,
 * or -1 if it is not present.
 *
 * @param {Array} arr The array to search within.
 * @param {*} value The value to locate in the array.
 * @param {number} [startIndex=0] The index at which to begin the search. Defaults to 0.
 * @returns {number} The first index of the value, or -1 if not found.
 */
function indexOf(arr, value, startIndex = 0) {
  // Ensure startIndex is a valid number and within bounds
  let start = Math.max(0, Math.floor(startIndex));

  // Iterate through the array from the calculated start index
  for (let i = start; i < arr.length; i++) {
    if (arr[i] === value) {
      return i; // Return the index if a match is found
    }
  }
  return -1; // Return -1 if the value is not found
}

/**
 * Returns the last index at which a given element can be found in the array,
 * or -1 if it is not present. The array is searched backwards, starting from `startIndex`.
 *
 * @param {Array} arr The array to search within.
 * @param {*} value The value to locate in the array.
 * @param {number} [startIndex=arr.length - 1] The index at which to begin the search backwards. Defaults to the last index.
 * @returns {number} The last index of the value, or -1 if not found.
 */
function lastIndexOf(arr, value, startIndex) {
  // If startIndex is not provided, default to the last index of the array.
  // If the array is empty, startIndex will effectively be -1.
  let start = arr.length - 1;
  if (startIndex !== undefined) {
    // Ensure startIndex is within valid bounds, clamping it if necessary.
    // Math.min is used because we are iterating backwards.
    start = Math.min(arr.length - 1, Math.floor(startIndex));
  }

  // Iterate through the array backwards from the calculated start index
  for (let i = start; i >= 0; i--) {
    if (arr[i] === value) {
      return i; // Return the index if a match is found
    }
  }
  return -1; // Return -1 if the value is not found
}

/**
 * Determines whether an array includes a certain value among its entries,
 * returning true or false as appropriate.
 *
 * @param {Array} arr The array to search within.
 * @param {*} value The value to search for.
 * @returns {boolean} True if the value is found in the array, false otherwise.
 */
function includes(arr, value) {
  // Iterate through the entire array
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return true; // Return true if a match is found
    }
  }
  return false; // Return false if the value is not found after checking all elements
}
