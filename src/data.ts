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
  substack: string
  substackSubscribe: string
  url: string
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
  substack: 'https://tarotitalia.substack.com/',
  substackSubscribe: 'https://tarotitalia.substack.com/subscribe',
  url: 'https://www.tarotitalia.com',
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
  { label: 'Quaderno', to: '/diario' },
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
  greeting: string
  bio: readonly string[]
  stats: readonly { value: string; label: string }[]
  closing: string
  journey: readonly { year: string; title: string; detail: string }[]
  tarotTraining: readonly { year: string; title: string; detail: string }[]
  integration: readonly { year: string; title: string; detail: string }[]
} = {
  headline: 'Cartomante e Tarologa',
  greeting: 'Benvenuti, sono Teresa.',
  bio: [
    'Lo sguardo, l’immagine e il segno sono il mio primo linguaggio, e oggi guidano il mio modo in cui leggo i tarocchi. I miei consulti sono uno strumento per fare chiarezza, non una sentenza. Il percorso nasce dal tuo racconto e cresce insieme a te.',
  ],
  stats: [
    { value: '10', label: 'Percorsi di formazione' },
    { value: 'Continua', label: 'Formazione in aggiornamento' },
  ],
  closing: 'La formazione non si ferma: continuo a studiare e ad aggiornarmi nel mio ruolo di cartomante e tarologa, perché ogni lettura chiede strumenti vivi e uno sguardo nuovo.',
  journey: [
    { year: 'Laurea', title: 'Laurea in Comunicazione visiva', detail: 'Immagine, segno e comunicazione / Full-Stack Web Developer & Product Designer' },
    { year: 'Diploma', title: 'Diploma in Grafica', detail: 'Percorso di studi · grafica e comunicazione' },
    { year: 'Approfondimento', title: 'Scultura contemporanea', detail: 'Percorso accademico con il body artist Franco B / Studio e pratica' },
    { year: 'Approfondimento', title: 'Filosofia classica', detail: 'Biennio universitario / Studio e ricerca' },
  ],
  tarotTraining: [
    { year: '2025', title: 'Cartomanzia · Tarocchi Rider Waite Smith', detail: '(Mariangela Aggio) · Percorso formativo completo su simbologia e lettura' },
    { year: '2023/24', title: 'Tarocco esoterico · Accademia Italiana del Tarocco Esoterico', detail: '(Dorian Bones, fondatore) · Studio del tarocco esoterico con approfondimenti specifici in chiave esoterica sul mazzo di Oswald Wirth' },
  ],
  integration: [
    { year: 'Reiki II', title: 'Operatore Reiki II livello', detail: 'Lignaggio Mikao Usui®, M. F. Tartuferi · Armonizzazione energetica' },
    { year: 'Formazione', title: 'Facilitatore Mindfulness', detail: 'Mindfulness Educators® · Presenza mentale, respiro e ascolto non giudicante' },
    { year: 'Attestato', title: 'Operatore Naturopata', detail: 'Future Academy® · Attestato · Approccio olistico al benessere naturale e all’equilibrio' },
    { year: 'Special.', title: 'Radiestesia & Pendolo PTAH', detail: 'Emiliano Amici · Tecniche radiestesiche e uso del pendolo PTAH' },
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
  /** Foto di copertina da Substack; se manca si usa la grafica astratta. */
  coverImage?: string
  /** Indirizzo dell'articolo originale su Substack. */
  url?: string
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'la-torre-non-e-una-minaccia',
    title: 'La Torre non è una minaccia',
    excerpt: 'Perché il tarocco che spaventa tutti parla spesso di liberazione.',
    date: '2026-10-14',
    readMinutes: 4,
    topic: 'Arcani',
    cover: { kind: 'card', tone: 'sand', angle: -6 },
    body: [
      'La Torre è il tarocco che fa più paura quando esce in una lettura. Un fulmine, una corona che cade, due persone che precipitano: l’immagine è forte e nessuno la vorrebbe vedere.',
      'Ma guardiamola da vicino. La Torre non annuncia una disgrazia: mostra qualcosa che crolla perché era già fragile. Una convinzione, un ruolo, una relazione che ci stava stretta.',
      'Quando la incontro durante una lettura, la domanda che faccio è semplice: che cosa è già traballante, e che cosa succederebbe se smettessi di sorreggerlo?',
      'Spesso le persone escono da quel tarocco più leggere. La Torre toglie di mezzo quello che non serviva più, e lascia spazio per costruire su basi più solide.',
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
      'I tarocchi rispondono a ciò che chiediamo. Per questo la domanda conta più di ogni altra cosa.',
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
      'In chiamata vocale stendo i tarocchi davanti a me, una alla volta, e ti racconto quello che vedo: mi fermo dove serve, lascio silenzi. Quello che conta non è il mezzo, ma l’attenzione che mettiamo nell’incontro.',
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
      'Il Tarocco di Marsiglia e il Rider-Waite sono ottimi punti di partenza, ma conta soprattutto la pratica: pescare un tarocco al giorno e scrivere due righe su quello che ti dice.',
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
  { author: 'Adela Vasile', date: '30 agosto 2025', stars: 5, text: 'Ho conosciuto Teresa ieri sera, abbiamo iniziato a chiacchierare di questioni sentimentali e lei mi ha proposto di interrogare i tarocchi. Molte cose che lei mi ha detto corrispondevano a quanto mi stesse accadendo e sono tornata a casa con il desiderio di verificare le altre. Sicura tornerò da lei, mi è sembrata molto brava.' },
  { author: 'Martina Canesin', date: '27 agosto 2025', stars: 5, text: 'Professionalità, umanità e personale tecnicamente ineccepibile.' },
  { author: 'ELENA ANGELINI', date: '23 agosto 2025', stars: 5, text: 'Con lei mi sono sentita a mio agio: ascolta con attenzione e riesce a leggere i tarocchi con precisione e sensibilità. Le sue parole arrivano con delicatezza, senza giudicare. Un consulto sincero, umano e illuminante in un momento incerto' },
  { author: 'Fabbrica d\'Ideali', date: '22 agosto 2025', stars: 5, text: 'Ho contattato oggi Teresa per caso e il caso ha voluto che ci incontrassimo proprio oggi! Siamo entrate subito in sintonia e lei è stata molto precisa sulla sua lettura utilizzando diversi metodi! Mi ha ascoltata attentamente e mi ha dato anche consigli su come affrontare le situazioni! Sicuramente da provare 🌸' },
  { author: 'Ilaria', date: '3 maggio 2025', stars: 5, text: 'Professionista seria e preparata. Molto consigliata.' },
  { author: 'Silvia Scagnetti', date: '13 aprile 2025', stars: 5, text: 'Seria, profonda, brava. Ti accompagna per mano nel viaggio della tua vita, dei tuoi sentimenti e delle tue emozioni più profonde. Assolutamente la consiglio!!!!' },
  { author: 'cecilia massetani', date: '10 aprile 2025', stars: 5, text: 'Lettura molto esplicativa, ambiente ed energia accogliente e tranquillo. Esperienza da rifare assolutamente! ❤️✨' },
  { author: 'Leonardo Sperandini', date: '10 aprile 2025', stars: 5, text: 'Teresa è stata eccezionale! La sua lettura dei tarocchi è stata incredibilmente precisa e dettagliata, dandomi una visione chiara della mia situazione. Ho apprezzato molto la sua professionalità, empatia e capacità di ascolto. Non solo ha interpretato i tarocchi, ma mi ha anche offerto consigli pratici e spunti di riflessione utili. La consiglio vivamente a chi cerca una cartomante seria e competente.' },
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
  shareLabel: 'Condividi questa pagina',
  shareOn: (name: string) => `Condividi su ${name}`,
  logoBy: 'di M. Teresa',
  mode: 'Letture online · Dal vivo',
  footerQ1: 'hai una domanda',
  footerQ2: 'da fare ai tarocchi?',
  footerBook: 'Prenota una lettura',
  footerSite: 'Sito',
  arcani: 'Arcani maggiori',
  footerContacts: 'Contatti',
  footerCredit: 'Maria Teresa Rogani, lettrice di tarocchi.',
  privacyLink: 'Privacy e cookie',
  termsLink: 'Termini di servizio',
  disclaimerLink: 'Disclaimer',
  trasparenzaLink: 'Trasparenza',
  optional: 'Facoltativo',
  returnTop: 'Torna in cima alla pagina',
  chatOpen: 'Apri la chat',
  chatClose: 'Chiudi la chat',
  chatTitle: 'Fai una domanda',
  chatIntro: 'Ciao, sono l’assistente di Tarot Italia. Posso aiutarti a scegliere una lettura o a rispondere alle domande più comuni.',
  chatQuick: ['Quale lettura scelgo?', 'Prezzi e durate', 'Come prenoto?'],
  chatPlaceholder: 'Scrivi un messaggio…',
  chatSend: 'Invia messaggio',
  chatThinking: 'Sto scrivendo…',
  chatError: 'Non riesco a rispondere adesso. Riprova tra poco.',
  cookieAria: 'Informativa cookie',
  cookieBefore: 'Questo sito utilizza solo cookie tecnici necessari al funzionamento. Non vengono installati cookie di profilazione o analisi. Maggiori dettagli nell’',
  cookieLink: 'informativa privacy',
  cookieAfter: '. I messaggi della chat vengono inviati a Groq per generare la risposta e la conversazione non viene salvata dal sito.',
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
  aboutTitle: 'Cartomante e Tarologa',
  aboutSubtitle: 'M.Teresa Rogani',
  aboutBody:
    'Unisco tarologia esoterica allo studio dell’ iconografia dei mazzi storici. Il mio ascolto è privo di giudizio e orientato alla ricerca di risposte pratiche, percorribili, che restituiscano al richiedente la totale libertà di azione.',
  aboutAction: 'BIO COMPLETA',
  closeDetail: 'Chiudi scheda',
  notesLabel: 'Dal quaderno',
  notesTitle: 'ultime note',
  notesAction: 'Tutte le note',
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
    'Chi è Maria Teresa Rogani, laureata in Comunicazione visiva, tarologa e operatrice olistica a Macerata: percorso, metodo e riconoscimenti.',
  eyebrow: `Chi sono · ${SITE.name}`,
  signature: 'M.Teresa Rogani',
  photoAlt: 'Amore e altre sciocchezze',
  logoCaption: `Logo di ${SITE.name}`,
  journeyAria: 'Percorso e formazione',
  journeyLabel: 'Formazione e tappe',
  tarotLabel: 'Formazione cartomanzia e tarologica/esoterica',
  integrationLabel: 'Formazione multidisciplinare',
  closingLabel: 'Formazione continua',
  cta: 'Prenota una lettura',
}

export const JOURNAL = {
  metaTitle: 'Quaderno',
  metaDescription: 'Articoli e aggiornamenti di Maria Teresa Rogani sui tarocchi, il simbolismo e la lettura.',
  eyebrow: 'Quaderno',
  title: 'note dal tavolo',
  intro: 'Riflessioni brevi sui tarocchi, sulla pratica e sulle letture online e dal vivo.',
  filterAria: 'Filtra per argomento',
  all: 'Tutti',
  searchLabel: 'Cerca nel quaderno',
  searchPlaceholder: 'Cerca',
  emptyTitle: 'Nessuna nota trovata',
  emptyBody: (query: string, topic: string | null) =>
    `Nel quaderno non c’è nulla che corrisponda a “${query}”${topic ? ` in ${topic}` : ''}.`,
  clear: 'Cancella ricerca',
  readTime: (min: number) => `${min} min di lettura`,
  substackEyebrow: 'Su Substack',
  substackTitle: 'Leggimi. O ascoltami.',
  substackText: 'Il quaderno vive anche su Substack: nuovi articoli e voci da leggere o da ascoltare, dove e quando vuoi.',
  substackCta: 'Leggimi · Ascoltami',
}

export const ARTICLE = {
  missingTitle: 'Nota non trovata',
  othersAria: 'Altre note dal quaderno',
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
      q: 'Come i tarocchi di Tarot Italia leggono il presente e prevedono il futuro?',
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
  newsletterTitle: 'Le nuove note arrivano su Substack.',
  newsletterText: 'Iscriviti alla newsletter: ricevi gli articoli per email o nell’app Substack, come preferisci.',
  newsletterCta: 'Iscriviti su Substack',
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

// ---------------------------------------------------------------------------
// Arcani maggiori: le 22 schede della pagina /arcani-maggiori.html.

export type ArcanoSide = {
  title: string
  keywords: string[]
  desc: string
  love: string
  work: string
  spirit: string
  affirmation: string
  question: string
}

export type Arcano = {
  slug: string
  num: string
  number: number
  name: string
  /** Tono del disegno: una chiave di TONES. */
  element: 'Acqua' | 'Terra' | 'Fuoco' | 'Aria'
  planet: string
  upright: ArcanoSide
  reversed: ArcanoSide
}

export const ARCANI_PAGE = {
  metaTitle: 'Arcani maggiori — Guida ai tarocchi',
  metaDescription:
    'Gli Arcani Maggiori dei tarocchi: le 22 lame, dal Matto al Mondo, con significato dritto e rovesciato, parole chiave, amore, lavoro, spirito e una domanda di riflessione.',
  skip: 'Vai alla scheda',
  eyebrow: 'Guida ai tarocchi',
  title: 'arcani maggiori',
  intro:
    "Le ventidue lame del viaggio, dal Matto al Mondo. Scegli un arcano dall'elenco: si apre la sua scheda con il significato dritto e rovesciato, le parole chiave e una domanda di riflessione.",
  listAria: 'Elenco degli Arcani Maggiori',
  listLabel: 'Le 22 lame',
  orientationAria: 'Orientamento del tarocco',
  upright: 'Dritta',
  reversed: 'Rovesciata',
  arcano: 'Arcano maggiore',
  tabsAria: 'Sezioni della scheda',
  tabMeaning: 'Significato',
  tabReflection: 'Riflessione',
  love: 'Amore',
  work: 'Lavoro',
  spirit: 'Spirito',
  affirmationLabel: 'Affermazione del giorno',
  questionLabel: 'Domanda per la meditazione',
  copy: 'Copia sintesi',
  copied: 'Copiato!',
  copyFailed: 'Copia non riuscita',
  srOpen: 'Scheda aperta: ',
  footerCard: 'Arcani maggiori · ',
  copyAffirmation: 'Affermazione: ',
  cardAlt: (num: string, name: string) => `Tarocco: ${num}, ${name}`,
  cardMeta: (element: string, planet: string, num: string) =>
    `Elemento: ${element} · Pianeta: ${planet} · Numero: ${num}`,
  cardTitle: (num: string, name: string) => `${num}. ${name.toLowerCase()} — Arcani maggiori | Tarot Italia`,
  elements: { Acqua: 'Acqua', Terra: 'Terra', Fuoco: 'Fuoco', Aria: 'Aria' },
}

export const ARCANI: readonly Arcano[] = [
  {
    "slug": "matto",
    "num": "0",
    "number": 0,
    "name": "Il Matto",
    "element": "Aria",
    "planet": "Urano",
    "upright": {
      "title": "Inizio, Libertà e Fiducia",
      "keywords": [
        "Inizio",
        "Libertà",
        "Fiducia",
        "Spontaneità",
        "Avventura"
      ],
      "desc": "Il Matto apre il viaggio dei tarocchi: cammina leggero sul ciglio del mondo, con un fagotto in spalla e lo sguardo rivolto in alto. Rappresenta la spinta a cominciare senza garanzie, a fare spazio all'imprevisto e a fidarti del passo che viene dopo.",
      "love": "Un incontro inatteso o una ventata di freschezza. La relazione chiede leggerezza e curiosità, senza troppe aspettative.",
      "work": "È il momento di sperimentare, cambiare strada o lanciare un'idea nuova. Meglio muoversi con coraggio che restare fermi a pianificare.",
      "spirit": "Ascolta la parte di te che vuole giocare e rischiare. Il cammino si rivela mentre lo fai.",
      "affirmation": "Faccio il primo passo con cuore leggero e fiducia.",
      "question": "Dove ti trattieni perché aspetti di sentirti pronto, mentre la vita ti chiede solo di iniziare?"
    },
    "reversed": {
      "title": "Imprudenza, Paura di Osare e Dispersione",
      "keywords": [
        "Imprudenza",
        "Paura",
        "Incertezza",
        "Dispersione",
        "Naività"
      ],
      "desc": "Rovesciato, il Matto segnala un salto nel vuoto fatto senza guardare, oppure la paura di muovere il primo passo. L'energia si disperde in mille direzioni o resta bloccata.",
      "love": "Attenzione a promesse avventate o a chi non sa ancora cosa vuole. La leggerezza può nascondere una fuga dalle responsabilità.",
      "work": "Progetti poco ponderati o esitazioni continue. Serve un piano semplice e un obiettivo realistico.",
      "spirit": "Resta curioso, ma radicato. Metti un limite al caos e scegli una direzione.",
      "affirmation": "Procedo con entusiasmo e con i piedi ben piantati a terra.",
      "question": "Quale passo stai facendo senza guardare, e quale stai evitando per paura?"
    }
  },
  {
    "slug": "mago",
    "num": "I",
    "number": 1,
    "name": "Il Mago",
    "element": "Aria",
    "planet": "Mercurio",
    "upright": {
      "title": "Capacità, Iniziativa e Potere Personale",
      "keywords": [
        "Talento",
        "Volontà",
        "Iniziativa",
        "Comunicazione",
        "Abilità"
      ],
      "desc": "Il Mago ha davanti a sé gli strumenti del mondo e sa come usarli. Indica un momento in cui idee e risorse sono allineate: basta dare forma a ciò che pensi, parlando, creando e agendo.",
      "love": "Hai il potere di attirare e di comunicare con chiarezza. Un incontro può nascere da una parola giusta o da un gesto sicuro.",
      "work": "Ottimo per presentare, negoziare, avviare un'attività o mostrare il tuo talento. Le idee diventano progetto.",
      "spirit": "Riconosci le tue capacità e usale. Ciò che pensi con forza tende a prendere forma.",
      "affirmation": "Ho gli strumenti giusti e li metto al servizio di ciò che desidero.",
      "question": "Quale talento stai usando a metà, e cosa succederebbe se lo usassi fino in fondo?"
    },
    "reversed": {
      "title": "Manipolazione, Incertezza e Talento Sprecato",
      "keywords": [
        "Manipolazione",
        "Incertezza",
        "Dispersione",
        "Blocco",
        "Inganno"
      ],
      "desc": "Rovesciato, il Mago parla di potenziale inutilizzato o di parole usate per confondere. Può indicare una persona abile nelle apparenze, o la paura di mostrare ciò che sai fare.",
      "love": "Attenzione alle promesse troppo facili e ai giochi di seduzione. La sincerità vale più del fascino.",
      "work": "Idee confuse, ritardi o mancanza di preparazione. Rimetti ordine e scegli un solo obiettivo.",
      "spirit": "Non serve un altro trucco: serve la verità. Torna a ciò che fai davvero bene.",
      "affirmation": "Uso le mie capacità con onestà e scelgo un solo obiettivo alla volta.",
      "question": "Dove stai usando le parole per nascondere invece che per creare?"
    }
  },
  {
    "slug": "sacerdotessa",
    "num": "II",
    "number": 2,
    "name": "La Sacerdotessa",
    "element": "Acqua",
    "planet": "Luna",
    "upright": {
      "title": "Intuito, Mistero e Conoscenza Interiore",
      "keywords": [
        "Intuito",
        "Silenzio",
        "Mistero",
        "Saggezza",
        "Ascolto"
      ],
      "desc": "La Sacerdotessa, detta anche La Papessa, custodisce ciò che non è ancora detto. Invita a fermare il rumore e ad ascoltare l'intuizione, a osservare prima di agire e a fidarsi di una conoscenza più profonda dei fatti.",
      "love": "Un legame intenso e delicato, fatto di sguardi e silenzi. C'è qualcosa che non è ancora chiaro: lascialo maturare.",
      "work": "Momento di studio, ricerca o attesa strategica. Non rivelare tutti i tuoi piani.",
      "spirit": "La risposta è dentro di te. Sogna, annota, ascolta ciò che senti prima di parlare.",
      "affirmation": "Ascolto il mio intuito e lascio che la saggezza interiore mi guidi.",
      "question": "Quale verità senti già dentro di te, e perché hai paura di dirla ad alta voce?"
    },
    "reversed": {
      "title": "Segreti, Confusione e Silenzio che Isola",
      "keywords": [
        "Segreti",
        "Confusione",
        "Rimozione",
        "Isolamento",
        "Sospetto"
      ],
      "desc": "Rovesciata, la Sacerdotessa indica segreti che pesano, emozioni represse o un'intuizione che viene ignorata. Il silenzio può diventare chiusura e diffidenza.",
      "love": "Non detto e gelosie. Serve un dialogo aperto per evitare che l'altro diventi un mistero.",
      "work": "Informazioni incomplete o poca trasparenza. Chiarisci prima di decidere.",
      "spirit": "Spezza il silenzio con te stesso: ammetti ciò che provi invece di nasconderlo.",
      "affirmation": "Lascio andare i segreti che mi pesano e parlo con sincerità.",
      "question": "Quale silenzio ti protegge e quale, invece, ti allontana dagli altri?"
    }
  },
  {
    "slug": "imperatrice",
    "num": "III",
    "number": 3,
    "name": "L'Imperatrice",
    "element": "Terra",
    "planet": "Venere",
    "upright": {
      "title": "Abbondanza, Creatività e Nutrimento",
      "keywords": [
        "Fertilità",
        "Abbondanza",
        "Creatività",
        "Natura",
        "Armonia"
      ],
      "desc": "L'Imperatrice incarna l'energia generativa della Grande Madre: è il momento in cui le idee prendono forma concreta e fioriscono. Ti invita a rallentare, connetterti con i sensi e nutrire con amore ciò che desideri veder crescere nella tua vita.",
      "love": "Periodo di grande tenerezza, sensualità e complicità. Per le coppie favorisce la progettualità condivisa; per i single annuncia un incontro caloroso e autentico.",
      "work": "Ottimo momento per progetti creativi, artistici o nuove iniziative imprenditoriali. Le tue idee sono mature per dare frutti concreti.",
      "spirit": "Connettiti con la natura e ascolta il tuo corpo. Pratica la gratitudine per l'abbondanza già presente intorno a te.",
      "affirmation": "Accolgo l'abbondanza della vita e nutro con amore ogni mio seme creativo.",
      "question": "Quale progetto, relazione o aspetto di te ha bisogno in questo momento di maggiore cura, pazienza e dolcezza per fiorire?"
    },
    "reversed": {
      "title": "Blocco Creativo ed Eccesso di Dipendenza",
      "keywords": [
        "Blocco",
        "Insicurezza",
        "Esaurimento",
        "Iperprotezione",
        "Negligenza"
      ],
      "desc": "Quando esce rovesciata, L'Imperatrice segnala che la tua energia creativa o emotiva sta ristagnando. Potresti dare troppo agli altri trascurando te stesso, oppure sentirti iper-critico e disconnesso dai tuoi bisogni reali.",
      "love": "Attenzione a dinamiche di iperprotezione, gelosia o dipendenza affettiva. È necessario ritrovare il proprio equilibrio individuale.",
      "work": "Possibile calo di ispirazione o stallo in un progetto. Prenditi una pausa rigenerante invece di forzare i risultati.",
      "spirit": "Riporta l'attenzione su te stesso: impara a mettere confini sani e a concederti il riposo che meriti.",
      "affirmation": "Mi prendo cura prima di tutto del mio equilibrio, così che la mia energia possa rifluire liberamente.",
      "question": "Dove stai disperdendo le tue energie per compiacere gli altri, dimenticando di nutrire il tuo benessere interiore?"
    }
  },
  {
    "slug": "imperatore",
    "num": "IV",
    "number": 4,
    "name": "L'Imperatore",
    "element": "Fuoco",
    "planet": "Ariete",
    "upright": {
      "title": "Stabilità, Ordine e Autorità",
      "keywords": [
        "Stabilità",
        "Struttura",
        "Responsabilità",
        "Protezione",
        "Ordine"
      ],
      "desc": "L'Imperatore rappresenta il principio della struttura: confini chiari, decisioni ferme e responsabilità assunte. Indica un momento per costruire basi solide e dare forma concreta a ciò che dura.",
      "love": "Una relazione stabile, protettiva e leale. Si cercano sicurezza e impegno più che emozioni fugaci.",
      "work": "Ruoli di guida, contratti, organizzazione. È il momento di pianificare e di prendere il comando.",
      "spirit": "Datti regole giuste e rispettale. La disciplina rende liberi.",
      "affirmation": "Costruisco con ordine e assumo con serenità le mie responsabilità.",
      "question": "Quale struttura nella tua vita ti dà forza, e quale ti sta trattenendo?"
    },
    "reversed": {
      "title": "Rigidità, Controllo e Abuso di Potere",
      "keywords": [
        "Rigidità",
        "Controllo",
        "Testardaggine",
        "Autoritarismo",
        "Insicurezza"
      ],
      "desc": "Rovesciato, l'Imperatore mostra un'autorità che schiaccia o una mancanza di solidità. Può indicare ostinazione, paura di perdere il controllo o la difficoltà a mettere limiti sani.",
      "love": "Gelosia, possessività o distacco. La relazione soffre se uno dei due vuole comandare.",
      "work": "Ambiente rigido o capi prepotenti; oppure difficoltà a gestire il potere. Serve flessibilità.",
      "spirit": "Allenta la presa. Non tutto va controllato per essere al sicuro.",
      "affirmation": "Rinuncio al controllo assoluto e mi fido di un ordine più morbido.",
      "question": "Dove confondi la fermezza con la rigidità?"
    }
  },
  {
    "slug": "papa",
    "num": "V",
    "number": 5,
    "name": "Il Papa",
    "element": "Terra",
    "planet": "Toro",
    "upright": {
      "title": "Insegnamento, Tradizione e Guida",
      "keywords": [
        "Guida",
        "Insegnamento",
        "Tradizione",
        "Ascolto",
        "Condivisione"
      ],
      "desc": "Il Papa è il ponte tra cielo e terra: porta un insegnamento e lo condivide. Indica il valore delle regole condivise, dei maestri e delle comunità, e la spinta a imparare o a trasmettere.",
      "love": "Relazione seria, con valori comuni. Un incontro con qualcuno di più esperto o una consulenza familiare.",
      "work": "Formazione, mentorship, lavori di squadra. Un consiglio autorevole ti apre una strada.",
      "spirit": "Cerca una guida e una pratica. La fede cresce nella condivisione.",
      "affirmation": "Imparo dalle persone sagge e condivido ciò che ho capito.",
      "question": "A chi stai dando ascolto, e a chi invece dovresti darlo?"
    },
    "reversed": {
      "title": "Dogma, Ribellione e Consiglio Sbagliato",
      "keywords": [
        "Dogma",
        "Ribellione",
        "Conformismo",
        "Sfiducia",
        "Consiglio errato"
      ],
      "desc": "Rovesciato, il Papa mette in dubbio le regole e i maestri. Può segnalare un ambiente troppo rigido, un consiglio di cui non fidarsi o il bisogno di trovare una propria strada.",
      "love": "Aspettative sociali o familiari che pesano. Una relazione va vissuta secondo i propri valori.",
      "work": "Regole rigide o una formazione poco utile. Meglio cercare un'altra fonte.",
      "spirit": "Non accettare risposte pronte: cerca, sbaglia e costruisci la tua fede.",
      "affirmation": "Scelgo ciò in cui credere con la mia testa e il mio cuore.",
      "question": "Quale regola stai seguendo solo perché non hai il coraggio di metterla in dubbio?"
    }
  },
  {
    "slug": "innamorati",
    "num": "VI",
    "number": 6,
    "name": "Gli Innamorati",
    "element": "Aria",
    "planet": "Gemelli",
    "upright": {
      "title": "Amore, Scelta e Unione",
      "keywords": [
        "Amore",
        "Scelta",
        "Unione",
        "Armonia",
        "Valori"
      ],
      "desc": "Gli Innamorati parlano di legami e di scelte fatte col cuore. Indica attrazione, sintonia e la necessità di decidere secondo i propri valori, lasciando da parte i compromessi.",
      "love": "Incontro importante, riconoscimento reciproco, coppia in armonia. Una storia che chiede una scelta.",
      "work": "Collaborazione riuscita o scelta tra due opportunità. Segui ciò che ti entusiasma.",
      "spirit": "Unisci le parti di te che sono in conflitto. L'amore chiede coerenza.",
      "affirmation": "Faccio la mia scelta con il cuore e con onestà.",
      "question": "Tra quale desiderio e quale paura stai cercando di scegliere?"
    },
    "reversed": {
      "title": "Indecisione, Conflitto e Disarmonia",
      "keywords": [
        "Indecisione",
        "Conflitto",
        "Tentazione",
        "Distanza",
        "Scelta rinviata"
      ],
      "desc": "Rovesciati, gli Innamorati segnalano una scelta rimandata, un legame incerto o un conflitto interiore che genera confusione. Le relazioni soffrono per mancanza di chiarezza.",
      "love": "Dubbio tra due persone o due strade; freddezza, incomprensioni. Serve parlare, non rimandare.",
      "work": "Collaborazioni tese o scelta che non arriva. Chiarisci i tuoi obiettivi.",
      "spirit": "Riconosci la parte di te che non vuole scegliere: spesso è quella che ha paura di perdere.",
      "affirmation": "Scelgo ciò che mi fa bene, anche se rinuncio a qualcosa.",
      "question": "Quale scelta continui a rimandare, e cosa ti costa restare fermo?"
    }
  },
  {
    "slug": "carro",
    "num": "VII",
    "number": 7,
    "name": "Il Carro",
    "element": "Acqua",
    "planet": "Cancro",
    "upright": {
      "title": "Vittoria, Determinazione e Controllo di Sé",
      "keywords": [
        "Vittoria",
        "Determinazione",
        "Coraggio",
        "Movimento",
        "Successo"
      ],
      "desc": "Il Carro avanza quando volontà e istinto imparano a obbedire alla stessa guida. Indica progresso, successo conquistato con impegno e la capacità di tenere la rotta anche tra forze opposte.",
      "love": "Una relazione che cresce verso una meta comune. Qualcuno può fare il primo passo con decisione.",
      "work": "Traguardi raggiunti, viaggi, trasferimenti, promozioni. È il momento di accelerare.",
      "spirit": "Tieni le redini delle tue emozioni: la forza non sta nel frenare, ma nel dirigere.",
      "affirmation": "So dove voglio andare e tengo la rotta con determinazione.",
      "question": "Quali forze dentro di te stanno tirando il carro in direzioni opposte?"
    },
    "reversed": {
      "title": "Perdita di Controllo, Ostacoli e Impazienza",
      "keywords": [
        "Ostacoli",
        "Sbandamento",
        "Impazienza",
        "Senso di sconfitta",
        "Freno"
      ],
      "desc": "Rovesciato, il Carro indica un progetto che rallenta o sfugge di mano. La fretta e l'orgoglio possono far sbattere contro un muro, oppure le emozioni guidano al posto della ragione.",
      "love": "Incomprensioni e litigi che fanno deviare la relazione. Frenare e ascoltare è meglio che vincere.",
      "work": "Ritardi, blocchi o conflitti. Rivedi la strategia prima di insistere.",
      "spirit": "Fermati e respira. La meta non scappa: sei tu che stai correndo nella direzione sbagliata.",
      "affirmation": "Accetto di rallentare e riprendo il controllo con calma.",
      "question": "Dove stai spingendo troppo, e perché tanta fretta?"
    }
  },
  {
    "slug": "giustizia",
    "num": "VIII",
    "number": 8,
    "name": "La Giustizia",
    "element": "Aria",
    "planet": "Bilancia",
    "upright": {
      "title": "Equilibrio, Onestà e Responsabilità",
      "keywords": [
        "Equilibrio",
        "Verità",
        "Giustizia",
        "Responsabilità",
        "Chiarezza"
      ],
      "desc": "La Giustizia pesa ogni cosa con lucidità. Indica un momento di verità, in cui le scelte producono conseguenze e conviene agire con onestà e misura.",
      "love": "Relazione equilibrata, basata su rispetto e reciprocità. Tempo di chiarire torti e aspettative.",
      "work": "Contratti, accordi, questioni legali o valutazioni. Le decisioni prese con equità danno frutti.",
      "spirit": "Guarda te stesso con sincerità. Ogni azione ha un peso e una responsabilità.",
      "affirmation": "Agisco con onestà e mi assumo la responsabilità delle mie scelte.",
      "question": "Dove stai chiedendo agli altri una giustizia che per primo non dai a loro?"
    },
    "reversed": {
      "title": "Squilibrio, Ingiustizia e Autoinganno",
      "keywords": [
        "Squilibrio",
        "Ingiustizia",
        "Disonestà",
        "Rancore",
        "Scelta rinviata"
      ],
      "desc": "Rovesciata, la Giustizia segnala un torto subito o commesso, una decisione presa con parzialità o la fatica di ammettere le proprie colpe. Qualcosa non è più in equilibrio.",
      "love": "Rapporti sbilanciati, torti non detti, rancore. Serve riportare le parti sullo stesso piano.",
      "work": "Accordi poco chiari o ingiustizie. Rileggi ciò che firmi e non tacere.",
      "spirit": "Smetti di giustificarti. Riconoscere l'errore è il primo passo per rimediare.",
      "affirmation": "Rimetto ordine e dico la verità su ciò che non è giusto.",
      "question": "Quale torto continui a giustificare perché ti conviene?"
    }
  },
  {
    "slug": "eremita",
    "num": "IX",
    "number": 9,
    "name": "L'Eremita",
    "element": "Terra",
    "planet": "Vergine",
    "upright": {
      "title": "Riflessione, Saggezza e Ricerca Interiore",
      "keywords": [
        "Introspezione",
        "Saggezza",
        "Silenzio",
        "Ricerca",
        "Luce"
      ],
      "desc": "L'Eremita si ritira dal rumore per vedere più lontano. Indica il bisogno di solitudine, di studio e di una luce interiore che si accende quando si smette di rincorrere gli altri.",
      "love": "Un momento di pausa e introspezione, anche nella coppia. Si cercano profondità e verità più che compagnia.",
      "work": "Studio, ricerca, lavoro solitario o revisione dei propri obiettivi. Meglio la qualità alla quantità.",
      "spirit": "Ritaglati un tempo di silenzio. Le risposte arrivano quando smetti di chiedere a tutti.",
      "affirmation": "Ascolto la mia luce interiore e cammino con calma.",
      "question": "Quando è stata l'ultima volta che hai ascoltato te stesso senza fretta?"
    },
    "reversed": {
      "title": "Isolamento, Solitudine e Paura di Guardare",
      "keywords": [
        "Isolamento",
        "Solitudine",
        "Chiusura",
        "Rifiuto",
        "Fuga"
      ],
      "desc": "Rovesciato, l'Eremita mostra una solitudine che pesa invece di illuminare, o il rifiuto di affrontare una verità interiore. La luce si nasconde dietro la paura.",
      "love": "Chiusura, distacco e difficoltà a fidarsi. L'altro può sentire la distanza.",
      "work": "Lavoro solitario che isola o rifiuto dei consigli. Attenzione a non perderti nei dettagli.",
      "spirit": "Esci dal guscio: il silenzio serve per capire, non per nascondersi.",
      "affirmation": "Esco dalla mia solitudine e chiedo aiuto quando serve.",
      "question": "Da cosa ti stai proteggendo con questo isolamento?"
    }
  },
  {
    "slug": "ruota-della-fortuna",
    "num": "X",
    "number": 10,
    "name": "La Ruota della Fortuna",
    "element": "Fuoco",
    "planet": "Giove",
    "upright": {
      "title": "Cambiamento, Cicli e Opportunità",
      "keywords": [
        "Cambiamento",
        "Ciclo",
        "Fortuna",
        "Movimento",
        "Svolta"
      ],
      "desc": "La Ruota gira e porta con sé un cambiamento di fase. Indica un'opportunità inattesa, una svolta o la fine di un periodo statico: occorre salire sul carro quando passa.",
      "love": "La relazione entra in una fase nuova; per i single è possibile un incontro inatteso.",
      "work": "Cambiamenti di ruolo, occasioni improvvise, viaggi. Restare flessibili conviene.",
      "spirit": "Accetta che tutto scorre. Ciò che va, lascia spazio a ciò che arriva.",
      "affirmation": "Accolgo il cambiamento e salgo sull'onda della fortuna.",
      "question": "Quale cambiamento stai subendo, e quale invece potresti scegliere?"
    },
    "reversed": {
      "title": "Resistenza al Cambiamento e Ciclo Sfortunato",
      "keywords": [
        "Resistenza",
        "Ritardo",
        "Sfortuna",
        "Stallo",
        "Ripetizione"
      ],
      "desc": "Rovesciata, la Ruota segnala un cambiamento che si teme o una fase sfortunata che sembra ripetersi. Si resta aggrappati a ciò che non funziona, e il tempo sembra rallentare.",
      "love": "La relazione si ripete in schemi stantii o si allontana per negligenza. Serve qualcosa di nuovo.",
      "work": "Ritardi e imprevisti. Non è il momento di forzare: prepara il terreno per la prossima occasione.",
      "spirit": "Osserva il ciclo che si ripete. Solo riconoscendolo puoi uscirne.",
      "affirmation": "Lascio andare ciò che non gira più e mi apro a un nuovo ciclo.",
      "question": "Quale situazione sembra ripetersi, e cosa fai sempre allo stesso modo?"
    }
  },
  {
    "slug": "forza",
    "num": "XI",
    "number": 11,
    "name": "La Forza",
    "element": "Fuoco",
    "planet": "Leone",
    "upright": {
      "title": "Forza Interiore, Dolcezza e Padronanza",
      "keywords": [
        "Forza",
        "Dolcezza",
        "Pazienza",
        "Coraggio",
        "Fiducia"
      ],
      "desc": "La Forza non è violenza: è la capacità di tenere a bada l'istinto con calma e fiducia. Indica coraggio, perseveranza e il potere di una dolcezza che vince la paura.",
      "love": "Coppia in cui la pazienza e la tenerezza risolvono i conflitti. Un legame che rende più forti.",
      "work": "Situazione difficile affrontata con calma. Determinazione e diplomazia aprono le porte.",
      "spirit": "Accogli la tua parte istintiva senza combatterla. La calma è la tua vera forza.",
      "affirmation": "Affronto le difficoltà con calma e con fiducia in me.",
      "question": "Dove stai combattendo contro te stesso invece di guidarti con dolcezza?"
    },
    "reversed": {
      "title": "Debolezza, Rabbia Repressa e Paura",
      "keywords": [
        "Debolezza",
        "Impulsività",
        "Dubbio",
        "Sottomissione",
        "Esaurimento"
      ],
      "desc": "Rovesciata, la Forza mostra una fiducia incrinata: l'istinto prende il sopravvento, oppure la paura fa cedere. La fatica accumulata ha spento la grinta.",
      "love": "Sottomissione, gelosia o scatti d'ira. La relazione chiede più ascolto e meno lotta.",
      "work": "Poca sicurezza e difficoltà a dire di no. Ritrova il tuo centro prima di rilanciare.",
      "spirit": "Abbi compassione di te. La forza si rigenera con il riposo, non con la vergogna.",
      "affirmation": "Ritrovo la mia forza con pazienza e tenerezza verso me stesso.",
      "question": "Quale istinto stai lasciando decidere al posto tuo?"
    }
  },
  {
    "slug": "appeso",
    "num": "XII",
    "number": 12,
    "name": "L'Appeso",
    "element": "Acqua",
    "planet": "Nettuno",
    "upright": {
      "title": "Attesa, Nuovo Punto di Vista e Resa",
      "keywords": [
        "Attesa",
        "Sospensione",
        "Cambio di vista",
        "Sacrificio",
        "Riflessione"
      ],
      "desc": "L'Appeso sta con la testa in giù e vede il mondo al contrario. Indica una pausa forzata, un cambio di prospettiva o la resa sana a ciò che non si può controllare.",
      "love": "Relazione sospesa, in attesa di una decisione. Guardare l'altro da un altro angolo è utile.",
      "work": "Progetti fermi, rinvii o vincoli. Usa il tempo per osservare e preparare la prossima mossa.",
      "spirit": "Lascia andare la necessità di controllare. Nella sosta nasce una nuova comprensione.",
      "affirmation": "Accetto la pausa e guardo la mia vita da un nuovo punto di vista.",
      "question": "Quale cosa stai cercando di trattenere, mentre dovresti lasciarla andare?"
    },
    "reversed": {
      "title": "Stallo, Impazienza e Sacrificio Inutile",
      "keywords": [
        "Stallo",
        "Impazienza",
        "Rifiuto",
        "Sforzo vano",
        "Rigidità"
      ],
      "desc": "Rovesciato, l'Appeso indica un'attesa che non produce frutti o un sacrificio fatto nel modo sbagliato. Ci si consuma per abitudine, senza cambiare davvero prospettiva.",
      "love": "Attesa che logora o rapporto in cui si rinuncia a se stessi senza motivo.",
      "work": "Lavoro fermo e sforzi che non vanno a segno. Cambia metodo, non intensità.",
      "spirit": "Smetti di martirizzarti. Il cambiamento chiede decisione, non altra pazienza.",
      "affirmation": "Smetto di aspettare in silenzio e agisco con saggezza.",
      "question": "A cosa stai rinunciando invano, e per quale motivo?"
    }
  },
  {
    "slug": "morte",
    "num": "XIII",
    "number": 13,
    "name": "La Morte",
    "element": "Acqua",
    "planet": "Scorpione",
    "upright": {
      "title": "Fine, Trasformazione e Rinascita",
      "keywords": [
        "Fine",
        "Trasformazione",
        "Chiusura",
        "Rinascita",
        "Cambiamento"
      ],
      "desc": "La Morte nei tarocchi non è una minaccia: è la fine di un ciclo e l'inizio di un altro. Indica una trasformazione profonda, il lasciare andare ciò che non ha più vita.",
      "love": "Fine di un capitolo o rinnovamento profondo del legame. Ciò che nasce dopo sarà diverso.",
      "work": "Cambio di lavoro, fine di un progetto, chiusura di una fase. Fare spazio è essenziale.",
      "spirit": "Accetta che qualcosa muoia in te: è il prezzo di una vita nuova.",
      "affirmation": "Lascio andare ciò che è finito e accolgo ciò che nasce.",
      "question": "Quale parte della tua vita ha già smesso di vivere, anche se tu la tieni in piedi?"
    },
    "reversed": {
      "title": "Resistenza al Cambiamento e Attaccamento",
      "keywords": [
        "Resistenza",
        "Paura",
        "Attaccamento",
        "Stagnazione",
        "Rinascita rinviata"
      ],
      "desc": "Rovesciata, la Morte mostra la paura di lasciare andare: si allunga la vita a qualcosa che è già finito. La trasformazione è in ritardo e pesa.",
      "love": "Legame che si trascina per abitudine o paura della solitudine. Serve coraggio.",
      "work": "Progetti finiti che si tengono in vita a forza. Meglio chiudere con dignità.",
      "spirit": "Affronta il lutto del vecchio. Eludere il passaggio non ti risparmia il dolore, lo allunga.",
      "affirmation": "Ho il coraggio di lasciare andare ciò che non mi appartiene più.",
      "question": "Quale porta stai tenendo chiusa per paura di ciò che c'è dall'altra parte?"
    }
  },
  {
    "slug": "temperanza",
    "num": "XIV",
    "number": 14,
    "name": "La Temperanza",
    "element": "Fuoco",
    "planet": "Sagittario",
    "upright": {
      "title": "Equilibrio, Pazienza e Rigenerazione",
      "keywords": [
        "Equilibrio",
        "Misura",
        "Pazienza",
        "Guarigione",
        "Armonia"
      ],
      "desc": "La Temperanza mescola acqua e fuoco con mano ferma. Indica armonia tra opposti, moderazione, guarigione e la pazienza di far maturare le cose con il ritmo giusto.",
      "love": "Relazione serena e matura, capace di mediazione. Per i single è tempo di ritrovare equilibrio.",
      "work": "Mediazione, collaborazione, recupero di un equilibrio. Nessun colpo di testa.",
      "spirit": "Unisci ragione e cuore, azione e riposo. La misura è la tua medicina.",
      "affirmation": "Trovo il mio centro e procedo con calma e misura.",
      "question": "Quali due aspetti di te chiedono di essere mescolati con più pazienza?"
    },
    "reversed": {
      "title": "Eccesso, Squilibrio e Impazienza",
      "keywords": [
        "Eccesso",
        "Squilibrio",
        "Impazienza",
        "Intolleranza",
        "Dispersione"
      ],
      "desc": "Rovesciata, la Temperanza segnala eccessi, impazienza o una vita senza misura. Le energie si consumano in fretta e manca il tempo per rigenerarsi.",
      "love": "Altalena emotiva, gelosia o mancanza di moderazione. La relazione chiede calma.",
      "work": "Ritmi insostenibili o fretta che produce errori. Fai una cosa alla volta.",
      "spirit": "Ritaglia pause vere. Il corpo e lo spirito chiedono ascolto.",
      "affirmation": "Ritrovo la giusta misura tra i miei bisogni e i miei eccessi.",
      "question": "Dove stai esagerando, e cosa ti manca per fermarti?"
    }
  },
  {
    "slug": "diavolo",
    "num": "XV",
    "number": 15,
    "name": "Il Diavolo",
    "element": "Terra",
    "planet": "Capricorno",
    "upright": {
      "title": "Desiderio, Legami e Ombra",
      "keywords": [
        "Desiderio",
        "Tentazione",
        "Legame",
        "Potere",
        "Ombra"
      ],
      "desc": "Il Diavolo mostra ciò che ci tiene legati: dipendenze, abitudini, passioni che dominano. Non è solo punizione: indica la forza del desiderio e il potere che diamo a ciò che ci possiede.",
      "love": "Attrazione forte, passione intensa o rapporto dipendente. Attenzione a gelosia e possessività.",
      "work": "Ambizione, denaro, contratti vincolanti. Un piacere o un guadagno può diventare catena.",
      "spirit": "Nomina la tua ombra senza giudizio: solo così puoi scegliere se liberarti.",
      "affirmation": "Riconosco ciò che mi tiene legato e riprendo il potere sulle mie scelte.",
      "question": "Quale abitudine o legame stai chiamando amore o bisogno, mentre ti toglie libertà?"
    },
    "reversed": {
      "title": "Liberazione, Consapevolezza e Catene Sciolte",
      "keywords": [
        "Liberazione",
        "Consapevolezza",
        "Rinuncia",
        "Distacco",
        "Verità"
      ],
      "desc": "Rovesciato, il Diavolo indica la possibilità di sciogliere un legame tossico o di vedere finalmente la catena. La consapevolezza rende possibile il distacco.",
      "love": "Fine di una dipendenza o di un rapporto sbagliato. Si torna a respirare.",
      "work": "Rifiuto di un compromesso poco sano; ritorno alla propria autonomia.",
      "spirit": "Le catene sono più lasche di quanto sembrino. Un passo basta per uscire.",
      "affirmation": "Mi libero da ciò che mi trattiene e scelgo la mia libertà.",
      "question": "Quale catena è pronta per essere sciolta, se solo la guardassi?"
    }
  },
  {
    "slug": "torre",
    "num": "XVI",
    "number": 16,
    "name": "La Torre",
    "element": "Fuoco",
    "planet": "Marte",
    "upright": {
      "title": "Rottura, Verità e Cambiamento Improvviso",
      "keywords": [
        "Crollo",
        "Rivelazione",
        "Cambiamento",
        "Verità",
        "Liberazione"
      ],
      "desc": "La Torre è il crollo improvviso di ciò che stava in piedi su basi fragili. Un evento inatteso squarcia le apparenze: fa male, ma libera e obbliga a ricostruire su verità più solide.",
      "love": "Rivelazione o crisi improvvisa. Cade ciò che era falso; il legame può ripartire più onesto.",
      "work": "Cambiamenti bruschi, licenziamenti o imprevisti. Le certezze vacillano, le opportunità si aprono.",
      "spirit": "Non temere il crollo: ciò che crolla non poteva reggere.",
      "affirmation": "Accolgo la verità che scardina le mie illusioni e ricostruisco su basi solide.",
      "question": "Quale illusione stai difendendo, mentre sarebbe più saggio lasciarla cadere?"
    },
    "reversed": {
      "title": "Crisi Evitata, Cambiamento Rinviato o Paura del Crollo",
      "keywords": [
        "Resistenza",
        "Crollo rinviato",
        "Paura",
        "Tensione",
        "Fuga"
      ],
      "desc": "Rovesciata, la Torre segnala un cambiamento che si teme e si tenta di evitare, oppure una crisi che cova sotto la superficie. Le crepe sono qui: meglio affrontarle.",
      "love": "Problemi taciuti che si accumulano. Rimandare la crisi la rende più violenta.",
      "work": "Strutture fragili che si reggono a stento. Meglio intervenire adesso.",
      "spirit": "Smetti di puntellare il vecchio. Chiediti cosa vuoi davvero ricostruire.",
      "affirmation": "Guardo in faccia la crisi e scelgo un cambiamento consapevole.",
      "question": "Quale crollo stai rimandando, e quanto ti sta costando l'attesa?"
    }
  },
  {
    "slug": "stella",
    "num": "XVII",
    "number": 17,
    "name": "La Stella",
    "element": "Aria",
    "planet": "Acquario",
    "upright": {
      "title": "Speranza, Ispirazione e Guarigione",
      "keywords": [
        "Speranza",
        "Ispirazione",
        "Fiducia",
        "Guarigione",
        "Serenità"
      ],
      "desc": "La Stella brilla dopo la tempesta. Indica rinascita, fiducia ritrovata, ispirazione e la calma di chi torna a credere nel futuro.",
      "love": "Amore tenero e sincero, incontri luminosi. Guarigione di vecchie ferite.",
      "work": "Idea ispirata, progetto che torna a piacere. Visibilità positiva e riconoscimenti.",
      "spirit": "La speranza non è ingenuità: è la guida che orienta i passi.",
      "affirmation": "Credo nel futuro e lascio che la speranza guidi le mie scelte.",
      "question": "Quale desiderio continua a brillare, anche dopo le delusioni?"
    },
    "reversed": {
      "title": "Sfiducia, Scoraggiamento e Speranza Offuscata",
      "keywords": [
        "Sfiducia",
        "Scoraggiamento",
        "Pessimismo",
        "Blocco",
        "Disillusione"
      ],
      "desc": "Rovesciata, la Stella mostra una fede incrinata: ci si sente persi, oppure si guarda solo il cielo senza mettere radici. La delusione ha spento l'entusiasmo.",
      "love": "Scoraggiamento, paura di soffrire ancora, poca fiducia nel partner.",
      "work": "Progetti che sembrano inutili e creatività bloccata. Torna alle piccole gioie.",
      "spirit": "Non forzare la speranza: comincia da una piccola cura quotidiana.",
      "affirmation": "Ritrovo fiducia nelle piccole cose e nella mia luce.",
      "question": "Dove hai smesso di credere, e cosa potrebbe riaccendere la fiducia?"
    }
  },
  {
    "slug": "luna",
    "num": "XVIII",
    "number": 18,
    "name": "La Luna",
    "element": "Acqua",
    "planet": "Pesci",
    "upright": {
      "title": "Oscurità, Sogni e Verità Nascoste",
      "keywords": [
        "Mistero",
        "Sogni",
        "Intuizione",
        "Paura",
        "Inconscio"
      ],
      "desc": "La Luna illumina la notte senza renderla chiara. Indica emozioni profonde, sogni, paure e un cammino in cui bisogna fidarsi dell'intuizione più che delle apparenze.",
      "love": "Sensazioni intense e ambigue, forte attrazione emotiva. C'è qualcosa di non detto da scoprire.",
      "work": "Situazione poco chiara, informazioni parziali. Meglio aspettare che le acque si calmino.",
      "spirit": "Ascolta i sogni e i segnali del corpo. Il buio nasconde una guida.",
      "affirmation": "Accolgo la mia intuizione e lascio che le acque si chiariscano.",
      "question": "Quale paura ti sta mostrando un'ombra più grande della realtà?"
    },
    "reversed": {
      "title": "Illusioni, Paure Infondate e Chiarezza Ritrovata",
      "keywords": [
        "Illusione",
        "Confusione",
        "Ansia",
        "Rivelazione",
        "Chiarezza"
      ],
      "desc": "Rovesciata, la Luna indica che le nebbie stanno diradandosi, oppure che si sta cedendo a paure e illusioni. Ciò che era nascosto comincia a mostrarsi.",
      "love": "Una verità viene a galla e chiarisce la relazione. Le paure vanno affrontate con realismo.",
      "work": "Confusione in via di risoluzione; attenzione a non vedere complotti dove non ce ne sono.",
      "spirit": "Fidati di ciò che riesci finalmente a vedere: la chiarezza arriva.",
      "affirmation": "Guardo la realtà con lucidità e lascio andare le illusioni.",
      "question": "Quale paura infondata sta svanendo, e cosa ti mostra la realtà?"
    }
  },
  {
    "slug": "sole",
    "num": "XIX",
    "number": 19,
    "name": "Il Sole",
    "element": "Fuoco",
    "planet": "Sole",
    "upright": {
      "title": "Gioia, Successo e Luce",
      "keywords": [
        "Gioia",
        "Successo",
        "Chiarezza",
        "Vitalità",
        "Abbondanza"
      ],
      "desc": "Il Sole illumina tutto senza ombra. Indica gioia autentica, successo, salute e chiarezza: è il momento in cui ciò che desideri si mostra alla luce del giorno.",
      "love": "Relazione felice e aperta, incontri luminosi. Per i single una nuova e allegra conoscenza.",
      "work": "Riconoscimenti, traguardi e visibilità. Le idee funzionano.",
      "spirit": "Esci allo scoperto e condividi la tua luce. La vita gioisce con te.",
      "affirmation": "Accolgo con gratitudine la luce e la gioia di questo momento.",
      "question": "Quale gioia stai nascondendo, e a chi potresti mostrarla?"
    },
    "reversed": {
      "title": "Ottimismo Eccessivo, Ritardi e Gioia Offuscata",
      "keywords": [
        "Orgoglio",
        "Ritardo",
        "Sfiducia",
        "Eccesso",
        "Tristezza"
      ],
      "desc": "Rovesciato, il Sole indica una luce che viene velata: successi rinviati, tristezza senza apparente motivo oppure un ottimismo che non vede i problemi.",
      "love": "Incomprensioni o bilancio deluso. Serve ritrovare la sincerità e la leggerezza.",
      "work": "Progetti rimandati o risultati inferiori alle attese. Ridefinisci gli obiettivi.",
      "spirit": "Non pretendere di brillare sempre. Anche i giorni grigi hanno qualcosa da dire.",
      "affirmation": "Ritrovo la mia gioia interiore, anche nei giorni più semplici.",
      "question": "Dove stai fingendo che vada tutto bene, invece di ascoltare ciò che senti?"
    }
  },
  {
    "slug": "giudizio",
    "num": "XX",
    "number": 20,
    "name": "Il Giudizio",
    "element": "Fuoco",
    "planet": "Plutone",
    "upright": {
      "title": "Risveglio, Valutazione e Rinnovamento",
      "keywords": [
        "Risveglio",
        "Consapevolezza",
        "Rinascita",
        "Chiamata",
        "Valutazione"
      ],
      "desc": "Il Giudizio segna il momento in cui si fa il punto e si risponde a una chiamata interiore. Indica una rinascita, un risveglio della coscienza e la forza di lasciarsi alle spalle il passato.",
      "love": "Un legame che rinasce o una verità che cambia la relazione. Perdono e ritrovata intesa.",
      "work": "Momento di bilancio e scelta decisiva. Un'opportunità ripensata con occhi nuovi.",
      "spirit": "Ascolta la chiamata: qualcosa ti chiede di essere finalmente te stesso.",
      "affirmation": "Rispondo alla mia chiamata interiore e rinasco con consapevolezza.",
      "question": "Quale chiamata stai sentendo, e cosa ti trattiene dal rispondere?"
    },
    "reversed": {
      "title": "Autogiudizio, Senso di Colpa e Cambiamento Rinviato",
      "keywords": [
        "Giudizio severo",
        "Colpa",
        "Dubbio",
        "Rimpianto",
        "Rinascita rinviata"
      ],
      "desc": "Rovesciato, il Giudizio parla di una voce interiore troppo severa, di rimpianti che bloccano o di una rinascita che si teme. Ci si giudica più aspramente di quanto si meriti.",
      "love": "Critiche e sensi di colpa pesano sulla relazione. Serve perdonare, prima di tutto se stessi.",
      "work": "Paura di essere giudicato o di fallire. Un esame interiore può rimetterti in cammino.",
      "spirit": "Lascia cadere il giudizio su ciò che eri. Puoi ricominciare da qui.",
      "affirmation": "Mi perdono per ciò che è stato e scelgo di rinascere con più leggerezza.",
      "question": "Quale voce giudicante dentro di te potresti smettere di ascoltare?"
    }
  },
  {
    "slug": "mondo",
    "num": "XXI",
    "number": 21,
    "name": "Il Mondo",
    "element": "Terra",
    "planet": "Saturno",
    "upright": {
      "title": "Compimento, Integrazione e Successo",
      "keywords": [
        "Compimento",
        "Realizzazione",
        "Integrazione",
        "Traguardo",
        "Totalità"
      ],
      "desc": "Il Mondo chiude il viaggio degli arcani: un percorso giunge a compimento e ogni parte trova il suo posto. Indica riuscita, pienezza, riconoscimento e la porta che si apre verso una nuova avventura.",
      "love": "Relazione completa e soddisfacente, un progetto di coppia che si realizza. Per i single, un incontro che apre una nuova fase.",
      "work": "Obiettivi raggiunti, successo internazionale o riconoscimento del proprio lavoro.",
      "spirit": "Sentiti parte del tutto. Ringrazia per il cammino fatto e preparati a un nuovo inizio.",
      "affirmation": "Celebro ciò che ho raggiunto e mi apro al prossimo viaggio.",
      "question": "Quale traguardo ti manca poco per raggiungere, e cosa vuoi imparare prima del prossimo passo?"
    },
    "reversed": {
      "title": "Mancanza di Chiusura, Ritardo e Senso di Incompiuto",
      "keywords": [
        "Incompiuto",
        "Ritardo",
        "Chiusura mancata",
        "Sconforto",
        "Dispersione"
      ],
      "desc": "Rovesciato, il Mondo segnala un ciclo che fatica a chiudersi, un obiettivo vicino ma non raggiunto o la sensazione che manchi sempre qualcosa. Serve completare prima di ripartire.",
      "love": "Relazione che non trova stabilità o passi mancanti verso la felicità. Chiudi ciò che è rimasto aperto.",
      "work": "Progetto quasi finito che si blocca; riconoscimenti rinviati. Serve un'ultima rifinitura.",
      "spirit": "Accetta di essere quasi arrivato e goditi il presente. La pienezza si costruisce un passo alla volta.",
      "affirmation": "Chiudo ciò che è rimasto aperto e accolgo la pienezza del presente.",
      "question": "Cosa devi completare o lasciare andare, prima di poter voltare pagina?"
    }
  }
]
