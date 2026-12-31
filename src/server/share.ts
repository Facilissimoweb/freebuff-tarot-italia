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
