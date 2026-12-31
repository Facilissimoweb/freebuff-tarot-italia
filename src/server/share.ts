import { injectMeta, shareMetaForPost } from './meta'
import { getSubstackPosts } from './substack'

// Pagina HTML di un articolo con i metadati di condivisione già scritti.
// Restituisce null se l'articolo non esiste (o il feed non risponde): in quel
// caso il chiamante serve la normale pagina del sito.
export async function articleHtml(indexHtml: string, slug: string, origin: string): Promise<string | null> {
  const posts = await getSubstackPosts().catch(() => [])
  const post = posts.find((p) => p.slug === slug)
  if (!post) return null
  return injectMeta(indexHtml, shareMetaForPost(post, origin))
}

/** Copia le intestazioni della pagina HTML togliendo la lunghezza, che cambia. */
export function htmlHeaders(source: Headers): Headers {
  const headers = new Headers(source)
  headers.delete('content-length')
  headers.set('content-type', 'text/html; charset=utf-8')
  return headers
}

const redirect = () => new Response(null, { status: 302, headers: { location: '/diario' } })

// Risposta HTTP per /api/share?slug=…: serve index.html con i metadati
// dell'articolo. Su Vercel /diario/:slug viene riscritto su /api/share
// (vedi vercel.json e api/share.ts).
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
  const withMeta = await articleHtml(html, slug, url.origin)
  return new Response(withMeta ?? html, {
    status: 200,
    headers: htmlHeaders(new Headers({ 'content-type': 'text/html; charset=utf-8' })),
  })
}
