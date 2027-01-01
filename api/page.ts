import { pageResponse } from '../src/server/pages'

// Runtime Edge: supporta l'API Web standard (Request/Response) usata da Hono.
export const config = { runtime: 'edge' }

// Pagina HTML di una rotta del sito con metadati, dati strutturati e testi
// scritti dal server. Su Vercel la rewrite catch-all di vercel.json porta qui
// tutte le rotte della SPA e aggiunge il parametro `path`.
export default (req: Request) => {
  const url = new URL(req.url)
  const raw = (url.searchParams.get('path') ?? '').trim()
  const fallback = url.pathname.startsWith('/api/') ? '/' : url.pathname
  const pathname = raw ? `/${raw.replace(/^\/+/, '')}` : fallback
  return pageResponse(pathname, url.origin, req)
}
