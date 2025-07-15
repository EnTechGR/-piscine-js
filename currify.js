/**
 * Curries a given function.
 * Currying is a technique of transforming a function that takes multiple arguments
 * into a sequence of functions, each taking a single argument.
 *
 * @param {Function} func The function to curry.
 * @returns {Function} The curried version of the function.
 */
const currify = (func) => {
  // Return a new function that will handle the currying logic.
  return function curried(...args) {
    // If the number of arguments passed so far is greater than or equal to
    // the original function's arity (number of expected arguments),
    // then call the original function with all accumulated arguments.
    if (args.length >= func.length) {
      return func(...args);
    } else {
      // Otherwise, return another function that expects the remaining arguments.
      // This new function will concatenate the previously received arguments
      // with any new arguments it receives.
      return function(...nextArgs) {
        return curried(...args, ...nextArgs);
      };
    }
  };
};