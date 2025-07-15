/**
 * Creates a function that returns the result of invoking the given functions
 * with the `this` binding of the created function, where each successive
 * invocation is supplied the return value of the previous.
 *
 * @param {Array<Function>} funcs The functions to invoke.
 * @returns {Function} Returns the new flowed function.
 *
 * @example
 * const square = (nbr) => nbr * nbr;
 * const add2Numbers = (nbr1, nbr2) => nbr1 + nbr2;
 *
 * const flowedFunctions = flow([add2Numbers, square]);
 * flowedFunctions(2, 3); // => 25
 */
const flow = (funcs) => {
  // Return a new function that will execute the composed functions.
  return function(...args) {
    // If there are no functions to flow, return undefined or handle as per desired behavior.
    // For this implementation, if no functions are provided, the initial value will be the first argument.
    if (funcs.length === 0) {
      return args[0]; // Or throw an error, depending on desired behavior for empty funcs array.
    }

    // Initialize the result with the first function applied to the initial arguments.
    // The first function can take multiple arguments.
    let result = funcs[0].apply(this, args);

    // Iterate through the rest of the functions, applying each to the result of the previous.
    for (let i = 1; i < funcs.length; i++) {
      result = funcs[i].call(this, result);
    }

    // Return the final result.
    return result;
  };
};