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

  // If the input object is empty, immediately resolve with an empty object.
  // This handles the base case for an empty input.
  if (keys.length === 0) {
    return Promise.resolve({});
  }

  // Return a new Promise that will manage the resolution or rejection
  // based on the state of the input promises.
  return new Promise((resolve, reject) => {
    // Initialize an object to store the resolved values.
    const results = {};
    // Keep track of how many promises have completed (resolved or rejected).
    let completedCount = 0;
    // The total number of promises to wait for.
    const totalPromises = keys.length;

    // Iterate over each key to process its corresponding value (promise or non-promise).
    for (let i = 0; i < totalPromises; i++) {
      const key = keys[i];
      const value = obj[key];

      // Use Promise.resolve() to ensure that even non-promise values are treated
      // as resolved promises. This allows us to uniformly handle all values.
      Promise.resolve(value)
        .then(resolvedValue => {
          // Store the resolved value in the results object using its original key.
          results[key] = resolvedValue;
          // Increment the count of completed promises.
          completedCount++;

          // If all promises have completed, resolve the main promise with the
          // collected results.
          if (completedCount === totalPromises) {
            resolve(results);
          }
        })
        .catch(error => {
          // If any promise rejects, immediately reject the main promise
          // with the reason of the first rejected promise.
          // This mimics the fail-fast behavior of Promise.all.
          reject(error);
        });
    }
  });
}
