/**
 * uninvited.mjs
 *
 * This script creates an HTTP server to manage guest lists,
 * specifically handling HTTP POST requests to add or update guest entries.
 *
 * It listens on a specified port (default: 5000) and processes POST requests
 * where the URL path represents the guest's name (e.g., '/Ronaldinho').
 * The request body is expected to be JSON data for the guest.
 *
 * Expected behaviors:
 * - Listens on port 5000 (default).
 * - Prints a message to the console when it starts, specifying the listening port.
 * - HTTP responses are always JSON with 'Content-Type: application/json'.
 * - Uses status codes:
 * - 201 Created: For successful creation or update of a guest file.
 * - 500 Internal Server Error: For any server-side failures (e.g., file write errors,
 * invalid JSON in request body).
 * - For each HTTP POST request:
 * - Reads the guest name from the URL path.
 * - Reads and parses the JSON content from the request body.
 * - Creates or overwrites a JSON file named 'GuestName.json' (e.g., 'Ronaldinho.json')
 * in the designated guests directory.
 * - The response body will contain the JSON content that was saved.
 * - Error Handling:
 * - If the server fails for any reason (e.g., cannot write file, invalid request body JSON),
 * the response will be a 500 status with `{ "error": "server failed" }`.
 *
 * Guest JSON files are expected to be stored in a 'guests' subdirectory relative
 * to the process's current working directory, OR in a directory specified by a
 * command-line argument.
 */

// Import necessary Node.js modules.
import http from 'http'; // For creating the HTTP server.
import {
  writeFile
} from 'fs/promises'; // For asynchronous file writing.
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
// current working directory (process.cwd()).
const GUESTS_DIR = process.argv[2] ? process.argv[2] : path.join(process.cwd(), 'guests');

/**
 * Creates the HTTP server and defines its request handling logic.
 */
const server = http.createServer(async (req, res) => {
  // Set the Content-Type header for all responses to JSON.
  res.setHeader('Content-Type', 'application/json');

  // Only handle POST requests.
  if (req.method !== 'POST') {
    res.writeHead(405); // 405 Method Not Allowed
    res.end(JSON.stringify({
      error: 'Method Not Allowed'
    }));
    return;
  }

  // Parse the URL to get the guest name.
  const guestName = req.url ? req.url.substring(1) : ''; // Remove leading '/'

  // If no guest name is provided in the URL (e.g., request to '/'),
  // treat it as a server failure due to malformed request.
  if (!guestName) {
    res.writeHead(400); // 400 Bad Request
    res.end(JSON.stringify({
      error: 'Guest name missing in URL'
    }));
    return;
  }

  let requestBody = '';
  req.on('data', chunk => {
    requestBody += chunk.toString(); // Accumulate data chunks.
  });

  req.on('end', async () => {
    let guestData;
    try {
      // Attempt to parse the request body as JSON.
      guestData = JSON.parse(requestBody);
    } catch (parseError) {
      // If the request body is not valid JSON, send a 500 Internal Server Error.
      console.error(`Error parsing request body JSON for ${guestName}:`, parseError.message);
      res.writeHead(500); // 500 Internal Server Error
      res.end(JSON.stringify({
        error: 'server failed'
      }));
      return;
    }

    // Construct the full path to the guest's JSON file.
    const guestFilePath = path.join(GUESTS_DIR, `${guestName}.json`);

    try {
      // Write the guest data to the file.
      // `writeFile` by default overwrites the file if it already exists.
      await writeFile(guestFilePath, JSON.stringify(guestData, null, 2), 'utf8');

      // If successful, send a 201 Created status and the saved guest data as JSON.
      res.writeHead(201); // 201 Created
      res.end(JSON.stringify(guestData));

    } catch (error) {
      // For any errors during file writing, send a 500 Internal Server Error.
      console.error(`Error writing guest file ${guestName}.json:`, error);
      res.writeHead(500); // 500 Internal Server Error
      res.end(JSON.stringify({
        error: 'server failed'
      }));
    }
  });

  // Handle potential request errors (e.g., network issues).
  req.on('error', (error) => {
    console.error('Request error:', error);
    if (!res.headersSent) {
      res.writeHead(500);
      res.end(JSON.stringify({
        error: 'server failed'
      }));
    }
  });
});

// Start the server and listen on the specified port.
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`Guest files will be managed in: ${GUESTS_DIR}`);
  console.log(`Example: curl -X POST http://localhost:${PORT}/Ronaldinho -H "Content-Type: application/json" -d '{"answer": "yes", "drink": "guarana"}'`);
});
