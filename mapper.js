/**
 * Custom implementation of Array.prototype.map.
 * Creates a new array populated with the results of calling a provided function
 * on every element in the calling array.
 *
 * @param {Array} arr - The array to iterate over.
 * @param {Function} callback - Function that is called for every element of arr.
 * It accepts three arguments: currentValue, index, and array.
 * @returns {Array} A new array with each element being the result of the callback function.
 */
const map = (arr, callback) => {
    // Basic validation
    if (!Array.isArray(arr)) {
        console.error("The first argument must be an array.");
        return []; // Return an empty array or throw an error based on desired behavior
    }
    if (typeof callback !== 'function') {
        console.error("The second argument must be a function.");
        return [];
    }

    const result = [];
    // Use the custom forEach to iterate and populate the new array
    forEach(arr, (item, index, array) => {
        result.push(callback(item, index, array));
    });
    return result;
};

/**
 * Custom implementation of Array.prototype.flatMap.
 * Maps each element using a mapping function, then flattens the result into a new array.
 * It is identical to a map() followed by a flat() of depth 1.
 *
 * @param {Array} arr - The array to iterate over.
 * @param {Function} callback - Function that is called for every element of arr.
 * It accepts three arguments: currentValue, index, and array.
 * It should return an array or a value.
 * @returns {Array} A new array with each element being the result of the callback function, flattened by one level.
 */
const flatMap = (arr, callback) => {
    // Basic validation
    if (!Array.isArray(arr)) {
        console.error("The first argument must be an array.");
        return [];
    }
    if (typeof callback !== 'function') {
        console.error("The second argument must be a function.");
        return [];
    }

    const result = [];
    forEach(arr, (item, index, array) => {
        const mappedValue = callback(item, index, array);
        // If the mapped value is an array, iterate over its elements and push them individually
        if (Array.isArray(mappedValue)) {
            forEach(mappedValue, (subItem) => {
                result.push(subItem);
            });
        } else {
            // Otherwise, push the value directly
            result.push(mappedValue);
        }
    });
    return result;
};