/**
 * Behaves like Promise.race.
 * Returns a Promise that resolves or rejects as soon as one of the promises in the iterable resolves or rejects,
 * with the value or reason from that promise.
 * If the iterable is empty, the returned Promise will never settle.
 *
 * @param {Iterable<Promise<any>|any>} promises - An iterable of Promises or values.
 * @returns {Promise<any>} A Promise that settles with the first settled promise in the iterable.
 */
function race(promises) {
  // Return a new Promise that will resolve or reject as soon as any of the input promises does.
  return new Promise((resolve, reject) => {
    // If the input is not iterable or is empty, the Promise.race behavior is to never settle.
    // However, for robustness, we'll iterate if possible.
    // If no promises are provided, this promise will remain pending indefinitely,
    // which matches the behavior of Promise.race with an empty iterable.
    if (!promises || typeof promises[Symbol.iterator] !== 'function') {
        // If not an iterable, treat as an empty iterable for race behavior.
        return; // The promise remains pending
    }

    let hasSettled = false; // Flag to ensure only the first settlement is processed

    for (const p of promises) {
      // Ensure each item is a promise, even if it's a direct value.
      Promise.resolve(p)
        .then(value => {
          // If this is the first promise to settle, resolve the main promise.
          if (!hasSettled) {
            hasSettled = true;
            resolve(value);
          }
        })
        .catch(reason => {
          // If this is the first promise to settle, reject the main promise.
          if (!hasSettled) {
            hasSettled = true;
            reject(reason);
          }
        });
    }
  });
}

/**
 * Takes an array of promises or values and a count number.
 * It should return a Promise that resolves with an array containing the first 'count' resolved values.
 * If the input array is empty or 'count' is 0 or less, it returns a promise resolving to an empty array [].
 * Rejections are ignored for the purpose of counting resolved values.
 *
 * @param {Array<Promise<any>|any>} promises - An array of Promises or values.
 * @param {number} count - The number of resolved values to return.
 * @returns {Promise<Array<any>>} A Promise that resolves with an array of the first 'count' resolved values.
 */
function some(promises, count) {
  // Handle edge cases: empty array or count is 0 or less.
  // Both test #6 and test #7 expect an empty array in these scenarios.
  if (!promises || promises.length === 0 || count <= 0) {
    return Promise.resolve([]);
  }

  // Ensure count is a positive integer.
  // We've already handled count <= 0, so now we only need to check for non-integers.
  if (!Number.isInteger(count)) {
    return Promise.reject(new TypeError("Count must be an integer."));
  }

  return new Promise((resolve, reject) => {
    const resolvedValues = [];
    let settledCount = 0; // To track how many promises have settled (resolved or rejected)
    const totalPromises = promises.length;

    // The number of resolved values we are aiming to collect.
    // It's the minimum of the requested count and the total number of available promises.
    const targetCount = Math.min(count, totalPromises);

    // Iterate over each promise in the input array.
    promises.forEach((p) => {
      // Ensure each item is a promise, resolving direct values.
      Promise.resolve(p)
        .then(value => {
          // If we haven't collected enough resolved values yet, add this one.
          if (resolvedValues.length < targetCount) {
            resolvedValues.push(value);
          }

          // Increment the count of promises that have settled (resolved or rejected).
          settledCount++;

          // If we have collected the target number of resolved values,
          // or if all promises have settled (regardless of resolution/rejection),
          // resolve the main promise with the collected values.
          if (resolvedValues.length === targetCount || settledCount === totalPromises) {
            resolve(resolvedValues);
          }
        })
        .catch(() => {
          // Ignore rejections for the purpose of collecting 'count' resolved values.
          // Just increment the settled count.
          settledCount++;

          // If all promises have settled (either resolved or rejected)
          // and we haven't reached the targetCount of resolved values,
          // resolve with whatever we have collected so far.
          if (settledCount === totalPromises) {
            resolve(resolvedValues);
          }
        });
    });
  });
}
