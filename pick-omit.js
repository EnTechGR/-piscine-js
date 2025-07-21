/**
 * Creates a new object composed of the picked object properties.
 * This function is pure and does not modify the original object.
 * It ignores properties from the prototype chain.
 *
 * @param {object} obj The source object.
 * @param {string|string[]} keys The key or array of keys to pick.
 * @returns {object} A new object with only the picked properties.
 */
function pick(obj, keys) {
  const newObj = {};
  // Ensure keys is an array for consistent iteration
  const keysToPick = Array.isArray(keys) ? keys : [keys];

  for (const key of keysToPick) {
    // Check if the key is a direct property of the object (not from prototype chain)
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      newObj[key] = obj[key];
    }
  }
  return newObj;
}

/**
 * Creates a new object excluding the omitted object properties.
 * This function is pure and does not modify the original object.
 * It ignores properties from the prototype chain.
 *
 * @param {object} obj The source object.
 * @param {string|string[]} keys The key or array of keys to omit.
 * @returns {object} A new object without the omitted properties.
 */
function omit(obj, keys) {
  const newObj = {};
  // Ensure keys is an array for consistent checking
  const keysToOmit = Array.isArray(keys) ? new Set(keys) : new Set([keys]);

  // Iterate over all enumerable own properties of the object
  for (const key in obj) {
    // Check if the key is a direct property of the object (not from prototype chain)
    // and if it's not in the set of keys to omit
    if (Object.prototype.hasOwnProperty.call(obj, key) && !keysToOmit.has(key)) { // Corrected: keysToOomit -> keysToOmit
      newObj[key] = obj[key];
    }
  }
  return newObj;
}