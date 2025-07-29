/**
 * tell-me-how-many.mjs
 *
 * This script counts the number of entries (files and subdirectories)
 * within a specified directory.
 *
 * It takes a directory path (relative or absolute) as its first
 * command-line argument. If no argument is provided, it defaults
 * to the current working directory.
 *
 * The script then prints only the total count of entries to the console (stdout).
 * Error messages are printed to stderr.
 */

// Import the 'fs/promises' module for asynchronous file system operations.
// Specifically, we need `readdir` to list directory contents.
import {
  readdir
} from 'fs/promises';

// Import 'path' module to resolve relative paths to absolute paths
// and to get the current working directory.
import path from 'path';

/**
 * Main asynchronous function to handle the script execution.
 * This allows us to use await for directory reading.
 */
async function main() {
  // Get the command-line arguments.
  // process.argv[0] is 'node'
  // process.argv[1] is the script file name (e.g., 'tell-me-how-many.mjs')
  // process.argv[2] is the first actual argument provided by the user (the directory path).
  const args = process.argv;

  let directoryPath;

  // Determine the directory path.
  if (args.length < 3) {
    // If no argument is provided, use the current working directory.
    directoryPath = process.cwd();
  } else {
    // Use the provided argument as the directory path.
    directoryPath = args[2];
  }

  try {
    // Read the contents of the specified directory.
    // `readdir` returns an array of strings, where each string is the name
    // of an entry (file or subdirectory) within the directory.
    const entries = await readdir(directoryPath);

    // Get the number of entries.
    const numberOfEntries = entries.length;

    // Print only the number of entries to stdout.
    console.log(numberOfEntries);

  } catch (error) {
    // Catch and log any errors that occur during directory reading to stderr.
    if (error.code === 'ENOENT') {
      console.error(`Error: Directory not found at "${directoryPath}"`);
    } else if (error.code === 'ENOTDIR') {
      console.error(`Error: "${directoryPath}" is not a directory.`);
    } else {
      console.error(`An unexpected error occurred while reading directory "${directoryPath}":`, error);
    }
    // It's good practice to exit with a non-zero code on error,
    // though the test might not check this.
    process.exit(1);
  }
}

// Call the main function to start the script execution.
main();
