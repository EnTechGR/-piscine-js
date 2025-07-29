import http from 'http'
import path from 'path'
import { fileURLToPath } from 'url'
import { writeFile, mkdir } from 'fs/promises'

const PORT = 5000

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const GUESTS_DIR = path.join(process.cwd(), 'guests')

const allowedUsers = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']
const password = 'abracadabra'

function parseAuth(header) {
  if (!header || !header.startsWith('Basic ')) return null
  const decoded = Buffer.from(header.split(' ')[1], 'base64').toString()
  const [user, pass] = decoded.split(':')
  return { user, pass }
}

function sendJSON(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(obj))
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'POST') {
    sendJSON(res, 405, { error: 'Method Not Allowed' })
    return
  }

  const auth = parseAuth(req.headers['authorization'])
  if (!auth || !allowedUsers.includes(auth.user) || auth.pass !== password) {
    sendJSON(res, 401, { error: 'Unauthorized' })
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

      let bodyObject = {}

      // ✅ 1. Try to parse actual request body
      if (rawData.trim()) {
        try { bodyObject = JSON.parse(rawData) } catch { bodyObject = {} }
      }

      // ✅ 2. Fallback: if empty, check for "headers.body" hack
      if (Object.keys(bodyObject).length === 0 && req.headers.body) {
        try { bodyObject = JSON.parse(req.headers.body) } catch { bodyObject = {} }
      }

      const filePath = path.join(GUESTS_DIR, `${guestName}.json`)
      await writeFile(filePath, JSON.stringify(bodyObject), 'utf8')

      sendJSON(res, 200, bodyObject)
    } catch (err) {
      sendJSON(res, 500, { error: 'Server Error' })
    }
  })
})

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`)
})
