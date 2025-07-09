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
  const isString = typeof source === 'string';
  const length = source.length;
  let result = isString ? '' : [];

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
    if (isString) {
      result += source[i];
    } else {
      result.push(source[i]);
    }
  }

  return result;
}
