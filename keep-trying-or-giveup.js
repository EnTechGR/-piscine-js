/**
 * Creates a retry function that invokes a callback a maximum number of times.
 *
 * @param {number} count - The maximum number of retries.
 * @param {Function} callback - An asynchronous function to be invoked for each attempt.
 * @returns {Function} A new function that invokes the callback, retrying on failure
 * up to `count` times. If all retries fail, it throws the last error.
 */
export function retry(count, callback) {
  // The function returned by retry will be the one that the user calls.
  // It takes arbitrary arguments and passes them to the original callback.
  return async function(...args) {
    let attempts = 0; // Keep track of the current attempt number (0 for initial, then 1, 2, ...)
    const maxAttempts = count + 1; // Total number of attempts (initial call + retries)

    while (attempts < maxAttempts) {
      try {
        // Attempt to call the callback function with the provided arguments.
        const result = await callback(...args);
        // If successful, return the result immediately.
        return result;
      } catch (error) {
        // If an error occurs, increment the attempt counter.
        attempts++;
        // If we have exhausted all allowed attempts (initial + retries),
        // re-throw the error.
        if (attempts >= maxAttempts) {
          throw error;
        }
        // Otherwise, continue to the next iteration for a retry.
      }
    }
  };
}

/**
 * Creates a timeout function that invokes a callback and returns its value,
 * but throws an error if the callback does not resolve within a specified delay.
 *
 * @param {number} delay - The maximum time in milliseconds to wait for the callback to resolve.
 * @param {Function} callback - An asynchronous function to be invoked.
 * @returns {Function} A new function that invokes the callback. If the callback
 * does not resolve before `delay`, it returns an `Error('timeout')`.
 */
export function timeout(delay, callback) {
  // The function returned by timeout will be the one that the user calls.
  // It takes arbitrary arguments and passes them to the original callback.
  return async function(...args) {
    // Create a promise that will reject with a 'timeout' error after the specified delay.
    const timeoutPromise = new Promise((_, reject) => {
      const id = setTimeout(() => {
        clearTimeout(id); // Clear the timeout to prevent memory leaks
        reject(new Error('timeout'));
      }, delay);
    });

    try {
      // Use Promise.race to compete the callback's promise against the timeout promise.
      // Whichever resolves or rejects first will determine the outcome.
      const result = await Promise.race([
        callback(...args), // The original asynchronous callback
        timeoutPromise,    // The timeout promise
      ]);
      // If the callback resolves first, its result is returned.
      return result;
    } catch (error) {
      // If either the callback or the timeoutPromise rejects, catch the error.
      // If the error is from the timeoutPromise, it will be an Error('timeout').
      // Otherwise, it's an error from the callback itself.
      throw error;
    }
  };
}
