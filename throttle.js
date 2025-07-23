function opThrottle(func, wait, options = {}) {
  let timeoutId;
  let lastArgs;
  let lastThis;
  let lastResult;
  let lastInvokeTime = 0;

  const hasLeading = 'leading' in options;
  const hasTrailing = 'trailing' in options;

  let leading = hasLeading ? !!options.leading : true;
  let trailing = hasTrailing ? !!options.trailing : true;

  // Lodash-like behavior
  if (trailing && !hasLeading && hasTrailing) {
    leading = false;
  }

  if (!leading && !trailing) {
    return func;
  }

  function invokeFunc(time) {
    lastInvokeTime = time;
    lastResult = func.apply(lastThis, lastArgs);
    lastArgs = lastThis = undefined;
    return lastResult;
  }

  function startTimer(callback, wait) {
    timeoutId = setTimeout(callback, wait);
  }

  function shouldInvoke(time) {
    const timeSinceLastInvoke = time - lastInvokeTime;
    return lastInvokeTime === 0 || timeSinceLastInvoke >= wait;
  }

  function trailingEdge() {
    const time = Date.now();
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    timeoutId = lastArgs = lastThis = undefined;
    return lastResult;
  }

  function throttled() {
    const time = Date.now();
    const isInvoking = shouldInvoke(time);

    lastArgs = arguments;
    lastThis = this;

    if (isInvoking) {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
      }

      if (leading) {
        return invokeFunc(time);
      }
    }

    if (!timeoutId && trailing) {
      startTimer(trailingEdge, wait);
    }

    return lastResult;
  }

  throttled.cancel = function () {
    clearTimeout(timeoutId);
    timeoutId = undefined;
    lastArgs = lastThis = undefined;
    lastInvokeTime = 0;
  };

  return throttled;
}
