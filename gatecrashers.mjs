// access.mjs
import http from 'http'
import path from 'path'
import { fileURLToPath } from 'url'
import { writeFile, mkdir } from 'fs/promises'

// Port for the server
const PORT = 5000

// Resolve current directory
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ✅ Always use `<base>/guests`
const GUESTS_DIR = process.argv[2]
  ? path.join(process.argv[2], 'guests')
  : path.join(process.cwd(), 'guests')

// Authorized users
const allowedUsers = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']
const password = 'abracadabra'

// Helper to send JSON responses
function sendJSON(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(body))
}

// Parse Basic Auth header
function parseAuth(header) {
  if (!header || !header.startsWith('Basic ')) return null
  const decoded = Buffer.from(header.split(' ')[1], 'base64').toString()
  const [user, pass] = decoded.split(':')
  return { user, pass }
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json')

  if (req.method !== 'POST') {
    sendJSON(res, 405, { error: 'Method Not Allowed' })
    return
  }

  // ✅ Check authorization
  const auth = parseAuth(req.headers['authorization'])
  if (!auth || !allowedUsers.includes(auth.user) || auth.pass !== password) {
    sendJSON(res, 401, { error: 'Authorization Required' })
    return
  }

  const guestName = req.url ? req.url.slice(1) : ''
  if (!guestName) {
    sendJSON(res, 400, { error: 'Guest name missing' })
    return
  }

  let bodyData = ''
  req.on('data', chunk => (bodyData += chunk))
  req.on('end', async () => {
    try {
      await mkdir(GUESTS_DIR, { recursive: true })
      const filePath = path.join(GUESTS_DIR, `${guestName}.json`)

      await writeFile(filePath, bodyData, 'utf8')

      let jsonBody
      try {
        jsonBody = JSON.parse(bodyData)
      } catch {
        jsonBody = { status: 'ok' }
      }

      // ✅ Use 200 for authorized POST as per tests
      sendJSON(res, 200, jsonBody)
    } catch (err) {
      sendJSON(res, 500, { error: 'server failed' })
    }
  })
})

// Start server
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
