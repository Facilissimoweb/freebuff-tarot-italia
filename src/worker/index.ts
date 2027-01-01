import { Hono } from 'hono'

import api from '../server/app'
import { cachedResponse } from '../server/http'
import { renderRouteHtml } from '../server/pages'

// Il Worker Cloudflare che sta davanti al sito statico (usato in locale e su
// Freebuff Sites). Le rotte API arrivano da src/server/app.ts; le pagine HTML
// vengono scritte dal server con metadati e contenuti, così i robot che non
// eseguono JavaScript (e i bot delle IA) leggono il sito. I file statici
// mancanti (con estensione) restano 404.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono()
app.route('/', api)

app.all('*', async (c) => {
  const env = c.env as Env
  const url = new URL(c.req.url)
  const path = c.req.path
  const isGet = c.req.method === 'GET'
  const looksLikeAsset = /\.[a-z0-9]+$/i.test(path)

  // Pagina statica degli Arcani maggiori (già completa di testi e dati strutturati).
  if (isGet && path === '/arcani-maggiori') {
    let res = await env.ASSETS.fetch(c.req.raw)
    if (res.status === 404) {
      res = await env.ASSETS.fetch(new Request(new URL('/arcani-maggiori.html', c.req.url)))
    }
    if (res.status !== 404) return res
  }

  // Pagine HTML del sito: index.html + metadati, dati strutturati e contenuti
  // della rotta richiesta (/, /letture, /chi-sono, /diario, /diario/:slug…).
  if (isGet && !looksLikeAsset) {
    const shell = await env.ASSETS.fetch(new Request(new URL('/', c.req.url)))
    if (shell.ok) {
      const indexHtml = await shell.text()
      const { html, status } = await renderRouteHtml(indexHtml, path, url.origin)
      return cachedResponse(
        html,
        {
          contentType: 'text/html; charset=utf-8',
          status,
          cacheControl:
            status === 200
              ? path.startsWith('/diario/')
                ? 'public, max-age=300, s-maxage=300'
                : 'public, max-age=600, s-maxage=600'
              : undefined,
        },
        c.req.raw,
      )
    }
  }

  // File statici. Un asset mancante (con estensione) risponde 404.
  const res = await env.ASSETS.fetch(c.req.raw)
  if (res.status !== 404 || looksLikeAsset) return res

  // Fallback per richieste non GET su percorsi del sito.
  return env.ASSETS.fetch(new Request(new URL('/', c.req.url)))
})

export default app
