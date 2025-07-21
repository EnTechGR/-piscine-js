/**
 * Filters the values of an object based on a provided callback function.
 * @param {object} obj - The input object.
 * @param {function(any): boolean} callback - The function to test each value.
 * It should return true to keep the value, false otherwise.
 * @returns {object} A new object containing only the key-value pairs
 * for which the callback returned true.
 */
function filterValues(obj, callback) {
    const filtered = {};
    for (const key in obj) {
        // Ensure the property belongs to the object itself, not its prototype chain
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            if (callback(value)) {
                filtered[key] = value;
            }
        }
    }
    return filtered;
}

/**
 * Creates a new object with the results of calling a provided function
 * on every value in the calling object.
 * @param {object} obj - The input object.
 * @param {function(any): any} callback - The function to call on each value.
 * It should return the new value for the corresponding key.
 * @returns {object} A new object with the transformed values.
 */
function mapValues(obj, callback) {
    const mapped = {};
    for (const key in obj) {
        // Ensure the property belongs to the object itself
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            mapped[key] = callback(value);
        }
    }
    return mapped;
}

/**
 * Executes a reducer function on each value of the object, resulting in
 * a single output value.
 * @param {object} obj - The input object.
 * @param {function(any, any): any} callback - The reducer function.
 * It takes an accumulator and the current value, and returns the new accumulator.
 * @param {any} [initialValue] - An optional initial value for the accumulator.
 * If not provided, the first value in the object will be used as the initial accumulator.
 * @returns {any} The single value that results from the reduction.
 */
function reduceValues(obj, callback, initialValue) {
    const values = Object.values(obj);
    let accumulator = initialValue;
    let startIndex = 0;

    // If no initialValue is provided, use the first value as the accumulator
    if (accumulator === undefined) {
        if (values.length === 0) {
            // Handle case where object is empty and no initialValue is provided
            // This behavior mimics Array.prototype.reduce for empty arrays
            throw new TypeError('Reduce of empty object with no initial value');
        }
        accumulator = values[0];
        startIndex = 1;
    }

    // Iterate through the values, starting from startIndex
    for (let i = startIndex; i < values.length; i++) {
        accumulator = callback(accumulator, values[i]);
    }
    return accumulator;
}