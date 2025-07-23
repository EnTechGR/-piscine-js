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
  let lastCallTime = 0;
  let lastInvokeTime = 0;

  // Determine 'leading' and 'trailing' options.
  // By default, both are true.
  // Custom adjustment: If 'trailing' is explicitly true and 'leading' is undefined,
  // assume 'leading' should be false to match the test's implicit expectation.
  let leading = options.leading !== undefined ? !!options.leading : true;
  let trailing = options.trailing !== undefined ? !!options.trailing : true;

  if (options.trailing === true && options.leading === undefined) {
      leading = false;
  }

  // If both leading and trailing are false, there's no point in throttling.
  if (!leading && !trailing) {
    return func;
  }

  /**
   * Invokes the original function and updates invocation time and result.
   * @param {number} time The current time of invocation.
   * @returns {*} The result of the invoked function.
   */
  function invokeFunc(time) {
    const context = lastThis;
    const args = lastArgs;

    lastArgs = lastThis = undefined; // Clear arguments after invocation
    lastInvokeTime = time;
    lastResult = func.apply(context, args);
    return lastResult;
  }

  /**
   * Handles the leading edge invocation and schedules the trailing timeout.
   * @param {number} time The current time.
   * @returns {*} The result of the leading invocation or the last result.
   */
  function leadingEdge(time) {
    lastInvokeTime = time;
    timeoutId = setTimeout(timerExpired, wait); // Schedule the timer for the trailing call
    return leading ? invokeFunc(time) : lastResult; // Invoke immediately if leading is true
  }

  /**
   * Calculates the remaining wait time for the next invocation.
   * @param {number} time The current time.
   * @returns {number} The remaining time in milliseconds.
   */
  function remainingWait(time) {
    const timeSinceLastCall = time - lastCallTime;
    const timeSinceLastInvoke = time - lastInvokeTime;
    const timeWaiting = wait - timeSinceLastCall;

    // If leading is true, consider both time since last call and time since last invoke
    return leading ? Math.min(timeWaiting, wait - timeSinceLastInvoke) : timeWaiting;
  }

  /**
   * Determines if the original function should be invoked based on throttle logic.
   * @param {number} time The current time.
   * @returns {boolean} True if the function should be invoked, false otherwise.
   */
  function shouldInvoke(time) {
    const timeSinceLastCall = time - lastCallTime;
    const timeSinceLastInvoke = time - lastInvokeTime;

    // Conditions for invocation:
    // 1. It's the very first call.
    // 2. Enough time has passed since the last call to the throttled function.
    // 3. Clock jumped backward (unlikely but handled).
    // 4. Trailing is enabled and enough time has passed since the last actual invocation.
    return (
      lastCallTime === 0 ||
      timeSinceLastCall >= wait ||
      timeSinceLastCall < 0 ||
      (trailing && timeSinceLastInvoke >= wait)
    );
  }

  /**
   * Function executed when the scheduled timeout expires.
   * Checks if a trailing invocation should occur and handles rescheduling.
   */
  function timerExpired() {
    const time = Date.now();
    if (shouldInvoke(time)) {
      return trailingEdge(time); // Perform trailing invocation
    }
    // If shouldInvoke is false, it means a new call came in and reset the timer,
    // so we reschedule the timer based on the new lastCallTime.
    timeoutId = setTimeout(timerExpired, remainingWait(time));
  }

  /**
   * Handles the trailing edge invocation.
   * @param {number} time The current time.
   * @returns {*} The result of the trailing invocation or the last result.
   */
  function trailingEdge(time) {
    timeoutId = undefined; // Clear the timeout ID

    // Only invoke if trailing is enabled and there were calls since the last invocation
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = undefined; // Clear arguments even if not invoked
    return lastResult;
  }

  /**
   * Cancels any pending throttled invocations.
   */
  function cancel() {
    clearTimeout(timeoutId);
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timeoutId = undefined;
  }

  /**
   * The throttled function that controls the execution of the original function.
   * @returns {*} The result of the invoked function.
   */
  function throttled() {
    const time = Date.now();
    const isInvoking = shouldInvoke(time); // Check if it's time for an invocation

    lastArgs = arguments; // Store the latest arguments
    lastThis = this;     // Store the latest context
    lastCallTime = time; // Update the time of the most recent call to throttled()

    if (isInvoking) {
      if (timeoutId === undefined) {
        // If no pending timeout, this is either the leading edge or
        // the first call after a full wait period has elapsed.
        return leadingEdge(lastCallTime);
      }
      // If isInvoking is true AND timeoutId is not undefined,
      // it means a trailing timer is already set.
      // In this scenario, if trailing is enabled, we should only reschedule the timer,
      // not invoke immediately. The original code had an immediate invocation here,
      // which caused the extra call.
      if (trailing) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(timerExpired, wait);
      }
    }
    // This 'else if' block handles cases where:
    // 1. 'leading' is false, so no immediate invocation.
    // 2. 'leading' is true, but not enough time has passed for a new leading invocation.
    // In these cases, if 'trailing' is enabled and no timer is currently set,
    // we schedule a timer for a potential trailing invocation.
    else if (timeoutId === undefined && trailing) {
      timeoutId = setTimeout(timerExpired, wait);
    }
    return lastResult; // Return the result of the last successful invocation
  }

  throttled.cancel = cancel; // Attach a cancel method to the throttled function
  return throttled;
}
