import type { SubstackPost, TopicKey } from '../shared/posts'

// Legge il feed RSS pubblico della pubblicazione Substack e trasforma ogni
// articolo in una voce del Diario. Il feed viene riletto al massimo ogni
// cinque minuti, così un nuovo articolo compare nel sito poco dopo la
// pubblicazione su Substack.

const PUBLICATION_URL = 'https://tarotitalia.substack.com'
export const SUBSTACK_FEED_URL = `${PUBLICATION_URL}/feed`

const CACHE_TTL_MS = 5 * 60 * 1000

let cache: { at: number; promise: Promise<SubstackPost[]> } | null = null

/** Articoli di Substack in cache (o letti adesso se la cache è scaduta). */
export function getSubstackPosts(): Promise<SubstackPost[]> {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) return cache.promise
  const promise = fetchFeed().catch((err) => {
    cache = null
    throw err
  })
  cache = { at: Date.now(), promise }
  return promise
}

async function fetchFeed(): Promise<SubstackPost[]> {
  const res = await fetch(SUBSTACK_FEED_URL, {
    headers: {
      accept: 'application/rss+xml, application/xml, text/xml',
      'user-agent': 'TarotItalia/1.0',
    },
    // Se Substack non risponde in 5 secondi, il sito usa gli articoli di ripiego.
    signal: AbortSignal.timeout(5000),
  })
  if (!res.ok) throw new Error(`Feed Substack: HTTP ${res.status}`)
  return parseFeed(await res.text())
}

// ---------------------------------------------------------------------------
// Categorie

const TOPIC_BY_TAG: Record<string, TopicKey> = {
  arcani: 'arcani',
  arcana: 'arcani',
  arcano: 'arcani',
  'arcani maggiori': 'arcani',
  pratica: 'pratica',
  practice: 'pratica',
  diario: 'diario',
  journal: 'diario',
}

/** Sceglie la categoria dal primo tag che corrisponde a una del Diario. */
export function topicFromTags(tags: string[]): TopicKey {
  for (const tag of tags) {
    const key = TOPIC_BY_TAG[tag.trim().toLowerCase()]
    if (key) return key
  }
  return 'diario'
}

// ---------------------------------------------------------------------------
// Analisi del feed

function safeChar(code: number): string {
  try {
    return String.fromCodePoint(code)
  } catch {
    return ''
  }
}

// Entità HTML più comuni (lettere accentate, punteggiatura, simboli).
const NAMED_ENTITIES: Record<string, string> = {
  nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
  iexcl: '¡', cent: '¢', pound: '£', curren: '¤', yen: '¥', brvbar: '¦', sect: '§', uml: '¨',
  copy: '©', ordf: 'ª', laquo: '«', not: '¬', shy: '\u00ad', reg: '®', macr: '¯', deg: '°',
  plusmn: '±', sup2: '²', sup3: '³', acute: '´', micro: 'µ', para: '¶', middot: '·', cedil: '¸',
  sup1: '¹', ordm: 'º', raquo: '»', frac14: '¼', frac12: '½', frac34: '¾', iquest: '¿', times: '×', divide: '÷',
  Agrave: 'À', Aacute: 'Á', Acirc: 'Â', Atilde: 'Ã', Auml: 'Ä', Aring: 'Å', AElig: 'Æ', Ccedil: 'Ç',
  Egrave: 'È', Eacute: 'É', Ecirc: 'Ê', Euml: 'Ë', Igrave: 'Ì', Iacute: 'Í', Icirc: 'Î', Iuml: 'Ï',
  ETH: 'Ð', Ntilde: 'Ñ', Ograve: 'Ò', Oacute: 'Ó', Ocirc: 'Ô', Otilde: 'Õ', Ouml: 'Ö', Oslash: 'Ø',
  Ugrave: 'Ù', Uacute: 'Ú', Ucirc: 'Û', Uuml: 'Ü', Yacute: 'Ý', THORN: 'Þ', szlig: 'ß',
  agrave: 'à', aacute: 'á', acirc: 'â', atilde: 'ã', auml: 'ä', aring: 'å', aelig: 'æ', ccedil: 'ç',
  egrave: 'è', eacute: 'é', ecirc: 'ê', euml: 'ë', igrave: 'ì', iacute: 'í', icirc: 'î', iuml: 'ï',
  eth: 'ð', ntilde: 'ñ', ograve: 'ò', oacute: 'ó', ocirc: 'ô', otilde: 'õ', ouml: 'ö', oslash: 'ø',
  ugrave: 'ù', uacute: 'ú', ucirc: 'û', uuml: 'ü', yacute: 'ý', thorn: 'þ', yuml: 'ÿ',
  OElig: 'Œ', oelig: 'œ', Scaron: 'Š', scaron: 'š', Yuml: 'Ÿ', fnof: 'ƒ', circ: 'ˆ', tilde: '˜',
  ensp: ' ', emsp: ' ', thinsp: ' ', zwnj: '\u200c', zwj: '\u200d', lrm: '\u200e', rlm: '\u200f',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', sbquo: '‚', ldquo: '“', rdquo: '”', bdquo: '„',
  dagger: '†', Dagger: '‡', bull: '•', hellip: '…', permil: '‰', prime: '′', Prime: '″', lsaquo: '‹', rsaquo: '›',
  oline: '‾', frasl: '⁄', euro: '€', trade: '™', larr: '←', uarr: '↑', rarr: '→', darr: '↓', harr: '↔',
}

function decodeEntities(text: string): string {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => safeChar(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => safeChar(parseInt(dec, 10)))
    .replace(/&([a-z][a-z0-9]*);/gi, (m, name: string) => NAMED_ENTITIES[name] ?? m)
}

/** Contenuto di un tag XML: toglie CDATA e decodifica le entità. */
function tagContent(xml: string, tag: string): string | null {
  const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'))
  if (!m) return null
  let value = m[1].trim()
  const cdata = value.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/)
  if (cdata) value = cdata[1]
  else value = decodeEntities(value)
  return value.trim()
}

/** Valore di un attributo su un tag (es. <enclosure url="...">). */
function attrValue(xml: string, tag: string, name: string): string | null {
  const m = xml.match(new RegExp(`<${tag}\\b[^>]*\\b${name}="([^"]*)"`, 'i'))
  return m ? decodeEntities(m[1]).trim() : null
}

function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

/** Converte il corpo HTML di Substack in paragrafi di testo semplice. */
export function htmlToParagraphs(html: string): string[] {
  const withBreaks = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|h[1-6]|li|blockquote|figcaption)>/gi, '\n')
    .replace(/<[^>]*>/g, '')
  return decodeEntities(withBreaks)
    .split(/\n+/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
}

function makeSlug(link: string, guid: string): string {
  for (const candidate of [link, guid]) {
    let path: string
    try {
      path = new URL(candidate).pathname
    } catch {
      continue
    }
    const parts = path.split('/').filter(Boolean)
    const last = (parts[parts.length - 1] ?? '').replace(/\.html?$/i, '')
    const slug = last
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    if (slug) return slug
  }
  return ''
}

function toDate(pubDate: string | null): string {
  const d = pubDate ? new Date(pubDate) : new Date()
  if (Number.isNaN(d.getTime())) return new Date().toISOString().slice(0, 10)
  return d.toISOString().slice(0, 10)
}

function truncate(text: string, max = 160): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const space = cut.lastIndexOf(' ')
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd()}…`
}

function readMinutes(body: string[]): number {
  const words = body.join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

/** Trasforma il testo XML del feed in articoli del Diario. */
export function parseFeed(xml: string): SubstackPost[] {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? []
  const seen = new Set<string>()
  const posts: SubstackPost[] = []

  for (const item of items) {
    const title = stripHtml(tagContent(item, 'title') ?? '')
    if (!title) continue

    const link = tagContent(item, 'link') ?? ''
    const guid = tagContent(item, 'guid') ?? ''
    let slug = makeSlug(link, guid)
    if (!slug) slug = `articolo-${posts.length + 1}`
    if (seen.has(slug)) continue
    seen.add(slug)

    const description = tagContent(item, 'description') ?? ''
    const content = tagContent(item, 'content:encoded') ?? description
    const body = htmlToParagraphs(content)
    const excerpt = truncate(stripHtml(description) || body[0] || '')

    const tags = Array.from(item.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi), (m) => {
      const raw = m[1].trim()
      const cdata = raw.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/)
      return stripHtml(cdata ? cdata[1] : raw)
    }).filter(Boolean)

    const cover =
      attrValue(item, 'enclosure', 'url') ??
      attrValue(item, 'media:content', 'url') ??
      attrValue(item, 'media:thumbnail', 'url')

    const url = /^https?:\/\//i.test(link) ? link : /^https?:\/\//i.test(guid) ? guid : `${PUBLICATION_URL}/p/${slug}`

    posts.push({
      slug,
      title,
      excerpt,
      date: toDate(tagContent(item, 'pubDate')),
      readMinutes: readMinutes(body),
      topic: topicFromTags(tags),
      coverImage: cover && /^https?:\/\//i.test(cover) ? cover : null,
      url,
      body: body.length ? body : [excerpt || title],
    })
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date))
}
