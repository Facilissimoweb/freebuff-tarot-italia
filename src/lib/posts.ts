import { useEffect, useMemo, useState } from 'react'

import type { Post, RenderKind, ToneKey } from '../data'
import { ARTICLE_TRANSLATIONS } from '../articles.en'
import type { SubstackPost, TopicKey } from '../shared/posts'
import type { Lang } from './language'

// Il Diario mostra gli articoli letti dal feed Substack dal server (/api/posts).
// Se Substack non risponde o non ha articoli, mostra come ripiego gli articoli
// di esempio scritti in src/data.ts.

const TOPIC_LABELS: Record<Lang, Record<TopicKey, string>> = {
  it: { arcani: 'Arcani', pratica: 'Pratica', diario: 'Diario' },
  en: { arcani: 'Arcana', pratica: 'Practice', diario: 'Journal' },
}

const KINDS: RenderKind[] = ['card', 'pentacle', 'dial', 'puck', 'speaker', 'lamp']
const TONES: ToneKey[] = ['sand', 'teal', 'graphite', 'sage', 'coral', 'ivory']
const ANGLES = [-6, 8, 0, -4, 6, -8]

function hash(text: string): number {
  let h = 0
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0
  return h
}

/** Converte un articolo di Substack nel formato del Diario. In inglese usa la
 * traduzione per slug se c'è; altrimenti lascia il testo italiano. */
function toPost(p: SubstackPost, lang: Lang): Post {
  const h = hash(p.slug)
  const en = lang === 'en' ? ARTICLE_TRANSLATIONS[p.slug] : undefined
  return {
    slug: p.slug,
    title: en?.title ?? p.title,
    excerpt: en?.excerpt ?? p.excerpt,
    date: p.date,
    readMinutes: p.readMinutes,
    topic: TOPIC_LABELS[lang][p.topic] ?? TOPIC_LABELS[lang].diario,
    cover: { kind: KINDS[h % KINDS.length], tone: TONES[(h >>> 3) % TONES.length], angle: ANGLES[(h >>> 5) % ANGLES.length] },
    coverImage: p.coverImage ?? undefined,
    url: p.url,
    body: en?.body ?? p.body,
  }
}

let request: Promise<SubstackPost[]> | null = null

function fetchPosts(): Promise<SubstackPost[]> {
  if (!request) {
    request = fetch('/api/posts')
      .then(async (res) => (res.ok ? (((await res.json()) as { posts?: SubstackPost[] }).posts ?? []) : []))
      .catch(() => {
        request = null
        return [] as SubstackPost[]
      })
  }
  return request
}

/** Articoli del Diario: quelli di Substack dal più recente, o gli esempi se Substack è vuoto. */
export function useJournalPosts(base: Post[], lang: Lang): { posts: Post[]; loaded: boolean } {
  const [remote, setRemote] = useState<SubstackPost[] | null>(null)

  useEffect(() => {
    let alive = true
    fetchPosts().then((posts) => {
      if (alive) setRemote(posts)
    })
    return () => {
      alive = false
    }
  }, [])

  const posts = useMemo(() => {
    if (!remote || remote.length === 0) return base
    return remote.map((p) => toPost(p, lang)).sort((a, b) => b.date.localeCompare(a.date))
  }, [base, lang, remote])

  return { posts, loaded: remote !== null }
}
