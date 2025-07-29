// basic-auth.mjs
import http from 'http'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const PORT = 5000
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ✅ Use argv[2] if provided, else ./guests relative to CWD
const GUESTS_DIR = process.argv[2] ? process.argv[2] : path.join(process.cwd(), 'guests')

// Allowed users
const AUTH_USERS = {
  Caleb_Squires: 'abracadabra',
  Tyrique_Dalton: 'abracadabra',
  Rahima_Young: 'abracadabra'
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json')

  if (req.method !== 'POST') {
    res.writeHead(405)
    res.end(JSON.stringify({ error: 'Method Not Allowed' }))
    return
  }

  const authHeader = req.headers['authorization']
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    res.writeHead(401)
    res.end('Authorization Required')
    return
  }

  const encoded = authHeader.split(' ')[1]
  const decoded = Buffer.from(encoded, 'base64').toString()
  const [username, password] = decoded.split(':')

  if (!(username in AUTH_USERS) || AUTH_USERS[username] !== password) {
    res.writeHead(401)
    res.end('Authorization Required')
    return
  }

  const guestName = req.url ? req.url.slice(1) : ''
  if (!guestName) {
    res.writeHead(400)
    res.end(JSON.stringify({ error: 'Guest name missing' }))
    return
  }

  let body = ''
  req.on('data', chunk => { body += chunk.toString() })
  req.on('end', async () => {
    try {
      const data = JSON.parse(body)
      const filePath = path.join(GUESTS_DIR, `${guestName}.json`)

      await fs.mkdir(GUESTS_DIR, { recursive: true })
      await fs.writeFile(filePath, JSON.stringify(data))

      res.writeHead(200)
      res.end(JSON.stringify(data))
    } catch (err) {
      res.writeHead(400)
      res.end(JSON.stringify({ error: 'Invalid JSON' }))
    }
  })
})

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
