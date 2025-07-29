// solution.mjs
import { createServer } from 'node:http';
import { writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Resolve __filename and __dirname for ES Modules. (Not strictly needed for GUESTS_DIR, but good practice)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 5000;

// This line is now crucial: process.argv[2] will be the tmpPath from the test runner.
const GUESTS_DIR = process.argv[2] ? process.argv[2] : path.join(process.cwd(), 'guests');

const AUTHORIZED_USERS = {
  Caleb_Squires: 'abracadabra',
  Tyrique_Dalton: 'abracadabra',
  Rahima_Young: 'abracadabra',
};

const server = createServer(async (req, res) => {
  if (req.method === 'POST') {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Basic ')) {
      res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Authorization Required"' });
      res.end('Authorization Required');
      return;
    }

    const encodedCredentials = authHeader.split(' ')[1];
    const decodedCredentials = Buffer.from(encodedCredentials, 'base64').toString('utf8');
    const [username, password] = decodedCredentials.split(':');

    if (
      !AUTHORIZED_USERS[username] ||
      AUTHORIZED_USERS[username] !== password
    ) {
      res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Authorization Required"' });
      res.end('Authorization Required');
      return;
    }

    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const guestName = req.url ? req.url.slice(1) : '';

        if (!guestName) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Guest name missing in URL' }));
          return;
        }

        // Ensure the guests directory exists within the GUESTS_DIR specified by the test
        await mkdir(GUESTS_DIR, { recursive: true });

        const filePath = join(GUESTS_DIR, `${guestName}.json`);
        const jsonData = JSON.parse(body);

        await writeFile(filePath, JSON.stringify(jsonData, null, 2));

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(jsonData));
      } catch (error) {
        console.error('Error processing request:', error);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON or internal server error' }));
      }
    });
  } else {
    res.writeHead(405, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  // This message will now show the correct directory being used by the server
  console.log(`Guest files will be managed in: ${GUESTS_DIR}`);
});