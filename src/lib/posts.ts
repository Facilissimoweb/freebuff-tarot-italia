import { useEffect, useMemo, useState } from 'react'

import type { Post, RenderKind, ToneKey } from '../data'
import type { SubstackPost, TopicKey } from '../shared/posts'
import type { Lang } from './language'

// Il Diario unisce gli articoli scritti in src/data.ts con quelli letti dal
// feed Substack dal server (/api/posts). Se la richiesta non riesce, restano
// visibili gli articoli statici.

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

/** Converte un articolo di Substack nel formato del Diario. */
function toPost(p: SubstackPost, lang: Lang): Post {
  const h = hash(p.slug)
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    readMinutes: p.readMinutes,
    topic: TOPIC_LABELS[lang][p.topic] ?? TOPIC_LABELS[lang].diario,
    cover: { kind: KINDS[h % KINDS.length], tone: TONES[(h >> 3) % TONES.length], angle: ANGLES[h % ANGLES.length] },
    coverImage: p.coverImage ?? undefined,
    body: p.body,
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

/** Articoli del Diario: prima quelli statici, poi quelli di Substack, dal più recente. */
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
    const known = new Set(base.map((p) => p.slug))
    const extra = (remote ?? []).filter((p) => !known.has(p.slug)).map((p) => toPost(p, lang))
    return [...base, ...extra].sort((a, b) => b.date.localeCompare(a.date))
  }, [base, lang, remote])

  return { posts, loaded: remote !== null }
}
