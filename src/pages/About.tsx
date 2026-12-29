import { ArrowRight } from 'lucide-react'

import { PageHeader, SectionLabel, Stat } from '../components/Bits'
import { ButtonLink } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { ABOUT, SITE } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function About() {
  useDocumentTitle('Chi sono', 'Chi è Maria Teresa Rogani, tarologa e operatrice olistica a Macerata: percorso, metodo e riconoscimenti.')
  return (
    <>
      <PageHeader eyebrow={`Chi sono · ${SITE.name}`} title={ABOUT.headline.toLowerCase()} />
      <figure className="mt-12">
        <img src="/images/amore-e-altre-sciocchezze.webp" alt="Amore e altre sciocchezze" width={2944} height={1648} className="block h-auto w-full" decoding="async" />
      </figure>
      <section className="container-page grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Reveal>
          <figure>
            <div className="aspect-[3/4] overflow-hidden rounded-[var(--radius-xl)] bg-mist flex items-center justify-center p-8">
              <img src={SITE.logo} alt="Logo di Tarot Italia dal 2012" width={512} height={512} className="max-h-full max-w-full rounded-full object-contain" decoding="async" />
            </div>
            <figcaption className="mt-3 text-sm text-muted">Logo di {SITE.name}</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 md:pt-6">
          {ABOUT.bio.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-2xl leading-snug tracking-[-0.015em]' : 'max-w-xl leading-relaxed text-muted'}>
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

      <section className="container-page mt-24 grid gap-12 md:grid-cols-2" aria-label="Percorso e formazione">
        <Reveal>
          <SectionLabel index="01">Percorso</SectionLabel>
          <ol className="mt-6 border-t border-line">
            {ABOUT.timeline.map((t) => (
              <li key={t.years} className="grid grid-cols-1 gap-4 border-b border-line py-4 text-sm md:grid-cols-[8.5rem_minmax(0,1fr)]">
                <span className="text-muted tabular-nums">{t.years}</span>
                <span>
                  <span className="block font-medium">{t.title}</span>
                  <span className="text-muted">{t.place}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionLabel index="02">Formazione e tappe</SectionLabel>
          <ul className="mt-6 border-t border-line">
            {ABOUT.recognition.map((r) => (
              <li key={r.title + r.year} className="grid grid-cols-1 gap-4 border-b border-line py-4 text-sm md:grid-cols-[5rem_minmax(0,1fr)]">
                <span className="text-muted tabular-nums">{r.year}</span>
                <span>
                  <span className="block font-medium">{r.title}</span>
                  <span className="text-muted">{r.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="container-page mt-24" aria-labelledby="closing-title">
        <Reveal>
        <SectionLabel index="03">
          <span id="closing-title">Dalla ricerca iconografica all’incontro individuale</span>
        </SectionLabel>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{ABOUT.closing}</p>
        <div className="mt-12 flex justify-center">
          <ButtonLink to="/contatti" size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
            Prenota un consulto
          </ButtonLink>
        </div>
        </Reveal>
      </section>
    </>
  )
}
