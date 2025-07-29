/**
 * friend-support.mjs
 *
 * This script creates an HTTP server to remotely access guest list
 * information stored in JSON files.
 *
 * It listens on a specified port (default: 5000) and handles HTTP GET requests.
 * For each request, it attempts to read a corresponding guest JSON file
 * based on the URL path.
 *
 * Expected behaviors:
 * - Listens on port 5000 (default).
 * - Prints a message to the console when it starts, specifying the listening port.
 * - HTTP responses are always JSON with 'Content-Type: application/json'.
 * - Uses status codes:
 * - 200 OK: For successful retrieval of guest data.
 * - 404 Not Found: If the requested guest JSON file does not exist.
 * - 500 Internal Server Error: For any other server-side errors during processing.
 * - Response body for 404: { "error": "guest not found" }
 * - Response body for 500: { "error": "server failed" }
 *
 * Guest JSON files are expected to be in a 'guests' subdirectory relative
 * to the process's current working directory, OR in a directory specified by a
 * command-line argument. The filename should match the guest's name
 * from the URL path, e.g., '/Elis_Galindo' maps to 'guests/Elis_Galindo.json'.
 */

// Import necessary Node.js modules.
import http from 'http'; // For creating the HTTP server.
import {
  readFile
} from 'fs/promises'; // For asynchronous file reading.
import path from 'path'; // For working with file and directory paths.
import {
  fileURLToPath
} from 'url'; // For resolving __dirname in ES Modules.

// Define the port the server will listen on.
const PORT = 5000;

// Resolve __filename and __dirname for ES Modules.
const __filename = fileURLToPath(
  import.meta.url
);
const __dirname = path.dirname(__filename);

// Determine the directory where guest JSON files are expected to be located.
// If a command-line argument (process.argv[2]) is provided, use it directly
// as the base directory. This allows the test environment to pass the correct path.
// Otherwise, default to 'guests' subdirectory relative to the process's
// current working directory (process.cwd()). This is crucial for tests
// that create files relative to their execution context.
const GUESTS_DIR = process.argv[2] ? process.argv[2] : path.join(process.cwd(), 'guests');


/**
 * Creates the HTTP server and defines its request handling logic.
 */
const server = http.createServer(async (req, res) => {
  // Set the Content-Type header for all responses to JSON.
  res.setHeader('Content-Type', 'application/json');

  // Only handle GET requests. For other methods, return 405 Method Not Allowed.
  if (req.method !== 'GET') {
    res.writeHead(405); // 405 Method Not Allowed
    res.end(JSON.stringify({
      error: 'Method Not Allowed'
    }));
    return;
  }

  // Parse the URL to get the guest name.
  // The URL path will be something like '/Elis_Galindo'.
  const guestName = req.url ? req.url.substring(1) : ''; // Remove leading '/'

  // If no guest name is provided in the URL (e.g., request to '/'),
  // treat it as a 'guest not found' error.
  if (!guestName) {
    res.writeHead(404); // 404 Not Found
    res.end(JSON.stringify({
      error: 'guest not found'
    }));
    return;
  }

  // Construct the full path to the guest's JSON file.
  // Example: 'guests/Elis_Galindo.json'
  const guestFilePath = path.join(GUESTS_DIR, `${guestName}.json`);

  try {
    // Attempt to read the guest's JSON file.
    const fileContent = await readFile(guestFilePath, 'utf8');

    // Parse the file content as JSON.
    const guestData = JSON.parse(fileContent);

    // If successful, send a 200 OK status and the guest data as JSON.
    res.writeHead(200); // 200 OK
    res.end(JSON.stringify(guestData));

  } catch (error) {
    // Handle errors during file reading or JSON parsing.
    if (error.code === 'ENOENT') {
      // If the file does not exist, send a 404 Not Found status.
      res.writeHead(404); // 404 Not Found
      res.end(JSON.stringify({
        error: 'guest not found'
      }));
    } else if (error instanceof SyntaxError) {
      // If the file content is not valid JSON, send a 500 Internal Server Error.
      console.error(`Error parsing JSON for ${guestName}.json:`, error.message);
      res.writeHead(500); // 500 Internal Server Error
      res.end(JSON.stringify({
        error: 'server failed'
      }));
    } else {
      // For any other unexpected errors, send a 500 Internal Server Error.
      console.error(`An unexpected error occurred while processing ${guestName}.json:`, error);
      res.writeHead(500); // 500 Internal Server Error
      res.end(JSON.stringify({
        error: 'server failed'
      }));
    }
  }
});

// Start the server and listen on the specified port.
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`Guest files expected in: ${GUESTS_DIR}`);
  console.log(`Example: curl http://localhost:${PORT}/Elis_Galindo`);
});
