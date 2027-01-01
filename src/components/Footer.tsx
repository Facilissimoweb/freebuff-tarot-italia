import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { useContent } from '../lib/i18n'
import { ArrowLink, buttonClass } from './Button'
import { Logo } from './Logo'
import { ShareButtons } from './ShareButtons'

export function Footer() {
  const { SITE, NAV, UI, FORM } = useContent()
  return (
    <footer className="group/footer on-dark relative mt-24 overflow-hidden border-t border-line bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-top"
        style={{ backgroundImage: "url('/images/fanti.webp')" }}
      />
      {/* Velo scuro: tiene chiari i testi bianchi. Al passaggio del mouse diventa più scuro. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-scrim/50 transition-colors duration-700 group-hover/footer:bg-scrim/70" />
      {/* Il contenuto sta sopra immagine e velo. */}
      <div className="container-page relative grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="max-w-md md:col-span-2 lg:col-span-1">
          <Logo light className="mb-6 [&_img]:size-14" />
          <p className="font-display text-5xl leading-[0.85]">
            {UI.footerQ1}
            <br />
            {UI.footerQ2}
          </p>
          <ArrowLink to="/contatti" light className="mt-5">
            {UI.footerBook}
          </ArrowLink>
          <div className="mt-8 max-w-sm">
            <p className="text-sm font-medium text-white">{FORM.newsletterTitle}</p>
            <p className="mt-1 text-sm text-white/70">{FORM.newsletterText}</p>
            <a
              href={SITE.substackSubscribe}
              target="_blank"
              rel="noreferrer"
              className={buttonClass('substack', 'md', 'mt-4')}
            >
              <span>{FORM.newsletterCta}</span>
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
          <ShareButtons onDark className="mt-8" />
        </div>
        <nav aria-label={UI.footerNav}>
          <p className="mb-3 text-sm text-white/70">{UI.footerSite}</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/faq" className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                FAQ
              </Link>
            </li>
            <li>
              <a href="/arcani-maggiori" className="link-underline inline-flex min-h-10 min-w-10 items-center text-sm">
                {UI.arcani}
              </a>
            </li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 text-white/70">{UI.footerContacts}</p>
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
            {[...SITE.socials, { label: 'Substack', href: SITE.substack }].map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 items-center text-white/70 hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page relative border-t border-white/15 py-5 text-xs text-white/70">
        {/* pr-14 aggiunge 56px al padding del contenitore: riserva lo spazio del pulsante flottante "torna in cima", in basso a destra. */}
        <div className="flex flex-wrap items-center justify-between gap-2 pr-14">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {UI.footerCredit}
          </p>
          <nav aria-label={UI.legalNav} className="flex flex-wrap gap-x-5">
            <Link to="/privacy" className="link-underline inline-flex min-h-10 items-center">
              {UI.privacyLink}
            </Link>
            <Link to="/termini-di-servizio" className="link-underline inline-flex min-h-10 items-center">
              {UI.termsLink}
            </Link>
            <Link to="/disclaimer" className="link-underline inline-flex min-h-10 items-center">
              {UI.disclaimerLink}
            </Link>
            <Link to="/trasparenza" className="link-underline inline-flex min-h-10 items-center">
              {UI.trasparenzaLink}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
