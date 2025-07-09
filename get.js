/**
 * Retrieves the value at a specified path within an object.
 *
 * @param {object} src The source object to traverse.
 * @param {string} path The string representing the path to the desired value,
 * with segments separated by dots (e.g., 'nested.key').
 * @returns {*} The value at the given path, or undefined if the path does not exist
 * or any intermediate property is not an object.
 */
function get(src, path) {
  // Handle the edge case where the path is an empty string.
  // In this scenario, the function should return the source object itself.
  if (path === '') {
    return src;
  }

  // Split the path string into an array of individual keys.
  // For example, 'nested.key' becomes ['nested', 'key'].
  const keys = path.split('.');

  // Initialize the current value to the source object.
  let currentValue = src;

  // Iterate through each key in the path.
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    // Check if the currentValue is null or undefined. If so, we cannot traverse further.
    // Also, check if the currentValue is not an object (e.g., a string, number, boolean).
    // If it's not an object, we cannot access properties on it, so return undefined.
    // Removed hasOwnProperty check to allow access to properties on the prototype chain (like 'toString').
    if (currentValue === null || typeof currentValue !== 'object') {
      return undefined;
    }

    // Move to the next level in the object using the current key.
    // This will correctly access properties, including those on the prototype chain.
    currentValue = currentValue[key];
  }

  // After iterating through all keys, currentValue holds the desired value.
  return currentValue;
}