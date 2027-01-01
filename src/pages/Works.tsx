import { ArrowRight, BadgeCheck, Check, ChevronDown, Clock, ShieldCheck } from 'lucide-react'
import { useMemo } from 'react'

import { PageHeader, SectionLabel, Tag, WhatsAppIcon } from '../components/Bits'
import { ButtonLink, whatsappBookingClass } from '../components/Button'
import { ProductRender } from '../components/ProductRender'
import { Reveal, RevealItem } from '../components/Reveal'
import { pad } from '../lib/format'
import { useContent } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { offerCatalogLd } from '../shared/schema'

export function Works() {
  const { CONSULTI, TONES, WORKS, UI, SITE, whatsappBooking } = useContent()
  const jsonLd = useMemo(() => offerCatalogLd(SITE, CONSULTI.tariffs), [CONSULTI, SITE])
  useDocumentTitle(WORKS.metaTitle, WORKS.metaDescription, jsonLd)

  return (
    <>
      <PageHeader eyebrow={CONSULTI.kicker} title={WORKS.title} intro={CONSULTI.intro}>
        <ul className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          {CONSULTI.notes.map((n, i) => (
            <li key={n} className="flex items-center gap-3">
              {i > 0 && (
                <span aria-hidden className="text-faint">
                  ·
                </span>
              )}
              {n}
            </li>
          ))}
        </ul>
      </PageHeader>

      <img src="/images/papessa-e-sole.webp" alt={WORKS.photoAlt1} className="mt-10 block w-full" loading="lazy" />

      <section className="container-page mt-24" aria-labelledby="welcome-title">
        <div className="grid overflow-hidden rounded-[var(--radius-xl)] bg-surface shadow-[var(--shadow-card)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <Reveal className="p-6 md:p-10">
            <SectionLabel>{CONSULTI.welcome.kicker}</SectionLabel>
            <h2 id="welcome-title" className="mt-4 text-2xl leading-tight font-semibold tracking-[-0.03em] md:text-3xl">
              {CONSULTI.welcome.heading}
            </h2>
            <p className="mt-5 leading-relaxed">{CONSULTI.welcome.body}</p>
          </Reveal>
          <Reveal delay={0.08} className="relative h-64 overflow-hidden rounded-[var(--radius-xl)] bg-mist lg:h-full">
            <img src="/images/pagina-letture-benvenuto.webp" alt={WORKS.photoAlt2} className="absolute inset-0 size-full object-cover" loading="lazy" />
          </Reveal>
        </div>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {CONSULTI.welcome.pillars.map((p, i) => (
            <RevealItem key={p.title} delay={i * 0.06} className="border-t border-ink pt-4">
              <span className="text-sm text-muted tabular-nums">{pad(i + 1)}</span>
              <p className="mt-3 text-lg font-semibold tracking-[-0.02em]">{p.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
            </RevealItem>
          ))}
        </ol>
      </section>

      <section className="container-page mt-24" aria-labelledby="tariffe-title">
        <Reveal>
          <SectionLabel>{WORKS.tariffsLabel}</SectionLabel>
          <h2 id="tariffe-title" className="font-display mt-4 scroll-mt-24 text-5xl leading-[0.9] md:text-7xl">
            {WORKS.tariffsTitle}
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {CONSULTI.tariffs.map((t) => (
            <RevealItem key={t.id} className="flex min-w-0 flex-col rounded-[var(--radius-xl)] bg-surface p-5 shadow-[var(--shadow-card)] md:p-7">
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 text-sm text-muted">
                  <Clock className="size-4" aria-hidden /> {t.minutes} min · {WORKS.vat}
                </p>
                {t.recommended && (
                  <Tag tone="teal">
                    <BadgeCheck className="size-3.5" aria-hidden /> {UI.recommended}
                  </Tag>
                )}
              </div>
              {t.photo && (
                <div className="mt-5 aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] p-4" style={{ background: TONES[t.tone].well }}>
                  <ProductRender kind={t.kind} tone={t.tone} photo={t.photo} photoAlt={t.photoAlt} className="drop-shadow-[0_18px_30px_rgba(23,24,27,0.18)]" />
                </div>
              )}
              <div className="mt-4 flex flex-col items-center gap-1 text-center">
                <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{t.title}</h3>
                <p className="font-display text-5xl leading-none">€ {t.price}</p>
              </div>
              <p className="mt-2 text-sm text-muted">{t.focus}</p>
              <div className="mt-5 space-y-3 leading-relaxed">
                {t.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ul className="mt-6 flex-1 space-y-2 border-t border-line pt-5 text-sm">
                {t.includes.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-teal-deep" aria-hidden />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <a
                  href={whatsappBooking(t)}
                  target="_blank"
                  rel="noreferrer"
                  className={whatsappBookingClass('lg')}
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="size-4" aria-hidden /> {UI.book}
                  </span>
                  <span className="text-center">{t.title}</span>
                </a>
              </div>
            </RevealItem>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{CONSULTI.payment}</p>
      </section>

      <section className="container-page mt-24" aria-labelledby="faq-title">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <Reveal>
            <SectionLabel>{WORKS.faqLabel}</SectionLabel>
            <h2 id="faq-title" className="font-display mt-4 text-5xl leading-[0.9] md:text-7xl">
              {WORKS.faqTitle}
            </h2>
            <div className="mt-8 flex gap-3 rounded-[var(--radius-lg)] bg-teal-soft p-5 text-sm">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-teal-deep" aria-hidden />
              <p>
                <span className="font-semibold">{WORKS.ethicsLabel}</span>
                {CONSULTI.ethics}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="divide-y divide-line border-y border-line">
            {CONSULTI.faq.map((f, i) => (
              <details key={f.question} name="consulti-faq" className="group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-xs text-muted">
                      {pad(i + 1)} · {f.category}
                    </span>
                    <span className="mt-1 block text-lg font-semibold tracking-[-0.02em]">{f.question}</span>
                  </span>
                  <ChevronDown className="mt-1 size-5 shrink-0 text-muted transition-transform duration-[var(--duration-fast)] group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{f.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container-page mt-24">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-[var(--radius-xl)] bg-surface p-6 shadow-[var(--shadow-card)] md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-display text-4xl leading-none md:text-5xl">{WORKS.ctaTitle}</p>
            <p className="mt-3 max-w-lg text-muted">
              {WORKS.ctaBody}
            </p>
          </div>
          <ButtonLink to="/contatti" size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
            {WORKS.ctaButton}
          </ButtonLink>
        </Reveal>
      </section>
    </>
  )
}
