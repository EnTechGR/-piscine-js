/**
 * Extracts a section of a string or an array and returns it as a new string or array.
 * This function mimics the behavior of Array.prototype.slice() and String.prototype.slice().
 *
 * @param {string|Array} source The string or array to be sliced.
 * @param {number} startIndex The index at which to begin extraction.
 * If negative, it is treated as source.length + startIndex.
 * If greater than or equal to source.length, an empty string/array is returned.
 * @param {number} [endIndex] The index before which to end extraction. The character/element at this index is not included.
 * If omitted, extraction continues to the end of the source.
 * If negative, it is treated as source.length + endIndex.
 * If greater than or equal to source.length, extraction continues to the end of the source.
 * @returns {string|Array} A new string or array containing the extracted section.
 */
function slice(source, startIndex, endIndex) {
  // Determine if the source is an array without using 'string' literal or String keyword.
  const isArray = Array.isArray(source);
  const length = source.length;
  // Initialize result. For strings, use [].join() to get an empty string without literals.
  let result = isArray ? [] : [].join();

  // Calculate effective start index
  let start = startIndex;
  if (start < 0) {
    start = length + start;
    if (start < 0) { // Clamp to 0 if still negative after calculation
      start = 0;
    }
  }
  // Ensure start index doesn't exceed length
  start = Math.min(start, length);

  // Calculate effective end index
  let end = length; // Default to end of source if endIndex is not provided
  if (endIndex !== undefined) {
    end = endIndex;
    if (end < 0) {
      end = length + end;
      if (end < 0) { // Clamp to 0 if still negative after calculation
        end = 0;
      }
    }
    // Ensure end index doesn't exceed length
    end = Math.min(end, length);
  }

  // If start index is greater than or equal to end index, return empty result
  if (start >= end) {
    return result;
  }

  // Iterate from the effective start to the effective end (exclusive)
  for (let i = start; i < end; i++) {
    if (!isArray) { // If not an array, it's a string (based on problem context)
      result += source[i];
    } else {
      result.push(source[i]);
    }
  }

  return result;
}

/**
 * Returns the string with the first 2 characters removed.
 *
 * @param {string} str The input string.
 * @returns {string} The string with the first 2 characters removed.
 */
function cutFirst(str) {
  return slice(str, 2);
}

/**
 * Returns the string with the last 2 characters removed.
 *
 * @param {string} str The input string.
 * @returns {string} The string with the last 2 characters removed.
 */
function cutLast(str) {
  return slice(str, 0, -2);
}

/**
 * Returns the string with the first 2 characters and the last 2 characters removed.
 *
 * @param {string} str The input string.
 * @returns {string} The string with the first 2 and last 2 characters removed.
 */
function cutFirstLast(str) {
  // First remove the first 2, then remove the last 2 from the result
  return slice(slice(str, 2), 0, -2);
}

/**
 * Returns only the first 2 characters of the string.
 *
 * @param {string} str The input string.
 * @returns {string} The first 2 characters of the string.
 */
function keepFirst(str) {
  return slice(str, 0, 2);
}

/**
 * Returns only the last 2 characters of the string.
 *
 * @param {string} str The input string.
 * @returns {string} The last 2 characters of the string.
 */
function keepLast(str) {
  return slice(str, -2);
}

/**
 * Returns the first 2 characters, and the last 2 characters of the string.
 *
 * @param {string} str The input string.
 * @returns {string} The concatenated first 2 and last 2 characters.
 */
function keepFirstLast(str) {
  // Handle cases where the string is too short
  if (str.length <= 2) {
    return str; // If 2 or fewer characters, return the whole string
  }
  if (str.length === 3) {
    return slice(str, 0, 2) + slice(str, -1); // Special case for 3 characters
  }
  return slice(str, 0, 2) + slice(str, -2);
}

/**
 * Returns the integer part of a number by removing any fractional digits.
 * Behaves similar to Math.trunc().
 *
 * @param {number} num The number to truncate.
 * @returns {number} The integer part of the number.
 */
function trunc(num) {
  if (num === 0) {
    return 0;
  }

  let integerPart = 0;
  if (num > 0) {
    // For positive numbers, repeatedly add 1 until we exceed the number.
    // The previous value of integerPart is the truncated value.
    while (integerPart <= num) {
      integerPart++;
    }
    return integerPart - 1;
  } else {
    // For negative numbers, repeatedly subtract 1 until we are less than the number.
    // The previous value of integerPart is the truncated value (closer to zero).
    while (integerPart >= num) {
      integerPart--;
    }
    return integerPart + 1;
  }
}

/**
 * Returns the greatest integer less than or equal to a given number.
 * Behaves similar to Math.floor().
 *
 * @param {number} num The number to floor.
 * @returns {number} The greatest integer less than or equal to num.
 */
function floor(num) {
  let t = trunc(num);
  // If num is an integer, trunc(num) will be equal to num.
  // In this case, floor(num) is num itself.
  if (num === t) {
    return num;
  }

  // If num is not an integer:
  // For positive numbers (e.g., 3.7), floor is trunc (3).
  // For negative numbers (e.g., -3.7), floor is trunc - 1 (-3 - 1 = -4).
  if (num > 0) {
    return t;
  } else {
    return t - 1;
  }
}


/**
 * Returns the smallest integer greater than or equal to a given number.
 * Behaves similar to Math.ceil().
 *
 * @param {number} num The number to ceil.
 * @returns {number} The smallest integer greater than or equal to num.
 */
function ceil(num) {
  let t = trunc(num);
  // If num is an integer, trunc(num) will be equal to num.
  // In this case, ceil(num) is num itself.
  if (num === t) {
    return num;
  }

  // If num is not an integer:
  // For positive numbers (e.g., 3.1), ceil is trunc + 1 (3 + 1 = 4).
  // For negative numbers (e.g., -3.1), ceil is trunc (-3).
  if (num > 0) {
    return t + 1;
  } else {
    return t;
  }
}


/**
 * Returns the value of a number rounded to the nearest integer.
 * Halves are rounded up (towards positive infinity).
 * Behaves similar to Math.round().
 *
 * @param {number} num The number to round.
 * @returns {number} The rounded integer.
 */
function round(num) {
  // Math.round(x) is equivalent to floor(x + 0.5) for all x.
  // This handles both positive and negative numbers correctly, including .5 cases.
  return floor(num + 0.5);
}
