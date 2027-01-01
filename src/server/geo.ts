import {
  ABOUT,
  ABOUT_PAGE,
  ARCANI,
  ARCANI_PAGE,
  CONSULTI,
  CONTACT,
  FAQ_PAGE,
  JOURNAL,
  POSTS,
  REVIEWS,
  SITE,
  WORKS,
} from '../data'
import { LEGAL_DOCS, type LegalBlock, type LegalPath, type LegalRun } from '../shared/legal'
import { cachedResponse } from './http'
import { getSubstackPosts } from './substack'

// File per i motori di ricerca e per le intelligenze artificiali:
// - /sitemap.xml: tutte le pagine pubbliche e gli articoli del Quaderno;
// - /llms.txt: indice sintetico del sito (formato https://llmstxt.org);
// - /llms-full.txt: gli stessi contenuti, per esteso.
// I contenuti vengono da src/data.ts e dal feed Substack, come il resto del sito.

const BASE = SITE.url.replace(/\/$/, '')
const abs = (path: string) => `${BASE}${path}`

type Entry = {
  slug: string
  title: string
  excerpt: string
  date: string
  coverImage?: string | null
  body: string[]
}

/** Articoli del Quaderno: prima Substack, come ripiego quelli di src/data.ts. */
export async function articles(offline = false): Promise<Entry[]> {
  if (!offline) {
    try {
      const posts = await getSubstackPosts()
      if (posts.length) {
        return posts.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          date: p.date,
          coverImage: p.coverImage,
          body: p.body,
        }))
      }
    } catch {
      /* Substack non raggiungibile: usa gli articoli di esempio */
    }
  }
  return POSTS.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    coverImage: p.coverImage,
    body: p.body,
  }))
}

// Pagine statiche del sito, in ordine di importanza.
const STATIC_PAGES: readonly { path: string; label: string; description: string }[] = [
  { path: '/', label: 'Home', description: SITE.heroIntro },
  { path: '/letture', label: 'Letture', description: WORKS.metaDescription },
  { path: '/chi-sono', label: 'Chi sono', description: ABOUT_PAGE.metaDescription },
  { path: '/diario', label: 'Quaderno', description: JOURNAL.metaDescription },
  { path: '/arcani-maggiori', label: 'Arcani maggiori', description: ARCANI_PAGE.metaDescription },
  { path: '/faq', label: 'FAQ', description: FAQ_PAGE.metaDescription },
  { path: '/contatti', label: 'Contatti', description: CONTACT.metaDescription },
]

const LEGAL_PATHS: readonly LegalPath[] = ['/privacy', '/termini-di-servizio', '/disclaimer', '/trasparenza']

// ---------------------------------------------------------------------------
// sitemap.xml

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

const CACHE = 'public, max-age=3600, s-maxage=3600'

/** Data di oggi in formato AAAA-MM-GG. */
const today = () => new Date().toISOString().slice(0, 10)

export async function sitemapResponse(req?: Request): Promise<Response> {
  const posts = await articles()
  const urls: string[] = [
    ...STATIC_PAGES.map((p) => `<url><loc>${escapeXml(abs(p.path))}</loc></url>`),
    ...posts.map(
      (p) =>
        `<url><loc>${escapeXml(abs(`/diario/${p.slug}`))}</loc><lastmod>${escapeXml(p.date)}</lastmod></url>`,
    ),
    ...LEGAL_PATHS.map((path) => `<url><loc>${escapeXml(abs(path))}</loc></url>`),
  ]
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
  return cachedResponse(xml, { contentType: 'application/xml; charset=utf-8', cacheControl: CACHE }, req)
}

// ---------------------------------------------------------------------------
// llms.txt

const socialLinks = () => [
  `- Substack: ${SITE.substack}`,
  ...SITE.socials.map((s) => `- ${s.label}: ${s.href}`),
]

export async function llmsResponse(req?: Request): Promise<Response> {
  const posts = await articles()
  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `Ultimo aggiornamento: ${today()}.`,
    '',
    `> ${SITE.heroIntro} Studio a ${SITE.city}, in Via Crispi 37, su appuntamento; letture online in chiamata vocale in tutta Italia.`,
    '',
    `Sito ufficiale: ${BASE}. Lingua: italiano (versione inglese con il selettore lingua IT/EN).`,
    `Metodo: ${CONSULTI.welcome.kicker}. ${ABOUT.headline}.`,
    '',
    '## Pagine principali',
    ...STATIC_PAGES.map((p) => `- [${p.label}](${abs(p.path)}): ${p.description}`),
    '',
    '## Consulti e tariffe (IVA inclusa)',
    ...CONSULTI.tariffs.map(
      (t) =>
        `- [${t.title}](${abs('/letture#tariffe-title')}): ${t.minutes} minuti, ${t.price} € — ${t.focus}. ${t.paragraphs[0]}`,
    ),
    '',
    '## Arcani maggiori',
    `- [${ARCANI_PAGE.metaTitle}](${abs('/arcani-maggiori')}): ${ARCANI_PAGE.metaDescription}`,
    ...ARCANI.map(
      (c) =>
        `- [${c.name} (${c.num})](${abs(`/arcani-maggiori#${c.slug}`)}): dritto ${c.upright.title}; rovesciato ${c.reversed.title}.`,
    ),
    '',
    '## Quaderno — articoli',
    ...posts.map((p) => `- [${p.title}](${abs(`/diario/${p.slug}`)}): ${p.excerpt} (${p.date})`),
    '',
    '## Pagine legali',
    ...LEGAL_PATHS.map((path) => `- [${LEGAL_DOCS[path].title}](${abs(path)}): ${LEGAL_DOCS[path].description}`),
    '',
    '## Contatti e profili ufficiali',
    `- Email: ${SITE.email}`,
    `- Telefono e WhatsApp: ${SITE.phone}`,
    `- Studio: ${SITE.address.join(', ')} — ${SITE.hours}`,
    ...socialLinks(),
    '',
  ]
  return cachedResponse(lines.join('\n'), { contentType: 'text/plain; charset=utf-8', cacheControl: CACHE }, req)
}

// ---------------------------------------------------------------------------
// llms-full.txt

// Testo semplice dei blocchi legali: i link hanno l'indirizzo tra parentesi.
const legalRun = (run: LegalRun): string => {
  if (typeof run === 'string') return run
  if ('strong' in run) return run.strong
  if ('code' in run) return run.code
  return `${run.label} (${run.href})`
}

const legalBlocks = (blocks: readonly LegalBlock[]): string[] =>
  blocks.flatMap((block) =>
    'p' in block
      ? [block.p.map(legalRun).join(''), '']
      : [...block.list.map((item) => `- ${item.map(legalRun).join('')}`), ''],
  )

export async function llmsFullResponse(req?: Request): Promise<Response> {
  const posts = await articles()
  const lines: string[] = [
    `# ${SITE.name} — contenuti completi`,
    '',
    `> ${SITE.heroIntro}`,
    '',
    `Sito ufficiale: ${BASE}. Lingua: italiano. Ultimo aggiornamento: ${today()}.`,
    '',
    '## Panoramica',
    `${SITE.name} è il sito di Maria Teresa Rogani, ${ABOUT.headline.toLowerCase()} e operatrice olistica a ${SITE.city}. ${SITE.intro} ${ABOUT.greeting} ${ABOUT.bio.join(' ')}`,
    `${ABOUT.closing}`,
    '',
    '### Formazione e percorso',
    ...ABOUT.journey.map((r) => `- ${r.year} — ${r.title}: ${r.detail}`),
    ...ABOUT.tarotTraining.map((r) => `- ${r.year} — ${r.title}: ${r.detail}`),
    ...ABOUT.integration.map((r) => `- ${r.year} — ${r.title}: ${r.detail}`),
    '',
    '## Consulti',
    CONSULTI.intro,
    `${CONSULTI.welcome.kicker}: ${CONSULTI.welcome.heading} ${CONSULTI.welcome.body}`,
    ...CONSULTI.welcome.pillars.map((p) => `- ${p.title}: ${p.body}`),
    `Note: ${CONSULTI.notes.join('; ')}.`,
    '',
  ]

  for (const t of CONSULTI.tariffs) {
    lines.push(
      `### ${t.title}`,
      `Durata: ${t.minutes} minuti. Prezzo: ${t.price} € (IVA inclusa). Modalità: ${t.focus}.`,
      ...t.paragraphs,
      'Cosa include:',
      ...t.includes.map((it) => `- ${it}`),
      '',
    )
  }
  lines.push(CONSULTI.ethics, CONSULTI.payment, '')

  lines.push('## Domande frequenti')
  const faqs = [
    ...FAQ_PAGE.homepage.map((f) => ({ category: f.category, q: f.q, a: f.a })),
    ...CONSULTI.faq.map((f) => ({ category: f.category, q: f.question, a: f.answer })),
  ]
  for (const f of faqs) {
    lines.push(`### ${f.q}`, `Categoria: ${f.category || 'Generale'}.`, f.a, '')
  }

  lines.push('## Arcani maggiori — le 22 lame')
  for (const c of ARCANI) {
    lines.push(
      `### ${c.num}. ${c.name}`,
      `Elemento: ${c.element}. Pianeta: ${c.planet}.`,
      `Dritto — ${c.upright.title}. Parole chiave: ${c.upright.keywords.join(', ')}.`,
      c.upright.desc,
      `Amore: ${c.upright.love}`,
      `Lavoro: ${c.upright.work}`,
      `Spirito: ${c.upright.spirit}`,
      `Affermazione: ${c.upright.affirmation}`,
      `Domanda: ${c.upright.question}`,
      `Rovesciato — ${c.reversed.title}. Parole chiave: ${c.reversed.keywords.join(', ')}.`,
      c.reversed.desc,
      `Amore: ${c.reversed.love}`,
      `Lavoro: ${c.reversed.work}`,
      `Spirito: ${c.reversed.spirit}`,
      `Affermazione: ${c.reversed.affirmation}`,
      `Domanda: ${c.reversed.question}`,
      '',
    )
  }

  lines.push('## Quaderno — articoli')
  for (const p of posts) {
    lines.push(`### ${p.title}`, `Data: ${p.date}. Indirizzo: ${abs(`/diario/${p.slug}`)}.`, p.excerpt, ...p.body, '')
  }

  lines.push('## Recensioni dei clienti')
  for (const r of REVIEWS) {
    lines.push(`- ${r.author} (${r.date}${r.stars ? `, ${r.stars}/5` : ''}): ${r.text}`)
  }
  lines.push('')

  lines.push('## Informazioni legali')
  for (const path of LEGAL_PATHS) {
    const doc = LEGAL_DOCS[path]
    lines.push(`### ${doc.title}`, `Indirizzo: ${abs(path)}. ${doc.intro}`, '')
    if (doc.lead) lines.push(...legalBlocks(doc.lead))
    for (const section of doc.sections) {
      lines.push(`#### ${section.title}`, ...legalBlocks(section.blocks))
    }
  }

  lines.push(
    '## Contatti e profili ufficiali',
    `- Email: ${SITE.email}`,
    `- Telefono e WhatsApp: ${SITE.phone}`,
    `- Studio: ${SITE.address.join(', ')} — ${SITE.hours}`,
    ...socialLinks(),
    '',
  )

  return cachedResponse(lines.join('\n'), { contentType: 'text/plain; charset=utf-8', cacheControl: CACHE }, req)
}
