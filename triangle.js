/**
 * Generates a string representation of a triangle of given height and character.
 *
 * @param {string} ch - The character to build the triangle with.
 * @param {number} height - The height of the triangle.
 * @returns {string} The triangle string.
 */
function triangle(ch, height) {
  let result = '';

  for (let i = 1; i <= height; i++) {
    result += ch.repeat(i);
    if (i !== height) {
      result += '\n'; // Avoid adding newline after the last line
    }
  }

  return result;
}
