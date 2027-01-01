import { ArrowRight } from 'lucide-react'
import { useMemo } from 'react'

import { PageHeader, SectionLabel, Stat } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { useContent } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { aboutPageLd } from '../shared/schema'

type Entry = { year: string; title: string; detail: string }

/** Elenco di voci di formazione: anno a sinistra, titolo e dettaglio a destra. */
export function TrainingList({ items, wide, compact }: { items: readonly Entry[]; wide?: boolean; compact?: boolean }) {
  return (
    <ul className={compact ? 'mt-4 border-t border-line' : 'mt-6 border-t border-line'}>
      {items.map((r) => (
        <li
          key={r.title + r.year}
          className={`grid grid-cols-1 gap-x-4 gap-y-1 border-b border-line text-sm ${compact ? 'py-3' : 'py-4'} ${wide ? 'md:grid-cols-[8.5rem_minmax(0,1fr)]' : 'md:grid-cols-[5.5rem_minmax(0,1fr)]'}`}
        >
          <span className="text-muted tabular-nums">{r.year}</span>
          <span>
            <span className="block font-medium">{r.title}</span>
            <span className="text-muted">{r.detail}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

export function About() {
  const { ABOUT, ABOUT_PAGE, SITE } = useContent()
  const jsonLd = useMemo(() => aboutPageLd(SITE, ABOUT), [ABOUT, SITE])
  useDocumentTitle(ABOUT_PAGE.metaTitle, ABOUT_PAGE.metaDescription, jsonLd)
  return (
    <>
      <PageHeader eyebrow={ABOUT_PAGE.eyebrow} title={ABOUT.headline}>
        <p className="mt-6 text-base tracking-[0.04em] text-muted">{ABOUT_PAGE.signature}</p>
      </PageHeader>
      <figure className="mt-12">
        <img src="/images/amore-e-altre-sciocchezze.webp" alt={ABOUT_PAGE.photoAlt} width={2944} height={1648} className="block h-auto w-full" decoding="async" />
      </figure>
      <section className="container-page grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Reveal>
          <figure>
            <div className="aspect-[3/4] overflow-hidden rounded-[var(--radius-xl)] bg-mist flex items-center justify-center p-8">
              <img src={SITE.logo} alt={ABOUT_PAGE.logoCaption} width={512} height={512} className="max-h-full max-w-full rounded-full object-contain" decoding="async" />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{ABOUT_PAGE.logoCaption}</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 md:pt-6">
          <h2 className="font-display text-3xl leading-tight tracking-[-0.02em] md:text-4xl">{ABOUT.greeting}</h2>
          {ABOUT.bio.map((p, i) => (
            <p key={i} className="max-w-xl text-lg leading-relaxed text-muted">
              {p}
            </p>
          ))}
          <div className="grid grid-cols-2 gap-6 pt-8">
            {ABOUT.stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container-page mt-24 grid gap-12 md:grid-cols-2" aria-label={ABOUT_PAGE.journeyAria}>
        <Reveal>
          <SectionLabel index="01">{ABOUT_PAGE.journeyLabel}</SectionLabel>
          <TrainingList items={ABOUT.journey} wide />
        </Reveal>
        <Reveal delay={0.1}>
          <SectionLabel index="02">{ABOUT_PAGE.tarotLabel}</SectionLabel>
          <TrainingList items={ABOUT.tarotTraining} />
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-2">
          <SectionLabel index="03">{ABOUT_PAGE.integrationLabel}</SectionLabel>
          <TrainingList items={ABOUT.integration} />
        </Reveal>
      </section>

      <section className="container-page mt-24" aria-labelledby="closing-title">
        <Reveal>
          <div className="rounded-[var(--radius-xl)] border border-line bg-mist p-8 md:p-12">
            <SectionLabel>
              <span id="closing-title">{ABOUT_PAGE.closingLabel}</span>
            </SectionLabel>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{ABOUT.closing}</p>
            <div className="mt-8">
              <ButtonLink to="/contatti" size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                {ABOUT_PAGE.cta}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
