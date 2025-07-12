// --- New Function: vowelDots ---

/**
 * Inserts a '.' after every vowel in a given string.
 * Vowels are considered a, e, i, o, u (case-insensitive).
 *
 * @param {string} str The input string.
 * @returns {string} A new string with dots after vowels.
 */
const vowels = /[aeiou]/gi;

const vowelDots = (str) => {
    // Replace each matched vowel with the vowel itself followed by a dot.
    return str.replace(vowels, (vowel) => vowel + '.');
};