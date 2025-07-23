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
 * "First 'count' resolved values" means the values from the first 'count' promises that resolve,
 * where the order in the output array is preserved based on their original index in the input array.
 * If the input array is empty or 'count' is 0 or less, it returns a promise resolving to an empty array [].
 * Rejections are ignored for the purpose of counting resolved values.
 *
 * @param {Array<Promise<any>|any>} promises - An array of Promises or values.
 * @param {number} count - The number of resolved values to return.
 * @returns {Promise<Array<any>>} A Promise that resolves with an array of the first 'count' resolved values.
 */
function some(promises, count) {
  // Handle edge cases: empty array or count is 0 or less.
  if (!promises || promises.length === 0 || count <= 0) {
    return Promise.resolve([]);
  }

  // Ensure count is a positive integer.
  if (!Number.isInteger(count)) {
    return Promise.reject(new TypeError("Count must be an integer."));
  }

  return new Promise((resolve, reject) => {
    const totalPromises = promises.length;
    // Stores objects like { value: any, originalIndex: number } for successfully resolved promises.
    const collectedResolved = [];
    // Tracks the total number of promises that have either resolved or rejected.
    let settledPromisesCount = 0;

    // Iterate over all promises to initiate their execution.
    promises.forEach((p, originalIndex) => {
      Promise.resolve(p) // Ensure 'p' is treated as a promise
        .then(value => {
          // Only add to collectedResolved if we still need more resolved values.
          // This ensures we don't collect more than 'count' values.
          if (collectedResolved.length < count) {
            collectedResolved.push({ value, originalIndex });
          }
          settledPromisesCount++; // Increment total settled count

          // Check if we can resolve the main promise:
          // 1. We have collected the required 'count' of resolved values.
          // 2. All input promises have settled (important for cases where less than 'count' promises resolve).
          if (collectedResolved.length === count || settledPromisesCount === totalPromises) {
            // Sort the collected resolved values by their original index to preserve the order
            collectedResolved.sort((a, b) => a.originalIndex - b.originalIndex);
            // Extract just the values to form the final result array
            const finalResult = collectedResolved.map(item => item.value);
            resolve(finalResult);
          }
        })
        .catch(() => {
          // Rejections are ignored for the purpose of collecting resolved values,
          // but they still count towards the total number of settled promises.
          settledPromisesCount++;

          // If all promises have settled, resolve with whatever resolved values we have collected.
          if (settledPromisesCount === totalPromises) {
            collectedResolved.sort((a, b) => a.originalIndex - b.originalIndex);
            const finalResult = collectedResolved.map(item => item.value);
            resolve(finalResult);
          }
        });
    });
  });
}
