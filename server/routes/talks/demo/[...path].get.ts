import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export default defineEventHandler(async (event) => {
  setHeader(event, 'Content-Type', 'text/html; charset=utf-8')

  return readFile(join(process.cwd(), 'public/talks/demo/index.html'), 'utf8')
})
