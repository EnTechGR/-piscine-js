/**
 * Checks if every element in an array satisfies a given condition.
 * This function does not use the built-in Array.prototype.every method.
 *
 * @param {Array} arr - The input array.
 * @param {Function} func - The function to test each element of the array.
 * It takes one argument (the element) and should return a boolean.
 * @returns {boolean} - True if every element satisfies the condition, false otherwise.
 */
const every = (arr, func) => {
  // Iterate over each element in the array.
  for (let i = 0; i < arr.length; i++) {
    // If the current element does NOT satisfy the condition,
    // then not 'every' element satisfies it, so return false immediately.
    if (!func(arr[i])) {
      return false;
    }
  }
  // If the loop completes, it means all elements satisfied the condition.
  return true;
};

/**
 * Checks if at least one element in an array satisfies a given condition.
 * This function does not use the built-in Array.prototype.some method.
 *
 * @param {Array} arr - The input array.
 * @param {Function} func - The function to test each element of the array.
 * It takes one argument (the element) and should return a boolean.
 * @returns {boolean} - True if at least one element satisfies the condition, false otherwise.
 */
const some = (arr, func) => {
  // Iterate over each element in the array.
  for (let i = 0; i < arr.length; i++) {
    // If the current element DOES satisfy the condition,
    // then 'some' element satisfies it, so return true immediately.
    if (func(arr[i])) {
      return true;
    }
  }
  // If the loop completes, it means no elements satisfied the condition.
  return false;
};

/**
 * Checks if none of the elements in an array satisfy a given condition.
 * This is equivalent to checking if 'some' is false.
 *
 * @param {Array} arr - The input array.
 * @param {Function} func - The function to test each element of the array.
 * It takes one argument (the element) and should return a boolean.
 * @returns {boolean} - True if none of the elements satisfy the condition, false otherwise.
 */
const none = (arr, func) => {
  // Iterate over each element in the array.
  for (let i = 0; i < arr.length; i++) {
    // If the current element DOES satisfy the condition,
    // then it's not true that 'none' of the elements satisfy it, so return false immediately.
    if (func(arr[i])) {
      return false;
    }
  }
  // If the loop completes, it means no elements satisfied the condition.
  return true;
};