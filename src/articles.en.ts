// Traduzioni inglesi degli articoli pubblicati su Substack, per slug.
// La chiave è lo slug dell'articolo (quello dell'indirizzo /diario/:slug).
// Se uno slug non c'è, il sito mostra l'articolo in italiano.

type ArticleTranslation = {
  title: string
  excerpt: string
  body: string[]
}

export const ARTICLE_TRANSLATIONS: Record<string, ArticleTranslation> = {
  'il-alto-del-matt0': {
    title: "The Fool's leap",
    excerpt: 'And why today we do not “map” anything at all.',
    body: [
      'From the Fool to the World there are twenty-one stations, an endless supply of symbolic midlife crises, and at least three manuals that explain how you should grow up. Today, 31 December, we do something far more elegant: we skip all of it.',
      'Not because the journey does not matter, but because New Year’s Eve is already a big enough narrative trick that it does not need another map.',
      'They sell us midnight as a structural reform, as if changing the number on the wall were enough to forget who let us down, whom we forgave too soon, and what we put off just to keep the peace.',
      'The Fool leaves with his bundle and the air of someone who asked nobody for permission. The World closes the circle — not with a triumph from a motivational brochure, but with the knowledge that the circle, at some point, starts again. In between is real life: crooked choices, insights that arrive late, tight money, desire that never apologises.',
      'This is where Notebook begins.',
      'It is not a supermarket oracle, nor a course to become “the best version of you” by Monday. It is the place where I write down what happens when you read tarot seriously: with no performative incense, no cheap fatalism, with a gaze that does not feel like obeying and has no need for followers.',
      'We will read cards the way we read people: with irony, rigour, suspicion and a fair dose of affection. There will be study notes, uncomfortable spreads, my own mistakes and questions that a reel cannot answer.',
      'The World is not a finish line. It is only the point where the Fool starts walking again. Happy new year — or, if you prefer, happy new lap.',
    ],
  },
}
