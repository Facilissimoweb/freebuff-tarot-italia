import {
  ABOUT,
  ABOUT_PAGE,
  CONSULTI,
  CONTACT,
  FAQ_PAGE,
  HOME,
  JOURNAL,
  NOT_FOUND,
  PARKINGS,
  REVIEWS,
  SITE,
  WORKS,
} from '../data'
import { aboutPageLd, articleLd, blogLd, contactPageLd, faqPageLd, offerCatalogLd } from '../shared/schema'
import { articles } from './geo'
import { DEFAULT_IMAGE, escapeHtml as esc, injectMeta } from './meta'

// Contenuto HTML lato server delle pagine del sito (SEO e GEO).
// I robot che non eseguono JavaScript (molti bot delle intelligenze
// artificiali) leggono così titolo, descrizione, link e testi chiave.
// Appena React parte, sostituisce questo contenuto dentro #root.

type Built = {
  status: number
  title: string
  description: string
  path: string
  type: 'website' | 'article'
  jsonLd?: Record<string, unknown>
  noindex?: boolean
  body: string
}

// ---------------------------------------------------------------------------
// Frammenti HTML

const link = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`
const p = (text: string) => `<p>${esc(text)}</p>`
const telHref = `tel:${SITE.phone.replace(/\s/g, '')}`

const NAV_LINKS: readonly (readonly [string, string])[] = [
  ['/', 'Home'],
  ['/letture', 'Letture'],
  ['/chi-sono', 'Chi sono'],
  ['/diario', 'Quaderno'],
  ['/arcani-maggiori', 'Arcani maggiori'],
  ['/faq', 'FAQ'],
  ['/contatti', 'Contatti'],
]

/** Intestazione e piè di pagina comuni a tutte le pagine scritte dal server. */
function wrap(body: string): string {
  return [
    '<div class="prerender">',
    '<header>',
    `<p><strong>${esc(SITE.name)}</strong> · ${esc(SITE.role)}</p>`,
    `<nav aria-label="Pagine del sito"><ul>${NAV_LINKS.map(
      ([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`,
    ).join('')}</ul></nav>`,
    '</header>',
    '<main>',
    body,
    '</main>',
    '<footer>',
    `<p>${esc(SITE.name)} · ${esc(SITE.address.join(', '))} · ${esc(SITE.hours)}</p>`,
    `<p>Email: ${link(`mailto:${SITE.email}`, SITE.email)} · Telefono e WhatsApp: ${link(telHref, SITE.phone)}</p>`,
    '<p><a href="/privacy">Privacy e cookie</a> · <a href="/termini-di-servizio">Termini di servizio</a> · <a href="/disclaimer">Disclaimer</a></p>',
    '</footer>',
    '</div>',
  ].join('')
}

// ---------------------------------------------------------------------------
// Domande frequenti (le stesse di /faq) e pagine legali

const faqItems = [
  ...FAQ_PAGE.homepage.map((f) => ({ category: f.category, q: f.q, a: f.a })),
  ...CONSULTI.faq.map((f) => ({ category: f.category, q: f.question, a: f.answer })),
]

const LEGAL_PAGES = {
  '/privacy': {
    title: 'Informativa sulla privacy',
    description: 'Informativa sulla privacy e sui cookie di tarotitalia.com, in conformità al GDPR.',
    text: 'Come tratto i dati personali raccolti su tarotitalia.com, in conformità al GDPR. Per richieste scrivi a info@tarotitalia.com. Titolare: Maria Teresa Rogani — Tarot Italia, Via Crispi 37, 62100 Macerata (P.IVA 02136780430).',
  },
  '/termini-di-servizio': {
    title: 'Termini di servizio',
    description: 'Termini di servizio di Tarot Italia.',
    text: 'Condizioni di vendita e di servizio per i consulti, i contenuti digitali e i beni di Tarot Italia. Consensi, recesso e canali di assistenza ufficiali.',
  },
  '/disclaimer': {
    title: 'Disclaimer legale',
    description: 'Disclaimer legale, deontologia e limiti del servizio olistico.',
    text: 'Deontologia, limiti del servizio e responsabilità. Pratiche olistiche disciplinate dalla Legge 4/2013: nessuna diagnosi, nessuna terapia e nessuna sostituzione di medici, psicologi o professionisti legali.',
  },
} as const

type LegalPath = keyof typeof LEGAL_PAGES

// ---------------------------------------------------------------------------
// Pagine

async function buildHome(offline: boolean): Promise<Built> {
  const latest = (await articles(offline)).slice(0, 3)
  const body = [
    '<h1>Letture di tarocchi online e dal vivo</h1>',
    p(SITE.heroIntro),
    `<p>${esc(SITE.intro)} ${esc(ABOUT.greeting)}</p>`,

    '<section>',
    '<h2>I consulti</h2>',
    p(CONSULTI.intro),
    `<ul>${CONSULTI.tariffs
      .map(
        (t) =>
          `<li><a href="/letture"><strong>${esc(t.title)}</strong></a> — ${t.minutes} min, ${t.price} € (IVA inclusa), ${esc(t.focus)}. ${esc(t.paragraphs[0])}</li>`,
      )
      .join('')}</ul>`,
    '<p><a href="/letture">Tariffe e dettagli dei consulti</a></p>',
    '</section>',

    '<section>',
    '<h2>Chi sono</h2>',
    `<p>${esc(ABOUT.headline)}. ${esc(HOME.aboutBody)}</p>`,
    p(ABOUT.bio.join(' ')),
    p(ABOUT.closing),
    '<p><a href="/chi-sono">Percorso e formazione di Maria Teresa Rogani</a></p>',
    '</section>',

    '<section>',
    '<h2>Dal quaderno</h2>',
    `<ul>${latest
      .map((a) => `<li><a href="/diario/${esc(a.slug)}">${esc(a.title)}</a> — ${esc(a.excerpt)}</li>`)
      .join('')}</ul>`,
    '<p><a href="/diario">Tutte le note del quaderno</a></p>',
    '</section>',

    '<section>',
    '<h2>Domande frequenti</h2>',
    ...FAQ_PAGE.homepage.slice(0, 3).map((f) => `<h3>${esc(f.q)}</h3>${p(f.a)}`),
    '<p><a href="/faq">Tutte le domande frequenti</a></p>',
    '</section>',

    '<section>',
    '<h2>Recensioni</h2>',
    `<ul>${REVIEWS.slice(0, 3)
      .map((r) => `<li>«${esc(r.text)}» — ${esc(r.author)}</li>`)
      .join('')}</ul>`,
    '</section>',
  ].join('')
  return {
    status: 200,
    title: SITE.role,
    description: HOME.metaDescription,
    path: '/',
    type: 'website',
    body: wrap(body),
  }
}

function buildWorks(): Built {
  const body = [
    `<h1>${esc(WORKS.title)}</h1>`,
    p(CONSULTI.intro),
    `<ul>${CONSULTI.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`,

    '<section>',
    `<h2>${esc(CONSULTI.welcome.kicker)}</h2>`,
    `<p><strong>${esc(CONSULTI.welcome.heading)}</strong></p>`,
    p(CONSULTI.welcome.body),
    `<ul>${CONSULTI.welcome.pillars
      .map((x) => `<li><strong>${esc(x.title)}</strong>: ${esc(x.body)}</li>`)
      .join('')}</ul>`,
    '</section>',

    '<section>',
    '<h2>Tariffe e consulti</h2>',
    ...CONSULTI.tariffs.map((t) =>
      [
        '<article>',
        `<h3>${esc(t.title)}</h3>`,
        `<p>${t.minutes} minuti · ${t.price} € IVA inclusa · ${esc(t.focus)}${t.recommended ? ' · Il più scelto' : ''}</p>`,
        ...t.paragraphs.map((x) => p(x)),
        `<ul>${t.includes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`,
        '</article>',
      ].join(''),
    ),
    `<p>${esc(CONSULTI.payment)}</p>`,
    '<p><a href="/contatti">Prenota il tuo consulto</a></p>',
    '</section>',

    '<section>',
    '<h2>Domande frequenti sui consulti</h2>',
    ...CONSULTI.faq.map((f) => `<h3>${esc(f.question)}</h3>${p(f.answer)}`),
    `<p>${esc(CONSULTI.ethics)}</p>`,
    '<p><a href="/faq">Tutte le domande frequenti</a></p>',
    '</section>',
  ].join('')
  return {
    status: 200,
    title: WORKS.metaTitle,
    description: WORKS.metaDescription,
    path: '/letture',
    type: 'website',
    jsonLd: offerCatalogLd(SITE, CONSULTI.tariffs),
    body: wrap(body),
  }
}

function buildAbout(): Built {
  const training = (items: readonly { year: string; title: string; detail: string }[]) =>
    `<ul>${items.map((r) => `<li>${esc(r.year)} — <strong>${esc(r.title)}</strong>: ${esc(r.detail)}</li>`).join('')}</ul>`
  const body = [
    `<h1>${esc(ABOUT.headline)}</h1>`,
    `<p><strong>${esc(ABOUT.greeting)}</strong></p>`,
    ...ABOUT.bio.map((x) => p(x)),
    `<ul>${ABOUT.stats.map((s) => `<li><strong>${esc(s.value)}</strong> — ${esc(s.label)}</li>`).join('')}</ul>`,
    p(ABOUT.closing),
    '<section>',
    `<h2>${esc(ABOUT_PAGE.journeyLabel)}</h2>`,
    training(ABOUT.journey),
    '</section>',
    '<section>',
    `<h2>${esc(ABOUT_PAGE.tarotLabel)}</h2>`,
    training(ABOUT.tarotTraining),
    '</section>',
    '<section>',
    `<h2>${esc(ABOUT_PAGE.integrationLabel)}</h2>`,
    training(ABOUT.integration),
    '</section>',
    `<p><a href="/contatti">${esc(ABOUT_PAGE.cta)}</a></p>`,
  ].join('')
  return {
    status: 200,
    title: ABOUT_PAGE.metaTitle,
    description: ABOUT_PAGE.metaDescription,
    path: '/chi-sono',
    type: 'website',
    jsonLd: aboutPageLd(SITE, ABOUT),
    body: wrap(body),
  }
}

async function buildJournal(offline: boolean): Promise<Built> {
  const posts = await articles(offline)
  const body = [
    `<h1>${esc(JOURNAL.title)}</h1>`,
    p(JOURNAL.intro),
    ...posts.map((a) =>
      [
        '<article>',
        `<h2><a href="/diario/${esc(a.slug)}">${esc(a.title)}</a></h2>`,
        `<p>${esc(a.date)}</p>`,
        p(a.excerpt),
        '</article>',
      ].join(''),
    ),
    `<p>${esc(JOURNAL.substackText)} <a href="${esc(SITE.substack)}">Substack</a></p>`,
  ].join('')
  return {
    status: 200,
    title: JOURNAL.metaTitle,
    description: JOURNAL.metaDescription,
    path: '/diario',
    type: 'website',
    jsonLd: blogLd(SITE, JOURNAL.metaDescription),
    body: wrap(body),
  }
}

async function buildArticle(slug: string, origin: string, offline: boolean): Promise<Built | null> {
  const post = (await articles(offline)).find((a) => a.slug === slug)
  if (!post) return null
  const url = `${origin}/diario/${post.slug}`
  const body = [
    `<h1>${esc(post.title)}</h1>`,
    `<p>${esc(post.date)} · ${esc(JOURNAL.eyebrow)}</p>`,
    `<p><strong>${esc(post.excerpt)}</strong></p>`,
    ...post.body.map((x) => p(x)),
    '<p><a href="/diario">Tutte le note del quaderno</a></p>',
    '<p><a href="/contatti">Prenota una lettura</a></p>',
  ].join('')
  return {
    status: 200,
    title: post.title,
    description: post.excerpt,
    path: `/diario/${post.slug}`,
    type: 'article',
    jsonLd: articleLd({
      site: SITE,
      url,
      image: `${origin}${DEFAULT_IMAGE}`,
      title: post.title,
      excerpt: post.excerpt,
      date: post.date,
      language: 'it-IT',
    }),
    body: wrap(body),
  }
}

function buildContact(): Built {
  const body = [
    `<h1>${esc(CONTACT.title)}</h1>`,
    p(CONTACT.intro),
    `<p><strong>${esc(SITE.availability)}</strong></p>`,
    '<ul>',
    `<li>Email: ${link(`mailto:${SITE.email}`, SITE.email)}</li>`,
    `<li>Telefono: ${link(telHref, SITE.phone)}</li>`,
    `<li>WhatsApp: <a href="${esc(SITE.whatsapp)}">${esc(SITE.phone)}</a></li>`,
    `<li>Studio: ${esc(SITE.address.join(', '))}</li>`,
    '</ul>',
    p(SITE.hours),
    '<section>',
    `<h2>${esc(CONTACT.nextTitle)}</h2>`,
    `<ol>${CONTACT.nextSteps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`,
    '</section>',
    '<section>',
    `<h2>${esc(PARKINGS.title)}</h2>`,
    p(PARKINGS.intro),
    `<ul>${PARKINGS.list
      .map((x) => `<li><strong>${esc(x.name)}</strong> — ${esc(x.address)}. ${esc(x.note)}</li>`)
      .join('')}</ul>`,
    '</section>',
  ].join('')
  return {
    status: 200,
    title: CONTACT.metaTitle,
    description: CONTACT.metaDescription,
    path: '/contatti',
    type: 'website',
    jsonLd: contactPageLd(SITE, CONTACT.metaDescription),
    body: wrap(body),
  }
}

function buildFaq(): Built {
  const body = [
    `<h1>${esc(FAQ_PAGE.title)}</h1>`,
    p(FAQ_PAGE.intro),
    ...faqItems.map((f) => `<section><h2>${esc(f.q)}</h2>${p(f.a)}</section>`),
  ].join('')
  return {
    status: 200,
    title: FAQ_PAGE.metaTitle,
    description: FAQ_PAGE.metaDescription,
    path: '/faq',
    type: 'website',
    jsonLd: faqPageLd(faqItems),
    body: wrap(body),
  }
}

function buildLegal(path: LegalPath): Built {
  const page = LEGAL_PAGES[path]
  const body = [
    `<h1>${esc(page.title)}</h1>`,
    p(page.text),
    '<p><a href="/">Torna alla home</a> · <a href="/contatti">Contatti</a></p>',
  ].join('')
  return {
    status: 200,
    title: page.title,
    description: page.description,
    path,
    type: 'website',
    body: wrap(body),
  }
}

function buildNotFound(): Built {
  const body = [
    '<h1>Pagina non trovata</h1>',
    p(NOT_FOUND.body(NOT_FOUND.whatPage)),
    '<p><a href="/">Torna alla home</a> · <a href="/letture">Vedi le letture</a> · <a href="/diario">Leggi il quaderno</a> · <a href="/contatti">Contatti</a></p>',
  ].join('')
  return {
    status: 404,
    title: NOT_FOUND.metaTitle,
    description: NOT_FOUND.metaDescription,
    path: '/',
    type: 'website',
    noindex: true,
    body: wrap(body),
  }
}

// ---------------------------------------------------------------------------
// Router lato server

/** Percorso pulito: senza query, senza barra finale, decodificato. */
function normalizePath(pathname: string): string {
  let path = pathname.split('?')[0].split('#')[0]
  try {
    path = decodeURIComponent(path)
  } catch {
    /* percorso non decodificabile: resta com'è */
  }
  if (!path.startsWith('/')) path = `/${path}`
  if (path.length > 1) path = path.replace(/\/+$/, '')
  return path || '/'
}

async function buildPage(path: string, origin: string, offline: boolean): Promise<Built> {
  if (path === '/') return buildHome(offline)
  if (path === '/letture') return buildWorks()
  if (path === '/chi-sono') return buildAbout()
  if (path === '/diario') return buildJournal(offline)
  if (path === '/contatti') return buildContact()
  if (path === '/faq') return buildFaq()
  if (path in LEGAL_PAGES) return buildLegal(path as LegalPath)
  if (path.startsWith('/diario/')) {
    const slug = path.slice('/diario/'.length)
    if (!slug.includes('/')) {
      const article = await buildArticle(slug, origin, offline)
      if (article) return article
    }
  }
  return buildNotFound()
}

/**
 * Scrive nell'HTML di index.html metadati, dati strutturati e contenuti della pagina.
 * `offline: true` evita chiamate di rete (prerender in fase di build).
 */
export async function renderRouteHtml(
  indexHtml: string,
  pathname: string,
  origin: string,
  offline = false,
): Promise<{ html: string; status: number }> {
  const page = await buildPage(normalizePath(pathname), origin, offline)
  return {
    html: injectMeta(indexHtml, {
      title: page.title,
      description: page.description,
      image: `${origin}${DEFAULT_IMAGE}`,
      url: `${origin}${page.path}`,
      type: page.type,
      jsonLd: page.jsonLd,
      body: page.body,
      noindex: page.noindex,
    }),
    status: page.status,
  }
}

/** Risposta HTML completa per una pagina del sito (usata dalla funzione Vercel). */
export async function pageResponse(pathname: string, origin: string): Promise<Response> {
  let indexHtml: string
  try {
    const page = await fetch(new URL('/index.html', origin))
    if (!page.ok) throw new Error(`HTTP ${page.status}`)
    indexHtml = await page.text()
  } catch {
    return new Response('Pagina non disponibile', {
      status: 502,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    })
  }
  const { html, status } = await renderRouteHtml(indexHtml, pathname, origin)
  return new Response(html, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': pathname.startsWith('/diario/')
        ? 'public, max-age=300, s-maxage=300'
        : 'public, max-age=600, s-maxage=600',
    },
  })
}
