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
  if (path === '') {
    return src;
  }

  const keys = path.split('.');
  let currentValue = src;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    // If currentValue is null or undefined, return undefined
    if (currentValue == null) {
      return undefined;
    }

    currentValue = currentValue[key];
  }

  return currentValue;
}
