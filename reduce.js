/**
 * Applies a function against an accumulator and each element in the array (from left to right)
 * to reduce it to a single value.
 *
 * @param {Array} array The array to iterate over.
 * @param {Function} fn The function to execute on each element. It takes two arguments:
 * the accumulator and the current value.
 * @param {*} accumulator The initial value of the accumulator.
 * @returns {*} The single value that results from the reduction.
 */
const fold = (array, fn, accumulator) => {
  let currentAccumulator = accumulator;
  // Iterate through the array from the first element to the last.
  for (let i = 0; i < array.length; i++) {
    // Apply the function to the current accumulator and the current array element.
    // Update the accumulator with the result.
    currentAccumulator = fn(currentAccumulator, array[i]);
  }
  return currentAccumulator;
};

/**
 * Applies a function against an accumulator and each element in the array (from right to left)
 * to reduce it to a single value.
 *
 * @param {Array} array The array to iterate over.
 * @param {Function} fn The function to execute on each element. It takes two arguments:
 * the accumulator and the current value.
 * @param {*} accumulator The initial value of the accumulator.
 * @returns {*} The single value that results from the reduction.
 */
const foldRight = (array, fn, accumulator) => {
  let currentAccumulator = accumulator;
  // Iterate through the array from the last element to the first.
  for (let i = array.length - 1; i >= 0; i--) {
    // Apply the function to the current accumulator and the current array element.
    // Update the accumulator with the result.
    currentAccumulator = fn(currentAccumulator, array[i]);
  }
  return currentAccumulator;
};

/**
 * Applies a function against an accumulator and each element in the array (from left to right)
 * to reduce it to a single value. The first element of the array is used as the initial accumulator.
 * Throws an error if the array is empty.
 *
 * @param {Array} array The array to iterate over.
 * @param {Function} fn The function to execute on each element. It takes two arguments:
 * the accumulator and the current value.
 * @returns {*} The single value that results from the reduction.
 * @throws {Error} If the array is empty.
 */
const reduce = (array, fn) => {
  // Check if the array is empty. If so, throw an error as there's no initial value.
  if (array.length < 1) {
    throw new Error("Reduce of empty array with no initial value");
  }

  // Set the initial accumulator to the first element of the array.
  let currentAccumulator = array[0];
  // Iterate through the array starting from the second element.
  for (let i = 1; i < array.length; i++) {
    // Apply the function to the current accumulator and the current array element.
    // Update the accumulator with the result.
    currentAccumulator = fn(currentAccumulator, array[i]);
  }
  return currentAccumulator;
};

/**
 * Applies a function against an accumulator and each element in the array (from right to left)
 * to reduce it to a single value. The last element of the array is used as the initial accumulator.
 * Throws an error if the array is empty.
 *
 * @param {Array} array The array to iterate over.
 * @param {Function} fn The function to execute on each element. It takes two arguments:
 * the accumulator and the current value.
 * @returns {*} The single value that results from the reduction.
 * @throws {Error} If the array is empty.
 */
const reduceRight = (array, fn) => {
  // Check if the array is empty. If so, throw an error as there's no initial value.
  if (array.length < 1) {
    throw new Error("Reduce of empty array with no initial value");
  }

  // Set the initial accumulator to the last element of the array.
  let currentAccumulator = array[array.length - 1];
  // Iterate through the array starting from the second to last element, moving towards the beginning.
  for (let i = array.length - 2; i >= 0; i--) {
    // Apply the function to the current accumulator and the current array element.
    // Update the accumulator with the result.
    currentAccumulator = fn(currentAccumulator, array[i]);
  }
  return currentAccumulator;
};