// English version of src/data.ts. Keep the same exports and shape as the Italian file.
// When you change a text in data.ts, change it here too.

import type { Consulto, Post, Review } from './data'

// Everything that does not depend on the language lives in data.ts only.
export { TONES, MAPS, enquiryReference } from './data'
export type { Consulto, Post, RenderKind, Review, ToneKey } from './data'

const WHATSAPP = 'https://wa.me/393791038253'

export const SITE = {
  name: 'Tarot Italia dal 2012',
  logo: '/images/logo.webp',
  heroName: ['Tarot', 'Italia® since 2012'],
  designer: 'Maria Teresa Rogani',
  role: 'Tarot readings online and in person',
  heroIntro:
    'Tarot readings online and in person with Maria Teresa Rogani, to bring clarity and find your direction again.',
  intro: 'Meetings online and in person, with calm, listening and confidentiality.',
  city: 'Macerata',
  email: 'info@tarotitalia.com',
  phone: '+39 379 103 82 53',
  whatsapp: `${WHATSAPP}?text=Hello%20Maria%20Teresa%2C%20I%20would%20like%20to%20request%20a%20reading.`,
  address: ['Tarot Italia dal 2012', 'Via Crispi 37', '62100 Macerata'],
  hours: 'Studio in Macerata, at Via Crispi 37, by appointment. Online readings every day, by booking.',
  availability: 'Available for new readings, online and in person',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/tarotitalia/' },
    { label: 'Facebook', href: 'https://www.facebook.com/tarocchimacerata' },
  ],
}

export function whatsappBooking(consulto: { title: string; minutes: number; price: number }) {
  const text = `Hello Maria Teresa, I would like to book: ${consulto.title} (${consulto.minutes} min, € ${consulto.price}).`
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}

export function whatsappEnquiry(
  v: { name: string; email: string; phone: string; projectType: string; budget: string; timeline: string; message: string },
  ref: string,
) {
  let text = `Hello Maria Teresa, this is ${v.name.trim()}. I would like to book a reading.\nRequest reference: ${ref}\nReading type: ${v.projectType}\nMode: ${v.budget}\nWhen: ${v.timeline}\nEmail: ${v.email.trim()}`
  if (v.phone.trim()) text += `\nPhone: ${v.phone.trim()}`
  text += `\n\n${v.message.trim()}`
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}

export const PARKINGS = {
  kicker: 'Arriving by car',
  title: 'parking nearby',
  intro:
    'The historic centre of Macerata is a limited traffic zone: leave your car in a public car park and walk (or take the lift) to Via Crispi. The closest one is Parcheggio Direzionale.',
  searchLabel: 'Search parking on Maps',
  list: [
    {
      name: 'Parcheggio Direzionale',
      address: 'Via Giosuè Carducci 33, 62100 Macerata',
      note: 'Closest to Via Crispi · covered, open 24 hours · Impresa Servizi Generali',
      href: 'https://parcheggimacerata.it/parcheggio-direzionale',
      closest: true,
    },
    {
      name: 'Parcheggio Centro Storico',
      address: 'Via Antonio Mugnoz, 62100 Macerata',
      note: 'APM car park · lift connection to the historic centre',
      href: 'https://www.google.com/maps/search/?api=1&query=Parcheggio%20Centro%20Storico%20Via%20Antonio%20Mugnoz%20Macerata',
      closest: false,
    },
    {
      name: 'Parcheggio Garibaldi',
      address: 'Via Augusto Murri, 62100 Macerata',
      note: 'APM car park · entrance from the north, lift / stairs to the centre',
      href: 'https://www.google.com/maps/search/?api=1&query=Parcheggio%20Garibaldi%20Via%20Murri%20Macerata',
      closest: false,
    },
    {
      name: 'Parcheggio Centrale',
      address: 'Via Leopoldo Armaroli 1, 62100 Macerata',
      note: 'A few minutes on foot from the centre · useful if you arrive by car',
      href: 'https://www.google.com/maps/search/?api=1&query=Parcheggio%20Centrale%20Via%20Leopoldo%20Armaroli%20Macerata',
      closest: false,
    },
  ],
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Readings', to: '/letture' },
  { label: 'About me', to: '/chi-sono' },
  { label: 'Journal', to: '/diario' },
  { label: 'Contact', to: '/contatti' },
]

export const CONSULTI = {
  kicker: 'Clear prices · Length and rates',
  intro:
    'Here you find a space of aware, protected and clarifying listening. Choose the length that feels right for you.',
  notes: ['Online readings by voice call only', '78 Major and Minor Arcana', 'No prior knowledge needed'],
  welcome: {
    kicker: 'Welcome and Acceptance · From Chaos to Cosmos',
    heading: 'I welcome you exactly where you are, without judgement or mechanical answers.',
    body: 'Whether you arrive with a simple question or a difficult passage to understand, I welcome you as you are. Together we bring order to what you feel and look for clarity, step by step.',
    pillars: [
      {
        title: 'Two ways of listening',
        body: 'Online or in person. Online is voice only.',
      },
      {
        title: 'From Chaos to Cosmos',
        body: 'A hybrid approach between pure card reading and evolutionary tarology: even from a direct question such as “Does he think of me?” deep dynamics and clear keys to read them come out.',
      },
      {
        title: 'A Renewed Vision',
        body: 'You leave with more clarity and one concrete step to take, to take your path back in hand with calm.',
      },
    ],
  },
  tariffs: [
    {
      id: '20m',
      title: 'Short Reading',
      minutes: 20,
      price: 22,
      focus: 'WhatsApp voice call only',
      tone: 'teal',
      kind: 'card',
      photo: '/images/consulto-breve.webp',
      photoAlt: 'Judgement (XX), tarot card',
      paragraphs: [
        'One precise question, one focused reading, immediate clarity.',
        'When you have a specific doubt that needs attention — about a relationship, a wait, or a choice ahead — and you want to understand clearly what is moving before you act.',
      ],
      includes: [
        'We focus on one topic through the 78 Arcana, going to the essence with listening and precision',
        'Afterwards: a clear view of the situation and 2–3 practical indications by WhatsApp or email',
        'Good if you want light on one single question quickly and at an easy price (not for several topics together)',
      ],
    },
    {
      id: '45m',
      title: 'Essential Reading',
      minutes: 45,
      price: 49,
      focus: 'Voice call or Studio in Macerata',
      tone: 'sand',
      kind: 'pentacle',
      photo: '/images/consulto-essenziale.webp',
      photoAlt: 'The Hermit (IX), tarot card',
      paragraphs: [
        'To bring order when you have two or three open questions and want to direct your energy well.',
        'When a quick answer is not enough because more than one area is involved — for example love and work, or an important decision to take with balance and without hurry.',
      ],
      includes: [
        'We look at the situations connected to each other, focusing on dynamics, obstacles and concrete possibilities of the present',
        'Afterwards: a written summary of the main points that came out, to read again calmly',
        'Good if you look for concrete clarity on more than one aspect of daily life in a compact, balanced time',
      ],
    },
    {
      id: '60m',
      title: 'Full Evolutionary Reading',
      photo: '/images/consulto-evolutivo-completo.webp',
      photoAlt: 'The High Priestess (II), tarot card',
      minutes: 60,
      price: 79,
      focus: 'Voice call or Studio in Macerata',
      tone: 'coral',
      kind: 'card',
      paragraphs: [
        'To understand the roots of what you live and find an aware direction again.',
        'When you feel that a pattern repeats — in relationships, in your work path or in personal choices — and you want to look honestly at both the outside context and your space to act.',
      ],
      includes: [
        'A full hour, without hurry, to go deep into the causes, recognise blind spots and find the most authentic roads',
        'Afterwards: a summary of the reading together with practical reflections for the following weeks',
        'Good if you want a deep and respectful reading that helps you choose with awareness and autonomy',
      ],
      recommended: true,
    },
    {
      id: '90m',
      title: 'Integrated Session',
      photo: '/images/consulto-sessione-integrata.webp',
      photoAlt: 'The Lovers, tarot card',
      minutes: 90,
      price: 99,
      focus: 'Voice call or Studio in Macerata',
      tone: 'graphite',
      kind: 'pentacle',
      paragraphs: [
        'One hour and a half to put all the threads together and look with room to breathe at the path ahead.',
        'Ideal when you are closing a demanding phase, starting a new chapter, or feel the need to explore relationships, work, personal resources and general direction together without breaking the work into pieces.',
      ],
      includes: [
        'A wide and deep meeting that covers several areas of life and sets the priorities for the next months',
        'Afterwards: written feedback within 48 hours on a private channel, to fix the key steps with a calm mind',
        'Good if you want complete work in one dedicated space, with the best balance between time, depth and price',
      ],
    },
  ] satisfies Consulto[],
  faq: [
    {
      category: 'Hybrid Method',
      question: 'What is the difference between traditional card reading and my method?',
      answer: 'Traditional card reading often looks for mechanical, sealed answers (yes, no, when). My approach is a hybrid that joins pure card reading and evolutionary tarology: I use the 78 Arcana (Major and Minor) not to nail you to a fixed future, but to turn chaos into cosmos, giving the spread a much more reflective and deep shape than the immediacy of a static answer.',
    },
    {
      category: 'Questions and Love',
      question: 'Does it make sense to ask a simple or love question, such as “Does he think of me?”',
      answer: 'Absolutely yes. Often we start from an immediate or impulsive question typical of card reading, to dig deeper. From a question about love I begin to trace dynamics, motivations and keys to read them that are far from trivial, giving the situation back a reflective perspective and its real complexity.',
    },
    {
      category: 'The 78 Arcana',
      question: 'What is the role of the 78 Arcana during a session?',
      answer: 'The 78 Arcana — both Major and Minor — act as icons, archetypes and mirrors of your inner world. They are not entities that decide for you, but messengers and narrators that walk with you through your most authentic story, in a safe space without judgement.',
    },
    {
      category: 'Outcome of the Reading',
      question: 'What should I expect at the end of a reading?',
      answer: 'To leave with a renewed vision. More than ready-made answers, you receive traces, keys to read and practical awareness to put order in your life and take the reins of your path again with more clarity.',
    },
    {
      category: 'How It Works',
      question: 'How does the reading take place, and do I need prior knowledge?',
      answer: 'No prior knowledge of symbols or of the language of the arcana is needed. I work by joining the live reading of the cards with a path of deep reflection: I welcome you exactly where you are, guiding you step by step through the images to read your story.',
    },
  ],
  ethics:
    'Every reading offers a clear view of the present and of future trends in respect of free will. No miracle promises, and no replacement for medical or legal advice.',
  payment:
    '“Book on WhatsApp” opens the chat with your chosen reading already written in the message. I reply with free days and times and, when the appointment is set, I send you the payment link.',
}

export const ABOUT = {
  headline: 'First of all the tarot, not the cards, guides your intuition with clarity.',
  bio: [
    'My academic and humanistic training guides the way I look at and read the cards. I trained as a graphic designer and I hold a degree in Visual Communication Techniques.',
    'I studied contemporary sculpture and classical philosophy. This path trains my eye for composition, colour and symbols, always read in their historical, iconographic and symbolic context.',
    'My path joins esoteric tarology, iconographic tradition and holistic practices of listening and awareness. I am a Holistic Operator under Italian Law 4/2013.',
  ],
  stats: [
    { value: '6', label: 'Training paths' },
    { value: 'IPHM', label: 'Accreditation' },
  ],
  closing:
    'You can book a dedicated reading to orient the present and read future developments, in respect of free will.',
  recognition: [
    { year: '2025', title: 'Rider Waite Smith Tarot', detail: 'Mariangela Aggio · Full training path on symbols and reading' },
    { year: '2023/24', title: 'Accademia Nazionale del Tarocco Esoterico', detail: 'La Società dello Zolfo, Dorian Bones · One-year study of esoteric foundations' },
    { year: 'Reiki II', title: 'Reiki Practitioner, level II', detail: 'Mikao Usui® lineage, M. F. Tartuferi · Energy balancing, IPHM accredited' },
    { year: 'IPHM', title: 'Mindfulness Facilitator', detail: 'Mindfulness Educators® · Mental presence, breath and non-judgemental listening' },
    { year: 'IPHM', title: 'Naturopath Practitioner', detail: 'Future Academy® · Holistic approach to natural well-being and balance' },
    { year: 'Special.', title: 'Radiesthesia & PTAH Pendulum', detail: 'Emiliano Amici · Radiesthesia techniques and use of the PTAH pendulum' },
  ],
  timeline: [
    { years: 'Further study', title: 'Contemporary sculpture', place: 'Studio and practice' },
    { years: 'Further study', title: 'Classical philosophy', place: 'Study and research' },
    { years: 'Today', title: 'Holistic Operator', place: 'Tarot Italia dal 2012' },
  ],
}

export const POSTS: Post[] = [
  {
    slug: 'la-torre-non-e-una-minaccia',
    title: 'The Tower is not a threat',
    excerpt: 'Why the card that scares everyone often speaks of release.',
    date: '2026-10-14',
    readMinutes: 4,
    topic: 'Arcana',
    cover: { kind: 'card', tone: 'sand', angle: -6 },
    body: [
      'The Tower is the card that scares people most when it appears in a reading. A lightning bolt, a crown that falls, two people falling: the image is strong and nobody would want to see it.',
      'But look at it closely. The Tower does not announce a disaster: it shows something that falls because it was already weak. A belief, a role, a relationship that was too tight for us.',
      'When I meet it in a reading, the question I ask is simple: what is already shaking, and what would happen if you stopped holding it up?',
      'People often leave that card feeling lighter. The Tower takes away what was no longer needed, and leaves room to build on firmer ground.',
    ],
  },
  {
    slug: 'la-domanda-giusta',
    title: 'The right question',
    excerpt: 'A good question opens the reading. Here is how to ask it.',
    date: '2026-08-02',
    readMinutes: 3,
    topic: 'Practice',
    cover: { kind: 'pentacle', tone: 'graphite', angle: 0 },
    body: [
      'The cards answer what we ask. That is why the question matters more than anything else.',
      'I avoid yes-or-no questions: they close the conversation and leave no room for shades of meaning. A question like “What is moving me away from this person?” opens more than “Will we break up?”',
      'Before a reading I ask you to write the question and read it out loud. If it sounds like a fear, we try to turn it around: what do I really want to understand?',
      'You do not need a perfect question. An honest question is enough, and the courage to listen to the answer.',
    ],
  },
  {
    slug: 'perche-amo-le-letture-online',
    title: 'Why I love online readings',
    excerpt: 'Closeness is not measured in kilometres.',
    date: '2026-05-20',
    readMinutes: 4,
    topic: 'Journal',
    cover: { kind: 'card', tone: 'teal', angle: 8 },
    body: [
      'At first I was sceptical: I thought a real reading could only exist at the same table.',
      'Then a call came from a woman who lived far away and needed a word of clarity. We talked for an hour. At the end she told me: “It is as if you had been here”.',
      'On a voice call I lay the cards in front of me, one by one, and tell you what I see: I stop where needed, I leave silences. What matters is not the means, but the attention we put into the meeting.',
      'Today I get requests from all over Italy. Every time I am surprised how far you can go while staying really close.',
    ],
  },
  {
    slug: 'scegliere-il-primo-mazzo',
    title: 'How to choose your first deck',
    excerpt: 'Marseille, Rider-Waite or something more personal?',
    date: '2026-02-11',
    readMinutes: 3,
    topic: 'Practice',
    cover: { kind: 'pentacle', tone: 'sage', angle: -4 },
    body: [
      'People who come close to tarot always ask me which deck to buy first.',
      'My answer is not very romantic: take the one that makes you want to look at it. If a deck bores you, you will not spend time with it.',
      'The Tarot de Marseille and the Rider-Waite are good starting points, but practice matters most: draw one card a day and write two lines about what it says to you.',
      'You recognise the right deck by one thing only: after a while you open it and talk to it. The rest comes by itself.',
    ],
  },
]

export const POST_TOPICS: readonly string[] = ['Arcana', 'Practice', 'Journal']

export const PROJECT_TYPES: readonly string[] = [
  'Short Reading',
  'Essential Reading',
  'Full Evolutionary Reading',
  'Integrated Session',
  'I am not sure yet',
]
export const BUDGETS: readonly string[] = ['Online voice call', 'Studio in Macerata', 'I am not sure yet']
export const TIMELINES: readonly string[] = ['As soon as possible', 'Within two weeks', 'Within a month', 'Still thinking']

export const REVIEWS: Review[] = [
  {
    author: 'Caterina Ercoli',
    date: '27 September 2026',
    stars: 5,
    text: 'An experience that changes your perspective! ⭐⭐⭐⭐⭐ The reading was incredibly precise: it caught aspects of my situation that I had told nobody. It is not about “predicting the future”, but a real path of awareness. The reader, Teresa, is fantastic: with rare empathy, sweetness and professionalism. She gave me great calm and the right advice to face a moment of deep confusion. The site is intuitive, serious and very fast. Highly recommended! Thank you from the heart ❤️',
  },
  {
    author: 'Anna Moriconi',
    date: '30 August 2026',
    stars: 5,
    text: 'An attentive professional, always available. I recommend her to anyone who, like me, has just discovered the world of tarot :)',
  },
  {
    author: 'Zoe Di Giacomo',
    date: '10 August 2026',
    stars: 5,
    text: 'Teresa is a great professional, kind and available. The consultation was very interesting and precise: with her manner and her soft voice Teresa gives detailed readings that guide you to make sense of what is on your mind. ☺️',
  },
  {
    author: 'Maureen',
    date: '14 July 2026',
    stars: 5,
    text: 'I had a reading with Teresa and it was great: she reads beyond, at a much deeper level, she enters your inner self, she helps you look inside and gives a complete reading of your life, she takes you on a very emotional journey of introspection. I will surely come back ❤️',
  },
  {
    author: 'Martina Rossetti',
    date: '11 July 2026',
    stars: 5,
    text: 'You are a special person and very good, unique, love you',
  },
  {
    author: 'Giuseppina Frassino',
    date: '4 January 2026',
    stars: 5,
    text: 'A beautiful experience, thank you!!!',
  },
  {
    author: 'Maria Cristina Lombardo',
    date: '3 January 2026',
    stars: 5,
    text: 'Teresa was very kind to me, ready to listen and to give me any answer I wanted. She made me feel very much at ease 🥰',
  },
  {
    author: "Francesca D'Emma",
    date: '30 September 2025',
    stars: 5,
    text: 'A serious and competent person. I gave her 5 stars because I warmly recommend a reading with her!',
  },
  {
    author: 'Elisa Salutari',
    date: '2 September 2025',
    stars: 5,
    text: 'Teresa is a wonderful person. From the first moment I felt in tune with her… She is empathetic, she knows how to listen and above all she does not make you feel judged. From her readings you can feel years of experience, and she surely gives you more roads and more views on your situation. An experience to repeat 🥰 Teresa is without doubt the most reliable person also for those who have never known the world of tarot and want to try 🫶🏻',
  },
  {
    author: 'Adela Vasile',
    date: '30 August 2025',
    stars: 5,
    text: 'I met Teresa yesterday evening, we started talking about love matters and she offered to ask the cards. Many things she told me matched what was happening to me, and I went home wanting to check the others. I will surely come back to her, she seemed very good.',
  },
  {
    author: 'Martina Canesin',
    date: '27 August 2025',
    stars: 5,
    text: 'Professionalism, humanity and technically flawless.',
  },
  {
    author: 'ELENA ANGELINI',
    date: '23 August 2025',
    stars: 5,
    text: 'With her I felt at ease: she listens with attention and reads the tarot with precision and sensitivity. Her words arrive with delicacy, without judging. A sincere, human and enlightening reading in an uncertain moment',
  },
  {
    author: "Fabbrica d'Ideali",
    date: '22 August 2025',
    stars: 5,
    text: 'I contacted Teresa today by chance and chance had it that we met today! We got in tune at once and she was very precise in her reading, using different methods! She listened to me carefully and gave me advice on how to face the situations! Surely worth trying 🌸',
  },
  {
    author: 'Ilaria',
    date: '3 May 2025',
    stars: 5,
    text: 'A serious and well-prepared professional. Highly recommended.',
  },
  {
    author: 'Silvia Scagnetti',
    date: '13 April 2025',
    stars: 5,
    text: 'Serious, deep, good. She takes you by the hand on the journey of your life, of your feelings and of your deepest emotions. I absolutely recommend her!!!!',
  },
  {
    author: 'cecilia massetani',
    date: '10 April 2025',
    stars: 5,
    text: 'A very clear reading, a welcoming and calm place and energy. An experience to repeat for sure! ❤️✨',
  },
  {
    author: 'Leonardo Sperandini',
    date: '10 April 2025',
    stars: 5,
    text: 'Teresa was exceptional! Her reading of the cards was incredibly precise and detailed, giving me a clear view of my situation. I really appreciated her professionalism, empathy and listening skills. She not only interpreted the cards, she also gave me practical advice and useful reflections. I warmly recommend her to anyone looking for a serious and competent tarot reader.',
  },
  {
    author: 'Valentina Sodano',
    date: '4 February 2025',
    stars: 5,
    text: 'A great tarot reader for love and work problems. Available and friendly. I warmly recommend her! Thank you Teresa',
  },
  {
    author: 'Laurie Capasso',
    date: '1 February 2025',
    stars: 5,
    text: 'Serious and professional. Ready to listen and true. I recommend her!',
  },
]

export const UI = {
  skip: 'Skip to content',
  book: 'Book',
  recommended: 'Most chosen',
  openMenu: 'Open menu',
  drawerTitle: 'Menu',
  mainNav: 'Main',
  mobileNav: 'Mobile menu',
  footerNav: 'Footer',
  legalNav: 'Legal',
  language: 'Language',
  logoBy: 'by M. Teresa',
  mode: 'Online readings · In person',
  footerQ1: 'do you have a question',
  footerQ2: 'for the cards?',
  footerBook: 'Book a reading',
  footerSite: 'Site',
  styleguide: 'Style guide',
  arcani: 'Major Arcana',
  footerContacts: 'Contact',
  footerCredit: 'Maria Teresa Rogani, tarot reader.',
  privacyLink: 'Privacy and cookies',
  termsLink: 'Terms of service',
  disclaimerLink: 'Disclaimer',
  optional: 'Optional',
  returnTop: 'Back to top of page',
  cookieAria: 'Cookie notice',
  cookieBefore:
    'This site uses only the technical cookies needed to work. It does not install profiling or analytics cookies. Read more in the ',
  cookieLink: 'privacy notice',
  cookieAfter: '.',
  cookieOk: 'I understand',
  dotsGroup: 'Choose a reading',
  dotsShow: (label: string) => `Show ${label}`,
  dotsShowIndex: (i: number) => `Show item ${i}`,
  drawerClose: 'Close menu',
  lightboxImage: (index: number, count: number, caption: string) => `Image ${index} of ${count}: ${caption}`,
  lightboxClose: 'Close viewer',
  lightboxPrev: 'Previous image',
  lightboxNext: 'Next image',
}

export const HERO = {
  aria: 'Featured readings',
  logoAlt: `Logo of ${SITE.name}`,
  status: (index: number, total: number, title: string) => `Reading ${index} of ${total}: ${title}`,
}

export const HOME = {
  metaDescription:
    'Tarot readings online and in person with Maria Teresa Rogani, to bring clarity and find your direction again.',
  bannerAlt: 'Tarot Italia banner',
  reviewsLabel: 'Google reviews',
  reviewsTitle: 'what people say about me',
  reviewsAction: 'See all on Google',
  consulenzeLabel: 'Clear prices',
  consulenzeTitle: 'the readings',
  consulenzeAction: 'See the full price list',
  aboutLabel: 'About me',
  aboutTitle: 'M. Teresa Rogani Tarot Reader and Cartomancer',
  aboutBody:
    'I join esoteric tarology with the study of the iconography of historic decks. My listening has no judgement and looks for practical, workable answers that give the person back full freedom to act.',
  closeDetail: 'Close details',
}

export const WORKS = {
  metaTitle: 'Readings',
  metaDescription: 'Prices and details of the tarot readings: short, essential, evolutionary reading and integrated session.',
  title: 'readings',
  photoAlt1: 'The High Priestess and the Sun, tarot card',
  photoAlt2: 'Horse and Love, tarot card',
  tariffsLabel: 'Prices · VAT included',
  tariffsTitle: 'the readings',
  vat: 'VAT included',
  faqLabel: 'Questions & Method · 01 – 05',
  faqTitle: 'frequently asked questions',
  ethicsLabel: 'Ethical commitment. ',
  ctaTitle: 'book your reading',
  ctaBody:
    'Write to me to choose length and time together, by voice call or at the studio in Macerata, at Via Crispi 37.',
  ctaButton: 'Contact me',
}

export const ABOUT_PAGE = {
  metaTitle: 'About me',
  metaDescription:
    'Who Maria Teresa Rogani is: tarot reader and holistic practitioner in Macerata, her path, method and awards.',
  eyebrow: 'About me · Tarot Italia dal 2012',
  photoAlt: 'Love and other nonsense',
  logoCaption: `Logo of ${SITE.name}`,
  journeyAria: 'Path and training',
  journeyLabel: 'Path',
  trainingLabel: 'Training and steps',
  closingLabel: 'From iconographic research to the individual meeting',
  cta: 'Book a reading',
}

export const JOURNAL = {
  metaTitle: 'Journal',
  metaDescription: 'Articles and updates by Maria Teresa Rogani on tarot, symbolism and readings.',
  eyebrow: 'Journal',
  title: 'notes from the table',
  intro: 'Short reflections on the cards, on practice and on readings online and in person.',
  filterAria: 'Filter by topic',
  all: 'All',
  searchLabel: 'Search the journal',
  searchPlaceholder: 'Search',
  emptyTitle: 'No notes found',
  emptyBody: (query: string, topic: string | null) =>
    `There is nothing in the journal that matches “${query}”${topic ? ` in ${topic}` : ''}.`,
  clear: 'Clear search',
  readTime: (min: number) => `${min} min read`,
}

export const ARTICLE = {
  missingTitle: 'Note not found',
  othersAria: 'Other notes from the journal',
  othersLabel: 'Other notes',
}

export const CONTACT = {
  metaTitle: 'Contact',
  metaDescription: 'Contact Tarot Italia to book a reading online or in person in Macerata.',
  eyebrow: 'Contact',
  title: 'write me your question',
  intro:
    'A few lines are enough. Fill in the form: the message opens in WhatsApp already written and I read it myself.',
  asideAria: 'Contact details',
  nextTitle: 'What happens next',
  nextSteps: [
    'I reply with a few questions.',
    'We set the appointment together, online or in person.',
    'You get the details to connect, or the address of the meeting.',
  ],
  closest: 'Closest',
}

export const FAQ_PAGE = {
  metaTitle: 'FAQ',
  metaDescription: 'Frequently asked questions on the method, ethics and how readings work at Tarot Italia.',
  eyebrow: 'Frequently asked questions',
  title: 'faq',
  intro: 'Answers on the holistic method, the ethical limits and how readings take place.',
  homepage: [
    {
      category: 'Holistic approach',
      q: 'How do the Tarot Italia cards read the present and foresee the future?',
      a: 'In the Tarot Italia method the Arcana light up current dynamics and trace predictive lines of future development. A predictive reading finds scenarios, opportunities and turning points ahead while always respecting your free will, so you can make clear and aware choices.',
    },
    {
      category: 'Professional role',
      q: 'What is the field of action of a Holistic Operator under Italian Law 4/2013?',
      a: 'Maria Teresa Rogani works as a Holistic Operator under Italian Law 4/2013 on non-organised professions. Counselling offers empathetic listening, symbolic and predictive reading, and prompts for inner awareness, and never replaces doctors, psychotherapists, psychiatrists or legal advisers.',
    },
    {
      category: 'Code of ethics',
      q: 'Which requests are excluded by professional ethics?',
      a: 'No diagnosis or medical indication, no prognosis about illness or death, no binding legal or financial advice. Magic rituals, spells or promises of guaranteed results are strictly excluded.',
    },
    {
      category: 'How the reading works',
      q: 'How do I prepare for a 20, 45, 60 or 90 minute reading?',
      a: 'Bring one or more clear questions about your present path or about future developments — work, creative or relational. Online readings take place by private voice call only: after booking you get the connection details or the address at Via Crispi 37 in Macerata for a meeting at the studio.',
    },
    {
      category: 'Confidentiality',
      q: 'Do the topics shared during the meeting stay private?',
      a: 'Yes. Every conversation respects full professional confidentiality: sessions are not recorded or shared with third parties, and booking data is used only to manage the appointment.',
    },
  ],
}

export const NOT_FOUND = {
  metaTitle: 'Not found',
  metaDescription: 'Page not found on tarotitalia.com.',
  line1: 'four',
  line2: 'zero four',
  body: (what: string) => `This ${what} is upside down, or it never came out of the deck.`,
  home: 'Back to home',
  readings: 'See the readings',
  whatPage: 'page',
  whatNote: 'note',
}

export const FORM = {
  aria: 'Reading request',
  name: 'Your name',
  email: 'Email',
  phone: 'Phone',
  readingType: 'Type of reading',
  choose: 'Choose an option',
  mode: 'Mode',
  when: 'When',
  message: 'Your question or message',
  messageHint: 'Tell me in a few lines what brings you here. Everything is private.',
  submit: 'Continue on WhatsApp',
  clear: 'Clear the form',
  draftSaved: 'The draft is saved in this browser.',
  opensWhatsapp: 'At the end WhatsApp opens with the message already written.',
  sentText:
    'WhatsApp opens with your message already written. Check the text and press Send in the chat. If WhatsApp does not open, use the button below.',
  sentRef: 'Request reference:',
  openWhatsapp: 'Open WhatsApp',
  another: 'Send another request',
  networkError: 'We cannot reach the server. Check your connection and try again.',
  newsletterLabel: 'Email for news',
  newsletterPlaceholder: 'name@example.com',
  newsletterSubmit: 'Subscribe',
  newsletterThanks: (email: string) => `Thank you. News will go to ${email}.`,
  newsletterOther: 'Use another address',
  errors: {
    name: 'Enter your name.',
    nameLong: 'The name must be shorter than 120 characters.',
    email: 'Enter a valid email address.',
    phoneLong: 'The phone number is too long.',
    projectType: 'Choose a type of reading.',
    budget: 'Choose a mode.',
    timeline: 'Choose a period.',
    messageShort: 'Tell us a bit more about your question (at least 20 characters).',
    messageLong: 'The message must be shorter than 3,000 characters.',
  },
}

export const REVIEWS_UI = {
  badge: 'Google review',
  less: 'Show less',
  more: 'Read more',
  prev: 'Previous review',
  next: 'Next review',
  average: 'average rating 5/5 on Google',
  stars: (n: number) => `${n} stars out of 5`,
}

export const LEGAL = {
  eyebrow: 'Legal information',
  notice:
    'This legal page is available in Italian only. The Italian text is the binding version.',
}
