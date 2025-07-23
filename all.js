/**
 * Creates a Promise that is resolved with an object of results when all of the
 * promises in the input object have resolved, or rejected with the reason
 * of the first promise that rejects.
 *
 * @param {Object.<string, Promise<any>>} obj An object where values are Promises.
 * @returns {Promise<Object.<string, any>>} A Promise that resolves to an object
 * with the same keys as the input object, but with the resolved values of
 * the corresponding Promises.
 */
function all(obj) {
  // Get all the keys from the input object. These keys will be used to
  // reconstruct the result object in the correct order.
  const keys = Object.keys(obj);

  // Get all the values from the input object. These values are the promises
  // (or non-promise values) that Promise.all will operate on.
  const values = Object.values(obj);

  // Use Promise.all on the array of values.
  // Promise.all will resolve when all promises in the 'values' array resolve,
  // or reject if any promise in the 'values' array rejects.
  return Promise.all(values)
    .then(resolvedValues => {
      // If Promise.all resolves successfully, we receive an array of
      // resolved values in the same order as they appeared in the 'values' array.

      // Now, we need to reconstruct the result object using the original keys
      // and the resolved values.
      const result = {};
      for (let i = 0; i < keys.length; i++) {
        // Assign the resolved value back to its original key in the result object.
        result[keys[i]] = resolvedValues[i];
      }
      // Return the newly constructed object wrapped in a Promise.
      return result;
    })
    .catch(error => {
      // If Promise.all rejects, it means one of the input promises rejected.
      // The catch block will propagate this rejection.
      // No specific action needed here other than re-throwing or returning
      // a rejected promise, which Promise.all's catch already handles.
      throw error;
    });
}
