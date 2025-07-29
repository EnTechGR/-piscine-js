/**
 * tell-me-who.mjs
 *
 * This script takes a directory path as a command-line argument.
 * It reads all files within that directory, assuming each file
 * represents a guest with a filename format of "Firstname_Lastname.json".
 *
 * The script then extracts the first and last names, sorts them
 * alphabetically by last name (then first name), and prints
 * the guest list to the console, formatted as "Number. Lastname Firstname".
 *
 * Error messages are printed to stderr, and only the guest list (or nothing
 * if no guests are found) is printed to stdout.
 */

// Import the 'fs/promises' module for asynchronous file system operations.
import {
  readdir
} from 'fs/promises';
// Import 'path' module for working with file and directory paths.
import path from 'path';

/**
 * Main asynchronous function to handle the script execution.
 */
async function main() {
  // Get the command-line arguments.
  // process.argv[0] is 'node'
  // process.argv[1] is the script file name (e.g., 'tell-me-who.mjs')
  // process.argv[2] is the directory path provided by the user.
  const args = process.argv;

  // Check if a directory path argument was provided.
  if (args.length < 3) {
    console.error("Usage: node tell-me-who.mjs <directory_path>");
    console.error("Example: node tell-me-who.mjs ./party_guests");
    process.exit(1); // Exit with an error code.
  }

  // Get the directory path from the command-line arguments.
  const directoryPath = args[2];

  try {
    // Read the contents of the specified directory.
    // `readdir` returns an array of strings, where each string is the name
    // of an entry (file or subdirectory) within the directory.
    const entries = await readdir(directoryPath);

    // Filter out only JSON files and extract guest names.
    const guestNames = [];
    for (const entry of entries) {
      // Check if the entry is a JSON file.
      if (entry.endsWith('.json')) {
        // Remove the '.json' extension to get "Firstname_Lastname".
        const fileNameWithoutExt = entry.slice(0, -5); // -5 to remove ".json"

        // Split the string by '_' to separate Firstname and Lastname.
        const parts = fileNameWithoutExt.split('_');

        // Ensure the filename adheres to the "Firstname_Lastname" format.
        if (parts.length === 2) {
          const [firstName, lastName] = parts;
          guestNames.push({
            firstName,
            lastName
          });
        } else {
          // Log warnings to stderr, not stdout, to keep stdout clean for the list.
          console.warn(`Warning: Skipping malformed guest file: "${entry}". Expected format: Firstname_Lastname.json`);
        }
      }
    }

    // Sort the guest names:
    // 1. By Lastname in ascending alphabetic order.
    // 2. If last names are the same, then by Firstname in ascending alphabetic order.
    guestNames.sort((a, b) => {
      const lastNameCompare = a.lastName.localeCompare(b.lastName);
      if (lastNameCompare !== 0) {
        return lastNameCompare;
      }
      return a.firstName.localeCompare(b.firstName);
    });

    // Print the formatted guest list to stdout.
    // Removed "Guest List:" header to match test expectations.
    if (guestNames.length === 0) {
      // If no guests, print nothing to stdout as per common test expectations
      // for empty lists, or an empty string if a line break is needed.
      // For this test, an empty output is implicitly expected if no guests.
    } else {
      guestNames.forEach((guest, index) => {
        // Format as "Number. Lastname Firstname"
        console.log(`${index + 1}. ${guest.lastName} ${guest.firstName}`);
      });
    }

  } catch (error) {
    // Catch and log any errors that occur during directory reading to stderr.
    if (error.code === 'ENOENT') {
      console.error(`Error: Directory not found at "${directoryPath}"`);
    } else if (error.code === 'ENOTDIR') {
      console.error(`Error: "${directoryPath}" is not a directory.`);
    } else {
      console.error(`An unexpected error occurred while reading directory "${directoryPath}":`, error);
    }
    process.exit(1); // Exit with an error code.
  }
}

// Call the main function to start the script execution.
main();
