/**
 * Splits a string into an array of substrings based on a specified separator.
 * This function mimics the behavior of String.prototype.split().
 *
 * @param {string} str The string to be split.
 * @param {string} separator The string to use for splitting.
 * @returns {string[]} An array of substrings.
 */
function split(str, separator) {
    const result = [];
    let startIndex = 0;

    // Handle cases where str is not a string or separator is not a string
    if (typeof str !== 'string') {
        // As per String.prototype.split, if the receiver is not a string,
        // it's converted to a string. We'll do a basic conversion here.
        str = String(str);
    }
    if (typeof separator !== 'string') {
        // If separator is not a string, it's converted to a string.
        separator = String(separator);
    }

    // Edge case: empty string separator splits into individual characters
    if (separator === '') {
        for (let i = 0; i < str.length; i++) {
            result.push(str[i]);
        }
        return result;
    }

    // Find occurrences of the separator
    let separatorIndex = str.indexOf(separator, startIndex);

    // If the separator is not found, return the original string in an array
    if (separatorIndex === -1) {
        result.push(str);
        return result;
    }

    while (separatorIndex !== -1) {
        // Add the part of the string before the separator
        result.push(str.substring(startIndex, separatorIndex));
        // Move the start index past the separator
        startIndex = separatorIndex + separator.length;
        // Find the next occurrence of the separator
        separatorIndex = str.indexOf(separator, startIndex);
    }

    // Add the remaining part of the string after the last separator
    result.push(str.substring(startIndex));

    return result;
}

/**
 * Joins all elements of an array into a string.
 * This function mimics the behavior of Array.prototype.join().
 *
 * @param {Array} arr The array whose elements are to be joined.
 * @param {string} [separator=','] An optional string to separate each element of the array.
 * If omitted, the array elements are separated with a comma.
 * If separator is an empty string, all elements are joined without any characters in between them.
 * @returns {string} A string containing all the array elements joined.
 */
function join(arr, separator) {
    let result = '';

    // Handle cases where arr is not an array or is null/undefined
    if (!Array.isArray(arr)) {
        // If not an array, convert to string and return.
        // Array.prototype.join throws TypeError if not an array, but for this
        // custom implementation, we'll mimic String(arr) behavior if possible.
        // However, the prompt implies it will be used with an array.
        // For strict mimicry, it should throw an error, but for utility,
        // we'll assume valid array input or return empty string.
        return ''; // Or throw new TypeError('Array.prototype.join called on null or undefined');
    }

    // If separator is undefined, use a comma as default
    if (separator === undefined) {
        separator = ',';
    }
    // If separator is null, treat as empty string
    if (separator === null) {
        separator = '';
    }

    // Convert separator to string if it's not already
    if (typeof separator !== 'string') {
        separator = String(separator);
    }

    // If the array is empty, return an empty string
    if (arr.length === 0) {
        return '';
    }

    for (let i = 0; i < arr.length; i++) {
        // Convert null and undefined elements to empty strings, others to string
        let element = arr[i];
        if (element === null || element === undefined) {
            result += '';
        } else {
            result += String(element);
        }

        // Add separator if it's not the last element
        if (i < arr.length - 1) {
            result += separator;
        }
    }

    return result;
}
