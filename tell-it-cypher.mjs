/**
 * tell-it-cypher.mjs
 *
 * This script provides functionality to encode or decode file content
 * using Base64.
 *
 * It takes command-line arguments:
 * 1. <input_file_path>: The path to the file whose content needs to be processed.
 * 2. <action>: 'encode' to convert file content to Base64, or 'decode' to
 * convert Base64 content back to its original form.
 * 3. [output_file_name]: (Optional) The name for the output file. If not
 * provided, it defaults to 'cypher.txt' for 'encode' and 'clear.txt' for 'decode'.
 * The extension must be included if provided.
 *
 * The processed content is saved to the specified output file.
 */

// Import the 'fs/promises' module for asynchronous file system operations.
import {
  readFile,
  writeFile
} from 'fs/promises';
// Import 'path' module for working with file and directory paths.
import path from 'path';

/**
 * Main asynchronous function to handle the script execution.
 */
async function main() {
  // Get the command-line arguments.
  // process.argv[0] is 'node'
  // process.argv[1] is the script file name (e.g., 'tell-it-cypher.mjs')
  // process.argv[2] is the input file path.
  // process.argv[3] is the action ('encode' or 'decode').
  // process.argv[4] is the optional output file name.
  const args = process.argv;

  // Validate the number of arguments.
  if (args.length < 4) {
    console.error("Usage: node tell-it-cypher.mjs <input_file_path> <action> [output_file_name]");
    console.error("  <action> must be 'encode' or 'decode'.");
    console.error("Example (encode): node tell-it-cypher.mjs my_secret.txt encode cypher_output.txt");
    console.error("Example (decode): node tell-it-cypher.mjs cypher.txt decode");
    process.exit(1); // Exit with an error code.
  }

  const inputFilePath = args[2];
  const action = args[3].toLowerCase(); // Convert action to lowercase for case-insensitivity.
  let outputFileName = args[4]; // Optional third argument for output file name.

  // Validate the action argument.
  if (action !== 'encode' && action !== 'decode') {
    console.error(`Error: Invalid action "${action}". Action must be 'encode' or 'decode'.`);
    process.exit(1);
  }

  // Determine the default output file name if not provided.
  if (!outputFileName) {
    outputFileName = action === 'encode' ? 'cypher.txt' : 'clear.txt';
  }

  try {
    // Read the content of the input file.
    // For encoding, read as utf8. For decoding, read as base64 (though Buffer handles this).
    const fileContent = await readFile(inputFilePath, 'utf8');

    let processedContent;
    let operationDescription;

    if (action === 'encode') {
      // Encode the content to Base64.
      processedContent = Buffer.from(fileContent, 'utf8').toString('base64');
      operationDescription = 'encoded to Base64';
    } else { // action === 'decode'
      // Decode the content from Base64.
      // It's crucial that the input file actually contains valid Base64 for this to work.
      processedContent = Buffer.from(fileContent, 'base64').toString('utf8');
      operationDescription = 'decoded from Base64';
    }

    // Write the processed content to the output file.
    await writeFile(outputFileName, processedContent, 'utf8');

    console.log(`Successfully ${operationDescription} content from "${inputFilePath}"`);
    console.log(`Result saved to "${outputFileName}"`);

  } catch (error) {
    // Catch and log any errors that occur during file operations or processing.
    if (error.code === 'ENOENT') {
      console.error(`Error: Input file not found at "${inputFilePath}"`);
    } else if (error instanceof TypeError && error.message.includes('Invalid base64 string')) {
      console.error(`Error: Failed to decode. The file "${inputFilePath}" does not contain valid Base64 content.`);
    } else {
      console.error(`An unexpected error occurred during ${action} operation:`, error);
    }
    process.exit(1); // Exit with an error code.
  }
}

// Call the main function to start the script execution.
main();
