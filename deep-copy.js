/**
 * Recursively copies objects and arrays.
 *
 * @param {any} obj The object or array to copy.
 * @returns {any} A deep copy of the input object or array.
 */
function deepCopy(obj) {
  // If the object is null or not an object, return it directly
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  // Handle Date objects
  if (obj instanceof Date) {
    return new Date(obj.getTime());
  }

  // Handle RegExp objects
  if (obj instanceof RegExp) {
    return new RegExp(obj);
  }

  // Handle Array
  if (Array.isArray(obj)) {
    const copy = [];
    for (let i = 0; i < obj.length; i++) {
      copy[i] = deepCopy(obj[i]);
    }
    return copy;
  }

  // Handle Object
  if (typeof obj === 'object') {
    const copy = {};
    for (const key in obj) {
      // Ensure the property belongs to the object itself, not its prototype chain
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        copy[key] = deepCopy(obj[key]);
      }
    }
    return copy;
  }

  // Fallback for other types (should not be reached if initial checks are thorough)
  return obj;
}