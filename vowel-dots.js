// --- New Function: vowelDots ---

/**
 * Inserts a '.' after every vowel in a given string.
 * Vowels are considered a, e, i, o, u (case-insensitive).
 *
 * @param {string} str The input string.
 * @returns {string} A new string with dots after vowels.
 */
const vowelDots = (str) => {
    // Define the regex for vowels.
    // [aeiou]: Matches any single vowel (a, e, i, o, u).
    // g: Global flag, ensures all occurrences are replaced.
    // i: Case-insensitive flag, matches both lowercase and uppercase vowels.
    const vowels = /[aeiou]/gi;
    // Replace each matched vowel with the vowel itself followed by a dot.
    return str.replace(vowels, (vowel) => vowel + '.');
};