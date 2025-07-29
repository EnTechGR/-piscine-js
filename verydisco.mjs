/**
 * verydisco.mjs
 *
 * This script takes the first command-line argument,
 * transforms each word in it to be "very disco", and
 * then prints the result to the console.
 *
 * A word is made "very disco" by:
 * 1. Cutting it into two halves (first half rounded up in length).
 * 2. Re-composing the word by concatenating the second chunk
 * followed by the first chunk.
 *
 * Example:
 * 'discovery' becomes 'verydisco'
 * 'Node is awesome' becomes 'deNo si omeawes'
 */

/**
 * Transforms a single word into its "very disco" version.
 *
 * @param {string} word The word to transform.
 * @returns {string} The transformed "very disco" word.
 */
function makeWordVeryDisco(word) {
  // If the word is empty, return it as is.
  if (word.length === 0) {
    return "";
  }

  // Calculate the length of the first chunk, rounded up.
  // Math.ceil(word.length / 2) ensures that for odd lengths,
  // the first chunk is one character longer.
  const firstChunkLength = Math.ceil(word.length / 2);

  // Extract the first chunk of the word.
  const firstChunk = word.substring(0, firstChunkLength);

  // Extract the second chunk of the word (the rest of the word).
  const secondChunk = word.substring(firstChunkLength);

  // Re-compose the word by concatenating the second chunk then the first chunk.
  return secondChunk + firstChunk;
}

// Get the command-line arguments.
// process.argv[0] is 'node'
// process.argv[1] is the script file name (e.g., 'verydisco.mjs')
// process.argv[2] is the first actual argument provided by the user.
const args = process.argv;

// Check if an argument was provided.
if (args.length < 3) {
  console.log("Usage: node verydisco.mjs <your_string>");
  console.log("Example: node verydisco.mjs 'Node is awesome'");
} else {
  // Get the input string from the command line.
  const inputString = args[2];

  // Split the input string into words.
  // The regular expression /\s+/ splits by one or more whitespace characters,
  // and .filter(Boolean) removes any empty strings that might result from
  // multiple spaces (e.g., "word1   word2").
  const words = inputString.split(/\s+/).filter(Boolean);

  // Transform each word using the makeWordVeryDisco function.
  const discoWords = words.map(makeWordVeryDisco);

  // Join the transformed words back into a sentence with spaces.
  const result = discoWords.join(" ");

  // Display the final result in the console.
  console.log(result);
}
