/**
 * Repeats a given string a specified number of times.
 *
 * @param {string} str The string to repeat.
 * @param {number} n The number of times to repeat the string.
 * @returns {string} The repeated string.
 */
function repeat(str, n) {
  let result = ''; // Initialize an empty string to build the result
  for (let i = 0; i < n; i++) {
    result += str; // Append the string in each iteration
  }
  return result; // Return the final repeated string
}
