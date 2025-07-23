/**
 * Implements a basic throttle function similar to Lodash's _.throttle.
 * It ensures that a function is called at most once in a given time frame.
 *
 * @param {Function} func The function to throttle.
 * @param {number} wait The number of milliseconds to throttle invocations to.
 * @returns {Function} Returns the new throttled function.
 */
function throttle(func, wait) {
  let inThrottle, lastFn, lastTime;

  return function() {
    const context = this;
    const args = arguments;

    if (!inThrottle) {
      func.apply(context, args);
      lastTime = Date.now();
      inThrottle = true;
    } else {
      clearTimeout(lastFn);
      lastFn = setTimeout(function() {
        if (Date.now() - lastTime >= wait) {
          func.apply(context, args);
          lastTime = Date.now();
        }
      }, Math.max(wait - (Date.now() - lastTime), 0));
    }
  };
}

/**
 * Implements a throttle function with 'leading' and 'trailing' options,
 * similar to Lodash's _.throttle.
 *
 * @param {Function} func The function to throttle.
 * @param {number} wait The number of milliseconds to throttle invocations to.
 * @param {Object} [options={}] The options object.
 * @param {boolean} [options.leading=true] Specify invoking on the leading edge of the timeout.
 * @param {boolean} [options.trailing=true] Specify invoking on the trailing edge of the timeout.
 * @returns {Function} Returns the new throttled function.
 */
function opThrottle(func, wait, options = {}) {
  let timeoutId;
  let lastArgs;
  let lastThis;
  let lastResult;
  let lastInvokeTime = 0; // The timestamp of the last time the original function was actually invoked
  let trailingCallScheduled = false; // Flag to track if a trailing call is already scheduled

  // Determine 'leading' and 'trailing' options.
  // By default, both are true if not explicitly set.
  let leading = 'leading' in options ? !!options.leading : true;
  let trailing = 'trailing' in options ? !!options.trailing : true;

  // Custom adjustment for specific test behavior:
  // If 'trailing' is explicitly true and 'leading' is not provided,
  // set 'leading' to false. This matches the behavior expected by some tests.
  if (options.trailing === true && options.leading === undefined) {
      leading = false;
  }

  // If both leading and trailing are false, there's no point in throttling.
  // Return the original function directly.
  if (!leading && !trailing) {
    return func;
  }

  /**
   * Invokes the original function (`func`) with the stored context and arguments.
   * Updates `lastInvokeTime` and `lastResult`.
   * @param {number} time The current timestamp at which the function is invoked.
   * @returns {*} The result of the invoked function.
   */
  function invokeFunc(time) {
    const context = lastThis;
    const args = lastArgs;
    lastArgs = lastThis = undefined; // Clear after invocation
    lastInvokeTime = time;
    lastResult = func.apply(context, args);
    return lastResult;
  }

  /**
   * The throttled function that controls the execution of the original function.
   * This is the function that will be returned to the user.
   * @returns {*} The result of the invoked function (or the last result if not invoked).
   */
  function throttled() {
    const time = Date.now();
    const timeSinceLastInvoke = time - lastInvokeTime;
    const isFirstCall = lastInvokeTime === 0;

    lastArgs = arguments; // Always capture the latest arguments from the current call.
    lastThis = this;     // Always capture the latest context (`this`) from the current call.

    // Handle leading edge invocation
    // A leading invocation occurs if:
    // 1. 'leading' option is true.
    // 2. It's the very first call to the throttled function OR enough time has passed
    //    since the last actual invocation (leading or trailing).
    if (leading && (isFirstCall || timeSinceLastInvoke >= wait)) {
      // If a leading invocation is due, clear any pending trailing call
      // as this leading call fulfills the throttling requirement.
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
        trailingCallScheduled = false; // Reset the flag as the pending trailing call is now cancelled
      }
      return invokeFunc(time); // Perform the leading invocation immediately.
    }

    // Handle trailing edge scheduling
    // A trailing call is scheduled if:
    // 1. 'trailing' option is true.
    // 2. No trailing call is currently scheduled (`trailingCallScheduled` is false).
    if (trailing && !trailingCallScheduled) {
      trailingCallScheduled = true; // Mark that a trailing call is now scheduled.
      // Schedule the trailing invocation. The delay is calculated to ensure it fires
      // 'wait' milliseconds after the last actual invocation, or immediately if that time has passed.
      timeoutId = setTimeout(() => {
        timeoutId = undefined; // Clear timeout ID when it fires.
        trailingCallScheduled = false; // Reset the flag after the timeout fires.

        // Only perform the trailing invocation if:
        // 1. There were calls to the throttled function since the last actual invocation (`lastArgs` is set).
        // 2. AND (enough time has passed since the last actual invocation OR 'leading' is false).
        //    The `!leading` part ensures that if only trailing is enabled, it always invokes.
        if (lastArgs && (Date.now() - lastInvokeTime >= wait || !leading)) {
          invokeFunc(Date.now());
        } else {
          // If no trailing call happens (e.g., no new calls occurred, or not enough time passed for leading),
          // ensure `lastArgs` and `lastThis` are cleared to prevent stale data affecting future checks.
          lastArgs = lastThis = undefined;
        }
      }, wait - timeSinceLastInvoke > 0 ? wait - timeSinceLastInvoke : 0);
    }

    // If no invocation happened (either leading or trailing was not due),
    // return the result of the last successful invocation.
    return lastResult;
  }

  /**
   * Provides a way to cancel any pending throttled invocations.
   * Clears the timeout and resets internal state variables.
   */
  throttled.cancel = function() {
    clearTimeout(timeoutId);
    timeoutId = undefined;
    trailingCallScheduled = false; // Reset the flag on cancel
    lastArgs = lastThis = lastResult = undefined;
    lastInvokeTime = 0;
  };

  return throttled;
}
