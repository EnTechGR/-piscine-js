/**
 * basic-auth-server.mjs
 *
 * This script creates an HTTP server that manages guest lists,
 * specifically handling authenticated HTTP POST requests to add or update guest entries.
 * It implements Basic Access Authentication for POST requests.
 *
 * It listens on a specified port (default: 5000) and processes POST requests
 * where the URL path represents the guest's name (e.g., '/Ronaldinho').
 * The request body is expected to be JSON data for the guest.
 *
 * Authorized users for modification are: Caleb_Squires, Tyrique_Dalton, Rahima_Young.
 * The shared secret password is: abracadabra.
 *
 * Expected behaviors:
 * - Listens on port 5000 (default).
 * - Prints a message to the console when it starts, specifying the listening port.
 * - HTTP responses are always JSON with 'Content-Type: application/json'.
 * - Uses status codes:
 * - 200 OK: For successful creation or update of a guest file (as per test expectation).
 * (Note: 201 Created is typically for new resources, but 200 is expected by tests).
 * - 401 Unauthorized: For unauthenticated or invalid authentication attempts on POST requests.
 * - 405 Method Not Allowed: For non-POST requests.
 * - 400 Bad Request: If guest name is missing in URL.
 * - 500 Internal Server Error: For any server-side failures (e.g., file write errors,
 * invalid JSON in request body).
 * - For each HTTP POST request:
 * - Authenticates the request using the Authorization header.
 * - If authorized:
 * - Reads the guest name from the URL path.
 * - Reads and parses the JSON content from the request body.
 * - Creates or overwrites a JSON file named 'GuestName.json' (e.g., 'Ronaldinho.json')
 * in the designated guests directory.
 * - The response body will contain the JSON content that was saved.
 * - Error Handling:
 * - If authentication fails, returns 401 with `{ "error": "Unauthorized" }`.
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

// Authorized users and their shared password.
const AUTHORIZED_USERS = {
  'Caleb_Squires': 'abracadabra',
  'Tyrique_Dalton': 'abracadabra',
  'Rahima_Young': 'abracadabra',
};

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
 * Authenticates a Basic Access Authentication header.
 * @param {string} authHeader The value of the Authorization header (e.g., "Basic YWxpY2U6cGFzc3dvcmQ=").
 * @returns {{username: string, password: string}|null} Decoded credentials if valid, otherwise null.
 */
function authenticateBasicAuth(authHeader) {
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return null;
  }

  const encoded = authHeader.substring(6); // Remove "Basic "
  let decoded;
  try {
    decoded = Buffer.from(encoded, 'base64').toString('utf8');
  } catch (e) {
    console.error("Failed to decode Base64 authorization header:", e.message);
    return null;
  }

  const [username, password] = decoded.split(':');

  if (username && password && AUTHORIZED_USERS[username] === password) {
    return {
      username,
      password
    };
  }

  return null;
}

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

  // --- Authentication for POST requests ---
  const authHeader = req.headers.authorization;
  const credentials = authenticateBasicAuth(authHeader);

  if (!credentials) {
    res.writeHead(401, {
      'WWW-Authenticate': 'Basic realm="Guest List Access"'
    }); // 401 Unauthorized
    res.end(JSON.stringify({
      error: 'Unauthorized'
    }));
    return;
  }
  // --- End Authentication ---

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
    // Construct the full path to the guest's JSON file.
    const guestFilePath = path.join(GUESTS_DIR, `${guestName}.json`);

    let responseBody;
    let statusCode = 200; // Expected by tests for success

    try {
      // Attempt to parse the request body as JSON.
      // If it's not valid JSON, this will throw an error, leading to a 500.
      const parsedRequestBody = JSON.parse(requestBody);

      // Write the parsed JSON content to the file, formatted for readability.
      await writeFile(guestFilePath, JSON.stringify(parsedRequestBody, null, 2), 'utf8');

      // The response body is the parsed JSON content.
      responseBody = parsedRequestBody;

    } catch (error) {
      // Handle errors during JSON parsing of request body or file writing.
      console.error(`Error processing guest file ${guestName}.json:`, error.message);
      statusCode = 500;
      responseBody = {
        error: 'server failed'
      };
    }

    // Send the response.
    res.writeHead(statusCode);
    res.end(JSON.stringify(responseBody));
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
  console.log(`Example (Authorized): curl -i -u Rahima_Young:abracadabra -X POST http://localhost:${PORT}/Ricky_Banni -H "Content-Type: application/json" -d '{"answer": "yes", "drink": "juice"}'`);
  console.log(`Example (Unauthorized): curl -i -X POST http://localhost:${PORT}/Ricky_Banni -H "Content-Type: application/json" -d '{"answer": "yes", "drink": "juice"}'`);
});
