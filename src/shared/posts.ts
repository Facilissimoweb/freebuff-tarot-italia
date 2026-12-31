// Tipi condivisi tra il server (lettura del feed Substack) e il sito (Diario).

/** Categorie del Diario, indipendenti dalla lingua. */
export type TopicKey = 'arcani' | 'pratica' | 'diario'

/** Un articolo letto dal feed Substack, già pronto per il sito. */
export type SubstackPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  readMinutes: number
  topic: TopicKey
  coverImage: string | null
  body: string[]
}
