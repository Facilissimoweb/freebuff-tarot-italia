import { Hono } from 'hono'

import { sanitizeChatMessages } from '../shared/chat'
import { validateEnquiry, validateSubscribe, type FieldErrors } from '../shared/validation'
import { allowChatRequest, chatApiKey, chatReply, clientIp } from './chat'
import { llmsFullResponse, llmsResponse, sitemapResponse } from './geo'
import { sharePage } from './share'
import { getSubstackPosts } from './substack'
import { englishPost, groqApiKey } from './translate'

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
app.get('/api/share', (c) => sharePage(c.req.raw))

// File per motori di ricerca e intelligenze artificiali (SEO, GEO, AI).
// Le rotte /sitemap.xml, /llms.txt e /llms-full.txt valgono per il Worker;
// quelle /api/* sono gli stessi file raggiunti da Vercel con le rewrite di vercel.json.
app.on('GET', ['/sitemap.xml', '/api/sitemap'], (c) => sitemapResponse(c.req.raw))
app.on('GET', ['/llms.txt', '/api/llms'], (c) => llmsResponse(c.req.raw))
app.on('GET', ['/llms-full.txt', '/api/llms-full'], (c) => llmsFullResponse(c.req.raw))

// Articoli del Diario pubblicati su Substack (letti dal feed pubblico), con la
// traduzione inglese quando c'è (scritta a mano o tradotta da Groq).
app.get('/api/posts', async (c) => {
  try {
    const posts = await getSubstackPosts()
    const apiKey = groqApiKey(c.env)
    const localized = []
    // In sequenza: gli articoli senza traduzione sono pochi e così non si
    // superano i limiti di richieste al minuto di Groq.
    for (const post of posts) {
      localized.push({ ...post, en: await englishPost(post, apiKey) })
    }
    return c.json({ posts: localized }, 200, { 'cache-control': 'public, max-age=300, s-maxage=300' })
  } catch {
    return c.json({ error: 'Impossibile leggere gli articoli da Substack.' }, 502)
  }
})

// Chat conversazionale: riceve lo storico dei messaggi e risponde con Groq.
app.post('/api/chat', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const messages = sanitizeChatMessages(body.messages)
  if (!messages) return Response.json({ error: 'Messaggi non validi.' }, { status: 422 })
  // Limite per indirizzo IP: protegge la quota di Groq.
  const limit = allowChatRequest(clientIp(c.req.raw.headers))
  if (!limit.ok) {
    return c.json(
      { error: 'Troppe richieste. Riprova tra qualche minuto.' },
      429,
      { 'retry-after': String(limit.retryAfter) },
    )
  }
  const apiKey = chatApiKey(c.env)
  if (!apiKey) return c.json({ error: 'La chat non è ancora attiva. Riprova più tardi.' }, 503)
  const reply = await chatReply(messages, apiKey)
  if (!reply) return c.json({ error: 'La chat non risponde in questo momento. Riprova tra poco.' }, 502)
  return c.json({ reply })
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
