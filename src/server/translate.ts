import { ARTICLE_TRANSLATIONS } from '../articles.en'
import type { ArticleTranslation, SubstackPost } from '../shared/posts'

// Traduzione inglese degli articoli del Quaderno.
// - Se lo slug è in src/articles.en.ts, si usa quella traduzione scritta a mano.
// - Altrimenti il server chiede la traduzione a Groq (API compatibile OpenAI).
//   Il risultato resta in memoria per slug e data: un articolo si traduce una
//   volta sola. Senza TGROQ_API_KEY o se Groq non risponde, l'articolo resta in
//   italiano.

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'
// Modello attivo su Groq (llama-3.3-70b-versatile è stato spento il 16 agosto 2026).
export const GROQ_MODEL = 'openai/gpt-oss-120b'

const PROMPT = [
  'Sei un traduttore editoriale. Traduci in inglese naturale e fedele il testo italiano che ricevi.',
  'Rispondi solo con un oggetto JSON: {"title": "...", "excerpt": "...", "body": ["..."]}.',
  "- title: traduci il titolo.",
  "- excerpt: traduci l'estratto.",
  '- body: un elemento per ogni paragrafo, nello stesso ordine e nello stesso numero.',
  'Mantieni tono, punteggiatura e a capo. Non aggiungere commenti.',
].join('\n')

const cache = new Map<string, Promise<ArticleTranslation | null>>()

/** Legge TGROQ_API_KEY dall'ambiente del Worker Cloudflare o della funzione Vercel. */
export function groqApiKey(env: unknown): string | undefined {
  const fromWorker = (env as { TGROQ_API_KEY?: string } | undefined)?.TGROQ_API_KEY
  if (fromWorker) return fromWorker
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
  return proc?.env?.TGROQ_API_KEY
}

/** Traduzione inglese di un articolo: prima quella scritta a mano, poi Groq (in cache). */
export async function englishPost(post: SubstackPost, apiKey?: string): Promise<ArticleTranslation | undefined> {
  const manual = ARTICLE_TRANSLATIONS[post.slug]
  if (manual) return manual
  if (!apiKey) return undefined
  const key = `${post.slug}:${post.date}`
  let pending = cache.get(key)
  if (!pending) {
    pending = translateWithGroq(post, apiKey)
    cache.set(key, pending)
    // Un errore non resta in cache: la prossima richiesta riprova.
    pending.then((result) => {
      if (!result) cache.delete(key)
    })
  }
  return (await pending) ?? undefined
}

async function translateWithGroq(post: SubstackPost, apiKey: string): Promise<ArticleTranslation | null> {
  try {
    const res = await fetch(GROQ_URL, {
      method: 'POST',
      headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.2,
        reasoning_effort: 'low',
        max_completion_tokens: 4096,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: PROMPT },
          { role: 'user', content: JSON.stringify({ title: post.title, excerpt: post.excerpt, body: post.body }) },
        ],
      }),
      signal: AbortSignal.timeout(20000),
    })
    if (!res.ok) return null
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] }
    const raw = data.choices?.[0]?.message?.content
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ArticleTranslation>
    if (typeof parsed.title !== 'string' || typeof parsed.excerpt !== 'string') return null
    if (!Array.isArray(parsed.body) || parsed.body.length === 0 || !parsed.body.every((p) => typeof p === 'string')) {
      return null
    }
    return { title: parsed.title, excerpt: parsed.excerpt, body: parsed.body }
  } catch {
    return null
  }
}
