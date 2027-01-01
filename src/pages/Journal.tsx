import { ArrowUpRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router'

import { EmptyState, PageHeader, Skeleton, Tag } from '../components/Bits'
import { Button, buttonClass } from '../components/Button'
import { Chip } from '../components/Chip'
import { Input } from '../components/Field'
import { ProductRender } from '../components/ProductRender'
import { RevealItem } from '../components/Reveal'
import type { Post } from '../data'
import { formatDate } from '../lib/format'
import { useContent, useLang } from '../lib/i18n'
import { useJournalPosts } from '../lib/posts'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { blogLd } from '../shared/schema'

export function PostCover({ post, className }: { post: Post; className?: string }) {
  const { TONES } = useContent()
  const c = post.cover
  if (post.coverImage) {
    return (
      <div className={className} style={{ background: TONES[c.tone].well }}>
        <img src={post.coverImage} alt={post.title} loading="lazy" className="h-full w-full object-cover" />
      </div>
    )
  }
  return (
    <div className={className} style={{ background: TONES[c.tone].well }}>
      <div className="h-full w-full p-[10%]">
        <ProductRender kind={c.kind} tone={c.tone} angle={c.angle} />
      </div>
    </div>
  )
}

export function Journal() {
  const { POSTS: BASE_POSTS, POST_TOPICS, JOURNAL, SITE } = useContent()
  const { lang } = useLang()
  const { posts: POSTS, loaded } = useJournalPosts(BASE_POSTS, lang)
  const jsonLd = useMemo(() => blogLd(SITE, JOURNAL.metaDescription), [JOURNAL, SITE])
  useDocumentTitle(JOURNAL.metaTitle, JOURNAL.metaDescription, jsonLd)
  const [topic, setTopic] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = POSTS.filter((p) => (!topic || p.topic === topic) && (!q || (p.title + ' ' + p.excerpt).toLowerCase().includes(q)))
  return (
    <>
      <PageHeader eyebrow={JOURNAL.eyebrow} title={JOURNAL.title} intro={JOURNAL.intro} />
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-line py-3">
          <div role="group" aria-label={JOURNAL.filterAria} className="flex flex-wrap gap-2">
            <Chip selected={!topic} onClick={() => setTopic(null)}>
              {JOURNAL.all}
            </Chip>
            {POST_TOPICS.map((t) => (
              <Chip key={t} selected={topic === t} onClick={() => setTopic(t)}>
                {t}
              </Chip>
            ))}
          </div>
          <label className="relative w-full sm:w-72">
            <span className="sr-only">{JOURNAL.searchLabel}</span>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <Input type="search" placeholder={JOURNAL.searchPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-10" />
          </label>
        </div>
        {!loaded ? (
          <ul aria-busy="true" aria-label={JOURNAL.title} className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <li key={i}>
                <Skeleton className="aspect-[16/10] w-full" />
                <div className="mt-4 flex items-center gap-3">
                  <Skeleton className="h-7 w-20 rounded-full" />
                  <Skeleton className="h-4 w-28" />
                </div>
                <Skeleton className="mt-4 h-8 w-3/4" />
                <Skeleton className="mt-2 h-4 w-full" />
              </li>
            ))}
          </ul>
        ) : shown.length === 0 ? (
          <EmptyState
            icon={<Search className="size-5" aria-hidden />}
            title={JOURNAL.emptyTitle}
            body={JOURNAL.emptyBody(query, topic)}
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQuery('')
                  setTopic(null)
                }}
              >
                {JOURNAL.clear}
              </Button>
            }
          />
        ) : (
          <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {shown.map((p, i) => (
              <RevealItem key={p.slug} delay={(i % 2) * 0.08}>
                <Link to={`/diario/${p.slug}`} className="group block rounded-[var(--radius-lg)]">
                  <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] bg-mist">
                    <PostCover post={p} className="h-full w-full transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-sm text-muted">
                    <Tag>{p.topic}</Tag>
                    <time dateTime={p.date}>{formatDate(p.date, lang)}</time>
                    <span>{JOURNAL.readTime(p.readMinutes)}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] group-hover:underline group-hover:underline-offset-4">{p.title}</h2>
                  <p className="mt-1 text-muted">{p.excerpt}</p>
                </Link>
              </RevealItem>
            ))}
          </ul>
        )}
        <section
          aria-labelledby="substack-title"
          className="mt-20 rounded-[var(--radius-lg)] border border-line bg-mist px-6 py-12 text-center md:px-10 md:py-16"
        >
          <p className="text-sm font-medium text-muted">{JOURNAL.substackEyebrow}</p>
          <h2 id="substack-title" className="font-display mt-3 text-4xl leading-[0.92] text-balance md:text-6xl">
            {JOURNAL.substackTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">{JOURNAL.substackText}</p>
          <a
            href={SITE.substack}
            target="_blank"
            rel="noreferrer"
            className={buttonClass('substack', 'lg', 'mt-7')}
          >
            <span>{JOURNAL.substackCta}</span>
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </section>
      </div>
    </>
  )
}
