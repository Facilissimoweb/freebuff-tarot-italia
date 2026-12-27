import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react'
import { SectionLabel, Stat, Tag } from '../components/Bits'
import { ArrowLink, ButtonLink } from '../components/Button'
import { HeroCarousel } from '../components/HeroCarousel'
import { ProductRender } from '../components/ProductRender'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { ABOUT, CLIENTS_LINE, CONSULTI, PROJECTS, SERVICES, TONES, whatsappBooking, type Consulto } from '../data'
import { pad } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/** Titolo di sezione: numero, etichetta, titolo grande e link a destra. */
function SectionHead({ id, index, label, title, action }: { id: string; index: string; label: string; title: string; action: { to: string; text: string } }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <SectionLabel index={index}>{label}</SectionLabel>
        <h2 id={id} className="font-display mt-4 text-5xl leading-[0.9] md:text-7xl">
          {title}
        </h2>
      </div>
      <ArrowLink to={action.to}>{action.text}</ArrowLink>
    </div>
  )
}

/** Un consulto come card: stessa forma delle card delle letture. */
function ConsultoCard({ consulto, index }: { consulto: Consulto; index: number }) {
  return (
    <article className="group relative">
      <a href={whatsappBooking(consulto)} target="_blank" rel="noreferrer" className="block rounded-[var(--radius-lg)]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)]" style={{ background: TONES[consulto.tone].well }}>
          <div className="absolute inset-[8%] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.04] group-hover:-rotate-1">
            <ProductRender kind="puck" tone={consulto.tone} photo={consulto.photo} />
          </div>
          <span className="absolute top-4 left-4 text-xs font-medium text-muted tabular-nums">{pad(index + 1)}</span>
          {consulto.recommended && (
            <Tag tone="teal" className="absolute top-3 right-3">
              <BadgeCheck className="size-3.5" aria-hidden /> Il più scelto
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
          <span className="pt-0.5 text-sm whitespace-nowrap text-muted tabular-nums">€ {consulto.price}</span>
        </div>
      </a>
    </article>
  )
}

export function Home() {
  useDocumentTitle()
  const selected = PROJECTS.slice(0, 4)
  return (
    <>
      <HeroCarousel />

      <section className="container-page pt-24 md:pt-32" aria-labelledby="selected-title">
        <SectionHead id="selected-title" index="01" label="Letture in evidenza" title="le mie letture" action={{ to: '/letture', text: `Tutte le ${PROJECTS.length} letture` }} />
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {selected.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} index={i} size="lg" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page pt-24 md:pt-32" aria-labelledby="consulenze-title">
        <SectionHead id="consulenze-title" index="02" label="Tariffe trasparenti" title="i consulti" action={{ to: '/letture', text: 'Vedi il tariffario completo' }} />
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {CONSULTI.tariffs.map((t, i) => (
            <Reveal key={t.id} delay={(i % 2) * 0.08}>
              <ConsultoCard consulto={t} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page pt-24 md:pt-32" aria-labelledby="studio-title">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <SectionLabel index="03">Chi sono</SectionLabel>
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
