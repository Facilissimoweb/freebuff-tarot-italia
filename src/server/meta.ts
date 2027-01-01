// Metadati Open Graph per l'anteprima dei link (WhatsApp, Facebook, Telegram…)
// e contenuto HTML scritto dal server dentro #root. I programmi che leggono i
// link e i robot delle IA non eseguono JavaScript: per questo titolo,
// descrizione, copertina, dati strutturati e testi chiave vengono scritti
// nell'HTML già dal server (Worker o funzione Vercel).

const SITE_NAME = 'Tarot Italia dal 2012'
export const DEFAULT_IMAGE = '/images/banner-home.webp'
const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

export type PageMeta = {
  title: string
  description: string
  image: string
  url: string
  type: 'website' | 'article'
  /** Dati strutturati schema.org da scrivere nell'HTML (es. Article). */
  jsonLd?: Record<string, unknown>
  /** Contenuto HTML lato server dentro #root, letto dai robot senza JavaScript. */
  body?: string
  /** true per le pagine da non indicizzare (404). */
  noindex?: boolean
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// Stile minimo per il contenuto scritto dal server: si vede solo se JavaScript
// non parte. Appena React monta, sostituisce il contenuto di #root.
const PRERENDER_STYLE = [
  '#root > .prerender{max-width:56rem;margin:0 auto;padding:24px 20px 48px;font-family:"Inter Tight",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.55;color:#17181b}',
  '.prerender header{border-bottom:1px solid #e1e1dd;padding-bottom:16px;margin-bottom:28px}',
  '.prerender nav ul{display:flex;flex-wrap:wrap;gap:6px 18px;padding:0;margin:10px 0 0;list-style:none}',
  '.prerender a{color:#3a6570}',
  '.prerender h1{font-size:clamp(2rem,1.4rem + 3vw,3.5rem);line-height:1.02;margin:0 0 16px;letter-spacing:-.04em}',
  '.prerender h2{font-size:1.5rem;line-height:1.15;margin:32px 0 10px;letter-spacing:-.02em}',
  '.prerender h3{font-size:1.15rem;margin:20px 0 6px}',
  '.prerender p{margin:0 0 12px}',
  '.prerender ul,.prerender ol{padding-left:1.2em;margin:0 0 12px}',
  '.prerender footer{border-top:1px solid #e1e1dd;margin-top:40px;padding-top:16px;font-size:.875rem;color:#5d5e63}',
].join('')

/** Scrive titolo, descrizione, metadati, dati strutturati e contenuto nell'HTML di index.html. */
export function injectMeta(html: string, meta: PageMeta): string {
  const title = escapeHtml(`${meta.title} — ${SITE_NAME}`)
  const description = escapeHtml(meta.description)
  const tags = [
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : INDEX_ROBOTS}" />`,
    `<meta name="author" content="Maria Teresa Rogani" />`,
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
    .replace(/[ \t]*<meta\s+(?:name|property)="(?:description|robots|author|og:[^"]+|twitter:[^"]+)"[^>]*>\r?\n?/gi, '')
    .replace(/[ \t]*<script type="application\/ld\+json" id="page-jsonld">[\s\S]*?<\/script>\r?\n?/gi, '')
    .replace(/[ \t]*<style id="prerender-style">[\s\S]*?<\/style>\r?\n?/gi, '')
  const canonical = `<link rel="canonical" href="${escapeHtml(meta.url)}" />`
  const jsonLd = meta.jsonLd
    ? `\n    <script type="application/ld+json" id="page-jsonld">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`
    : ''
  const style = meta.body ? `\n    <style id="prerender-style">${PRERENDER_STYLE}</style>` : ''
  const out = cleaned.replace(/<\/head>/i, `    ${tags}\n    ${canonical}${jsonLd}${style}\n  </head>`)
  if (!meta.body) return out
  // Sostituisce il contenuto di #root: vuoto oppure il blocco .prerender scritto
  // prima (che non contiene altri <div>, quindi il primo </div> è la sua chiusura).
  return out.replace(
    /<div id="root">(?:<div class="prerender">[\s\S]*?<\/div>\s*)?<\/div>/i,
    () => `<div id="root">${meta.body}</div>`,
  )
}
