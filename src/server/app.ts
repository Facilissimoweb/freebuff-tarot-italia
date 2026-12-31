import { Hono } from 'hono'

import { validateEnquiry, validateSubscribe, type FieldErrors } from '../shared/validation'
import { articleHtml, htmlHeaders } from './share'
import { getSubstackPosts } from './substack'

// Le rotte API del sito: le usano sia il Worker Cloudflare (in locale e su
// Freebuff Sites) sia le funzioni serverless di Vercel (cartella api/).
const app = new Hono()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) =>
  Response.json({ error: 'Controlla i campi evidenziati.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Invia un oggetto JSON.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

// Pagina HTML di un articolo con i metadati per la condivisione. Su Vercel la
// rotta /diario/:slug viene riscritta qui (vedi vercel.json), così WhatsApp e
// gli altri programmi che leggono i link trovano titolo e copertina.
app.get('/api/share', async (c) => {
  const slug = c.req.query('slug') ?? ''
  if (!slug) return c.redirect('/diario', 302)
  const origin = new URL(c.req.url).origin
  let html: string
  try {
    const page = await fetch(new URL('/index.html', origin))
    if (!page.ok) throw new Error(`HTTP ${page.status}`)
    html = await page.text()
  } catch {
    return c.redirect('/diario', 302)
  }
  const withMeta = await articleHtml(html, slug, origin)
  return new Response(withMeta ?? html, { status: 200, headers: htmlHeaders(new Headers({ 'content-type': 'text/html; charset=utf-8' })) })
})

// Articoli del Diario pubblicati su Substack (letti dal feed pubblico).
app.get('/api/posts', async (c) => {
  try {
    const posts = await getSubstackPosts()
    return c.json({ posts }, 200, { 'cache-control': 'public, max-age=300, s-maxage=300' })
  } catch {
    return c.json({ error: 'Impossibile leggere gli articoli da Substack.' }, 502)
  }
})

app.post('/api/enquiries', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateEnquiry(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('TI') }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Non trovato' }, 404))

export default app
