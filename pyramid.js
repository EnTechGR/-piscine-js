/**
 * Generates a string representation of a centered pyramid of given height and character.
 *
 * @param {string} ch - The character to build the pyramid with.
 * @param {number} height - The height (number of rows) of the pyramid.
 * @returns {string} The pyramid string.
 */
function pyramid(ch, height) {
  let result = '';
  const maxWidth = ch.length * (2 * height - 1);

  for (let i = 1; i <= height; i++) {
    const chars = ch.repeat(2 * i - 1);
    const totalCharsWidth = chars.length;
    const totalPadding = maxWidth - totalCharsWidth;
    const leftPadding = ' '.repeat(totalPadding / 2);
    result += leftPadding + chars;
    if (i !== height) {
      result += '\n';
    }
  }

  return result;
}

