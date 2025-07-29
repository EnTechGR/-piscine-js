// gatecrashers.mjs
import http from 'http'
import path from 'path'
import { fileURLToPath } from 'url'
import { writeFile, mkdir } from 'fs/promises'

// Port for server
const PORT = 5000

// Resolve directory
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ✅ Always write to ./guests (or tmpPath/guests)
const GUESTS_DIR = path.join(process.cwd(), 'guests')

// Allowed users
const allowedUsers = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']
const password = 'abracadabra'

// Parse Basic Auth
function parseAuth(header) {
  if (!header || !header.startsWith('Basic ')) return null
  const decoded = Buffer.from(header.split(' ')[1], 'base64').toString()
  const [user, pass] = decoded.split(':')
  return { user, pass }
}

// Send JSON response
function sendJSON(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(obj))
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'POST') {
    sendJSON(res, 405, { error: 'Method Not Allowed' })
    return
  }

  // ✅ Authorization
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

  let rawData = ''
  req.on('data', chunk => (rawData += chunk))
  req.on('end', async () => {
    try {
      await mkdir(GUESTS_DIR, { recursive: true })

      // ✅ If body is already JSON (object), keep it
      let bodyObject
      try {
        bodyObject = JSON.parse(rawData)
      } catch {
        bodyObject = {}
      }

      const filePath = path.join(GUESTS_DIR, `${guestName}.json`)
      await writeFile(filePath, JSON.stringify(bodyObject), 'utf8')

      // ✅ Respond with the same body
      sendJSON(res, 200, bodyObject)
    } catch (err) {
      sendJSON(res, 500, { error: 'server failed' })
    }
  })
})

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`)
})
