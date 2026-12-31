import { Hono } from 'hono'

import api from '../server/app'
import { articleHtml, htmlHeaders } from '../server/share'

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
  const page = await (c.env as Env).ASSETS.fetch(new Request(new URL('/', c.req.url)))
  // Pagina di un articolo: scrive titolo e copertina nell'HTML per l'anteprima dei link.
  const slug = c.req.method === 'GET' ? c.req.path.match(/^\/diario\/([^/]+)$/)?.[1] : undefined
  if (!slug || !page.ok) return page
  const html = await page.text()
  const origin = new URL(c.req.url).origin
  const withMeta = await articleHtml(html, decodeURIComponent(slug), origin)
  return new Response(withMeta ?? html, { status: 200, headers: htmlHeaders(page.headers) })
})

export default app
