import { Hono } from 'hono'

import { validateEnquiry, validateSubscribe, type FieldErrors } from '../shared/validation'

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
