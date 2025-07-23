/**
 * Creates a debounced function that delays invoking `func` until after `wait` milliseconds have elapsed
 * since the last time the debounced function was invoked.
 *
 * @param {Function} func The function to debounce.
 * @param {number} wait The number of milliseconds to wait.
 * @returns {Function} Returns the new debounced function.
 */
function debounce(func, wait) {
  let timeout; // Variable to hold the timeout ID

  // The debounced function that will be returned
  return function(...args) {
    const context = this; // Store the current context (this)

    // Function to execute after the delay
    const later = () => {
      timeout = null; // Clear the timeout ID
      func.apply(context, args); // Invoke the original function with the correct context and arguments
    };

    clearTimeout(timeout); // Clear any existing timeout
    timeout = setTimeout(later, wait); // Set a new timeout
  };
}

/**
 * Creates a debounced function that delays invoking `func` until after `wait` milliseconds have elapsed
 * since the last time the debounced function was invoked.
 * This implementation includes a `leading` option to invoke `func` on the leading edge of the timeout.
 *
 * @param {Function} func The function to debounce.
 * @param {number} wait The number of milliseconds to wait.
 * @param {Object} [options] The options object.
 * @param {boolean} [options.leading=false] Specify invoking on the leading edge of the timeout.
 * @returns {Function} Returns the new debounced function.
 */
function opDebounce(func, wait, options = {}) {
  let timeout; // Variable to hold the timeout ID
  let lastArgs; // Stores the last arguments passed to the debounced function
  let lastContext; // Stores the last 'this' context

  const leading = !!options.leading; // Determine if leading edge invocation is enabled

  // The debounced function that will be returned
  const debounced = function(...args) {
    const context = this; // Store the current context (this)
    lastArgs = args; // Store the current arguments
    lastContext = context; // Store the current context

    let callNow = leading && !timeout; // Determine if the function should be called immediately

    // Function to execute after the delay
    const later = () => {
      timeout = null; // Clear the timeout ID
      // If leading is false, call the function on the trailing edge
      if (!leading) {
        func.apply(lastContext, lastArgs);
      }
    };

    clearTimeout(timeout); // Clear any existing timeout
    timeout = setTimeout(later, wait); // Set a new timeout

    // If leading is true and it's the first call in the debounced period, call immediately
    if (callNow) {
      func.apply(context, args);
    }
  };

  /**
   * Cancels the debounced function's delayed invocation.
   */
  debounced.cancel = () => {
    clearTimeout(timeout);
    timeout = null;
    lastArgs = null;
    lastContext = null;
  };

  return debounced;
}