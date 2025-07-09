/**
 * Generates a string representation of a centered pyramid of given height and character.
 *
 * @param {string} ch - The character to build the pyramid with.
 * @param {number} height - The height (number of rows) of the pyramid.
 * @returns {string} The pyramid string.
 */
function pyramid(ch, height) {
  let result = '';

  for (let i = 1; i <= height; i++) {
    const spaces = ' '.repeat(height - i);
    const chars = ch.repeat(i * 2 - 1);
    result += spaces + chars;
    if (i !== height) {
      result += '\n'; // Avoid adding newline after the last line
    }
  }

  return result;
}
