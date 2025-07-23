/**
 * Basic throttle function.
 * Calls `func` at most once every `wait` ms.
 */
function throttle(func, wait) {
  let inThrottle, lastFn, lastTime;

  return function () {
    const context = this;
    const args = arguments;

    if (!inThrottle) {
      func.apply(context, args);
      lastTime = Date.now();
      inThrottle = true;
    } else {
      clearTimeout(lastFn);
      lastFn = setTimeout(function () {
        if (Date.now() - lastTime >= wait) {
          func.apply(context, args);
          lastTime = Date.now();
        }
      }, Math.max(wait - (Date.now() - lastTime), 0));
    }
  };
}

/**
 * Advanced throttle function with `leading` and `trailing` options.
 */
function opThrottle(func, wait, options = {}) {
  let timeoutId;
  let lastArgs;
  let lastThis;
  let lastResult;
  let lastInvokeTime = 0;
  let trailingCallScheduled = false;

  // Determine actual leading/trailing values
  const hasLeading = 'leading' in options;
  const hasTrailing = 'trailing' in options;

  let leading = hasLeading ? !!options.leading : true;
  let trailing = hasTrailing ? !!options.trailing : true;

  // Lodash-like behavior: if only trailing is set to true, default leading to false
  if (trailing && !hasLeading && hasTrailing) {
    leading = false;
  }

  // If both leading and trailing are false, return original function
  if (!leading && !trailing) {
    return func;
  }

  function invokeFunc(time) {
    const context = lastThis;
    const args = lastArgs;
    lastArgs = lastThis = undefined;
    lastInvokeTime = time;
    lastResult = func.apply(context, args);
    return lastResult;
  }

  function throttled() {
    const time = Date.now();
    const timeSinceLastInvoke = time - lastInvokeTime;
    const isFirstCall = lastInvokeTime === 0;

    lastArgs = arguments;
    lastThis = this;

    // Handle leading edge
    if (leading && (isFirstCall || timeSinceLastInvoke >= wait)) {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
        trailingCallScheduled = false;
      }
      return invokeFunc(time);
    }

    // Handle trailing edge
    if (trailing && !trailingCallScheduled) {
      trailingCallScheduled = true;
      timeoutId = setTimeout(() => {
        timeoutId = undefined;
        trailingCallScheduled = false;

        if (lastArgs && (Date.now() - lastInvokeTime >= wait || !leading)) {
          invokeFunc(Date.now());
        } else {
          lastArgs = lastThis = undefined;
        }
      }, wait - timeSinceLastInvoke > 0 ? wait - timeSinceLastInvoke : 0);
    }

    return lastResult;
  }

  throttled.cancel = function () {
    clearTimeout(timeoutId);
    timeoutId = undefined;
    trailingCallScheduled = false;
    lastArgs = lastThis = lastResult = undefined;
    lastInvokeTime = 0;
  };

  return throttled;
}
