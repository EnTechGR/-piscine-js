/**
 * Flattens an array by one level (default behavior of Array.flat()).
 *
 * @param {Array} arr - The array to flatten.
 * @param {number} [depth=1] - Optional depth to flatten (default is 1).
 * @returns {Array} The flattened array.
 */
function flat(arr, depth = 1) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  if (depth < 1) {
    return arr.slice(); // No flattening, return a shallow copy
  }

  const result = [];

  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      // Recursively flatten with depth - 1
      result.push(...flat(item, depth - 1));
    } else {
      result.push(item);
    }
  }

  return result;
}
