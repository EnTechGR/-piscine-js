/**
 * tell-me-vip.mjs
 *
 * This script takes a directory path as a command-line argument.
 * It reads all JSON files within that directory, assuming each file
 * represents a guest's invitation response with a filename format
 * of "Firstname_Lastname.json" and a JSON content containing an
 * 'answer' field (e.g., { "answer": "YES" }).
 *
 * The script filters for guests who answered 'YES', extracts their
 * names, sorts them alphabetically, and then saves the formatted
 * list to a file named 'vip.txt'.
 *
 * The output in 'vip.txt' will be formatted as "Number. Lastname Firstname",
 * with one guest per line, in ascending alphabetic order. If no VIP
 * guests are found, the 'vip.txt' file will be empty.
 */

// Import the 'fs/promises' module for asynchronous file system operations.
import {
  readdir,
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
  // process.argv[1] is the script file name (e.g., 'tell-me-vip.mjs')
  // process.argv[2] is the directory path provided by the user.
  const args = process.argv;

  // Define the output file name for VIP guests.
  const outputFileName = 'vip.txt';

  // Check if a directory path argument was provided.
  if (args.length < 3) {
    console.error("Usage: node tell-me-vip.mjs <directory_path>");
    console.error("Example: node tell-me-vip.mjs ./party_responses");
    process.exit(1); // Exit with an error code.
  }

  // Get the directory path from the command-line arguments.
  const directoryPath = args[2];

  try {
    // Read the contents of the specified directory.
    const entries = await readdir(directoryPath);

    const vipGuests = [];

    // Process each entry in the directory.
    for (const entry of entries) {
      // Check if the entry is a JSON file.
      if (entry.endsWith('.json')) {
        const filePath = path.join(directoryPath, entry);
        let fileContent;
        try {
          fileContent = await readFile(filePath, 'utf8');
        } catch (readError) {
          console.warn(`Warning: Could not read file "${entry}": ${readError.message}`);
          continue; // Skip to the next entry if file cannot be read.
        }

        let guestData;
        try {
          guestData = JSON.parse(fileContent);
        } catch (parseError) {
          console.warn(`Warning: Could not parse JSON from file "${entry}": ${parseError.message}`);
          continue; // Skip to the next entry if JSON is malformed.
        }

        // Check if the guest answered 'YES'.
        // We convert to uppercase to handle case insensitivity (e.g., "yes", "Yes").
        if (guestData.answer && typeof guestData.answer === 'string' && guestData.answer.toUpperCase() === 'YES') {
          // Extract first and last names from the filename.
          const fileNameWithoutExt = entry.slice(0, -5); // Remove ".json"
          const parts = fileNameWithoutExt.split('_');

          if (parts.length === 2) {
            const [firstName, lastName] = parts;
            vipGuests.push({
              firstName,
              lastName
            });
          } else {
            console.warn(`Warning: Skipping malformed guest filename: "${entry}". Expected format: Firstname_Lastname.json`);
          }
        }
      }
    }

    // Sort the VIP guest names:
    // 1. By Lastname in ascending alphabetic order.
    // 2. If last names are the same, then by Firstname in ascending alphabetic order.
    vipGuests.sort((a, b) => {
      const lastNameCompare = a.lastName.localeCompare(b.lastName);
      if (lastNameCompare !== 0) {
        return lastNameCompare;
      }
      return a.firstName.localeCompare(b.firstName);
    });

    // Prepare the formatted list for writing to the file.
    let vipListContent = "";
    if (vipGuests.length > 0) {
      vipGuests.forEach((guest, index) => {
        vipListContent += `${index + 1}. ${guest.lastName} ${guest.firstName}\n`;
      });
    }
    // If vipGuests.length is 0, vipListContent remains an empty string,
    // which correctly matches the test's expectation of an empty file.

    // Write the formatted VIP list to the output file.
    // .trim() is removed here, as an empty vipListContent should result in an empty file.
    await writeFile(outputFileName, vipListContent, 'utf8');
    console.log(`Successfully saved the VIP guest list to "${outputFileName}"`);

  } catch (error) {
    // Catch and log any errors that occur during directory reading or file writing.
    if (error.code === 'ENOENT') {
      console.error(`Error: Directory not found at "${directoryPath}"`);
    } else if (error.code === 'ENOTDIR') {
      console.error(`Error: "${directoryPath}" is not a directory.`);
    } else {
      console.error(`An unexpected error occurred:`, error);
    }
    process.exit(1); // Exit with an error code.
  }
}

// Call the main function to start the script execution.
main();
