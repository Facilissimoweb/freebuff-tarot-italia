import { ArrowLeft } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'

import { Skeleton, Tag } from '../components/Bits'
import { ArrowLink } from '../components/Button'
import { ShareButtons } from '../components/ShareButtons'
import { formatDate } from '../lib/format'
import { useContent, useLang } from '../lib/i18n'
import { useJournalPosts } from '../lib/posts'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { articleLd } from '../shared/schema'
import { PostCover } from './Journal'
import { NotFound } from './NotFound'

export function Article() {
  const { slug } = useParams()
  const { POSTS: BASE_POSTS, ARTICLE, JOURNAL, NOT_FOUND, SITE } = useContent()
  const { lang } = useLang()
  const { posts: POSTS, loaded } = useJournalPosts(BASE_POSTS, lang)
  const post = POSTS.find((p) => p.slug === slug)
  const jsonLd = useMemo(
    () =>
      post
        ? articleLd({
            site: SITE,
            url: `${SITE.url}/diario/${post.slug}`,
            image: post.coverImage ?? `${SITE.url}/images/banner-home.webp`,
            title: post.title,
            excerpt: post.excerpt,
            date: post.date,
            language: lang === 'en' ? 'en' : 'it-IT',
          })
        : undefined,
    [post, lang, SITE],
  )
  useDocumentTitle(
    post?.title ?? (loaded ? ARTICLE.missingTitle : undefined),
    post?.excerpt,
    jsonLd,
    post ? { image: post.coverImage, url: `${SITE.url}/diario/${post.slug}`, type: 'article' } : undefined,
  )
  if (!post && !loaded) {
    return (
      <div className="container-page pt-24 md:pt-28" aria-busy="true">
        <Skeleton className="h-5 w-24" />
        <div className="mx-auto mt-8 max-w-3xl">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="mt-6 h-14 w-full" />
          <Skeleton className="mt-4 h-14 w-2/3" />
        </div>
      </div>
    )
  }
  if (!post) return <NotFound what={NOT_FOUND.whatNote} />
  const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2)
  return (
    <article className="container-page pt-24 md:pt-28">
      <Link to="/diario" className="link-underline inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> {JOURNAL.eyebrow}
      </Link>
      <header className="mx-auto mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <Tag>{post.topic}</Tag>
          <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
          <span>{JOURNAL.readTime(post.readMinutes)}</span>
        </div>
        <h1 className="font-display mt-5 text-5xl leading-[0.92] text-balance md:text-7xl">{post.title.toLowerCase()}</h1>
        <p className="mt-6 text-xl leading-snug text-muted">{post.excerpt}</p>
      </header>
      <div className="mx-auto mt-12 aspect-[16/9] max-w-5xl overflow-hidden rounded-[var(--radius-xl)] bg-mist">
        <PostCover post={post} className="h-full w-full" />
      </div>
      <div className="mx-auto mt-12 max-w-2xl space-y-6 text-lg leading-relaxed">
        {post.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="mx-auto mt-10 max-w-2xl border-t border-line pt-8">
        <ShareButtons title={post.title} url={`${SITE.url}/diario/${post.slug}`} />
      </div>
      {post.url && (
        <div className="mx-auto mt-10 max-w-2xl">
          <ArrowLink to={post.url} external>
            Leggi anche su Substack
          </ArrowLink>
        </div>
      )}
      <aside className="mx-auto mt-20 max-w-3xl border-t border-line pt-8" aria-label={ARTICLE.othersAria}>
        <p className="text-sm text-muted">{ARTICLE.othersLabel}</p>
        <ul className="mt-4 space-y-2">
          {others.map((o) => (
            <li key={o.slug}>
              <ArrowLink to={`/diario/${o.slug}`} className="text-lg">
                {o.title}
              </ArrowLink>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  )
}
