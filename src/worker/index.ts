import { Hono } from 'hono'

import api from '../server/app'

// Il Worker Cloudflare che sta davanti al sito statico (usato in locale e su
// Freebuff Sites). Le rotte API arrivano da src/server/app.ts; tutto il resto
// passa ai file compilati (modalità SPA).
type Env = {
  ASSETS: Fetcher
}

const app = new Hono()
app.route('/', api)
app.all('*', (c) => (c.env as Env).ASSETS.fetch(c.req.raw))

export default app
