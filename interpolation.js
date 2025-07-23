/**
 * Interpolates points from a start position to an end position (exclusive of end).
 * For each interpolated point, it calls a callback function with an array [x, y],
 * where x is the interpolated distance and y is the point value based on duration.
 * There is a delay between each callback invocation, ensuring the final call
 * happens after the specified duration.
 *
 * @param {object} options - The options object.
 * @param {number} options.step - The number of interpolation steps.
 * @param {number} options.start - The starting position for interpolation (x-value).
 * @param {number} options.end - The ending position for interpolation (x-value).
 * @param {function(Array<number>): void} options.callback - The callback function to call for each interpolated point.
 * It receives an array [x, y].
 * @param {number} options.duration - The total duration in milliseconds over which all callbacks should be invoked.
 */
function interpolation({ step, start, end, callback, duration }) {
  // Calculate the interval for the x-value (distance) for each step.
  // This determines how much 'x' changes between each point.
  const xInterval = (end - start) / step;

  // Calculate the delay in milliseconds between each callback invocation.
  // This ensures that all 'step' calls are spread evenly across the 'duration'.
  const delayPerStep = duration / step;

  // Loop through each step to calculate the interpolated point and schedule the callback.
  for (let i = 0; i < step; i++) {
    // Calculate the current x-value (distance).
    // It starts at 'start' and increments by 'xInterval' for each step.
    const x = start + i * xInterval;

    // Calculate the current y-value (point).
    // Based on the provided tests, 'y' is derived from the current step number (i + 1)
    // and the 'delayPerStep'. This creates a linear progression for 'y' over time.
    const y = (i + 1) * delayPerStep;

    // Schedule the callback function to be executed after a specific delay.
    // The delay for the i-th call is (i + 1) * delayPerStep, ensuring that
    // the first call happens after 'delayPerStep', the second after '2 * delayPerStep', and so on,
    // until the last call happens exactly at 'duration'.
    setTimeout(() => {
      // Invoke the callback with the calculated [x, y] pair.
      callback([x, y]);
    }, (i + 1) * delayPerStep);
  }
}

// Export the function if this is used as a module (e.g., in a Node.js environment or ES module setup).
// For browser environments where this is directly included, this line might not be strictly necessary
// unless you're using a module bundler.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { interpolation };
}
