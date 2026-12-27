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

// Serve i file statici. I file mancanti che sembrano asset (hanno
// un'estensione) restituiscono un vero 404, così immagini e risorse rotte
// sono rilevabili. I percorsi senza estensione (rotte del SPA) ricadono
// su index.html per mantenere il fallback lato client.
app.all('*', async (c) => {
  const res = await (c.env as Env).ASSETS.fetch(c.req.raw)
  if (res.status !== 404) return res
  if (/\.[a-z0-9]+$/i.test(c.req.path)) return res
  return (c.env as Env).ASSETS.fetch(new Request(new URL('/', c.req.url)))
})

export default app
