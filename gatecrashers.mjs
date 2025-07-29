import http from 'http'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = 5000
const AUTH_USERS = {
  Caleb_Squires: 'abracadabra',
  Tyrique_Dalton: 'abracadabra',
  Rahima_Young: 'abracadabra'
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST') {
    const authHeader = req.headers['authorization']

    // Check Basic Auth
    if (!authHeader || !authHeader.startsWith('Basic ')) {
      res.writeHead(401, { 'Content-Type': 'application/json' })
      res.end('Authorization Required')
      return
    }

    const encoded = authHeader.split(' ')[1]
    const decoded = Buffer.from(encoded, 'base64').toString()
    const [username, password] = decoded.split(':')

    if (!(username in AUTH_USERS) || AUTH_USERS[username] !== password) {
      res.writeHead(401, { 'Content-Type': 'application/json' })
      res.end('Authorization Required')
      return
    }

    // Handle body
    let body = ''
    req.on('data', chunk => {
      body += chunk
    })
    req.on('end', () => {
      try {
        const data = JSON.parse(body)
        const guestName = decodeURIComponent(req.url.slice(1))
        const filePath = path.join(__dirname, 'guests', `${guestName}.json`)

        fs.mkdirSync(path.dirname(filePath), { recursive: true })
        fs.writeFileSync(filePath, JSON.stringify(data))

        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify(data))
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ error: 'Invalid JSON' }))
      }
    })
  } else {
    res.writeHead(405, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Method Not Allowed' }))
  }
})

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
