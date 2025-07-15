/**
 * Filters an array based on a provided callback function.
 * This function works similarly to Array.prototype.filter.
 *
 * @param {Array} arr The array to filter.
 * @param {Function} callback The function to execute on each element of the array.
 * It takes three arguments: the current element, its index, and the array itself.
 * Should return a truthy value to keep the element, or a falsy value to discard it.
 * @returns {Array} A new array containing all elements for which the callback function returned true.
 */
function filter(arr, callback) {
  if (!Array.isArray(arr)) {
    console.error("The first argument must be an array.");
    return [];
  }
  if (typeof callback !== 'function') {
    console.error("The second argument must be a function.");
    return [];
  }

  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], i, arr)) {
      result.push(arr[i]);
    }
  }
  return result;
}

/**
 * Rejects elements from an array based on a provided callback function.
 * This function is the inverse of `filter`, returning elements for which the callback returns false.
 *
 * @param {Array} arr The array to reject elements from.
 * @param {Function} callback The function to execute on each element of the array.
 * It takes three arguments: the current element, its index, and the array itself.
 * Should return a truthy value to reject the element, or a falsy value to keep it.
 * @returns {Array} A new array containing all elements for which the callback function returned false.
 */
function reject(arr, callback) {
  if (!Array.isArray(arr)) {
    console.error("The first argument must be an array.");
    return [];
  }
  if (typeof callback !== 'function') {
    console.error("The second argument must be a function.");
    return [];
  }

  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!callback(arr[i], i, arr)) { // Keep if callback returns false
      result.push(arr[i]);
    }
  }
  return result;
}

/**
 * Partitions an array into two new arrays based on a provided callback function.
 * The first array contains elements for which the callback returned true,
 * and the second array contains elements for which the callback returned false.
 *
 * @param {Array} arr The array to partition.
 * @param {Function} callback The function to execute on each element of the array.
 * It takes three arguments: the current element, its index, and the array itself.
 * Should return a truthy value for elements to go into the first partition,
 * or a falsy value for elements to go into the second partition.
 * @returns {Array<Array>} An array containing two arrays: [truthyElements, falsyElements].
 */
function partition(arr, callback) {
  if (!Array.isArray(arr)) {
    console.error("The first argument must be an array.");
    return [[], []];
  }
  if (typeof callback !== 'function') {
    console.error("The second argument must be a function.");
    return [[], []];
  }

  const truthyElements = [];
  const falsyElements = [];

  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], i, arr)) {
      truthyElements.push(arr[i]);
    } else {
      falsyElements.push(arr[i]);
    }
  }
  return [truthyElements, falsyElements];
}