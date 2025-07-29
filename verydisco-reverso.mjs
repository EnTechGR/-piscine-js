/**
 * verydisco-reverso.mjs
 *
 * This script takes a filename as its first command-line argument,
 * reads the content of that file, reverses the "very disco" transformation
 * on each word, and then prints the deciphered result to the console.
 *
 * The "very disco" transformation is reversed by:
 * 1. Determining the original lengths of the two chunks based on the word's total length.
 * 2. Cutting the "disco" word into its original second chunk (S2) and first chunk (S1) parts.
 * 3. Re-composing the word by concatenating the original first chunk (S1)
 * followed by the original second chunk (S2).
 *
 * Example:
 * Reading "verydisco" from a file would print "discovery" to the console.
 * Reading "deNo si omeawes" from a file would print "Node is awesome" to the console.
 */

// Import the 'fs/promises' module for asynchronous file system operations.
import {
  readFile
} from 'fs/promises';

/**
 * Reverses the "very disco" transformation for a single word.
 * This function deciphers a word that has been transformed by `makeWordVeryDisco`.
 *
 * @param {string} discoWord The word that has been "very disco" transformed.
 * @returns {string} The original, deciphered word.
 */
function reverseDiscoWord(discoWord) {
  // If the word is empty, return it as is.
  if (discoWord.length === 0) {
    return "";
  }

  // The length of the "disco" word is the same as the original word.
  const wordLength = discoWord.length;

  // Calculate the length of the original first chunk.
  // This is the same logic as used to create the first chunk in `makeWordVeryDisco`.
  const originalFirstChunkLength = Math.ceil(wordLength / 2);

  // Calculate the length of the original second chunk.
  const originalSecondChunkLength = wordLength - originalFirstChunkLength;

  // In the "disco" word (S2S1), the first part is the original second chunk (S2).
  const originalSecondChunk = discoWord.substring(0, originalSecondChunkLength);

  // The remaining part of the "disco" word is the original first chunk (S1).
  const originalFirstChunk = discoWord.substring(originalSecondChunkLength);

  // Re-compose the original word by concatenating the original first chunk
  // followed by the original second chunk (S1S2).
  return originalFirstChunk + originalSecondChunk;
}

/**
 * Main asynchronous function to handle the script execution.
 * This allows us to use await for file reading.
 */
async function main() {
  // Get the command-line arguments.
  // process.argv[0] is 'node'
  // process.argv[1] is the script file name (e.g., 'verydisco-reverso.mjs')
  // process.argv[2] is the filename provided by the user.
  const args = process.argv;

  // Check if a filename argument was provided.
  if (args.length < 3) {
    console.log("Usage: node verydisco-reverso.mjs <filename>");
    console.log("Example: node verydisco-reverso.mjs verydisco-forever.txt");
    return; // Exit the script if no argument is provided.
  }

  // Get the input filename from the command line.
  const inputFileName = args[2];

  try {
    // Read the content of the specified file.
    // 'utf8' encoding ensures the content is read as a string.
    const fileContent = await readFile(inputFileName, 'utf8');

    // Split the file content into words.
    // The regular expression /\s+/ splits by one or more whitespace characters,
    // and .filter(Boolean) removes any empty strings that might result from
    // multiple spaces (e.g., "word1   word2").
    const discoWords = fileContent.split(/\s+/).filter(Boolean);

    // Decipher each word using the reverseDiscoWord function.
    const originalWords = discoWords.map(reverseDiscoWord);

    // Join the deciphered words back into a sentence with spaces.
    const result = originalWords.join(" ");

    // Print the final deciphered result to the console.
    console.log(result);

  } catch (error) {
    // Catch and log any errors that occur during file reading.
    if (error.code === 'ENOENT') {
      console.error(`Error: File not found at "${inputFileName}"`);
    } else {
      console.error(`Error reading or processing file "${inputFileName}":`, error);
    }
  }
}

// Call the main function to start the script execution.
main();
