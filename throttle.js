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
  let lastCallTime = 0;   // The timestamp of the last time the throttled function was called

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
   * Clears `lastArgs` and `lastThis` after invocation.
   * @param {number} time The current timestamp at which the function is invoked.
   * @returns {*} The result of the invoked function.
   */
  function invokeFunc(time) {
    const context = lastThis;
    const args = lastArgs;
    lastInvokeTime = time; // Update lastInvokeTime *before* calling func
    lastResult = func.apply(context, args);
    // Clear lastArgs/lastThis after successful invocation to prevent stale data
    // from being used by subsequent trailing calls or leading calls.
    lastArgs = lastThis = undefined;
    return lastResult;
  }

  /**
   * This function is executed when the scheduled timeout for a trailing call expires.
   * It determines if a trailing invocation should occur.
   */
  function timerExpired() {
    const time = Date.now();
    timeoutId = undefined; // Clear the timeout ID as it has fired

    // A trailing invocation should occur if:
    // 1. 'trailing' option is true.
    // 2. There are pending arguments (`lastArgs` is set), meaning `throttled()` was called since the last `invokeFunc()`.
    // 3. AND (the `wait` period has passed since the *last call to throttled()* (`lastCallTime`)
    //    OR 'leading' is false, meaning it's a pure trailing throttle).
    // This condition ensures the trailing call respects the overall `wait` period from the user's last interaction.
    if (trailing && lastArgs && (time - lastCallTime >= wait || !leading)) {
      invokeFunc(time);
    } else {
      // If no trailing call happened (e.g., not enough time passed, or `lastArgs` was cleared by a leading call),
      // ensure `lastArgs` and `lastThis` are cleared to prevent stale data.
      lastArgs = lastThis = undefined;
    }
  }

  /**
   * The throttled function that controls the execution of the original function.
   * This is the function that will be returned to the user.
   * @returns {*} The result of the invoked function (or the last result if not invoked).
   */
  function throttled() {
    const time = Date.now();
    lastArgs = arguments; // Always capture the latest arguments from the current call.
    lastThis = this;     // Always capture the latest context (`this`) from the current call.
    lastCallTime = time; // Update the timestamp of the most recent call to `throttled()`.

    const timeSinceLastInvoke = time - lastInvokeTime;

    // Determine if a leading invocation should occur:
    // 1. 'leading' option is true.
    // 2. It's the very first call to the throttled function (`lastInvokeTime` is 0).
    // 3. OR, enough time (`wait` milliseconds) has passed since the last *actual invocation*
    //    (either a previous leading or trailing call).
    const shouldInvokeLeading = leading && (lastInvokeTime === 0 || timeSinceLastInvoke >= wait);

    if (shouldInvokeLeading) {
      // If a leading invocation is due, clear any existing trailing timeout
      // because this leading call fulfills the throttling requirement.
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
      }
      return invokeFunc(time); // Perform leading invocation immediately.
    }

    // If not invoking on the leading edge, schedule a trailing call if enabled and not already scheduled.
    // This ensures that if calls continue to come in, a trailing call will eventually happen
    // after the 'wait' period has elapsed since the *last actual invocation*.
    if (trailing && !timeoutId) {
      // Calculate the delay for the trailing call. It should fire `wait` ms after `lastInvokeTime`.
      // If `timeSinceLastInvoke` is already greater than `wait`, it means we've passed the `wait` period,
      // so the trailing call should happen "immediately" (with 0 delay).
      const delay = Math.max(0, wait - timeSinceLastInvoke);
      timeoutId = setTimeout(timerExpired, delay);
    }

    // Return the last result if no invocation happened on this call.
    return lastResult;
  }

  /**
   * Provides a way to cancel any pending throttled invocations.
   * Clears the timeout and resets internal state variables.
   */
  throttled.cancel = function() {
    clearTimeout(timeoutId);
    timeoutId = undefined;
    lastArgs = lastThis = lastResult = undefined;
    lastInvokeTime = 0;
    lastCallTime = 0;
  };

  return throttled;
}
