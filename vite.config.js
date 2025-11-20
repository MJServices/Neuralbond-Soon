import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'email-subscribe-middleware',
      configureServer(server) {
        server.middlewares.use('/api/subscribe', (req, res, next) => {
          if (req.method !== 'POST') return next()
          let data = ''
          req.on('data', (chunk) => { data += chunk })
          req.on('end', () => {
            try {
              const body = JSON.parse(data || '{}')
              const email = String(body.email || '').trim().toLowerCase()
              const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
              if (!valid) {
                res.statusCode = 400
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ ok: false, error: 'invalid_email' }))
                return
              }
              const dir = path.resolve(server.config.root, 'data')
              const file = path.join(dir, 'emails.txt')
              fs.mkdirSync(dir, { recursive: true })
              const line = `${new Date().toISOString()} ${email}\n`
              fs.appendFileSync(file, line, { encoding: 'utf8' })
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: true }))
            } catch {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: false, error: 'server_error' }))
            }
          })
        })
      }
    }
  ],
})
