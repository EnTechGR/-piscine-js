/**
 * verydisco-forever.mjs
 *
 * This script takes the first command-line argument,
 * transforms each word in it to be "very disco", and
 * then writes the result to a file named 'verydisco-forever.txt'.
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

// Import the 'fs/promises' module for asynchronous file system operations.
// This allows us to use async/await for file writing, making the code cleaner.
import {
  writeFile
} from 'fs/promises';

/**
 * Transforms a single word into its "very disco" version.
 * This function is identical to the one in verydisco.mjs.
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

/**
 * Main asynchronous function to handle the script execution.
 * This allows us to use await for file writing.
 */
async function main() {
  // Get the command-line arguments.
  // process.argv[0] is 'node'
  // process.argv[1] is the script file name (e.g., 'verydisco-forever.mjs')
  // process.argv[2] is the first actual argument provided by the user.
  const args = process.argv;

  // Define the output file name.
  const outputFileName = 'verydisco-forever.txt';

  // Check if an argument was provided.
  if (args.length < 3) {
    console.log("Usage: node verydisco-forever.mjs <your_string>");
    console.log("Example: node verydisco-forever.mjs 'Node is awesome'");
    console.log(`The result will be written to ${outputFileName}`);
    return; // Exit the script if no argument is provided.
  }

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

  try {
    // Write the transformed result to the specified file.
    // The 'await' keyword ensures that the file writing operation
    // completes before moving on.
    await writeFile(outputFileName, result, 'utf8');
    console.log(`Successfully wrote the "very disco" result to "${outputFileName}"`);
  } catch (error) {
    // Catch and log any errors that occur during file writing.
    console.error(`Error writing to file "${outputFileName}":`, error);
  }
}

// Call the main function to start the script execution.
main();
