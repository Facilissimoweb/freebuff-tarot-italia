import { Link } from 'react-router'

import { NAV, SITE } from '../data'
import { ArrowLink } from './Button'
import { Logo } from './Logo'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="group/footer on-dark relative mt-24 overflow-hidden border-t border-line bg-ink text-white">
      {/* Immagine di fondo. Al passaggio del mouse si ingrandisce un poco. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover/footer:scale-105"
        style={{ backgroundImage: "url('/images/fanti.webp')" }}
      />
      {/* Velo scuro: tiene chiari i testi bianchi. Al passaggio del mouse diventa più scuro. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-scrim/50 transition-colors duration-700 group-hover/footer:bg-scrim/70" />
      {/* I due blocchi sono relative: così stanno sopra canvas e velo. */}
      <div className="container-page relative grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="max-w-md md:col-span-2 lg:col-span-1">
          <Logo light className="mb-6 [&_img]:size-14" />
          <p className="font-display text-5xl leading-[0.85]">
            hai una domanda
            <br />
            da fare alle carte?
          </p>
          <ArrowLink to="/contatti" light className="mt-5">
            Prenota una lettura
          </ArrowLink>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
        <nav aria-label="Piè di pagina">
          <p className="mb-3 text-sm text-white/70">Sito</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/styleguide" className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                Guida di stile
              </Link>
            </li>
            <li>
              <Link to="/faq" className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                FAQ
              </Link>
            </li>
            <li>
              <a href="/arcani-maggiori.html" className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                Arcani maggiori
              </a>
            </li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 text-white/70">Contatti</p>
          <address className="not-italic leading-relaxed">
            {SITE.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <a href={`mailto:${SITE.email}`} className="link-underline mt-3 inline-flex min-h-10 items-center">
            {SITE.email}
          </a>
          <div className="mt-1 flex flex-wrap gap-x-5">
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="link-underline inline-flex min-h-10 items-center">
              {SITE.phone}
            </a>
            <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 items-center">
              WhatsApp
            </a>
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-5">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 items-center text-white/70 hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page relative flex flex-wrap items-center justify-between gap-2 border-t border-white/15 py-5 text-xs text-white/70">
        <p>
          © {new Date().getFullYear()} {SITE.name}. Maria Teresa Rogani, lettrice di tarocchi.
        </p>
        <nav aria-label="Legale" className="flex flex-wrap gap-x-5">
          <Link to="/privacy" className="link-underline inline-flex min-h-10 items-center">
            Privacy e cookie
          </Link>
          <Link to="/termini-di-servizio" className="link-underline inline-flex min-h-10 items-center">
            Termini di servizio
          </Link>
          <Link to="/disclaimer" className="link-underline inline-flex min-h-10 items-center">
            Disclaimer
          </Link>
        </nav>
      </div>
    </footer>
  )
}
