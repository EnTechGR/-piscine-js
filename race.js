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
 * If the input array is empty, it returns a promise resolving to an empty array [].
 * If 'count' is 0, it returns a promise resolving to undefined.
 * Rejections are ignored for the purpose of counting resolved values.
 *
 * @param {Array<Promise<any>|any>} promises - An array of Promises or values.
 * @param {number} count - The number of resolved values to return.
 * @returns {Promise<Array<any>|undefined>} A Promise that resolves with an array of the first 'count' resolved values, or undefined.
 */
function some(promises, count) {
  // Handle edge cases: empty array or count is 0.
  if (!promises || promises.length === 0) {
    // If the promises array is empty, return an empty array as per the test expectation.
    return Promise.resolve([]);
  }

  if (count === 0) {
    // If count is 0, return undefined as per the original instruction.
    return Promise.resolve(undefined);
  }

  // Ensure count is a positive integer.
  if (count < 0 || !Number.isInteger(count)) {
    return Promise.reject(new TypeError("Count must be a non-negative integer."));
  }

  return new Promise((resolve, reject) => {
    const resolvedValues = [];
    let settledCount = 0; // To track how many promises have settled (resolved or rejected)
    const totalPromises = promises.length;

    // If count is greater than the total number of promises,
    // we can only resolve with all successfully resolved promises.
    const targetCount = Math.min(count, totalPromises);

    // If targetCount is 0 (e.g., promises array is not empty but count is 0, already handled above),
    // or if no promises are actually going to be processed (e.g., all reject),
    // we need to ensure the promise eventually resolves.
    if (targetCount === 0) {
        return resolve(undefined); // This case should be covered by count === 0 check above, but as a safeguard.
    }

    // Iterate over each promise in the input array.
    promises.forEach((p, index) => {
      // Ensure each item is a promise.
      Promise.resolve(p)
        .then(value => {
          // Only add the value if we still need more resolved values.
          if (resolvedValues.length < targetCount) {
            resolvedValues.push(value);
          }

          // Increment the settled count.
          settledCount++;

          // If we have collected enough resolved values, or all promises have settled,
          // resolve the main promise.
          if (resolvedValues.length === targetCount || settledCount === totalPromises) {
            resolve(resolvedValues);
          }
        })
        .catch(reason => {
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
