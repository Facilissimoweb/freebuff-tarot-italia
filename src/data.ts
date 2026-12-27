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
    title: 'Sessione Integrata',
    body: 'Un’ora e mezza dedicata a rimettere insieme tutti i fili e guardare con respiro al percorso che ti attende.',
    items: ['Un incontro ampio e approfondito che abbraccia più ambiti della vita', 'Riscontro scritto entro 48 ore su un canale riservato', 'Priorità dei prossimi mesi'],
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
  { title: 'Consulto Evolutivo Completo', price: '60 min', length: 'Online o dal vivo', body: 'Una lettura uno a uno su una o due domande, con appunti finali.' },
  { title: 'Sessione Integrata', price: '90 min', length: 'Online o dal vivo', body: 'Un incontro ampio e approfondito che abbraccia più ambiti della vita, con riscontro scritto entro 48 ore.' },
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

export type Review = {
  author: string
  date: string
  text: string
  stars?: number
}

export const REVIEWS: Review[] = [
  { author: 'Caterina Ercoli', date: '27 settembre 2026', stars: 5, text: 'Un\'esperienza che ti cambia la prospettiva! ⭐⭐⭐⭐⭐ La lettura è stata di una precisione impressionante: ha colto aspetti della mia situazione che non avevo detto a nessuno. Non si tratta di "prevedere il futuro", ma di un vero e proprio percorso di consapevolezza. La cartomante, Teresa, è fantastica.. di un\'empatia, una dolcezza e una professionalità rare. Mi ha trasmesso una serenità enorme e mi ha dato i consigli giusti per affrontare un momento di grande confusione. Il sito è intuitivo, serio e velocissimo. Consigliatissimo! Grazie di cuore ❤️' },
  { author: 'Anna Moriconi', date: '30 agosto 2026', stars: 5, text: 'Una professionista attenta e sempre disponibile, la consiglio a chi come me ha scoperto da poco il mondo dei tarocchi :)' },
  { author: 'zoe di giacomo', date: '10 agosto 2026', stars: 5, text: 'Teresa è una grandissima professionista del mestiere, gentile e disponibile. La consultazione è stata molto interessante e precisa, Teresa nei suoi modi e con la sua voce suave fornisce interpretazioni dettagliate e capaci di guidarti al fin di far quadrare ciò che ti dà pensiero. ☺️' },
  { author: 'Maureen', date: '14 luglio 2026', stars: 5, text: 'Ho fatto una consulenza con Teresa, mi sono trovata benissimo, lei sa leggere oltre, a livello molto più profondo, scende nel tuo sé interiore, ti aiuta a guardarti dentro e dare una lettura completa della tua vita, ti accompagna in un viaggio di introspezione molto emozionante. Tornerò sicuramente ❤️' },
  { author: 'Martina Rossetti', date: '11 luglio 2026', stars: 5, text: 'Sei una persona speciale e bravissima unica tvtb' },
  { author: 'Giuseppina Frassino', date: '4 gennaio 2026', stars: 5, text: 'Bellissima esperienza, grazie!!!' },
  { author: 'Maria Cristina Lombardo', date: '3 gennaio 2026', stars: 5, text: 'Teresa è stata gentilissima nei miei confronti, pronta ad ascoltarmi e a darmi qualunque risposta io volessi. Mi ha fatta sentire molto a mio agio🥰' },
  { author: 'Francesca D\'Emma', date: '30 settembre 2025', stars: 5, text: 'Persona seria e competente, le ho dato 5 stelle perché consiglio vivamente un consulto con lei!' },
  { author: 'Elisa Salutari', date: '2 settembre 2025', stars: 5, text: 'Teresa è una persona meravigliosa. Fin da subito mi sono sentita in sintonia con lei… È empatica, sa ascoltare e soprattutto non ti fa sentire giudicata. Dalle sue letture si percepisce gli anni di esperienza e sa sicuramente darti più strade e più visioni sulla propria situazione. Esperienza sicuramente da rifare 🥰 Teresa è indubbiamente la persona più affidabile anche per chi non ha mai conosciuto il mondo dei tarocchi e ci si vuole interfacciare 🫶🏻' },
  { author: 'Adela Vasile', date: '30 agosto 2025', stars: 5, text: 'Ho conosciuto Teresa ieri sera, abbiamo iniziato a chiacchierare di questioni sentimentali e lei mi ha proposto di interrogare le carte. Molte cose che lei mi ha detto corrispondevano a quanto mi stesse accadendo e sono tornata a casa con il desiderio di verificare le altre. Sicura tornerò da lei, mi è sembrata molto brava.' },
  { author: 'Martina Canesin', date: '27 agosto 2025', stars: 5, text: 'Professionalità, umanità e personale tecnicamente ineccepibile.' },
  { author: 'ELENA ANGELINI', date: '23 agosto 2025', stars: 5, text: 'Con lei mi sono sentita a mio agio: ascolta con attenzione e riesce a leggere i tarocchi con precisione e sensibilità. Le sue parole arrivano con delicatezza, senza giudicare. Un consulto sincero, umano e illuminante in un momento incerto' },
  { author: 'Fabbrica d\'Ideali', date: '22 agosto 2025', stars: 5, text: 'Ho contattato oggi Teresa per caso e il caso ha voluto che ci incontrassimo proprio oggi! Siamo entrate subito in sintonia e lei è stata molto precisa sulla sua lettura utilizzando diversi metodi! Mi ha ascoltata attentamente e mi ha dato anche consigli su come affrontare le situazioni! Sicuramente da provare 🌸' },
  { author: 'Ilaria', date: '3 maggio 2025', stars: 5, text: 'Professionista seria e preparata. Molto consigliata.' },
  { author: 'Silvia Scagnetti', date: '13 aprile 2025', stars: 5, text: 'Seria, profonda, brava. Ti accompagna per mano nel viaggio della tua vita, dei tuoi sentimenti e delle tue emozioni più profonde. Assolutamente la consiglio!!!!' },
  { author: 'cecilia massetani', date: '10 aprile 2025', stars: 5, text: 'Lettura molto esplicativa, ambiente ed energia accogliente e tranquillo. Esperienza da rifare assolutamente! ❤️✨' },
  { author: 'Leonardo Sperandini', date: '10 aprile 2025', stars: 5, text: 'Teresa è stata eccezionale! La sua lettura delle carte è stata incredibilmente precisa e dettagliata, dandomi una visione chiara della mia situazione. Ho apprezzato molto la sua professionalità, empatia e capacità di ascolto. Non solo ha interpretato le carte, ma mi ha anche offerto consigli pratici e spunti di riflessione utili. La consiglio vivamente a chi cerca una cartomante seria e competente.' },
  { author: 'Valentina Sodano', date: '4 febbraio 2025', stars: 5, text: 'Ottima cartomante sia per problemi sentimentali e lavorativi. Disponibile e simpatica. La consiglio vivamente! Grazie Teresa' },
  { author: 'Laurie Capasso', date: '1 febbraio 2025', stars: 5, text: 'Seria e professionale. Disponibile all\'ascolto e vera. Consiglio!' },
] as const
