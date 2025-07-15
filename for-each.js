/**
 * Custom implementation of Array.prototype.forEach.
 * Iterates over each element in the array and executes a provided function once for each array element.
 *
 * @param {Array} arr - The array to iterate over.
 * @param {Function} callback - Function to execute on each element. It accepts three arguments:
 * - currentValue: The current element being processed in the array.
 * - index: The index of the current element being processed in the array.
 * - array: The array forEach was called upon.
 */
const forEach = (arr, callback) => {
    // Check if the input is an array and the callback is a function
    if (!Array.isArray(arr)) {
        console.error("The first argument must be an array.");
        return;
    }
    if (typeof callback !== 'function') {
        console.error("The second argument must be a function.");
        return;
    }

    // Iterate through the array using a standard for loop
    for (let i = 0; i < arr.length; i++) {
        // Call the callback function with the current element, its index, and the original array
        callback(arr[i], i, arr);
    }
};
