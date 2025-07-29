import { createServer } from 'node:http';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const PORT = 5000;
const GUESTS_DIR = 'guests';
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
        const guestName = req.url.slice(1); // Remove leading '/'
        const filePath = join(process.cwd(), GUESTS_DIR, `${guestName}.json`);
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
});