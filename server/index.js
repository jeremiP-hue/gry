import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import express from 'express'
import app from '../api/index.js'

const port = Number(process.env.PORT || 3001)
const host = process.env.HOST || '127.0.0.1'

// Przy „npm start” serwer pokazuje też gotową stronę z katalogu dist.
if (process.argv.includes('--serve-client')) {
  const katalogStrony = resolve(import.meta.dirname, '../dist')
  const plikStartowy = resolve(katalogStrony, 'index.html')
  if (!existsSync(plikStartowy)) {
    throw new Error('Zbuduj frontend poleceniem npm run build.')
  }
  app.use(express.static(katalogStrony))
}

app.listen(port, host, () => {
  console.log(`Serwer działa pod adresem http://${host}:${port}`)
})
