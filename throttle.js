export const throttle = (fn, wait) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= wait) {
      lastCall = now;
      fn(...args);
    }
  };
};

export const opThrottle = (fn, wait, options = {}) => {
  let timeout = null;
  let lastCallTime = null;
  let lastArgs = null;
  let lastThis = null;

  const { leading = false, trailing = false } = options;

  const invoke = () => {
    if (lastArgs) {
      fn.apply(lastThis, lastArgs);
      lastArgs = lastThis = null;
    }
    timeout = null;
  };

  return function (...args) {
    const now = Date.now();

    if (lastCallTime === null && leading) {
      lastCallTime = now;
      fn.apply(this, args);
      return;
    }

    lastArgs = args;
    lastThis = this;

    const remaining = wait - (now - lastCallTime);

    if (remaining <= 0) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      lastCallTime = now;
      if (leading) {
        fn.apply(this, args);
      } else if (trailing) {
        timeout = setTimeout(invoke, wait);
      }
    } else if (!timeout && trailing) {
      timeout = setTimeout(() => {
        lastCallTime = leading ? Date.now() : null;
        invoke();
      }, remaining);
    }
  };
};
