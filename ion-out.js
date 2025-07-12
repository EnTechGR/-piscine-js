/**
 * Extracts words ending with 'tion' from a string and returns them without the 'ion' suffix.
 *
 * @param {string} str The input string.
 * @returns {string[]} An array of words that contained 'ion' following a 't', with the 'ion' part removed.
 * Returns an empty array if no such words are found.
 */
function ionOut(str) {
    // Regular expression to find words ending with 'tion'.
    // \b ensures a word boundary at the start.
    // (\w*t) captures any word characters (letters, numbers, underscore) including the 't'
    // that immediately precedes 'ion'. This ensures 't' is part of the captured group.
    // 'ion' matches the literal sequence 'ion'.
    // \b ensures a word boundary at the end of 'ion'.
    // The 'g' flag ensures that all matches are found, not just the first one.
    const regex = /\b(\w*t)ion\b/g;

    // Array to store the results.
    const results = [];

    let match;
    // Use a loop with regex.exec() to find all matches and capture groups.
    // regex.exec() returns an array containing the matched text and captured groups,
    // or null if no more matches are found.
    while ((match = regex.exec(str)) !== null) {
        // match[1] contains the content of the first capturing group,
        // which is the part of the word before 'ion' (including the 't').
        results.push(match[1]);
    }

    return results;
}