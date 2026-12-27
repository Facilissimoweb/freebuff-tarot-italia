import { ArrowRight } from 'lucide-react'

import { SectionLabel, Stat } from '../components/Bits'
import { ArrowLink, ButtonLink } from '../components/Button'
import { HeroCarousel } from '../components/HeroCarousel'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { ABOUT, CLIENTS_LINE, PROJECTS, SERVICES } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  const selected = PROJECTS.slice(0, 4)
  return (
    <>
      <HeroCarousel />

      <section className="container-page pt-24 md:pt-32" aria-labelledby="selected-title">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel index="01">Letture in evidenza</SectionLabel>
            <h2 id="selected-title" className="font-display mt-4 text-5xl leading-[0.9] md:text-7xl">
              le mie letture
            </h2>
          </div>
          <ArrowLink to="/letture">Tutte le {PROJECTS.length} letture</ArrowLink>
        </div>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {selected.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} index={i} size="lg" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page pt-24 md:pt-32" aria-labelledby="studio-title">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <SectionLabel index="02">Chi sono</SectionLabel>
            <h2 id="studio-title" className="font-display mt-4 text-5xl leading-[0.9] text-balance md:text-6xl">
              {ABOUT.headline.toLowerCase()}
            </h2>
          </div>
          <div className="md:pt-10">
            <p className="max-w-xl text-xl leading-snug tracking-[-0.01em]">{ABOUT.bio[1]}</p>
            <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.title} className="border-t border-line pt-4">
                  <p className="font-semibold tracking-[-0.01em]">{s.title}</p>
                  <p className="mt-1 text-sm text-muted">{s.body}</p>
                </li>
              ))}
            </ul>
            <ButtonLink to="/servizi" variant="outline" className="mt-10" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              Come lavoro
            </ButtonLink>
          </div>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
          {ABOUT.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
        <p className="mt-16 text-sm text-muted">{CLIENTS_LINE}</p>
      </section>
    </>
  )
}
