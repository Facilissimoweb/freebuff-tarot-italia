import type { SubstackPost } from '../shared/posts'

// Metadati Open Graph per l'anteprima dei link (WhatsApp, Facebook, Telegram…).
// I programmi che leggono i link non eseguono JavaScript: per questo il titolo,
// la descrizione e la copertina vengono scritti nell'HTML della pagina articolo
// già dal server (Worker o funzione Vercel).

const SITE_NAME = 'Tarot Italia dal 2012'
const DEFAULT_IMAGE = '/images/banner-home.webp'

export type ShareMeta = {
  title: string
  description: string
  image: string
  url: string
  type: 'website' | 'article'
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** Metadati di condivisione di un articolo di Substack. */
export function shareMetaForPost(post: SubstackPost, origin: string): ShareMeta {
  return {
    title: post.title,
    description: post.excerpt,
    image: post.coverImage ?? `${origin}${DEFAULT_IMAGE}`,
    url: `${origin}/diario/${post.slug}`,
    type: 'article',
  }
}

/** Scrive titolo, descrizione e metadati di condivisione nell'HTML di index.html. */
export function injectMeta(html: string, meta: ShareMeta): string {
  const title = escapeHtml(`${meta.title} — ${SITE_NAME}`)
  const description = escapeHtml(meta.description)
  const tags = [
    `<meta name="description" content="${description}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="it_IT" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.url)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`,
  ].join('\n    ')
  const cleaned = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    .replace(/<link\s+rel="canonical"[^>]*>\r?\n?/gi, '')
    .replace(/[ \t]*<meta\s+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>\r?\n?/gi, '')
  const canonical = `<link rel="canonical" href="${escapeHtml(meta.url)}" />`
  return cleaned.replace(/<\/head>/i, `    ${tags}\n    ${canonical}\n  </head>`)
}
