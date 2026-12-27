// Ogni testo, lettura, articolo e foto del sito vive in questo file.
// Parti da qui per modificare i contenuti.

const WHATSAPP = 'https://wa.me/393791038253'

export const SITE = {
  name: 'Tarot Italia',
  /** Le due righe del grande nome in home page. */
  heroName: ['tarot', 'italia'],
  designer: 'Maria Teresa Rogani',
  role: 'Letture di tarocchi online e dal vivo',
  heroIntro: 'Letture di tarocchi online e dal vivo con Maria Teresa Rogani, per fare chiarezza e ritrovare la tua direzione.',
  intro: 'Tarot Italia è il sito delle letture di tarocchi di Maria Teresa Rogani: incontri online e dal vivo, con calma, ascolto e riservatezza.',
  city: 'Macerata',
  email: 'info@tarotitalia.com',
  phone: '+39 379 103 82 53',
  whatsapp: `${WHATSAPP}?text=Buongiorno%20Maria%20Teresa%2C%20vorrei%20richiedere%20un%20consulto.`,
  address: ['Tarot Italia', 'Via Crispi 37', '62100 Macerata'],
  hours: 'Studio a Macerata, in Via Crispi 37, su appuntamento. Letture online ogni giorno, su prenotazione.',
  availability: 'Disponibile per nuove letture, online e dal vivo',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
  ],
} as const

/**
 * Link WhatsApp per prenotare un consulto: il messaggio è già scritto con
 * consulto, durata e prezzo, così arriva in chat senza errori.
 */
export function whatsappBooking(consulto: { title: string; minutes: number; price: number }) {
  const text = `Ciao Maria Teresa, vorrei prenotare: ${consulto.title} (${consulto.minutes} min, € ${consulto.price}).`
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Letture', to: '/letture' },
  { label: 'Servizi', to: '/servizi' },
  { label: 'Chi sono', to: '/chi-sono' },
  { label: 'Diario', to: '/diario' },
  { label: 'Contatti', to: '/contatti' },
] as const

// ---------------------------------------------------------------------------
// Fotografie. Ogni foto del sito passa da PHOTOS: punta `src` alle tue immagini
// in public/images/ (o a un indirizzo web) e aggiorna il testo alternativo.
// Le immagini presenti sono segnaposto del template: sostituiscile con le tue.
// `cutout: true` indica un'immagine su sfondo trasparente: viene mostrata intera.

export type Photo = { src: string; alt: string; cutout?: boolean }

export const PHOTOS = {
  portrait: { src: '/images/portrait.webp', alt: 'Ritratto di Maria Teresa Rogani, lettrice di tarocchi', cutout: false },
  'pebble-hero': { src: '/images/pebble-hero.webp', alt: 'Immagine segnaposto del template, da sostituire con una foto di tarocchi', cutout: true },
  'pebble-teal': { src: '/images/pebble-teal.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'pebble-graphite': { src: '/images/pebble-graphite.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'pebble-sand': { src: '/images/pebble-sand.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'hum-sand': { src: '/images/hum-sand.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'hum-graphite': { src: '/images/hum-graphite.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'hum-sage': { src: '/images/hum-sage.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'cove-coral': { src: '/images/cove-coral.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'cove-ivory': { src: '/images/cove-ivory.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'cove-sage': { src: '/images/cove-sage.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'tern-graphite': { src: '/images/tern-graphite.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'tern-ivory': { src: '/images/tern-ivory.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'tern-teal': { src: '/images/tern-teal.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'drift-sage': { src: '/images/drift-sage.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'drift-ivory': { src: '/images/drift-ivory.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'nook-ivory': { src: '/images/nook-ivory.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'nook-graphite': { src: '/images/nook-graphite.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'ridge-graphite': { src: '/images/ridge-graphite.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'ridge-ivory': { src: '/images/ridge-ivory.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: true },
  'journal-clay': { src: '/images/journal-clay.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: false },
  'journal-dark': { src: '/images/journal-dark.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: false },
  'journal-harbour': { src: '/images/journal-harbour.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: false },
  'journal-studio': { src: '/images/journal-studio.webp', alt: 'Immagine segnaposto del template, da sostituire', cutout: false },
} as const satisfies Record<string, Photo>
export type PhotoKey = keyof typeof PHOTOS

// ---------------------------------------------------------------------------
// Schede delle letture. Le forme disegnate (puck, speaker, lamp, dial) sono
// segnaposto grafici del template; ogni vista può mostrare una foto di PHOTOS.

export type RenderKind = 'puck' | 'speaker' | 'lamp' | 'dial'
export type ToneKey = 'teal' | 'sand' | 'coral' | 'graphite' | 'sage' | 'ivory'

/** Palette di colori: luce, base, ombra, scuro, fondo. */
export const TONES: Record<ToneKey, { name: string; light: string; base: string; shade: string; deep: string; well: string }> = {
  teal: { name: 'Verde acqua', light: '#c9dde2', base: '#8db3bc', shade: '#5f8791', deep: '#3d5e67', well: '#eef3f4' },
  sand: { name: 'Sabbia', light: '#efe5d6', base: '#d8c6ab', shade: '#ae977a', deep: '#7c6a54', well: '#f4f1ec' },
  coral: { name: 'Corallo', light: '#f4c9b8', base: '#e0957b', shade: '#b8674f', deep: '#83442f', well: '#f6eeea' },
  graphite: { name: 'Grafite', light: '#9a9ca2', base: '#5e6067', shade: '#3c3e44', deep: '#222327', well: '#ececea' },
  sage: { name: 'Salvia', light: '#d9e2cf', base: '#a9b99a', shade: '#7d8f6e', deep: '#56664a', well: '#f0f2ec' },
  ivory: { name: 'Avorio', light: '#fbf8f1', base: '#e8e1d2', shade: '#c4b9a4', deep: '#8f8470', well: '#f5f4f0' },
}

export type View = { kind: RenderKind; tone: ToneKey; angle: number; caption: string; photo?: PhotoKey }

export const CATEGORIES = ['Amore e relazioni', 'Lavoro e carriera', 'Crescita personale', 'Consulto annuale'] as const
export type Category = (typeof CATEGORIES)[number]

export type Project = {
  slug: string
  title: string
  tagline: string
  /** Modalità dell'incontro: online, dal vivo o entrambe. */
  client: string
  /** Durata dell'incontro, per esempio «60 min». */
  year: string
  category: Category
  kind: RenderKind
  tone: ToneKey
  /** Parola incisa nel disegno segnaposto. */
  mark: string
  role: string[]
  materials: string[]
  duration: string
  summary: string
  challenge: string
  approach: string
  outcome: string
  stats: { value: string; label: string }[]
  process: { title: string; body: string }[]
  views: View[]
  heroPhoto?: PhotoKey
  award?: string
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    slug: 'lettura-generale',
    title: 'Lettura generale',
    tagline: 'Una fotografia del momento che stai vivendo, per capire dove sei e dove vuoi andare.',
    client: 'Online e dal vivo',
    year: '60 min',
    category: 'Crescita personale',
    kind: 'puck',
    tone: 'teal',
    mark: 'tarot',
    role: ['Un colloquio iniziale', 'Stesura di dieci carte', 'Consigli pratici'],
    materials: ['Tarocchi di Marsiglia', 'Arcani Maggiori', 'Arcani Minori'],
    duration: 'Su appuntamento, tutto l’anno',
    summary: 'La lettura ideale quando senti che qualcosa sta cambiando e vuoi vedere la situazione con più chiarezza. Partiamo da te e da ciò che ti sta a cuore.',
    challenge: 'Molte persone arrivano con una sensazione difficile da spiegare: qualcosa non torna, ma non sanno dirlo. La lettura generale serve a mettere ordine e a dare parole a quello che c’è già.',
    approach: 'Apriamo con una breve conversazione. Poi stendo le carte e le leggo insieme a te, una per una, senza fretta. Ti lascio spazio per le domande e per quello che le carte muovono in te.',
    outcome: 'Esci dalla lettura con una visione più chiara, due o tre punti concreti su cui lavorare e un riassunto scritto, se lo desideri.',
    stats: [
      { value: '10', label: 'Carte stese' },
      { value: '60', label: 'Minuti di ascolto' },
      { value: '100%', label: 'Riservatezza' },
    ],
    process: [
      { title: 'Prima della lettura', body: 'Mi racconti in due righe cosa ti porta qui.' },
      { title: 'La stesura', body: 'Mischio e stendo le carte davanti a te, anche in videochiamata.' },
      { title: 'La lettura', body: 'Leggiamo insieme le carte e rispondiamo alle tue domande.' },
    ],
    views: [
      { kind: 'puck', tone: 'teal', angle: -14, caption: 'Lettura generale in studio', photo: 'pebble-teal' },
      { kind: 'puck', tone: 'graphite', angle: 8, caption: 'Le carte sul tavolo', photo: 'pebble-graphite' },
      { kind: 'puck', tone: 'sand', angle: -4, caption: 'Appunti e consigli finali', photo: 'pebble-sand' },
    ],
    heroPhoto: 'pebble-hero',
    award: 'Consigliata per i momenti di cambiamento',
    featured: true,
  },
  {
    slug: 'lettura-sentimentale',
    title: 'Lettura sentimentale',
    tagline: 'Per chi vuole capire meglio una relazione, un incontro o un momento del cuore.',
    client: 'Online e dal vivo',
    year: '60 min',
    category: 'Amore e relazioni',
    kind: 'speaker',
    tone: 'sand',
    mark: 'amore',
    role: ['Domande su amore e relazioni', 'Stesura di sette carte', 'Consigli per il cuore'],
    materials: ['Tarocchi Rider-Waite', 'Arcani Maggiori', 'Carte rovesciate'],
    duration: 'Su appuntamento, tutto l’anno',
    summary: 'Quando una storia pesa, quando una storia nasce o quando vorresti sapere dove sta andando: le carte offrono uno sguardo onesto sui sentimenti.',
    challenge: 'In amore è facile rimanere bloccati tra speranza e paura. Si arriva spesso con una domanda precisa: «Mi ama?», «Ha senso continuare?», «Ho sbagliato qualcosa?».',
    approach: 'Le carte non dicono chi vincerà. Mostrano come stai, come sta l’altra persona e cosa può aiutare la relazione. Lavoriamo su una o due domande, con delicatezza e senza giudizio.',
    outcome: 'Porti a casa una lettura chiara dei tuoi sentimenti e di quelli dell’altra persona, e qualche passo pratico per vivere la relazione con più serenità.',
    stats: [
      { value: '7', label: 'Carte stese' },
      { value: '60', label: 'Minuti di ascolto' },
      { value: '0', label: 'Giudizi' },
    ],
    process: [
      { title: 'La domanda', body: 'Mettiamo a fuoco cosa vuoi capire davvero.' },
      { title: 'Le carte', body: 'Sette carte per te, per l’altra persona e per la relazione.' },
      { title: 'Il confronto', body: 'Rileggiamo insieme i punti emersi, con calma.' },
    ],
    views: [
      { kind: 'speaker', tone: 'sand', angle: -8, caption: 'Lettura sentimentale', photo: 'hum-sand' },
      { kind: 'speaker', tone: 'graphite', angle: 6, caption: 'Le carte della relazione', photo: 'hum-graphite' },
      { kind: 'speaker', tone: 'sage', angle: -2, caption: 'Appunti per il cuore', photo: 'hum-sage' },
    ],
    award: 'Spesso scelta nei momenti di crisi e nei nuovi inizi',
    featured: true,
  },
  {
    slug: 'lettura-lavoro',
    title: 'Lettura lavoro e carriera',
    tagline: 'Per scelte di lavoro, cambi di percorso e progetti che vogliono prendere forma.',
    client: 'Online e dal vivo',
    year: '60 min',
    category: 'Lavoro e carriera',
    kind: 'lamp',
    tone: 'coral',
    mark: 'lavoro',
    role: ['Analisi della situazione', 'Stesura di otto carte', 'Consigli pratici'],
    materials: ['Tarocchi di Marsiglia', 'Arcani Maggiori', 'Arcani Minori'],
    duration: 'Su appuntamento, tutto l’anno',
    summary: 'Cambiare lavoro, aprire un’attività o capire perché il presente non ti basta più: le carte aiutano a leggere le tue risorse e i tuoi blocchi.',
    challenge: 'Nel lavoro le decisioni pesano. Si cerca una direzione, ma si teme di perdere sicurezze che magari non sono più così solide.',
    approach: 'Partiamo dalla situazione attuale: cosa fai, cosa vorresti, cosa ti ferma. Le carte mostrano opportunità, ostacoli e il passo successivo più sensato per te.',
    outcome: 'Una mappa chiara delle tue opzioni, con tempi e priorità, per decidere con più consapevolezza.',
    stats: [
      { value: '8', label: 'Carte stese' },
      { value: '60', label: 'Minuti di ascolto' },
      { value: '2-3', label: 'Obiettivi concreti' },
    ],
    process: [
      { title: 'La situazione', body: 'Racconti dove sei ora e cosa non ti convince.' },
      { title: 'Le opportunità', body: 'Le carte mostrano risorse, ostacoli e strade possibili.' },
      { title: 'I prossimi passi', body: 'Scegliamo insieme due o tre azioni concrete.' },
    ],
    views: [
      { kind: 'lamp', tone: 'coral', angle: 0, caption: 'Lettura lavoro e carriera', photo: 'cove-coral' },
      { kind: 'lamp', tone: 'ivory', angle: -6, caption: 'Le opportunità sul tavolo', photo: 'cove-ivory' },
      { kind: 'lamp', tone: 'sage', angle: 4, caption: 'I prossimi passi', photo: 'cove-sage' },
    ],
    award: 'Ideale per cambi di lavoro e nuovi progetti',
    featured: true,
  },
  {
    slug: 'cerchio-dell-anno',
    title: 'Cerchio dell’anno',
    tagline: 'Dodici mesi, dodici carte: un incontro più lungo per attraversare l’anno che verrà.',
    client: 'Online e dal vivo',
    year: '90 min',
    category: 'Consulto annuale',
    kind: 'dial',
    tone: 'graphite',
    mark: 'anno',
    role: ['Un mese per ogni carta', 'Stesura di dodici carte', 'Appunti da conservare'],
    materials: ['Tarocchi Rider-Waite', 'Arcani Maggiori', 'Tema dell’anno'],
    duration: 'Su appuntamento, tutto l’anno',
    summary: 'Il consulto più ampio che offro: una carta per ogni mese, un tema centrale e le domande che accompagnano l’anno.',
    challenge: 'Spesso si desidera uno sguardo d’insieme, non solo su un problema singolo. Si vuole sapere dove concentrare le energie, cosa aspettarsi e quando muoversi.',
    approach: 'Stendiamo dodici carte in cerchio, una per ogni mese. Leggiamo un tema centrale per l’anno, poi mese per mese. Ti accompagno con domande e riflessioni per ogni passaggio.',
    outcome: 'Ricevi gli appunti completi della lettura, da rileggere quando vuoi durante l’anno, e un’idea delle tue priorità.',
    stats: [
      { value: '12', label: 'Carte, una per mese' },
      { value: '90', label: 'Minuti di ascolto' },
      { value: '1', label: 'Tema centrale' },
    ],
    process: [
      { title: 'Il tema dell’anno', body: 'Una carta guida riassume il periodo che hai davanti.' },
      { title: 'Mese per mese', body: 'Leggiamo le dodici carte in cerchio, una alla volta.' },
      { title: 'Gli appunti', body: 'Ti lascio il riassunto completo, da rileggere durante l’anno.' },
    ],
    views: [
      { kind: 'dial', tone: 'graphite', angle: -10, caption: 'Cerchio dell’anno', photo: 'tern-graphite' },
      { kind: 'dial', tone: 'ivory', angle: 6, caption: 'Il tema centrale', photo: 'tern-ivory' },
      { kind: 'dial', tone: 'teal', angle: -2, caption: 'I dodici mesi', photo: 'tern-teal' },
    ],
    award: 'Consigliata a fine anno o a ogni nuovo inizio',
    featured: true,
  },
  {
    slug: 'lettura-online',
    title: 'Lettura online',
    tagline: 'La stessa cura della lettura dal vivo, comodamente da casa tua, in videochiamata.',
    client: 'Online, in videochiamata',
    year: '60 min',
    category: 'Crescita personale',
    kind: 'puck',
    tone: 'sage',
    mark: 'online',
    role: ['Videochiamata uno a uno', 'Carte mostrate da vicino', 'Riassunto su richiesta'],
    materials: ['Tarocchi di Marsiglia', 'Piattaforma a tua scelta', 'Collegamento protetto'],
    duration: 'Online, tutto l’anno',
    summary: 'Basta una connessione stabile e un posto tranquillo. Le carte le stendo io davanti alla webcam, così vedi ogni passaggio.',
    challenge: 'Non tutti hanno vicino una lettrice di fiducia o possono spostarsi. E allora perché rinunciare a un incontro vero?',
    approach: 'Fissiamo l’appuntamento e ti invio il link. Durante la chiamata stendo le carte come in studio, te le mostro da vicino e leggiamo insieme. Se vuoi, prendi appunti.',
    outcome: 'Una lettura completa, senza spostamenti, con la possibilità di rivedere i punti principali con calma.',
    stats: [
      { value: '0', label: 'Spostamenti' },
      { value: '60', label: 'Minuti di ascolto' },
      { value: '1', label: 'Link personale' },
    ],
    process: [
      { title: 'Appuntamento', body: 'Scegliamo insieme giorno e ora, ti invio il link.' },
      { title: 'In videochiamata', body: 'Stendo le carte davanti alla webcam e le leggiamo insieme.' },
      { title: 'Dopo', body: 'Ti lascio i punti principali della lettura.' },
    ],
    views: [
      { kind: 'puck', tone: 'teal', angle: -14, caption: 'Lettura online in videochiamata', photo: 'pebble-teal' },
      { kind: 'puck', tone: 'sage', angle: 8, caption: 'Le carte davanti alla webcam', photo: 'pebble-sand' },
    ],
    award: 'Perfetta se vivi lontano o hai poco tempo',
  },
  {
    slug: 'lettura-dal-vivo',
    title: 'Lettura dal vivo',
    tagline: 'Un incontro di persona, a tu per tu, con la calma e la vicinanza delle carte sul tavolo.',
    client: 'Dal vivo, su appuntamento',
    year: '60 min',
    category: 'Crescita personale',
    kind: 'speaker',
    tone: 'ivory',
    mark: 'dal vivo',
    role: ['Incontro a tu per tu', 'Carte e appunti dal vivo', 'Spazio alle domande'],
    materials: ['Tarocchi di Marsiglia', 'Carte sul tavolo', 'Ambiente riservato'],
    duration: 'Dal vivo, su appuntamento',
    summary: 'Per chi ama il contatto diretto: ci sediamo allo stesso tavolo, guardiamo le carte da vicino e facciamo insieme il percorso.',
    challenge: 'Alcune domande vogliono un incontro vero. Il valore di una lettura dal vivo sta anche nel silenzio, nello sguardo e nel tempo che ci prendiamo.',
    approach: 'Ci incontriamo in un luogo tranquillo, su appuntamento. Dopo un breve colloquio stendo le carte e le leggo con te. Puoi fare domande in ogni momento.',
    outcome: 'Una lettura intensa e personale, con la possibilità di portare a casa appunti scritti.',
    stats: [
      { value: '60', label: 'Minuti di ascolto' },
      { value: '1:1', label: 'Incontro personale' },
      { value: '100%', label: 'Riservatezza' },
    ],
    process: [
      { title: 'L’appuntamento', body: 'Concordiamo giorno, ora e luogo dell’incontro.' },
      { title: 'Al tavolo', body: 'Ci sediamo insieme e stendo le carte davanti a te.' },
      { title: 'La lettura', body: 'Leggiamo le carte e rispondiamo alle tue domande.' },
    ],
    views: [
      { kind: 'speaker', tone: 'ivory', angle: 4, caption: 'Lettura dal vivo a tu per tu', photo: 'drift-ivory' },
      { kind: 'speaker', tone: 'sage', angle: -6, caption: 'Le carte sul tavolo', photo: 'drift-sage' },
    ],
    award: 'Per chi preferisce il contatto di persona',
  },
]

export const FEATURED = PROJECTS.filter((p) => p.featured)

// ---------------------------------------------------------------------------
// Consulti: tariffe, metodo e domande frequenti (pagina /letture).
// Testi reali da tarotitalia.com/consulti.

export type Consulto = {
  id: string
  title: string
  minutes: number
  price: number
  /** Dove si svolge il consulto. */
  focus: string
  /** Colore del fondo della card. */
  tone: ToneKey
  /** Foto della card: segnaposto finché non arriva quella vera. */
  photo: PhotoKey
  paragraphs: string[]
  includes: string[]
  recommended?: boolean
}

export const CONSULTI = {
  kicker: 'Tariffario trasparente · Chiamata vocale e studio',
  intro:
    'Quattro durate calibrate per profondità differenti. In ogni sessione leggo Arcani Maggiori e Minori: online in chiamata vocale riservata, oppure di persona a Macerata (Via Crispi 37) su appuntamento — il Consulto Breve è solo online.',
  notes: ['Consulti online solo in modalità chiamata vocale', '78 Arcani Maggiori e Minori', 'Nessuna conoscenza richiesta'],
  image: { src: '/images/consulti-desk.jpg', alt: 'Mazzo di tarocchi con dettagli in oro e quaderno su pietra scura' },
  welcome: {
    kicker: 'Benvenuto e Accoglimento · Dal Caos al Cosmos',
    heading: 'Ti accolgo esattamente dove ti trovi, senza giudizio né risposte meccaniche.',
    body: 'Che tu arrivi con una domanda immediata e sincera — anche semplice o legata agli affetti, come «Mi pensa?» — o con il bisogno di fare chiarezza su un passaggio complesso, i miei consulti nascono per trasformare il caos in cosmos. Integro la lettura viva della cartomanzia pura con la tarologia evolutiva attraverso tutti i 78 Arcani, Maggiori e Minori.',
    body2: 'Non è richiesta alcuna conoscenza preliminare delle carte: ti guido passo dopo passo tra archetipi, motivazioni e chiavi di lettura pratiche perché tu possa uscire con una visione rinnovata e riprendere in mano le redini del tuo percorso. I consulti online si svolgono esclusivamente in modalità chiamata vocale, per favorire ascolto profondo e concentrazione.',
    pillars: [
      {
        title: 'Dal Caos al Cosmos',
        body: 'Un approccio ibrido tra cartomanzia pura e tarologia evolutiva: anche da una domanda diretta come «Mi pensa?» emergono dinamiche profonde e chiavi di lettura lucide.',
      },
      {
        title: 'Ascolto Solo in Chiamata Vocale',
        body: 'Online le sessioni avvengono esclusivamente a voce per custodire intimità, silenzio interiore e attenzione piena sui simboli dei 78 Arcani.',
      },
      {
        title: 'Una Visione Rinnovata',
        body: 'Non risposte rigide né sentenze: esci dal consulto con tracce pratiche, consapevolezza e orientamento concreto per riprendere le redini del tuo cammino.',
      },
    ],
  },
  tariffs: [
    {
      id: '20m',
      title: 'Consulto Breve',
      minutes: 20,
      price: 22,
      focus: 'Solo chiamata vocale WhatsApp',
      tone: 'teal',
      photo: 'pebble-teal',
      paragraphs: [
        'Una domanda precisa, una lettura mirata, chiarezza immediata.',
        'Quando hai un dubbio puntuale che richiede attenzione — su una relazione, su un’attesa o su una scelta vicina — e desideri comprendere con lucidità cosa si sta muovendo prima di agire.',
      ],
      includes: [
        'Ci concentriamo su un unico tema attraverso i 78 Arcani, andando all’essenza con ascolto e precisione',
        'Dopo: una visione chiara della situazione e 2–3 indicazioni pratiche via WhatsApp o email',
        'Indicato se desideri fare luce su una singola questione in modo rapido e accessibile (non adatto a più temi insieme)',
      ],
    },
    {
      id: '45m',
      title: 'Consulto Essenziale',
      minutes: 45,
      price: 49,
      focus: 'Vocale o Studio Macerata (Via Crispi 37)',
      tone: 'sand',
      photo: 'hum-sand',
      paragraphs: [
        'Per fare ordine quando hai due o tre questioni aperte e vuoi orientare bene le tue energie.',
        'Quando una risposta veloce non basta perché gli ambiti coinvolti sono più d’uno — ad esempio affetti e lavoro, oppure una decisione importante da prendere con equilibrio e senza fretta.',
      ],
      includes: [
        'Osserviamo le situazioni collegate tra loro, mettendo a fuoco dinamiche, ostacoli e possibilità concrete del presente',
        'Dopo: una sintesi scritta dei punti principali emersi, da rileggere con calma',
        'Indicato se cerchi chiarezza concreta su più aspetti della quotidianità in un tempo raccolto ed equilibrato',
      ],
    },
    {
      id: '60m',
      title: 'Consulto Evolutivo Completo',
      minutes: 60,
      price: 79,
      focus: 'Vocale o Studio Macerata (Via Crispi 37)',
      tone: 'coral',
      photo: 'cove-coral',
      paragraphs: [
        'Per comprendere le radici di ciò che vivi e ritrovare una direzione consapevole.',
        'Quando avverti che una dinamica si ripete — nelle relazioni, nel percorso professionale o nelle scelte personali — e desideri osservare con onestà sia il contesto esterno sia il tuo spazio di azione.',
      ],
      includes: [
        'Un’ora intera, senza fretta, per approfondire le cause profonde, riconoscere i punti ciechi e individuare le strade più autentiche',
        'Dopo: una sintesi della lettura insieme a tracce di riflessione pratiche per le settimane successive',
        'Indicato se desideri una lettura profonda e rispettosa che ti accompagni a scegliere con consapevolezza e autonomia',
      ],
      recommended: true,
    },
    {
      id: '90m',
      title: 'Sessione Integrata',
      minutes: 90,
      price: 99,
      focus: 'Vocale o Studio Macerata (Via Crispi 37)',
      tone: 'graphite',
      photo: 'tern-graphite',
      paragraphs: [
        'Un’ora e mezza dedicata a rimettere insieme tutti i fili e guardare con respiro al percorso che ti attende.',
        'Ideale quando stai chiudendo una fase impegnativa, iniziando un nuovo capitolo o senti il bisogno di esplorare insieme relazioni, lavoro, risorse personali e direzione generale senza frammentare il lavoro.',
      ],
      includes: [
        'Un incontro ampio e approfondito che abbraccia più ambiti della vita e definisce le priorità dei prossimi mesi',
        'Dopo: riscontro scritto entro 48 ore su un canale riservato, per fissare i passaggi chiave a mente serena',
        'Indicato se desideri un lavoro completo in un unico spazio dedicato, con il miglior equilibrio tra tempo, profondità e investimento',
      ],
    },
  ] satisfies Consulto[],
  faq: [
    {
      category: 'Metodo Ibrido',
      question: 'Che differenza c’è tra la cartomanzia tradizionale e il mio metodo?',
      answer: 'La cartomanzia tradizionale cerca spesso risposte meccaniche e a tenuta stagna (sì, no, quando). Il mio approccio è un ibrido che integra sia la cartomanzia pura che la tarologia evolutiva: utilizzo i 78 Arcani (tra Maggiori e Minori) non per inchiodarti a un futuro immobile, ma per trasformare il caos in cosmos, dando alla stesa una piega molto più riflessiva e profonda rispetto all’immediatezza di una risposta statica.',
    },
    {
      category: 'Domande e Affetti',
      question: 'Ha senso fare una domanda semplice o legata agli affetti, come «Mi pensa?»',
      answer: 'Assolutamente sì. Spesso si parte da un interrogativo immediato o impulsivo tipico della cartomanzia per scavare in profondità. Da una domanda sugli affetti inizio a tracciare dinamiche, motivazioni e chiavi di lettura per nulla banali, restituendo alla situazione una prospettiva riflessiva e la sua reale complessità.',
    },
    {
      category: 'I 78 Arcani',
      question: 'Qual è il ruolo dei 78 Arcani durante una sessione?',
      answer: 'I 78 Arcani — comprensivi sia di Arcani Maggiori che di Minori — agiscono come icone, archetipi e specchi della tua interiorità. Non sono entità che decidono per te, ma messaggeri e narratori che ti accompagnano nell’esplorazione della tua narrazione più autentica, in uno spazio sicuro e privo di giudizio.',
    },
    {
      category: 'Esito del Consulto',
      question: 'Cosa devo aspettarmi alla fine di una consulenza?',
      answer: 'Di uscire con una visione rinnovata. Più che risposte preconfezionate, riceverai tracce, chiavi di lettura e consapevolezze pratiche per rimettere ordine nel tuo vissuto e riprendere in mano le redini del tuo percorso con maggiore chiarezza.',
    },
    {
      category: 'Svolgimento e Accoglienza',
      question: 'Come si svolge la lettura, e mi serve una conoscenza preliminare?',
      answer: 'Non è richiesta alcuna conoscenza preliminare della simbologia o del linguaggio degli arcani. Lavoro integrando la lettura viva della cartomanzia con un percorso di riflessione profonda: ti accolgo esattamente dove ti trovi, guidandoti passo dopo passo attraverso le immagini per decifrare la tua storia. I consulti online avvengono esclusivamente in modalità chiamata vocale.',
    },
  ],
  ethics:
    'Ogni consulto offre una lettura chiara del presente e delle tendenze future nel rispetto del libero arbitrio. Nessuna promessa miracolistica o sostituzione di pareri medici e legali.',
  payment:
    'Non si paga su questa pagina: «Prenota su WhatsApp» apre la chat con il consulto scelto già scritto nel messaggio. Ti rispondo con giorni e orari liberi e, quando l’appuntamento è fissato, ti mando il link di pagamento.',
} as const

// ---------------------------------------------------------------------------
// Servizi e percorso

export const SERVICES = [
  {
    title: 'Letture online',
    body: 'In videochiamata, comodamente da casa. Stendo le carte davanti alla webcam e le leggiamo insieme.',
    items: ['Videochiamata uno a uno', 'Carte visibili da vicino', 'Link personale e riservato'],
  },
  {
    title: 'Letture dal vivo',
    body: 'Un incontro di persona, su appuntamento, in un ambiente tranquillo e riservato.',
    items: ['Appuntamento concordato', 'Incontro a tu per tu', 'Appunti da portare a casa'],
  },
  {
    title: 'Cerchio dell’anno',
    body: 'Una lettura lunga dedicata all’anno che verrà: dodici carte, dodici mesi, un tema centrale.',
    items: ['Dodici carte in cerchio', 'Un tema per l’anno', 'Appunti completi'],
  },
  {
    title: 'Serate ed eventi',
    body: 'Tarocchi dal vivo per gruppi di amiche, feste private o piccoli eventi.',
    items: ['Fino a 8 persone', 'Letture brevi a turno', 'Data da concordare'],
  },
]

export const PROCESS = [
  { title: 'Ascolto', weeks: 'Prima dell’incontro', body: 'Mi racconti cosa ti porta qui e quale domanda hai a cuore.' },
  { title: 'Le carte', weeks: 'Primi minuti', body: 'Mischio e stendo il mazzo, davanti a te o davanti alla webcam.' },
  { title: 'La lettura', weeks: 'Cuore dell’incontro', body: 'Leggiamo insieme le carte, una per una, senza fretta.' },
  { title: 'Il dialogo', weeks: 'Sempre', body: 'Fai domande e colleghiamo le carte alla tua vita reale.' },
  { title: 'Dopo', weeks: 'Quando vuoi', body: 'Porti a casa appunti o consigli pratici da rileggere con calma.' },
]

export const ENGAGEMENTS = [
  { title: 'Lettura singola', price: '60 min', length: 'Online o dal vivo', body: 'Una lettura uno a uno su una o due domande, con appunti finali.' },
  { title: 'Cerchio dell’anno', price: '90 min', length: 'Online o dal vivo', body: 'Dodici carte per dodici mesi, con un tema centrale e gli appunti completi.' },
  { title: 'Serata per gruppi', price: 'Su misura', length: 'Fino a 8 persone', body: 'Una serata di tarocchi dal vivo per amiche, feste o piccoli gruppi.' },
]

// ---------------------------------------------------------------------------
// Chi sono

export const ABOUT = {
  headline: 'Le carte aiutano a vedere con chiarezza quello che già senti.',
  bio: [
    'La mia formazione accademica e umanistica guida il modo in cui osservo e leggo le carte. Mi sono formata come grafica e sono laureata in Tecniche della Comunicazione Visiva all’Accademia di Belle Arti.',
    'Ho approfondito la scultura contemporanea e la filosofia classica. Questo percorso cura il mio sguardo per la composizione, il colore e i simboli, sempre letti nel loro contesto storico, iconografico e simbolico.',
    'Il mio cammino unisce tarologia esoterica, tradizione iconografica Rider–Waite–Smith e discipline olistiche di ascolto e consapevolezza. Sono Operatore Olistico ai sensi della Legge 4/2013.',
  ],
  stats: [
    { value: '6', label: 'Percorsi di formazione' },
    { value: '2025', label: 'Percorso Rider Waite Smith' },
    { value: 'L. 4/2013', label: 'Operatore Olistico' },
    { value: 'IPHM', label: 'Accreditamento' },
  ],
  closing: 'Puoi prenotare un consulto dedicato per orientare il presente e leggere le evoluzioni future, con rispetto del libero arbitrio. Il metodo nasce dalla ricerca iconografica e arriva all’incontro individuale.',
  recognition: [
    { year: '2025', title: 'Tarocchi Rider Waite Smith', detail: 'Mariangela Aggio · Percorso formativo completo su simbologia e lettura' },
    { year: '2023/24', title: 'Accademia Nazionale del Tarocco Esoterico', detail: 'La Società dello Zolfo, Dorian Bones · Studio annuale dei fondamenti esoterici' },
    { year: 'Reiki II', title: 'Operatore Reiki II livello', detail: 'Lignaggio Mikao Usui®, M. F. Tartuferi · Armonizzazione energetica, accreditata IPHM' },
    { year: 'IPHM', title: 'Facilitatore Mindfulness', detail: 'Mindfulness Educators® · Presenza mentale, respiro e ascolto non giudicante' },
    { year: 'IPHM', title: 'Operatore Naturopata', detail: 'Future Academy® · Approccio olistico al benessere naturale e all’equilibrio' },
    { year: 'Special.', title: 'Radiestesia & Pendolo PTAH', detail: 'Emiliano Amici · Tecniche radiestesiche e uso del pendolo PTAH' },
  ],
  timeline: [
    { years: 'Formazione', title: 'Tecniche della Comunicazione Visiva', place: 'Accademia di Belle Arti' },
    { years: 'Approfondimento', title: 'Scultura contemporanea', place: 'Studio e pratica' },
    { years: 'Approfondimento', title: 'Filosofia classica', place: 'Studio e ricerca' },
    { years: 'Oggi', title: 'Operatore Olistico L. 4/2013', place: 'Tarot Italia' },
  ],
}

// ---------------------------------------------------------------------------
// Diario

export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string
  readMinutes: number
  topic: 'Arcani' | 'Pratica' | 'Diario'
  cover: { photo: PhotoKey } | { kind: RenderKind; tone: ToneKey; angle: number }
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'la-torre-non-e-una-minaccia',
    title: 'La Torre non è una minaccia',
    excerpt: 'Perché la carta che spaventa tutti parla spesso di liberazione.',
    date: '2026-10-14',
    readMinutes: 4,
    topic: 'Arcani',
    cover: { photo: 'journal-clay' },
    body: [
      'La Torre è la carta che fa più paura quando esce in una lettura. Un fulmine, una corona che cade, due persone che precipitano: l’immagine è forte e nessuno la vorrebbe vedere.',
      'Ma guardiamola da vicino. La Torre non annuncia una disgrazia: mostra qualcosa che crolla perché era già fragile. Una convinzione, un ruolo, una relazione che ci stava stretta.',
      'Quando la incontro durante una lettura, la domanda che faccio è semplice: che cosa è già traballante, e che cosa succederebbe se smettessi di sorreggerlo?',
      'Spesso le persone escono da quella carta più leggere. La Torre toglie di mezzo quello che non serviva più, e lascia spazio per costruire su basi più solide.',
    ],
  },
  {
    slug: 'la-domanda-giusta',
    title: 'La domanda giusta',
    excerpt: 'Una buona domanda apre la lettura. Ecco come formularla.',
    date: '2026-08-02',
    readMinutes: 3,
    topic: 'Pratica',
    cover: { photo: 'journal-dark' },
    body: [
      'Le carte rispondono a ciò che chiediamo. Per questo la domanda conta più di ogni altra cosa.',
      'Evito le domande con un sì o un no: chiudono il discorso e non lasciano spazio alle sfumature. Una domanda come «Che cosa mi sta allontanando da questa persona?» apre più di «Ci lasceremo?».',
      'Prima di una lettura ti chiedo di scrivere la domanda e di leggerla ad alta voce. Se suona come una paura, proviamo a capovolgerla: cosa voglio capire davvero?',
      'Non serve avere una domanda perfetta. Basta una domanda onesta, e il coraggio di ascoltare la risposta.',
    ],
  },
  {
    slug: 'perche-amo-le-letture-online',
    title: 'Perché amo le letture online',
    excerpt: 'La vicinanza non si misura in chilometri.',
    date: '2026-05-20',
    readMinutes: 4,
    topic: 'Diario',
    cover: { photo: 'journal-harbour' },
    body: [
      'All’inizio ero scettica: pensavo che una lettura vera potesse esistere solo allo stesso tavolo.',
      'Poi è arrivata una chiamata da una signora che viveva lontano e che aveva bisogno di una parola di chiarezza. Abbiamo parlato un’ora. Alla fine mi ha detto: «È come se fosse stata qui».',
      'In videochiamata stendo le carte davanti alla webcam, le avvicino quando serve, lascio silenzi. Quello che conta non è il mezzo, ma l’attenzione che mettiamo nell’incontro.',
      'Oggi ricevo richieste da tutta Italia. Ogni volta mi sorprende quanto lontano si possa arrivare restando davvero vicini.',
    ],
  },
  {
    slug: 'scegliere-il-primo-mazzo',
    title: 'Come scegliere il primo mazzo',
    excerpt: 'Marsiglia, Rider-Waite o qualcosa di più personale?',
    date: '2026-02-11',
    readMinutes: 3,
    topic: 'Pratica',
    cover: { photo: 'journal-studio' },
    body: [
      'Chi si avvicina ai tarocchi mi chiede sempre quale mazzo comprare per primo.',
      'La mia risposta è poco romantica: prendi quello che ti fa venire voglia di guardarlo. Se un mazzo ti annoia, non ci passerai tempo.',
      'Il Tarocco di Marsiglia e il Rider-Waite sono ottimi punti di partenza, ma conta soprattutto la pratica: pescare una carta al giorno e scrivere due righe su quello che ti dice.',
      'Il mazzo giusto si riconosce da una cosa soltanto: dopo un po’ lo apri e ci parli. Il resto viene da sé.',
    ],
  },
]

export const POST_TOPICS = ['Arcani', 'Pratica', 'Diario'] as const

// ---------------------------------------------------------------------------
// Scelte del modulo di contatto (condivise con la validazione del Worker)

export const PROJECT_TYPES = ['Consulto Breve', 'Consulto Essenziale', 'Consulto Evolutivo Completo', 'Sessione Integrata', 'Non so ancora'] as const
export const BUDGETS = ['Chiamata vocale online', 'Studio a Macerata', 'Non so ancora'] as const
export const TIMELINES = ['Prima possibile', 'Entro due settimane', 'Entro un mese', 'Sto ancora pensando'] as const

export const CLIENTS_LINE = 'Di questo parliamo durante una lettura: con riservatezza e senza giudizio.'
