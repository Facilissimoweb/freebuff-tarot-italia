import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router'

import { PageHeader, Tag } from '../components/Bits'
import { EnquiryForm } from '../components/EnquiryForm'
import { SITE } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Contact() {
  useDocumentTitle('Contatti', 'Contatta Tarot Italia per prenotare un consulto online o dal vivo a Macerata.')
  const [params] = useSearchParams()
  return (
    <>
      <PageHeader eyebrow="Contatti" title="scrivimi la tua domanda" intro="Poche righe sono sufficienti. Compila il modulo: il messaggio si apre in WhatsApp già scritto e lo leggo personalmente." />
      <section className="container-page grid gap-14 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <EnquiryForm initialType={params.get('type') ?? undefined} />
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
      </section>
    </>
  )
}
