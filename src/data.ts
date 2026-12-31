// Ogni testo, lettura, articolo e foto del sito vive in questo file.
// Parti da qui per modificare i contenuti.

const WHATSAPP = 'https://wa.me/393791038253'

export const SITE: {
  name: string
  logo: string
  heroName: readonly string[]
  designer: string
  role: string
  heroIntro: string
  intro: string
  city: string
  email: string
  phone: string
  whatsapp: string
  address: readonly string[]
  hours: string
  availability: string
  socials: readonly { label: string; href: string }[]
} = {
  name: 'Tarot Italia dal 2012',
  logo: '/images/logo.webp',
  /** Le due righe del grande nome in home page. */
  heroName: ['Tarot', 'Italia® dal 2012'],
  designer: 'Maria Teresa Rogani',
  role: 'Letture di tarocchi online e dal vivo',
  heroIntro: 'Letture di tarocchi online e dal vivo con Maria Teresa Rogani, per fare chiarezza e ritrovare la tua direzione.',
  intro: 'Incontri online e dal vivo, con calma, ascolto e riservatezza.',
  city: 'Macerata',
  email: 'info@tarotitalia.com',
  phone: '+39 379 103 82 53',
  whatsapp: `${WHATSAPP}?text=Buongiorno%20Maria%20Teresa%2C%20vorrei%20richiedere%20un%20consulto.`,
  address: ['Tarot Italia dal 2012', 'Via Crispi 37', '62100 Macerata'],
  hours: 'Studio a Macerata, in Via Crispi 37, su appuntamento. Letture online ogni giorno, su prenotazione.',
  availability: 'Disponibile per nuove letture, online e dal vivo',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/tarotitalia/' },
    { label: 'Facebook', href: 'https://www.facebook.com/tarocchimacerata' },
  ],
}

/**
 * Link WhatsApp per prenotare un consulto: il messaggio è già scritto con
 * consulto, durata e prezzo, così arriva in chat senza errori.
 */
export function whatsappBooking(consulto: { title: string; minutes: number; price: number }) {
  const text = `Ciao Maria Teresa, vorrei prenotare: ${consulto.title} (${consulto.minutes} min, € ${consulto.price}).`
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}

/** Codice leggibile per una richiesta, senza caratteri che si confondono (0/O, 1/I). */
export function enquiryReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)]
  return `TI-${code}`
}

/**
 * Link WhatsApp per inviare la richiesta del modulo di contatto: il messaggio
 * è già compilato con i dati inseriti nel modulo e il riferimento.
 */
export function whatsappEnquiry(v: { name: string; email: string; phone: string; projectType: string; budget: string; timeline: string; message: string }, ref: string) {
  let text = `Ciao Maria Teresa, sono ${v.name.trim()}. Vorrei prenotare un consulto.\nRiferimento richiesta: ${ref}\nTipo di lettura: ${v.projectType}\nModalità: ${v.budget}\nQuando: ${v.timeline}\nEmail: ${v.email.trim()}`
  if (v.phone.trim()) text += `\nTelefono: ${v.phone.trim()}`
  text += `\n\n${v.message.trim()}`
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}

// ---------------------------------------------------------------------------
// Come arrivare: indirizzo completo per Google Maps e parcheggi vicini allo studio.
// Testi da tarotitalia.com/contatti.

const STUDIO_MAPS_QUERY = 'Via Francesco Crispi 37, 62100 Macerata, Italia'

export const MAPS = {
  studio: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STUDIO_MAPS_QUERY)}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(STUDIO_MAPS_QUERY)}`,
  parking: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`parcheggio near ${STUDIO_MAPS_QUERY}`)}`,
} as const

export type Parking = { name: string; address: string; note: string; href: string; closest: boolean }

export const PARKINGS: {
  kicker: string
  title: string
  intro: string
  searchLabel: string
  list: readonly Parking[]
} = {
  kicker: 'Arrivo in auto',
  title: 'parcheggi nelle vicinanze',
  intro:
    'Il centro storico di Macerata è in ZTL: conviene lasciare l’auto in una struttura pubblica e proseguire a piedi (o con ascensore) verso Via Crispi. Il più vicino è il Parcheggio Direzionale.',
  searchLabel: 'Cerca parcheggi su Maps',
  list: [
    {
      name: 'Parcheggio Direzionale',
      address: 'Via Giosuè Carducci 33, 62100 Macerata',
      note: 'Il più vicino a Via Crispi · coperto, H24 · Impresa Servizi Generali',
      href: 'https://parcheggimacerata.it/parcheggio-direzionale',
      closest: true,
    },
    {
      name: 'Parcheggio Centro Storico',
      address: 'Via Antonio Mugnoz, 62100 Macerata',
      note: 'Struttura APM · collegamento con ascensore al centro storico',
      href: 'https://www.google.com/maps/search/?api=1&query=Parcheggio%20Centro%20Storico%20Via%20Antonio%20Mugnoz%20Macerata',
      closest: false,
    },
    {
      name: 'Parcheggio Garibaldi',
      address: 'Via Augusto Murri, 62100 Macerata',
      note: 'Struttura APM · accessibile da nord, ascensore / scale verso il centro',
      href: 'https://www.google.com/maps/search/?api=1&query=Parcheggio%20Garibaldi%20Via%20Murri%20Macerata',
      closest: false,
    },
    {
      name: 'Parcheggio Centrale',
      address: 'Via Leopoldo Armaroli 1, 62100 Macerata',
      note: 'A pochi minuti a piedi dal centro · utile se arrivi in auto',
      href: 'https://www.google.com/maps/search/?api=1&query=Parcheggio%20Centrale%20Via%20Leopoldo%20Armaroli%20Macerata',
      closest: false,
    },
  ],
}

export const NAV: readonly { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'Letture', to: '/letture' },
  { label: 'Chi sono', to: '/chi-sono' },
  { label: 'Diario', to: '/diario' },
  { label: 'Contatti', to: '/contatti' },
]

// ---------------------------------------------------------------------------
// Disegni geometrici. Il sito non usa fotografie: ogni vista mostra un disegno
// SVG in linea con lo stile, con motivi che richiamano i tarocchi.

export type RenderKind = 'puck' | 'speaker' | 'lamp' | 'dial' | 'card' | 'pentacle'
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
  /** Disegno geometrico della card (motivo tarocco). */
  kind: RenderKind
  /** Foto del consulto. Se c’è, sostituisce il disegno in tutte le sezioni. */
  photo?: string
  photoAlt?: string
  paragraphs: string[]
  includes: string[]
  recommended?: boolean
}

export const CONSULTI: {
  kicker: string
  intro: string
  notes: readonly string[]
  welcome: { kicker: string; heading: string; body: string; pillars: readonly { title: string; body: string }[] }
  tariffs: Consulto[]
  faq: readonly { category: string; question: string; answer: string }[]
  ethics: string
  payment: string
} = {
  kicker: 'Tariffario trasparente · Durate e tariffe',
  intro:
    'Qui trovi uno spazio di ascolto consapevole, protetto e chiarificatore. Scegli la durata che senti giusta per te.',
  notes: ['Consulti online solo in modalità chiamata vocale', '78 Arcani Maggiori e Minori', 'Nessuna conoscenza richiesta'],
  welcome: {
    kicker: 'Benvenuto e Accoglimento · Dal Caos al Cosmos',
    heading: 'Ti accolgo esattamente dove ti trovi, senza giudizio né risposte meccaniche.',
    body: 'Che tu arrivi con una domanda semplice o con un passaggio difficile da capire, ti accolgo così come sei. Insieme diamo ordine a ciò che senti e cerchiamo chiarezza, passo dopo passo.',
    pillars: [
      {
        title: 'Due modalità di ascolto',
        body: 'Online o dal vivo. Online solo ascolto vocale.',
      },
      {
        title: 'Dal Caos al Cosmos',
        body: 'Un approccio ibrido tra cartomanzia pura e tarologia evolutiva: anche da una domanda diretta come «Mi pensa?» emergono dinamiche profonde e chiavi di lettura lucide.',
      },
      {
        title: 'Una Visione Rinnovata',
        body: 'Esci con più chiarezza e un passo concreto da fare, per riprendere in mano il tuo cammino con serenità.',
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
      kind: 'card',
      photo: '/images/consulto-breve.webp',
      photoAlt: 'Il Giudizio (XX), tarocco',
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
      focus: 'Vocale o Studio a Macerata',
      tone: 'sand',
      kind: 'pentacle',
      photo: '/images/consulto-essenziale.webp',
      photoAlt: 'L’Eremita (IX), tarocco',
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
      photo: '/images/consulto-evolutivo-completo.webp',
      photoAlt: 'La Papessa (II), tarocco',
      minutes: 60,
      price: 79,
      focus: 'Vocale o Studio a Macerata',
      tone: 'coral',
      kind: 'card',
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
      photo: '/images/consulto-sessione-integrata.webp',
      photoAlt: 'L’Amore, tarocco',
      minutes: 90,
      price: 99,
      focus: 'Vocale o Studio a Macerata',
      tone: 'graphite',
      kind: 'pentacle',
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
  ],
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
      answer: 'Non è richiesta alcuna conoscenza preliminare della simbologia o del linguaggio degli arcani. Lavoro integrando la lettura viva della cartomanzia con un percorso di riflessione profonda: ti accolgo esattamente dove ti trovi, guidandoti passo dopo passo attraverso le immagini per decifrare la tua storia.',
    },
  ],
  ethics:
    'Ogni consulto offre una lettura chiara del presente e delle tendenze future nel rispetto del libero arbitrio. Nessuna promessa miracolistica o sostituzione di pareri medici e legali.',
  payment:
    '«Prenota su WhatsApp» apre la chat con il consulto scelto già scritto nel messaggio. Ti rispondo con giorni e orari liberi e, quando l’appuntamento è fissato, ti mando il link di pagamento.',
}


// ---------------------------------------------------------------------------
// Chi sono

export const ABOUT: {
  headline: string
  bio: readonly string[]
  stats: readonly { value: string; label: string }[]
  closing: string
  recognition: readonly { year: string; title: string; detail: string }[]
  timeline: readonly { years: string; title: string; place: string }[]
} = {
  headline: 'Innanzitutto i tarocchi e non le carte guidano con chiarezza il tuo intuito.',
  bio: [
    'La mia formazione accademica e umanistica guida il modo in cui osservo e leggo le carte. Mi sono formata come grafica e sono laureata in Tecniche della Comunicazione Visiva.',
    'Ho approfondito la scultura contemporanea e la filosofia classica. Questo percorso cura il mio sguardo per la composizione, il colore e i simboli, sempre letti nel loro contesto storico, iconografico e simbolico.',
    'Il mio cammino unisce tarologia esoterica, tradizione iconografica, pratiche olistiche di ascolto e consapevolezza. Sono Operatore Olistico ai sensi della Legge 4/2013.',
  ],
  stats: [
    { value: '6', label: 'Percorsi di formazione' },
    { value: 'IPHM', label: 'Accreditamento' },
  ],
  closing: 'Puoi prenotare un consulto dedicato per orientare il presente e leggere le evoluzioni future, con rispetto del libero arbitrio.',
  recognition: [
    { year: '2025', title: 'Tarocchi Rider Waite Smith', detail: 'Mariangela Aggio · Percorso formativo completo su simbologia e lettura' },
    { year: '2023/24', title: 'Accademia Nazionale del Tarocco Esoterico', detail: 'La Società dello Zolfo, Dorian Bones · Studio annuale dei fondamenti esoterici' },
    { year: 'Reiki II', title: 'Operatore Reiki II livello', detail: 'Lignaggio Mikao Usui®, M. F. Tartuferi · Armonizzazione energetica, accreditata IPHM' },
    { year: 'IPHM', title: 'Facilitatore Mindfulness', detail: 'Mindfulness Educators® · Presenza mentale, respiro e ascolto non giudicante' },
    { year: 'IPHM', title: 'Operatore Naturopata', detail: 'Future Academy® · Approccio olistico al benessere naturale e all’equilibrio' },
    { year: 'Special.', title: 'Radiestesia & Pendolo PTAH', detail: 'Emiliano Amici · Tecniche radiestesiche e uso del pendolo PTAH' },
  ],
  timeline: [
    { years: 'Approfondimento', title: 'Scultura contemporanea', place: 'Studio e pratica' },
    { years: 'Approfondimento', title: 'Filosofia classica', place: 'Studio e ricerca' },
    { years: 'Oggi', title: 'Operatore Olistico', place: 'Tarot Italia dal 2012' },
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
  topic: string
  cover: { kind: RenderKind; tone: ToneKey; angle: number }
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
    cover: { kind: 'card', tone: 'sand', angle: -6 },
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
    cover: { kind: 'pentacle', tone: 'graphite', angle: 0 },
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
    cover: { kind: 'card', tone: 'teal', angle: 8 },
    body: [
      'All’inizio ero scettica: pensavo che una lettura vera potesse esistere solo allo stesso tavolo.',
      'Poi è arrivata una chiamata da una signora che viveva lontano e che aveva bisogno di una parola di chiarezza. Abbiamo parlato un’ora. Alla fine mi ha detto: «È come se fosse stata qui».',
      'In chiamata vocale stendo le carte davanti a me, una alla volta, e ti racconto quello che vedo: mi fermo dove serve, lascio silenzi. Quello che conta non è il mezzo, ma l’attenzione che mettiamo nell’incontro.',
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
    cover: { kind: 'pentacle', tone: 'sage', angle: -4 },
    body: [
      'Chi si avvicina ai tarocchi mi chiede sempre quale mazzo comprare per primo.',
      'La mia risposta è poco romantica: prendi quello che ti fa venire voglia di guardarlo. Se un mazzo ti annoia, non ci passerai tempo.',
      'Il Tarocco di Marsiglia e il Rider-Waite sono ottimi punti di partenza, ma conta soprattutto la pratica: pescare una carta al giorno e scrivere due righe su quello che ti dice.',
      'Il mazzo giusto si riconosce da una cosa soltanto: dopo un po’ lo apri e ci parli. Il resto viene da sé.',
    ],
  },
]

export const POST_TOPICS: readonly string[] = ['Arcani', 'Pratica', 'Diario']

// ---------------------------------------------------------------------------
// Scelte del modulo di contatto (condivise con la validazione del Worker)

export const PROJECT_TYPES: readonly string[] = ['Consulto Breve', 'Consulto Essenziale', 'Consulto Evolutivo Completo', 'Sessione Integrata', 'Non so ancora']
export const BUDGETS: readonly string[] = ['Chiamata vocale online', 'Studio a Macerata', 'Non so ancora']
export const TIMELINES: readonly string[] = ['Prima possibile', 'Entro due settimane', 'Entro un mese', 'Sto ancora pensando']

export type Review = {
  author: string
  date: string
  text: string
  stars?: number
}

export const REVIEWS: Review[] = [
  { author: 'Caterina Ercoli', date: '27 settembre 2026', stars: 5, text: 'Un\'esperienza che ti cambia la prospettiva! ⭐⭐⭐⭐⭐ La lettura è stata di una precisione impressionante: ha colto aspetti della mia situazione che non avevo detto a nessuno. Non si tratta di "prevedere il futuro", ma di un vero e proprio percorso di consapevolezza. La cartomante, Teresa, è fantastica: di un\'empatia, una dolcezza e una professionalità rare. Mi ha trasmesso una serenità enorme e mi ha dato i consigli giusti per affrontare un momento di grande confusione. Il sito è intuitivo, serio e velocissimo. Consigliatissimo! Grazie di cuore ❤️' },
  { author: 'Anna Moriconi', date: '30 agosto 2026', stars: 5, text: 'Una professionista attenta e sempre disponibile, la consiglio a chi come me ha scoperto da poco il mondo dei tarocchi :)' },
  { author: 'Zoe Di Giacomo', date: '10 agosto 2026', stars: 5, text: 'Teresa è una grandissima professionista del mestiere, gentile e disponibile. La consultazione è stata molto interessante e precisa, Teresa nei suoi modi e con la sua voce suave fornisce interpretazioni dettagliate e capaci di guidarti al fin di far quadrare ciò che ti dà pensiero. ☺️' },
  { author: 'Maureen', date: '14 luglio 2026', stars: 5, text: 'Ho fatto una consulenza con Teresa, mi sono trovata benissimo, lei sa leggere oltre, a livello molto più profondo, scende nel tuo sé interiore, ti aiuta a guardarti dentro e dare una lettura completa della tua vita, ti accompagna in un viaggio di introspezione molto emozionante. Tornerò sicuramente ❤️' },
  { author: 'Martina Rossetti', date: '11 luglio 2026', stars: 5, text: 'Sei una persona speciale e bravissima, unica, tvb' },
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

// ---------------------------------------------------------------------------
// Testi dell'interfaccia e delle pagine (cambiano con la lingua).

export const UI = {
  skip: 'Vai al contenuto',
  book: 'Prenota',
  recommended: 'Il più scelto',
  openMenu: 'Apri menu',
  drawerTitle: 'Menu',
  mainNav: 'Principale',
  mobileNav: 'Menu mobile',
  footerNav: 'Piè di pagina',
  legalNav: 'Legale',
  language: 'Lingua',
  logoBy: 'di M. Teresa',
  mode: 'Letture online · Dal vivo',
  footerQ1: 'hai una domanda',
  footerQ2: 'da fare alle carte?',
  footerBook: 'Prenota una lettura',
  footerSite: 'Sito',
  styleguide: 'Guida di stile',
  arcani: 'Arcani maggiori',
  footerContacts: 'Contatti',
  footerCredit: 'Maria Teresa Rogani, lettrice di tarocchi.',
  privacyLink: 'Privacy e cookie',
  termsLink: 'Termini di servizio',
  disclaimerLink: 'Disclaimer',
  optional: 'Facoltativo',
  returnTop: 'Torna in cima alla pagina',
  cookieAria: 'Informativa cookie',
  cookieBefore: 'Questo sito utilizza solo cookie tecnici necessari al funzionamento. Non vengono installati cookie di profilazione o analisi. Maggiori dettagli nell’',
  cookieLink: 'informativa privacy',
  cookieAfter: '.',
  cookieOk: 'Ho capito',
  dotsGroup: 'Scegli una lettura',
  dotsShow: (label: string) => `Mostra ${label}`,
  dotsShowIndex: (i: number) => `Mostra elemento ${i}`,
  drawerClose: 'Chiudi menu',
  lightboxImage: (index: number, count: number, caption: string) => `Immagine ${index} di ${count}: ${caption}`,
  lightboxClose: 'Chiudi visualizzazione',
  lightboxPrev: 'Immagine precedente',
  lightboxNext: 'Immagine successiva',
}

export const HERO = {
  aria: 'Consulti in evidenza',
  logoAlt: `Logo di ${SITE.name}`,
  status: (index: number, total: number, title: string) => `Consulto ${index} di ${total}: ${title}`,
}

export const HOME = {
  metaDescription:
    'Letture di tarocchi online e dal vivo con Maria Teresa Rogani, per fare chiarezza e ritrovare la tua direzione.',
  bannerAlt: 'Banner Tarot Italia',
  reviewsLabel: 'Recensioni Google',
  reviewsTitle: 'cosa dicono di me',
  reviewsAction: 'Vedi tutte su Google',
  consulenzeLabel: 'Tariffe trasparenti',
  consulenzeTitle: 'i consulti',
  consulenzeAction: 'Vedi il tariffario completo',
  aboutLabel: 'Chi sono',
  aboutTitle: 'M. Teresa Rogani Tarologa e Cartomante',
  aboutBody:
    'Unisco tarologia esoterica allo studio dell’ iconografia dei mazzi storici. Il mio ascolto è privo di giudizio e orientato alla ricerca di risposte pratiche, percorribili, che restituiscano al richiedente la totale libertà di azione.',
  closeDetail: 'Chiudi scheda',
}

export const WORKS = {
  metaTitle: 'Letture',
  metaDescription: 'Tariffe e schede dei consulti di tarocchi: lettura breve, essenziale, evolutiva e sessione integrata.',
  title: 'letture',
  photoAlt1: 'La Papessa e il Sole, tarocco',
  photoAlt2: 'Cavallo e amore, tarocco',
  tariffsLabel: 'Tariffe · IVA inclusa',
  tariffsTitle: 'i consulti',
  vat: 'IVA inclusa',
  faqLabel: 'Domande & Metodo · 01 – 05',
  faqTitle: 'domande frequenti',
  ethicsLabel: 'Impegno etico. ',
  ctaTitle: 'prenota il tuo consulto',
  ctaBody:
    'Scrivimi per scegliere insieme durata e appuntamento, in chiamata vocale o in studio a Macerata, in Via Crispi 37.',
  ctaButton: 'Contattami',
}

export const ABOUT_PAGE = {
  metaTitle: 'Chi sono',
  metaDescription:
    'Chi è Maria Teresa Rogani, tarologa e operatrice olistica a Macerata: percorso, metodo e riconoscimenti.',
  eyebrow: `Chi sono · ${SITE.name}`,
  photoAlt: 'Amore e altre sciocchezze',
  logoCaption: `Logo di ${SITE.name}`,
  journeyAria: 'Percorso e formazione',
  journeyLabel: 'Percorso',
  trainingLabel: 'Formazione e tappe',
  closingLabel: 'Dalla ricerca iconografica all’incontro individuale',
  cta: 'Prenota un consulto',
}

export const JOURNAL = {
  metaTitle: 'Diario',
  metaDescription: 'Articoli e aggiornamenti di Maria Teresa Rogani sui tarocchi, il simbolismo e la lettura.',
  eyebrow: 'Diario',
  title: 'note dal tavolo',
  intro: 'Riflessioni brevi sulle carte, sulla pratica e sulle letture online e dal vivo.',
  filterAria: 'Filtra per argomento',
  all: 'Tutti',
  searchLabel: 'Cerca nel diario',
  searchPlaceholder: 'Cerca',
  emptyTitle: 'Nessuna nota trovata',
  emptyBody: (query: string, topic: string | null) =>
    `Nel diario non c’è nulla che corrisponda a “${query}”${topic ? ` in ${topic}` : ''}.`,
  clear: 'Cancella ricerca',
  readTime: (min: number) => `${min} min di lettura`,
}

export const ARTICLE = {
  missingTitle: 'Nota non trovata',
  othersAria: 'Altre note dal diario',
  othersLabel: 'Altre note',
}

export const CONTACT = {
  metaTitle: 'Contatti',
  metaDescription: 'Contatta Tarot Italia per prenotare un consulto online o dal vivo a Macerata.',
  eyebrow: 'Contatti',
  title: 'scrivimi la tua domanda',
  intro:
    'Poche righe sono sufficienti. Compila il modulo: il messaggio si apre in WhatsApp già scritto e lo leggo personalmente.',
  asideAria: 'Recapiti',
  nextTitle: 'Cosa succede dopo',
  nextSteps: [
    'Ti rispondo con qualche domanda.',
    'Fissiamo insieme l’appuntamento, online o dal vivo.',
    'Ricevi i dettagli per collegarti o l’indirizzo dell’incontro.',
  ],
  closest: 'Più vicino',
}

export const FAQ_PAGE = {
  metaTitle: 'FAQ',
  metaDescription: 'Domande frequenti su metodo, deontologia e svolgimento dei consulti di Tarot Italia.',
  eyebrow: 'Domande frequenti',
  title: 'faq',
  intro: 'Chiarimenti sul metodo olistico, i confini deontologici e lo svolgimento dei consulti.',
  homepage: [
    {
      category: 'Approccio olistico',
      q: 'Come le carte di Tarot Italia leggono il presente e prevedono il futuro?',
      a: 'Nel metodo Tarot Italia gli Arcani illuminano le dinamiche attuali e tracciano linee predittive di sviluppo futuro. La lettura predittiva individua scenari, opportunità e snodi in arrivo rispettando sempre il tuo libero arbitrio, così puoi fare scelte lucide e consapevoli.',
    },
    {
      category: 'Ruolo professionale',
      q: 'Qual è il campo di azione di un Operatore Olistico ai sensi della Legge 4/2013?',
      a: 'Maria Teresa Rogani opera come Operatore Olistico ai sensi della Legge 4/2013 sulle professioni non organizzate. Il counselling offre ascolto empatico, lettura simbolica e predittiva e stimoli per la consapevolezza interiore, senza mai sostituire medici, psicoterapeuti, psichiatri o consulenti legali.',
    },
    {
      category: 'Codice deontologico',
      q: 'Quali richieste sono escluse per deontologia professionale?',
      a: 'Nessuna diagnosi o indicazione medica, nessuna prognosi su malattia o morte, nessun consiglio legale o finanziario vincolante. Sono categoricamente esclusi rituali magici, legamenti o promesse di risultati garantiti.',
    },
    {
      category: 'Svolgimento del consulto',
      q: 'Come mi preparo a una lettura di 20, 45, 60 o 90 minuti?',
      a: 'Porta con te una o più domande chiare sul tuo percorso presente o sugli sviluppi futuri — professionali, creativi o relazionali. Le letture online avvengono esclusivamente in chiamata vocale privata: dopo la prenotazione riceverai i dati di connessione o l’indirizzo di Via Crispi 37 a Macerata per un incontro in studio.',
    },
    {
      category: 'Riservatezza',
      q: 'I temi condivisi durante l’incontro restano riservati?',
      a: 'Sì. Ogni dialogo rispetta la massima riservatezza professionale: le sessioni non vengono registrate né condivise con terzi, e i dati di prenotazione sono trattati unicamente per gestire l’appuntamento.',
    },
  ],
}

export const NOT_FOUND = {
  metaTitle: 'Non trovata',
  metaDescription: 'Pagina non trovata su tarotitalia.com.',
  line1: 'quattro',
  line2: 'zero quattro',
  body: (what: string) => `Questa ${what} è capovolta, oppure non è mai uscita dal mazzo.`,
  home: 'Torna alla home',
  readings: 'Vedi le letture',
  whatPage: 'pagina',
  whatNote: 'nota',
}

export const FORM = {
  aria: 'Richiesta di lettura',
  name: 'Il tuo nome',
  email: 'Email',
  phone: 'Telefono',
  readingType: 'Tipo di lettura',
  choose: 'Scegli una voce',
  mode: 'Modalità',
  when: 'Quando',
  message: 'La tua domanda o il tuo messaggio',
  messageHint: 'Racconta in poche righe cosa ti porta qui. Tutto è riservato.',
  submit: 'Continua su WhatsApp',
  clear: 'Svuota il modulo',
  draftSaved: 'La bozza è salvata in questo browser.',
  opensWhatsapp: 'Alla fine si apre WhatsApp con il messaggio già scritto.',
  sentText:
    'Si apre WhatsApp con il tuo messaggio già scritto. Controlla il testo e premi Invia nella chat. Se WhatsApp non si apre, usa il pulsante qui sotto.',
  sentRef: 'Riferimento della richiesta:',
  openWhatsapp: 'Apri WhatsApp',
  another: 'Invia un’altra richiesta',
  networkError: 'Non riusciamo a raggiungere il server. Controlla la connessione e riprova.',
  newsletterLabel: 'Email per le novità',
  newsletterPlaceholder: 'nome@esempio.it',
  newsletterSubmit: 'Iscriviti',
  newsletterThanks: (email: string) => `Grazie. Le novità arriveranno a ${email}.`,
  newsletterOther: 'Usa un altro indirizzo',
  errors: {
    name: 'Inserisci il tuo nome.',
    nameLong: 'Il nome deve avere meno di 120 caratteri.',
    email: 'Inserisci un indirizzo email valido.',
    phoneLong: 'Il numero di telefono è troppo lungo.',
    projectType: 'Scegli un tipo di lettura.',
    budget: 'Scegli una modalità.',
    timeline: 'Scegli un periodo.',
    messageShort: 'Raccontaci qualcosa in più sulla tua domanda (almeno 20 caratteri).',
    messageLong: 'Il messaggio deve avere meno di 3.000 caratteri.',
  },
}

export const REVIEWS_UI = {
  badge: 'Recensione Google',
  less: 'Mostra meno',
  more: 'Continua a leggere',
  prev: 'Recensione precedente',
  next: 'Recensione successiva',
  average: 'valutazione media 5/5 su Google',
  stars: (n: number) => `${n} stelle su 5`,
}

export const LEGAL = {
  eyebrow: 'Informazioni legali',
  notice: '',
}
