/**
 * Creates a throttled function that only invokes `func` at most once per every `wait` milliseconds.
 * The throttled function will execute immediately on the leading edge of the timeout.
 * Subsequent calls within the `wait` period are ignored.
 *
 * @param {Function} func The function to throttle.
 * @param {number} wait The number of milliseconds to throttle invocations to.
 * @returns {Function} Returns the new throttled function.
 */
function throttle(func, wait) {
    let lastExecTime = 0; // Timestamp of the last time the original function was executed
    let lastResult; // Stores the result of the last successful invocation

    return function(...args) {
        const now = Date.now();
        const context = this;

        // If enough time has passed since the last execution, or it's the very first call
        // (lastExecTime will be 0 initially), execute the function immediately.
        if (now - lastExecTime >= wait) {
            lastExecTime = now; // Update the last execution time
            lastResult = func.apply(context, args); // Invoke the original function
        }
        // If not enough time has passed, the call is ignored (no trailing execution for this simple throttle).
        return lastResult; // Return the result of the last successful invocation
    };
}

/**
 * Creates a throttled function that only invokes `func` at most once per every `wait` milliseconds.
 * This version allows for `leading` and `trailing` options.
 *
 * @param {Function} func The function to throttle.
 * @param {number} wait The number of milliseconds to throttle invocations to.
 * @param {Object} [options={}] The options object.
 * @param {boolean} [options.leading=false] Specify invoking on the leading edge of the timeout.
 * @param {boolean} [options.trailing=false] Specify invoking on the trailing edge of the timeout.
 * @returns {Function} Returns the new throttled function.
 */
function opThrottle(func, wait, options = {}) {
    let timeoutId; // Stores the ID of the setTimeout for trailing calls
    let lastArgs; // Stores the arguments of the last throttled call
    let lastThis; // Stores the `this` context of the last throttled call
    let lastResult; // Stores the result of the last successful invocation
    let lastExecTime = 0; // Timestamp of the last time the original function was executed
    let lastCallTime = 0; // Timestamp of the last time the throttled function was invoked

    // Determine options, defaulting to false as per test cases
    const leading = options.leading === undefined ? false : !!options.leading;
    const trailing = options.trailing === undefined ? false : !!options.trailing;

    /**
     * Invokes the original function and updates `lastExecTime`.
     * @param {number} time The timestamp when the function is being invoked.
     */
    const invokeFunc = (time) => {
        lastResult = func.apply(lastThis, lastArgs);
        lastExecTime = time;
    };

    /**
     * The throttled function returned to the user.
     * @param {...any} args Arguments passed to the throttled function.
     * @returns {any} The result of the last successful invocation.
     */
    const throttled = function(...args) {
        const now = Date.now();
        lastArgs = args;
        lastThis = this;
        lastCallTime = now; // Update the timestamp of the last throttled call

        const timeSinceLastExec = now - lastExecTime;
        const remaining = wait - timeSinceLastExec;

        // Leading edge logic:
        // Execute immediately if 'leading' is true AND (enough time has passed since last execution OR it's the very first call).
        if (leading && (timeSinceLastExec >= wait || lastExecTime === 0)) {
            // Clear any pending trailing timeout if a leading execution occurs.
            if (timeoutId) {
                clearTimeout(timeoutId);
                timeoutId = null;
            }
            invokeFunc(now); // Invoke the function immediately
        }
        // Trailing edge logic:
        // Schedule a trailing call if 'trailing' is true AND no timeout is currently active AND we are within the 'wait' period.
        else if (trailing && !timeoutId && remaining > 0) {
            timeoutId = setTimeout(() => {
                timeoutId = null; // Clear the timeout ID so a new one can be scheduled for the next burst.

                // Execute the trailing call only if there were calls to the throttled function
                // since the last actual execution (i.e., `lastCallTime` is more recent than `lastExecTime`).
                // This ensures that if 'leading' was false, or if 'leading' was true but new calls came in
                // after the leading one, the trailing call happens.
                if (lastCallTime > lastExecTime) {
                    invokeFunc(Date.now()); // Invoke the function on the trailing edge
                }
            }, remaining);
        }
        return lastResult; // Return the result of the last successful invocation
    };

    return throttled;
}

// Export functions for testing purposes
export { throttle, opThrottle };
