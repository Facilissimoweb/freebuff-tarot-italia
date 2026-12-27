import { ArrowLeft, ArrowRight, Award, Expand } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { AppreciateButton } from '../components/Appreciate'
import { SectionLabel, SpecList, Stat, Tag } from '../components/Bits'
import { ArrowLink, ButtonLink } from '../components/Button'
import { Lightbox } from '../components/Overlay'
import { ProductRender } from '../components/ProductRender'
import { Reveal } from '../components/Reveal'
import { PROJECTS, TONES } from '../data'
import { pad } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const project = PROJECTS[index]
  const [viewer, setViewer] = useState<number | null>(null)
  useDocumentTitle(project?.title ?? 'Lettura non trovata')
  if (!project) return <NotFound what="lettura" />
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const tone = TONES[project.tone]

  return (
    <article>
      <header className="container-page pt-24 md:pt-28">
        <Link to="/letture" className="link-underline inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Tutte le letture
        </Link>
        <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] md:aspect-[16/8]" style={{ background: tone.well }}>
          <div className="absolute inset-[6%] animate-float">
            <ProductRender kind={project.kind} tone={project.tone} angle={project.views[0].angle} mark={project.mark} photo={project.heroPhoto ?? project.views[0].photo} focus label={project.views[0].caption} />
          </div>
          <span className="absolute top-5 left-5 text-sm text-muted tabular-nums">
            {pad(index + 1)} / {pad(PROJECTS.length)}
          </span>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end">
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <Tag>{project.category}</Tag>
              {project.award && (
                <Tag tone="teal">
                  <Award className="size-3.5" aria-hidden />
                  {project.award}
                </Tag>
              )}
            </div>
            <h1 className="font-display text-hero">{project.title.toLowerCase()}</h1>
          </div>
          <div className="space-y-5">
            <p className="text-xl leading-snug tracking-[-0.01em]">{project.tagline}</p>
            <AppreciateButton slug={project.slug} title={project.title} />
          </div>
        </div>
      </header>

      <section className="container-page mt-20 grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" aria-label="Panoramica">
        <SpecList
          items={[
            { label: 'Modalità', value: project.client },
            { label: 'Durata', value: project.year },
            { label: 'Cosa include', value: project.role.join(', ') },
            { label: 'Mazzi e strumenti', value: project.materials.join(', ') },
            { label: 'Quando', value: project.duration },
          ]}
        />
        <div className="space-y-10">
          <p className="text-2xl leading-snug tracking-[-0.015em]">{project.summary}</p>
          {(
            [
              ['La domanda', project.challenge],
              ['Come si svolge', project.approach],
              ['Cosa porti a casa', project.outcome],
            ] as const
          ).map(([title, body], i) => (
            <Reveal key={title}>
              <SectionLabel index={pad(i + 1)}>{title}</SectionLabel>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page mt-20" aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="sr-only">
          Galleria
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {project.views.map((v, i) => (
            <Reveal key={v.caption} className={i === 0 && project.views.length % 2 === 1 ? 'md:col-span-2' : undefined}>
              <figure>
                <button
                  type="button"
                  onClick={() => setViewer(i)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] md:aspect-auto md:h-[min(56vw,560px)]"
                  style={{ background: TONES[v.tone].well }}
                >
                  <span className="sr-only">{`Apri immagine: ${v.caption}`}</span>
                  <div className="absolute inset-[10%] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]">
                    <ProductRender kind={v.kind} tone={v.tone} angle={v.angle} mark={project.mark} photo={v.photo} />
                  </div>
                  <span className="round absolute right-4 bottom-4 inline-flex size-10 items-center justify-center rounded-full bg-surface/90 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="size-4" aria-hidden />
                  </span>
                </button>
                <figcaption className="mt-3 text-sm text-muted">{v.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page mt-20" aria-labelledby="process-title">
        <SectionLabel>Il percorso</SectionLabel>
        <h2 id="process-title" className="sr-only">
          Il percorso
        </h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {project.process.map((s, i) => (
            <li key={s.title} className="rounded-[var(--radius-lg)] bg-surface p-6 shadow-[var(--shadow-card)]">
              <span className="text-sm text-muted tabular-nums">{pad(i + 1)}</span>
              <p className="mt-6 text-lg font-semibold tracking-[-0.02em]">{s.title}</p>
              <p className="mt-1 text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {project.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </section>

      <nav aria-label="Prossima lettura" className="container-page mt-24">
        <Link to={`/letture/${next.slug}`} className="group grid items-center gap-6 rounded-[var(--radius-xl)] p-6 transition-colors md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-10" style={{ background: TONES[next.tone].well }}>
          <div>
            <p className="text-sm text-muted">Prossima lettura</p>
            <p className="font-display mt-2 text-6xl leading-none md:text-8xl">{next.title.toLowerCase()}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium">
              {next.client} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </p>
          </div>
          <div className="h-48 md:h-64">
            <ProductRender kind={next.kind} tone={next.tone} angle={next.views[0].angle} mark={next.mark} photo={next.views[0].photo} />
          </div>
        </Link>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ArrowLink to="/letture">Torna a tutte le letture</ArrowLink>
          <ButtonLink to={`/contatti?type=${encodeURIComponent('Lettura generale')}`}>Prenota una lettura</ButtonLink>
        </div>
      </nav>

      <Lightbox open={viewer != null} index={viewer ?? 0} count={project.views.length} onIndex={setViewer} onClose={() => setViewer(null)} caption={project.views[viewer ?? 0].caption}>
        {viewer != null && <ProductRender kind={project.views[viewer].kind} tone={project.views[viewer].tone} angle={project.views[viewer].angle} mark={project.mark} photo={project.views[viewer].photo} label={project.views[viewer].caption} />}
      </Lightbox>
    </article>
  )
}
