import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, SquareParking } from 'lucide-react'
import { useSearchParams } from 'react-router'

import { PageHeader, SectionLabel, Tag } from '../components/Bits'
import { ArrowLink } from '../components/Button'
import { EnquiryForm } from '../components/EnquiryForm'
import { Reveal, RevealItem } from '../components/Reveal'
import { MAPS, PARKINGS, SITE } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Contact() {
  useDocumentTitle('Contatti', 'Contatta Tarot Italia per prenotare un consulto online o dal vivo a Macerata.')
  const [params] = useSearchParams()
  return (
    <>
      <PageHeader eyebrow="Contatti" title="scrivimi la tua domanda" intro="Poche righe sono sufficienti. Compila il modulo: il messaggio si apre in WhatsApp già scritto e lo leggo personalmente." />
      <section className="container-page grid gap-14 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Reveal>
          <EnquiryForm initialType={params.get('type') ?? undefined} />
        </Reveal>
        <Reveal delay={0.1}>
        <aside className="space-y-8 text-sm md:border-l md:border-line md:pl-10" aria-label="Recapiti">
          <Tag tone="teal">{SITE.availability}</Tag>
          <ul className="space-y-3">
            <li>
              <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center gap-2.5">
                <Mail className="size-4 text-muted" aria-hidden />
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="link-underline inline-flex min-h-10 items-center gap-2.5">
                <Phone className="size-4 text-muted" aria-hidden />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 items-center gap-2.5">
                <MessageCircle className="size-4 text-muted" aria-hidden />
                WhatsApp
              </a>
            </li>
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
              <address className="not-italic leading-relaxed">
                {SITE.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </li>
          </ul>
          <p className="text-muted">{SITE.hours}</p>
          <div>
            <p className="font-medium">Cosa succede dopo</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-muted">
              <li>Ti rispondo con qualche domanda.</li>
              <li>Fissiamo insieme l’appuntamento, online o dal vivo.</li>
              <li>Ricevi i dettagli per collegarti o l’indirizzo dell’incontro.</li>
            </ol>
          </div>
        </aside>
        </Reveal>
      </section>

      <section className="container-page mt-24 md:mt-32" aria-labelledby="parcheggi-title">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>{PARKINGS.kicker}</SectionLabel>
            <h2 id="parcheggi-title" className="font-display mt-4 text-5xl leading-[0.9] md:text-7xl">
              {PARKINGS.title}
            </h2>
          </div>
          <ArrowLink to={MAPS.parking} external>
            {PARKINGS.searchLabel}
          </ArrowLink>
        </Reveal>
        <Reveal>
          <p className="max-w-2xl leading-relaxed text-muted">{PARKINGS.intro}</p>
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {PARKINGS.list.map((p, i) => (
            <RevealItem key={p.name} delay={(i % 2) * 0.06}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className={cx(
                  'group flex h-full gap-3 rounded-[var(--radius-lg)] border bg-surface p-5 transition-colors duration-[var(--duration-fast)] hover:border-line-strong',
                  p.closest ? 'border-teal' : 'border-line',
                )}
              >
                <SquareParking className="mt-0.5 size-4 shrink-0 text-teal-deep" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium">{p.name}</span>
                    {p.closest && <Tag tone="teal">Più vicino</Tag>}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">{p.address}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{p.note}</span>
                </span>
                <ArrowUpRight
                  className="mt-0.5 size-4 shrink-0 text-muted transition-transform duration-[var(--duration-base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
            </RevealItem>
          ))}
        </ul>
      </section>
    </>
  )
}
