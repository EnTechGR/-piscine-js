/**
 * Checks if a value is a number.
 * According to JavaScript, `typeof NaN` is 'number', so this function will return true for NaN.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is a number (including NaN), false otherwise.
 */
is.num = value => typeof value === 'number';

/**
 * Checks if a value is NaN (Not-a-Number).
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is NaN, false otherwise.
 */
is.nan = value => typeof value === 'number' && Number.isNaN(value);

/**
 * Checks if a value is a string.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is a string, false otherwise.
 */
is.str = value => typeof value === 'string';

/**
 * Checks if a value is a boolean.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is a boolean, false otherwise.
 */
is.bool = value => typeof value === 'boolean';

/**
 * Checks if a value is undefined.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is undefined, false otherwise.
 */
is.undef = value => value === undefined;

/**
 * Checks if a value is defined (i.e., not undefined).
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is defined, false otherwise.
 */
is.def = value => value !== undefined;

/**
 * Checks if a value is an array.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is an array, false otherwise.
 */
is.arr = value => Array.isArray(value);

/**
 * Checks if a value is a simple object or null objects.
 * This includes plain objects (`{}`) and objects created with `Object.create(null)`,
 * but explicitly excludes `null` itself, arrays, and functions.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is a simple object (excluding null), false otherwise.
 */
is.obj = value =>
  value !== null && // Explicitly exclude null
  typeof value === 'object' && // Covers objects, arrays, functions
  !Array.isArray(value) &&    // Excludes arrays
  !(value instanceof Function); // Excludes functions

/**
 * Checks if a value is a function.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is a function, false otherwise.
 */
is.fun = value => typeof value === 'function';

/**
 * Checks if a value is truthy.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is truthy, false otherwise.
 */
is.truthy = value => !!value;

/**
 * Checks if a value is falsy.
 * @param {*} value - The value to check.
 * @returns {boolean} - True if the value is falsy, false otherwise.
 */
is.falsy = value => !value;
