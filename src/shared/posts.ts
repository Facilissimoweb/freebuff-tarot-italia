// Tipi condivisi tra il server (lettura del feed Substack) e il sito (Diario).

/** Categorie del Diario, indipendenti dalla lingua. */
export type TopicKey = 'arcani' | 'pratica' | 'diario'

/** Testo inglese di un articolo: scritto a mano in src/articles.en.ts o tradotto dal server. */
export type ArticleTranslation = {
  title: string
  excerpt: string
  body: string[]
}

/** Un articolo letto dal feed Substack, già pronto per il sito. */
export type SubstackPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  readMinutes: number
  topic: TopicKey
  coverImage: string | null
  /** Indirizzo dell'articolo originale su Substack. */
  url: string
  body: string[]
  /** Traduzione inglese pronta, se c'è. */
  en?: ArticleTranslation
}
