/**
 * Checks if two regular expressions match a string the same number of times.
 *
 * @param {string} str The input string to search within.
 * @param {RegExp} reg1 The first regular expression.
 * @param {RegExp} reg2 The second regular expression.
 * @returns {boolean} True if both regular expressions match the string the same number of times, false otherwise.
 */
function sameAmount(str, reg1, reg2) {
    // Helper function to count matches for a given regex in a string
    const countMatches = (text, regex) => {
        // Use the global flag to find all occurrences
        // If the regex doesn't have the global flag, create a new one with it
        const effectiveRegex = new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : regex.flags + 'g');

        const matches = text.match(effectiveRegex);
        // If no matches are found, text.match() returns null, so we return 0.
        // Otherwise, return the length of the array of matches.
        return matches ? matches.length : 0;
    };

    // Count matches for the first regex
    const count1 = countMatches(str, reg1);
    // Count matches for the second regex
    const count2 = countMatches(str, reg2);

    // Return true if the counts are equal, false otherwise
    return count1 === count2;
}
