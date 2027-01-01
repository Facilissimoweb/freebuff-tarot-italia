// Dati strutturati schema.org condivisi tra il sito React (browser) e il
// contenuto HTML scritto dal server (src/server/pages.ts), così restano uguali.

type SiteRef = { url: string }

/** OfferCatalog di /letture: i consulti con durata, prezzo e descrizione. */
export function offerCatalogLd(
  site: SiteRef,
  tariffs: readonly { title: string; paragraphs: readonly string[]; price: number; focus: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Consulti di tarocchi — Tarot Italia dal 2012',
    url: `${site.url}/letture`,
    provider: { '@id': `${site.url}/#business` },
    itemListElement: tariffs.map((t, i) => ({
      '@type': 'Offer',
      position: i + 1,
      name: t.title,
      description: t.paragraphs.join(' '),
      price: t.price,
      priceCurrency: 'EUR',
      url: `${site.url}/letture`,
      itemOffered: {
        '@type': 'Service',
        name: t.title,
        serviceType: 'Lettura di tarocchi',
        description: t.focus,
        provider: { '@id': `${site.url}/#business` },
      },
    })),
  }
}

/** AboutPage di /chi-sono con la scheda Person di Maria Teresa Rogani. */
export function aboutPageLd(
  site: SiteRef & { designer: string; substack: string; socials: readonly { href: string }[] },
  about: { headline: string; bio: readonly string[] },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${site.url}/chi-sono`,
    inLanguage: 'it-IT',
    mainEntity: {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: site.designer,
      jobTitle: about.headline,
      description: about.bio.join(' '),
      url: `${site.url}/chi-sono`,
      worksFor: { '@id': `${site.url}/#business` },
      knowsAbout: ['Tarocchi', 'Cartomanzia', 'Tarologia', 'Arcani maggiori', 'Reiki', 'Mindfulness'],
      sameAs: [site.substack, ...site.socials.map((s) => s.href)],
    },
  }
}

/** Blog del Quaderno (/diario). */
export function blogLd(site: SiteRef, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Quaderno — Tarot Italia dal 2012',
    description,
    url: `${site.url}/diario`,
    inLanguage: 'it-IT',
    publisher: { '@id': `${site.url}/#business` },
  }
}

/** ContactPage di /contatti. */
export function contactPageLd(site: SiteRef, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contatti — Tarot Italia dal 2012',
    description,
    url: `${site.url}/contatti`,
    inLanguage: 'it-IT',
    mainEntity: { '@id': `${site.url}/#business` },
  }
}

/** FAQPage: le domande frequenti con le risposte. */
export function faqPageLd(items: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/** Article di un articolo del Quaderno. */
export function articleLd(opts: {
  site: SiteRef & { designer: string }
  url: string
  image: string
  title: string
  excerpt: string
  date: string
  language: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.excerpt,
    datePublished: opts.date,
    dateModified: opts.date,
    inLanguage: opts.language,
    image: [opts.image],
    mainEntityOfPage: opts.url,
    url: opts.url,
    author: { '@type': 'Person', name: opts.site.designer, url: `${opts.site.url}/chi-sono` },
    publisher: { '@id': `${opts.site.url}/#business` },
  }
}
