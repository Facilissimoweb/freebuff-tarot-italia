import { cachedResponse } from './http'
import { renderRouteHtml } from './pages'

const redirect = () => new Response(null, { status: 302, headers: { location: '/diario' } })

// Risposta HTTP per /api/share?slug=…: serve index.html con titolo, descrizione,
// copertina, dati strutturati e contenuto dell'articolo. Su Vercel /diario/:slug
// viene riscritto su /api/share (vedi vercel.json e api/share.ts).
export async function sharePage(req: Request): Promise<Response> {
  const url = new URL(req.url)
  const slug = (url.searchParams.get('slug') ?? '').trim()
  if (!slug) return redirect()
  let page: Response
  try {
    page = await fetch(new URL('/index.html', url.origin))
    if (!page.ok) throw new Error(`HTTP ${page.status}`)
  } catch {
    return redirect()
  }
  const html = await page.text()
  // Se l'articolo non esiste, renderRouteHtml restituisce la pagina "non trovata".
  const { html: out, status } = await renderRouteHtml(html, `/diario/${slug}`, url.origin)
  return cachedResponse(
    out,
    {
      contentType: 'text/html; charset=utf-8',
      status,
      cacheControl: status === 200 ? 'public, max-age=300, s-maxage=300' : undefined,
    },
    req,
  )
}
