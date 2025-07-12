// --- New Function: letterSpaceNumber ---

/**
 * Finds instances of a letter, followed by a space, followed by a single-digit number,
 * only if that number is not followed by any letter.
 *
 * @param {string} str The input string to search within.
 * @returns {string[]} An array containing all matching substrings.
 */
const letterSpaceNumber = (str) => {
    // Regex explanation:
    // [a-zA-Z]: Matches any single uppercase or lowercase letter.
    //  : Matches a literal space.
    // \d: Matches any single digit (0-9).
    // (?![a-zA-Z]): Negative lookahead assertion. Ensures that the digit is NOT
    //               immediately followed by another letter (uppercase or lowercase).
    // g: Global flag, ensures all matches are found, not just the first one.
    const regex = /[a-zA-Z] \d(?![a-zA-Z])/g;
    const matches = str.match(regex);
    // If no matches are found, str.match() returns null, so we return an empty array instead.
    return matches || [];
};