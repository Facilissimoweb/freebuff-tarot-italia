import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { ArrowUpRight, BadgeCheck, Check, X } from 'lucide-react'
import { SectionLabel, Skeleton, Stat, Tag, WhatsAppIcon } from '../components/Bits'
import { ArrowLink, whatsappBookingClass } from '../components/Button'
import { useFocusTrap } from '../components/Overlay'
import { HeroCarousel } from '../components/HeroCarousel'
import { ProductRender } from '../components/ProductRender'
import { Reveal, RevealItem } from '../components/Reveal'
import { ReviewsCarousel } from '../components/ReviewsCarousel'
import type { Consulto } from '../data'
import { formatDate, pad } from '../lib/format'
import { useContent, useLang } from '../lib/i18n'
import { useJournalPosts } from '../lib/posts'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { PostCover } from './Journal'

/** Titolo di sezione: numero, etichetta, titolo grande e link a destra. */
function SectionHead({ id, index, label, title, action }: { id: string; index: string; label: string; title: string; action: { to: string; text: string; external?: boolean } }) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <SectionLabel index={index}>{label}</SectionLabel>
        <h2 id={id} className="font-display mt-4 text-5xl leading-[0.9] md:text-7xl">
          {title}
        </h2>
      </div>
      <ArrowLink to={action.to} external={action.external}>{action.text}</ArrowLink>
    </Reveal>
  )
}

/** Un consulto come card: apre una scheda con i dettagli, non WhatsApp direttamente. */
function ConsultoCard({ consulto, index, onSelect }: { consulto: Consulto; index: number; onSelect: (c: Consulto) => void }) {
  const { UI, TONES } = useContent()
  return (
    <article className="group relative">
      <button type="button" onClick={() => onSelect(consulto)} className="block w-full rounded-[var(--radius-lg)] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink">
        <div className={`relative overflow-hidden rounded-[var(--radius-lg)] ${consulto.photo ? 'aspect-[4/5] md:aspect-[4/3]' : 'aspect-[4/3]'}`} style={{ background: TONES[consulto.tone].well }}>
          <div className={`absolute transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.04] group-hover:-rotate-1 ${consulto.photo ? 'inset-[3%] md:inset-[8%]' : 'inset-[8%]'}`}>
            <ProductRender kind={consulto.kind} tone={consulto.tone} photo={consulto.photo} photoAlt={consulto.photoAlt} className={consulto.photo ? 'p-2 drop-shadow-[0_18px_30px_rgba(23,24,27,0.18)]' : undefined} />
          </div>
          <span className="absolute top-4 left-4 text-xs font-medium text-muted tabular-nums">{pad(index + 1)}</span>
          {consulto.recommended && (
            <Tag tone="teal" className="absolute top-3 right-3">
              <BadgeCheck className="size-3.5" aria-hidden /> {UI.recommended}
            </Tag>
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="flex items-center gap-1 text-lg leading-tight font-semibold tracking-[-0.02em]">
              {consulto.title}
              <ArrowUpRight className="size-4 opacity-0 transition-opacity duration-[var(--duration-fast)] group-hover:opacity-100" aria-hidden />
            </h3>
            <p className="mt-0.5 text-sm text-muted">
              {consulto.minutes} min · {consulto.focus}
            </p>
          </div>
          <span className="pt-0.5 text-sm text-muted tabular-nums">€ {consulto.price}</span>
        </div>
      </button>
    </article>
  )
}

export function Home() {
  const { CONSULTI, ABOUT, ABOUT_PAGE, TONES, HOME, UI, POSTS: BASE_POSTS, whatsappBooking } = useContent()
  const { lang } = useLang()
  const { posts, loaded } = useJournalPosts(BASE_POSTS, lang)
  const latest = posts.slice(0, 3)
  useDocumentTitle(undefined, HOME.metaDescription)
  const [selected, setSelected] = useState<Consulto | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  useFocusTrap(!!selected, dialogRef, () => setSelected(null))
  return (
    <>
      <HeroCarousel />

      {/* su schermi grandi: il banner e' sticky (metà altezza dello schermo) e le sezioni scorrono sopra di lui */}
      <div className="relative">
        <div
          role="img"
          aria-label={HOME.bannerAlt}
          className="block w-full aspect-[2048/1146] bg-cover bg-center bg-no-repeat bg-[url(/images/banner-home.webp)] lg:sticky lg:top-[calc(var(--nav-height)+1px)] lg:aspect-auto lg:h-[50vh]"
        />

        <section className="relative z-10 bg-paper container-page pt-24 md:pt-32" aria-labelledby="reviews-title">
        <SectionHead id="reviews-title" index="01" label={HOME.reviewsLabel} title={HOME.reviewsTitle} action={{ to: 'https://www.google.com/maps/search/?api=1&query=Tarot%20Italia%20Via%20Crispi%2037%20Macerata', text: HOME.reviewsAction, external: true }} />
        <Reveal>
          <ReviewsCarousel />
        </Reveal>
      </section>

      <section className="relative z-10 bg-paper container-page pt-24 md:pt-32" aria-labelledby="consulenze-title">
        <SectionHead id="consulenze-title" index="02" label={HOME.consulenzeLabel} title={HOME.consulenzeTitle} action={{ to: '/letture#tariffe-title', text: HOME.consulenzeAction }} />
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {CONSULTI.tariffs.map((t, i) => (
            <Reveal key={t.id} delay={(i % 2) * 0.08}>
              <ConsultoCard consulto={t} index={i} onSelect={setSelected} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative z-10 bg-paper container-page pt-24 md:pt-32" aria-labelledby="studio-title">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <Reveal>
            <SectionLabel index="03">{HOME.aboutLabel}</SectionLabel>
            <h2 id="studio-title" className="font-display mt-4 text-5xl leading-[0.9] text-balance md:text-6xl">
              {HOME.aboutTitle}
            </h2>
            <p className="mt-4 text-base tracking-[0.04em] text-muted">
              {HOME.aboutSubtitle}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:pt-10">
            <p className="max-w-xl text-xl leading-snug tracking-[-0.01em]">{HOME.aboutBody}</p>
            <ul className="mt-6 border-t border-line">
              {ABOUT.recognition.map((r) => (
                <li key={r.title + r.year} className="grid grid-cols-1 gap-4 border-b border-line py-3 text-sm md:grid-cols-[5rem_minmax(0,1fr)]">
                  <span className="text-muted tabular-nums">{r.year}</span>
                  <span>
                    <span className="block font-medium">{r.title}</span>
                    <span className="text-muted">{r.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-xs font-medium uppercase tracking-[0.12em] text-muted">{ABOUT_PAGE.integrationLabel}</h3>
            <ul className="mt-4 border-t border-line">
              {ABOUT.integration.map((r) => (
                <li key={r.title + r.year} className="grid grid-cols-1 gap-4 border-b border-line py-3 text-sm md:grid-cols-[5rem_minmax(0,1fr)]">
                  <span className="text-muted tabular-nums">{r.year}</span>
                  <span>
                    <span className="block font-medium">{r.title}</span>
                    <span className="text-muted">{r.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
          {ABOUT.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </Reveal>
      </section>

      <section className="relative z-10 bg-paper container-page pt-24 md:pt-32" aria-labelledby="notes-title">
        <SectionHead id="notes-title" index="04" label={HOME.notesLabel} title={HOME.notesTitle} action={{ to: '/diario', text: HOME.notesAction }} />
        {!loaded ? (
          <ul aria-busy="true" aria-label={HOME.notesTitle} className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <li key={i}>
                <Skeleton className="aspect-[16/10] w-full" />
                <Skeleton className="mt-4 h-4 w-28" />
                <Skeleton className="mt-4 h-7 w-3/4" />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {latest.map((p, i) => (
              <RevealItem key={p.slug} delay={(i % 3) * 0.08}>
                <Link to={`/diario/${p.slug}`} className="group block rounded-[var(--radius-lg)]">
                  <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] bg-mist">
                    <PostCover post={p} className="h-full w-full transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
                    <Tag>{p.topic}</Tag>
                    <time dateTime={p.date}>{formatDate(p.date, lang)}</time>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] group-hover:underline group-hover:underline-offset-4">{p.title}</h3>
                  <p className="mt-1 text-muted">{p.excerpt}</p>
                </Link>
              </RevealItem>
            ))}
          </ul>
        )}
      </section>
      </div>

      {selected && createPortal(
        <div className="fixed inset-0 z-[90]">
          <div className="absolute inset-0 z-0 bg-scrim/40 backdrop-blur-[2px]" onClick={() => setSelected(null)} />
          <div className="relative z-10 flex min-h-full items-center justify-center p-4">
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="consulto-detail-title"
              tabIndex={-1}
              className="w-full max-w-2xl rounded-[var(--radius-xl)] bg-paper p-6 shadow-[var(--shadow-float)] focus:outline-none md:p-8 max-h-[90dvh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-muted">{selected.minutes} min · {selected.focus}</p>
                  <h2 id="consulto-detail-title" className="font-display mt-2 text-4xl leading-none">
                    {selected.title}
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-4xl leading-none">€ {selected.price}</span>
                  <button type="button" aria-label={HOME.closeDetail} onClick={() => setSelected(null)} className="inline-flex size-10 items-center justify-center rounded-full text-muted hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink">
                    <X className="size-5" aria-hidden />
                  </button>
                </div>
              </div>
              {selected.recommended && (
                <Tag tone="teal" className="mt-4">
                  <BadgeCheck className="size-3.5" aria-hidden /> {UI.recommended}
                </Tag>
              )}
              <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_11rem]">
                <div className="space-y-3 leading-relaxed">
                  {selected.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {selected.photo && (
                  <figure className="order-first mx-auto w-40 md:order-last md:mx-0 md:w-auto">
                    <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] p-2" style={{ background: TONES[selected.tone].well }}>
                      <ProductRender kind={selected.kind} tone={selected.tone} photo={selected.photo} photoAlt={selected.photoAlt} className="drop-shadow-[0_18px_30px_rgba(23,24,27,0.18)]" />
                    </div>
                    <figcaption className="mt-2 text-xs text-muted">The Lovers (VI) · Sophy Hollington</figcaption>
                  </figure>
                )}
              </div>
              <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
                {selected.includes.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-teal-deep" aria-hidden />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">{CONSULTI.payment}</p>
              <div className="mt-8">
                <a
                  href={whatsappBooking(selected)}
                  target="_blank"
                  rel="noreferrer"
                  className={whatsappBookingClass('lg')}
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="size-4" aria-hidden />
                    {UI.book}
                  </span>
                  <span className="text-center">{selected.title}</span>
                </a>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
