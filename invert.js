/**
 * Inverts the keys and values of an object.
 *
 * @param {Object} obj The input object to invert.
 * @returns {Object} A new object with keys and values inverted.
 */
function invert(obj) {
  const invertedObj = {}; // Initialize an empty object to store the inverted key-value pairs.

  // Iterate over each key-value pair in the input object.
  for (const key in obj) {
    // Ensure the property belongs to the object itself and not its prototype chain.
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key]; // Get the value associated with the current key.
      invertedObj[value] = key; // Assign the original key as the value for the original value (now the new key).
    }
  }

  return invertedObj; // Return the newly created inverted object.
}
