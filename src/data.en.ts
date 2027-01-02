// English version of src/data.ts. Keep the same exports and shape as the Italian file.
// When you change a text in data.ts, change it here too.

import type { Arcano, Consulto, Post, Review } from './data'

// Everything that does not depend on the language lives in data.ts only.
export { TONES, MAPS, enquiryReference } from './data'
export type { Arcano, ArcanoSide, Consulto, Post, RenderKind, Review, ToneKey } from './data'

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
  substack: 'https://tarotitalia.substack.com/',
  substackSubscribe: 'https://tarotitalia.substack.com/subscribe',
  url: 'https://www.tarotitalia.com',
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
  { label: 'Notebook', to: '/diario' },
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
  headline: 'Cartomancer and Tarot Reader',
  greeting: 'Welcome, I am Teresa.',
  bio: [
    'Sight, image and sign are my first language, and today they guide how I read the cards. My readings are a tool for clarity, not a verdict. The path starts from your story and grows with you.',
  ],
  stats: [
    { value: '10', label: 'Training paths' },
    { value: 'Ongoing', label: 'Continuing education' },
  ],
  closing:
    'Training never stops: I keep studying and updating my practice as a card reader and tarot reader, because every reading asks for living tools and a fresh eye.',
  journey: [
    { year: 'Degree', title: 'Degree in Visual Communication', detail: 'Image, sign and communication / Full-Stack Web Developer & Product Designer' },
    { year: 'Diploma', title: 'Diploma in Graphics', detail: 'Study path · graphics and communication' },
    { year: 'Further study', title: 'Contemporary sculpture', detail: 'Academic path with body artist Franco B / Studio and practice' },
    { year: 'Further study', title: 'Classical philosophy', detail: 'Two-year university path / Study and research' },
  ],
  tarotTraining: [
    { year: '2025', title: 'Card reading · Rider Waite Smith Tarot', detail: '(Mariangela Aggio) · Full training path on symbols and reading' },
    { year: '2023/24', title: 'Esoteric Tarot · Accademia Italiana del Tarocco Esoterico', detail: '(Dorian Bones, founder) · Study of esoteric tarot with specific in-depth work on Oswald Wirth’s deck in an esoteric key' },
  ],
  integration: [
    { year: 'Reiki II', title: 'Reiki Practitioner, level II', detail: 'Mikao Usui® lineage, M. F. Tartuferi · Energy balancing' },
    { year: 'Training', title: 'Mindfulness Facilitator', detail: 'Mindfulness Educators® · Mental presence, breath and non-judgemental listening' },
    { year: 'Certificate', title: 'Naturopath Practitioner', detail: 'Future Academy® · Certificate · Holistic approach to natural well-being and balance' },
    { year: 'Special.', title: 'Radiesthesia & PTAH Pendulum', detail: 'Emiliano Amici · Radiesthesia techniques and use of the PTAH pendulum' },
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
  shareLabel: 'Share this page',
  shareOn: (name: string) => `Share on ${name}`,
  logoBy: 'by M. Teresa',
  mode: 'Online readings · In person',
  footerQ1: 'do you have a question',
  footerQ2: 'for the cards?',
  footerBook: 'Book a reading',
  footerSite: 'Site',
  arcani: 'Major Arcana',
  footerContacts: 'Contact',
  footerCredit: 'Maria Teresa Rogani, tarot reader.',
  privacyLink: 'Privacy and cookies',
  termsLink: 'Terms of service',
  disclaimerLink: 'Disclaimer',
  trasparenzaLink: 'Transparency',
  optional: 'Optional',
  returnTop: 'Back to top of page',
  chatOpen: 'Open chat',
  chatClose: 'Close chat',
  chatTitle: 'Ask a question',
  chatIntro: 'Hi, I am the Tarot Italia assistant. I can help you choose a reading or answer common questions.',
  chatQuick: ['Which reading should I choose?', 'Prices and durations', 'How do I book?'],
  chatPlaceholder: 'Write a message…',
  chatSend: 'Send message',
  chatThinking: 'Typing…',
  chatError: 'I cannot reply right now. Please try again later.',
  cookieAria: 'Cookie notice',
  cookieBefore:
    'This site uses only the technical cookies needed to work. It does not install profiling or analytics cookies. Read more in the ',
  cookieLink: 'privacy notice',
  cookieAfter: '. Chat messages are sent to Groq to generate the reply and the conversation is not saved by the site.',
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
  aboutTitle: 'Cartomancer and Tarot Reader',
  aboutSubtitle: 'M.Teresa Rogani',
  aboutBody:
    'I join esoteric tarology with the study of the iconography of historic decks. My listening has no judgement and looks for practical, workable answers that give the person back full freedom to act.',
  aboutAction: 'FULL BIO',
  closeDetail: 'Close details',
  notesLabel: 'From the notebook',
  notesTitle: 'latest notes',
  notesAction: 'All notes',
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
    'Who Maria Teresa Rogani is: graduate in Visual Communication, tarot reader and holistic practitioner in Macerata, her path, method and awards.',
  eyebrow: 'About me · Tarot Italia dal 2012',
  signature: 'M.Teresa Rogani',
  photoAlt: 'Love and other nonsense',
  logoCaption: `Logo of ${SITE.name}`,
  journeyAria: 'Path and training',
  journeyLabel: 'Training and steps',
  tarotLabel: 'Taromancy and esoteric tarot training',
  integrationLabel: 'Multidisciplinary training',
  closingLabel: 'Continuing education',
  cta: 'Book a reading',
}

export const JOURNAL = {
  metaTitle: 'Notebook',
  metaDescription: 'Articles and updates by Maria Teresa Rogani on tarot, symbolism and readings.',
  eyebrow: 'Notebook',
  title: 'notes from the table',
  intro: 'Short reflections on the cards, on practice and on readings online and in person.',
  filterAria: 'Filter by topic',
  all: 'All',
  searchLabel: 'Search the notebook',
  searchPlaceholder: 'Search',
  emptyTitle: 'No notes found',
  emptyBody: (query: string, topic: string | null) =>
    `There is nothing in the notebook that matches “${query}”${topic ? ` in ${topic}` : ''}.`,
  clear: 'Clear search',
  readTime: (min: number) => `${min} min read`,
  substackEyebrow: 'On Substack',
  substackTitle: 'Read me. Or listen to me.',
  substackText: 'The notebook also lives on Substack: new articles and voices to read or listen to, wherever and whenever you like.',
  substackCta: 'Read · Listen',
}

export const ARTICLE = {
  missingTitle: 'Note not found',
  othersAria: 'Other notes from the notebook',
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
  newsletterTitle: 'New notes arrive on Substack.',
  newsletterText: 'Subscribe to the newsletter: get the articles by email or in the Substack app, as you prefer.',
  newsletterCta: 'Subscribe on Substack',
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

// ---------------------------------------------------------------------------
// Arcani maggiori (/arcani-maggiori.html): English cards and page texts.

export const ARCANI_PAGE = {
  metaTitle: 'Major Arcana — Tarot guide',
  metaDescription:
    'The Major Arcana of the tarot: the 22 cards, from The Fool to The World, with upright and reversed meaning, keywords, love, work, spirit and a question to reflect on.',
  skip: 'Go to the card',
  eyebrow: 'Tarot guide',
  title: 'major arcana',
  intro:
    'The twenty-two cards of the journey, from The Fool to The World. Choose a card from the list: its sheet opens with the upright and reversed meaning, the keywords and a question to reflect on.',
  listAria: 'List of the Major Arcana',
  listLabel: 'The 22 cards',
  orientationAria: 'Card orientation',
  upright: 'Upright',
  reversed: 'Reversed',
  arcano: 'Major arcana',
  tabsAria: 'Card sections',
  tabMeaning: 'Meaning',
  tabReflection: 'Reflection',
  love: 'Love',
  work: 'Work',
  spirit: 'Spirit',
  affirmationLabel: 'Affirmation of the day',
  questionLabel: 'Question for meditation',
  copy: 'Copy summary',
  copied: 'Copied!',
  copyFailed: 'Copy failed',
  srOpen: 'Card open: ',
  footerCard: 'Major Arcana · ',
  copyAffirmation: 'Affirmation: ',
  cardAlt: (num: string, name: string) => `Tarot card: ${num}, ${name}`,
  cardMeta: (element: string, planet: string, num: string) =>
    `Element: ${element} · Planet: ${planet} · Number: ${num}`,
  cardTitle: (num: string, name: string) => `${num}. ${name.toLowerCase()} — Major Arcana | Tarot Italia`,
  elements: { Acqua: 'Water', Terra: 'Earth', Fuoco: 'Fire', Aria: 'Air' },
}

export const ARCANI: readonly Arcano[] = [
  {
    "slug": "matto",
    "num": "0",
    "number": 0,
    "name": "The Fool",
    "element": "Aria",
    "planet": "Uranus",
    "upright": {
      "title": "Beginnings, Freedom and Trust",
      "keywords": [
        "Beginnings",
        "Freedom",
        "Trust",
        "Spontaneity",
        "Adventure"
      ],
      "desc": "The Fool opens the tarot journey: he walks light on the edge of the world, a bundle on his shoulder and his gaze turned up. He stands for the push to start without guarantees, to make room for the unexpected and to trust the next step.",
      "love": "An unexpected meeting or a breath of fresh air. The relationship asks for lightness and curiosity, without too many expectations.",
      "work": "It is time to try, change path or launch a new idea. Better to move with courage than to stay still planning.",
      "spirit": "Listen to the part of you that wants to play and take risks. The path shows itself while you walk it.",
      "affirmation": "I take the first step with a light heart and trust.",
      "question": "Where do you hold back because you wait to feel ready, while life asks you only to begin?"
    },
    "reversed": {
      "title": "Recklessness, Fear to Dare and Scatter",
      "keywords": [
        "Recklessness",
        "Fear",
        "Uncertainty",
        "Scatter",
        "Naivety"
      ],
      "desc": "Reversed, the Fool points to a leap into the void made without looking, or to the fear of taking the first step. The energy scatters in a thousand directions or stays stuck.",
      "love": "Watch out for rash promises or for someone who does not yet know what they want. Lightness can hide an escape from responsibility.",
      "work": "Poorly weighed plans or endless hesitation. You need a simple plan and a realistic goal.",
      "spirit": "Stay curious, but rooted. Put a limit on chaos and choose one direction.",
      "affirmation": "I move forward with enthusiasm and my feet firmly on the ground.",
      "question": "Which step are you taking without looking, and which one are you avoiding out of fear?"
    }
  },
  {
    "slug": "mago",
    "num": "I",
    "number": 1,
    "name": "The Magician",
    "element": "Aria",
    "planet": "Mercury",
    "upright": {
      "title": "Ability, Initiative and Personal Power",
      "keywords": [
        "Talent",
        "Will",
        "Initiative",
        "Communication",
        "Skill"
      ],
      "desc": "The Magician has the tools of the world before him and knows how to use them. He points to a moment when ideas and resources line up: all it takes is to give shape to what you think, by speaking, creating and acting.",
      "love": "You have the power to attract and to communicate clearly. A meeting can start from the right word or a sure gesture.",
      "work": "Great for presenting, negotiating, starting a business or showing your talent. Ideas become a project.",
      "spirit": "Recognise your abilities and use them. What you think with strength tends to take shape.",
      "affirmation": "I have the right tools and I put them at the service of what I want.",
      "question": "Which talent are you using halfway, and what would happen if you used it fully?"
    },
    "reversed": {
      "title": "Manipulation, Uncertainty and Wasted Talent",
      "keywords": [
        "Manipulation",
        "Uncertainty",
        "Scatter",
        "Block",
        "Deceit"
      ],
      "desc": "Reversed, the Magician speaks of unused potential or of words used to confuse. It can point to a person skilled in appearances, or to the fear of showing what you can do.",
      "love": "Watch out for too easy promises and seduction games. Honesty is worth more than charm.",
      "work": "Confused ideas, delays or lack of preparation. Put order back and choose one goal only.",
      "spirit": "You do not need another trick: you need the truth. Go back to what you really do well.",
      "affirmation": "I use my skills honestly and choose one goal at a time.",
      "question": "Where are you using words to hide instead of to create?"
    }
  },
  {
    "slug": "sacerdotessa",
    "num": "II",
    "number": 2,
    "name": "The High Priestess",
    "element": "Acqua",
    "planet": "Moon",
    "upright": {
      "title": "Intuition, Mystery and Inner Knowledge",
      "keywords": [
        "Intuition",
        "Silence",
        "Mystery",
        "Wisdom",
        "Listening"
      ],
      "desc": "The High Priestess, also called The Popess, guards what is not yet said. She invites you to stop the noise and listen to intuition, to watch before acting and to trust a knowledge deeper than the facts.",
      "love": "An intense, delicate bond, made of looks and silences. Something is not yet clear: let it ripen.",
      "work": "A time for study, research or strategic waiting. Do not reveal all your plans.",
      "spirit": "The answer is inside you. Dream, write it down, listen to what you feel before you speak.",
      "affirmation": "I listen to my intuition and let inner wisdom guide me.",
      "question": "Which truth do you already feel inside, and why are you afraid to say it out loud?"
    },
    "reversed": {
      "title": "Secrets, Confusion and Silence that Isolates",
      "keywords": [
        "Secrets",
        "Confusion",
        "Repression",
        "Isolation",
        "Suspicion"
      ],
      "desc": "Reversed, the High Priestess points to secrets that weigh, repressed emotions or an intuition that is ignored. Silence can turn into a closed door and distrust.",
      "love": "Unsaid words and jealousy. Open dialogue is needed so the other person does not become a mystery.",
      "work": "Incomplete information or little transparency. Clarify before you decide.",
      "spirit": "Break the silence with yourself: admit what you feel instead of hiding it.",
      "affirmation": "I let go of the secrets that weigh on me and I speak honestly.",
      "question": "Which silence protects you and which one, instead, pushes people away?"
    }
  },
  {
    "slug": "imperatrice",
    "num": "III",
    "number": 3,
    "name": "The Empress",
    "element": "Terra",
    "planet": "Venus",
    "upright": {
      "title": "Abundance, Creativity and Nurturing",
      "keywords": [
        "Fertility",
        "Abundance",
        "Creativity",
        "Nature",
        "Harmony"
      ],
      "desc": "The Empress embodies the generating energy of the Great Mother: this is the moment when ideas take concrete form and bloom. She invites you to slow down, connect with your senses and lovingly nurture what you want to see grow in your life.",
      "love": "A period of great tenderness, sensuality and closeness. For couples it favours shared plans; for singles it announces a warm and genuine meeting.",
      "work": "A great time for creative, artistic projects or new business ideas. Your ideas are ripe to give real fruit.",
      "spirit": "Connect with nature and listen to your body. Practise gratitude for the abundance already around you.",
      "affirmation": "I welcome the abundance of life and lovingly nurture every creative seed of mine.",
      "question": "Which project, relationship or part of you needs more care, patience and sweetness to bloom right now?"
    },
    "reversed": {
      "title": "Creative Block and Too Much Dependence",
      "keywords": [
        "Block",
        "Insecurity",
        "Exhaustion",
        "Overprotection",
        "Neglect"
      ],
      "desc": "When it comes up reversed, the Empress signals that your creative or emotional energy is stagnating. You may be giving too much to others and neglecting yourself, or feeling overly critical and cut off from your real needs.",
      "love": "Watch out for patterns of overprotection, jealousy or emotional dependence. You need to find your own balance again.",
      "work": "A possible drop in inspiration or a stalled project. Take a regenerating break instead of forcing results.",
      "spirit": "Bring your attention back to yourself: learn to set healthy limits and to allow yourself the rest you deserve.",
      "affirmation": "I take care of my own balance first, so that my energy can flow freely again.",
      "question": "Where are you wasting your energy to please others, forgetting to nurture your inner well-being?"
    }
  },
  {
    "slug": "imperatore",
    "num": "IV",
    "number": 4,
    "name": "The Emperor",
    "element": "Fuoco",
    "planet": "Aries",
    "upright": {
      "title": "Stability, Order and Authority",
      "keywords": [
        "Stability",
        "Structure",
        "Responsibility",
        "Protection",
        "Order"
      ],
      "desc": "The Emperor represents the principle of structure: clear boundaries, firm decisions and accepted responsibility. He points to a time to build solid foundations and give concrete form to what lasts.",
      "love": "A stable, protective and loyal relationship. You look for security and commitment more than passing emotions.",
      "work": "Leadership roles, contracts, organisation. It is time to plan and take command.",
      "spirit": "Give yourself right rules and respect them. Discipline makes you free.",
      "affirmation": "I build with order and calmly take on my responsibilities.",
      "question": "Which structure in your life gives you strength, and which one is holding you back?"
    },
    "reversed": {
      "title": "Rigidity, Control and Abuse of Power",
      "keywords": [
        "Rigidity",
        "Control",
        "Stubbornness",
        "Authoritarianism",
        "Insecurity"
      ],
      "desc": "Reversed, the Emperor shows an authority that crushes, or a lack of solidity. He can point to stubbornness, fear of losing control or difficulty in setting healthy limits.",
      "love": "Jealousy, possessiveness or distance. The relationship suffers if one of the two wants to command.",
      "work": "A rigid environment or overbearing bosses; or difficulty in handling power. Flexibility is needed.",
      "spirit": "Loosen your grip. Not everything must be controlled to be safe.",
      "affirmation": "I give up total control and trust a gentler order.",
      "question": "Where do you confuse firmness with rigidity?"
    }
  },
  {
    "slug": "papa",
    "num": "V",
    "number": 5,
    "name": "The Hierophant",
    "element": "Terra",
    "planet": "Taurus",
    "upright": {
      "title": "Teaching, Tradition and Guidance",
      "keywords": [
        "Guidance",
        "Teaching",
        "Tradition",
        "Listening",
        "Sharing"
      ],
      "desc": "The Hierophant is the bridge between heaven and earth: he carries a teaching and shares it. He points to the value of shared rules, of teachers and communities, and to the push to learn or to pass on.",
      "love": "A serious relationship with shared values. A meeting with someone more experienced, or family advice.",
      "work": "Training, mentorship, teamwork. Authoritative advice opens a road for you.",
      "spirit": "Look for a guide and a practice. Faith grows in sharing.",
      "affirmation": "I learn from wise people and share what I have understood.",
      "question": "Who are you listening to, and who should you be listening to instead?"
    },
    "reversed": {
      "title": "Dogma, Rebellion and Wrong Advice",
      "keywords": [
        "Dogma",
        "Rebellion",
        "Conformity",
        "Distrust",
        "Wrong advice"
      ],
      "desc": "Reversed, the Hierophant questions rules and teachers. It can point to an environment that is too rigid, advice not to be trusted, or the need to find your own path.",
      "love": "Social or family expectations that weigh. A relationship must be lived by your own values.",
      "work": "Rigid rules or training that is not useful. Better look for another source.",
      "spirit": "Do not accept ready-made answers: search, make mistakes and build your own faith.",
      "affirmation": "I choose what to believe with my own head and heart.",
      "question": "Which rule are you following only because you lack the courage to question it?"
    }
  },
  {
    "slug": "innamorati",
    "num": "VI",
    "number": 6,
    "name": "The Lovers",
    "element": "Aria",
    "planet": "Gemini",
    "upright": {
      "title": "Love, Choice and Union",
      "keywords": [
        "Love",
        "Choice",
        "Union",
        "Harmony",
        "Values"
      ],
      "desc": "The Lovers speak of bonds and of choices made with the heart. They point to attraction, harmony and the need to decide according to your own values, setting compromises aside.",
      "love": "An important meeting, mutual recognition, a couple in harmony. A story that asks for a choice.",
      "work": "A successful collaboration or a choice between two opportunities. Follow what excites you.",
      "spirit": "Unite the parts of you that are in conflict. Love asks for coherence.",
      "affirmation": "I make my choice with my heart and with honesty.",
      "question": "Between which desire and which fear are you trying to choose?"
    },
    "reversed": {
      "title": "Indecision, Conflict and Disharmony",
      "keywords": [
        "Indecision",
        "Conflict",
        "Temptation",
        "Distance",
        "Postponed choice"
      ],
      "desc": "Reversed, the Lovers point to a postponed choice, an uncertain bond or an inner conflict that creates confusion. Relationships suffer from a lack of clarity.",
      "love": "Doubt between two people or two paths; coldness, misunderstandings. You need to talk, not to postpone.",
      "work": "Tense collaborations or a choice that does not come. Clarify your goals.",
      "spirit": "Recognise the part of you that does not want to choose: often it is the one afraid of losing.",
      "affirmation": "I choose what is good for me, even if I give something up.",
      "question": "Which choice do you keep postponing, and what does staying still cost you?"
    }
  },
  {
    "slug": "carro",
    "num": "VII",
    "number": 7,
    "name": "The Chariot",
    "element": "Acqua",
    "planet": "Cancer",
    "upright": {
      "title": "Victory, Determination and Self-Control",
      "keywords": [
        "Victory",
        "Determination",
        "Courage",
        "Movement",
        "Success"
      ],
      "desc": "The Chariot moves forward when will and instinct learn to obey the same guide. It points to progress, success won with effort and the ability to hold the course even between opposite forces.",
      "love": "A relationship growing towards a shared goal. Someone can take the first step with decision.",
      "work": "Goals reached, travel, moves, promotions. It is time to speed up.",
      "spirit": "Hold the reins of your emotions: strength is not in braking, but in steering.",
      "affirmation": "I know where I want to go and I hold my course with determination.",
      "question": "Which forces inside you are pulling the chariot in opposite directions?"
    },
    "reversed": {
      "title": "Loss of Control, Obstacles and Impatience",
      "keywords": [
        "Obstacles",
        "Skidding",
        "Impatience",
        "Sense of defeat",
        "Brake"
      ],
      "desc": "Reversed, the Chariot points to a project that slows down or slips out of your hands. Haste and pride can make you hit a wall, or emotions drive instead of reason.",
      "love": "Misunderstandings and arguments that pull the relationship off course. Braking and listening is better than winning.",
      "work": "Delays, blocks or conflicts. Review the strategy before you insist.",
      "spirit": "Stop and breathe. The goal does not run away: you are the one running in the wrong direction.",
      "affirmation": "I accept slowing down and take back control with calm.",
      "question": "Where are you pushing too hard, and why such haste?"
    }
  },
  {
    "slug": "giustizia",
    "num": "VIII",
    "number": 8,
    "name": "Justice",
    "element": "Aria",
    "planet": "Libra",
    "upright": {
      "title": "Balance, Honesty and Responsibility",
      "keywords": [
        "Balance",
        "Truth",
        "Justice",
        "Responsibility",
        "Clarity"
      ],
      "desc": "Justice weighs everything clearly. It points to a moment of truth, in which choices have consequences and it pays to act with honesty and measure.",
      "love": "A balanced relationship based on respect and give and take. Time to clarify wrongs and expectations.",
      "work": "Contracts, agreements, legal matters or assessments. Decisions taken fairly bear fruit.",
      "spirit": "Look at yourself honestly. Every action has a weight and a responsibility.",
      "affirmation": "I act with honesty and take responsibility for my choices.",
      "question": "Where are you asking others for a justice that you do not give them first?"
    },
    "reversed": {
      "title": "Imbalance, Injustice and Self-Deceit",
      "keywords": [
        "Imbalance",
        "Injustice",
        "Dishonesty",
        "Resentment",
        "Postponed choice"
      ],
      "desc": "Reversed, Justice points to a wrong suffered or done, a decision taken with bias or the difficulty of admitting one's faults. Something is no longer in balance.",
      "love": "Unbalanced relationships, unspoken wrongs, resentment. The parts need to be put back on the same level.",
      "work": "Unclear agreements or unfairness. Read again what you sign and do not stay silent.",
      "spirit": "Stop justifying yourself. Admitting an error is the first step to make up for it.",
      "affirmation": "I put order back and tell the truth about what is not right.",
      "question": "Which wrong do you keep excusing because it suits you?"
    }
  },
  {
    "slug": "eremita",
    "num": "IX",
    "number": 9,
    "name": "The Hermit",
    "element": "Terra",
    "planet": "Virgo",
    "upright": {
      "title": "Reflection, Wisdom and Inner Search",
      "keywords": [
        "Introspection",
        "Wisdom",
        "Silence",
        "Search",
        "Light"
      ],
      "desc": "The Hermit steps back from the noise to see farther. He points to the need for solitude, study and an inner light that turns on when you stop chasing others.",
      "love": "A time of pause and introspection, even for a couple. You look for depth and truth more than company.",
      "work": "Study, research, solitary work or a review of your goals. Quality is better than quantity.",
      "spirit": "Set aside a time of silence. Answers come when you stop asking everyone.",
      "affirmation": "I listen to my inner light and walk with calm.",
      "question": "When did you last listen to yourself without hurry?"
    },
    "reversed": {
      "title": "Isolation, Loneliness and Fear of Looking",
      "keywords": [
        "Isolation",
        "Loneliness",
        "Closing up",
        "Refusal",
        "Escape"
      ],
      "desc": "Reversed, the Hermit shows a loneliness that weighs instead of lighting the way, or the refusal to face an inner truth. The light hides behind fear.",
      "love": "Closing up, distance and difficulty in trusting. The other person can feel the gap.",
      "work": "Solitary work that isolates, or refusing advice. Be careful not to get lost in details.",
      "spirit": "Come out of your shell: silence is for understanding, not for hiding.",
      "affirmation": "I come out of my loneliness and ask for help when I need it.",
      "question": "What are you protecting yourself from with this isolation?"
    }
  },
  {
    "slug": "ruota-della-fortuna",
    "num": "X",
    "number": 10,
    "name": "Wheel of Fortune",
    "element": "Fuoco",
    "planet": "Jupiter",
    "upright": {
      "title": "Change, Cycles and Opportunity",
      "keywords": [
        "Change",
        "Cycle",
        "Luck",
        "Movement",
        "Turning point"
      ],
      "desc": "The Wheel turns and brings a change of phase. It points to an unexpected opportunity, a turning point or the end of a static period: you have to jump on the cart when it passes.",
      "love": "The relationship enters a new phase; for singles an unexpected meeting is possible.",
      "work": "Role changes, sudden chances, travel. Staying flexible pays off.",
      "spirit": "Accept that everything flows. What leaves makes room for what arrives.",
      "affirmation": "I welcome change and ride the wave of fortune.",
      "question": "Which change are you going through, and which one could you choose instead?"
    },
    "reversed": {
      "title": "Resistance to Change and Unlucky Cycle",
      "keywords": [
        "Resistance",
        "Delay",
        "Bad luck",
        "Stall",
        "Repetition"
      ],
      "desc": "Reversed, the Wheel points to a change that is feared or an unlucky phase that seems to repeat itself. You hold on to what does not work, and time seems to slow down.",
      "love": "The relationship repeats stale patterns or drifts away through neglect. Something new is needed.",
      "work": "Delays and unforeseen events. It is not the time to force things: prepare the ground for the next chance.",
      "spirit": "Watch the cycle that repeats. Only by recognising it can you leave it.",
      "affirmation": "I let go of what no longer turns and open up to a new cycle.",
      "question": "Which situation seems to repeat, and what do you always do the same way?"
    }
  },
  {
    "slug": "forza",
    "num": "XI",
    "number": 11,
    "name": "Strength",
    "element": "Fuoco",
    "planet": "Leo",
    "upright": {
      "title": "Inner Strength, Gentleness and Mastery",
      "keywords": [
        "Strength",
        "Gentleness",
        "Patience",
        "Courage",
        "Trust"
      ],
      "desc": "Strength is not violence: it is the ability to hold instinct in check with calm and trust. It points to courage, perseverance and the power of a gentleness that beats fear.",
      "love": "A couple in which patience and tenderness solve conflicts. A bond that makes you stronger.",
      "work": "A difficult situation faced with calm. Determination and diplomacy open doors.",
      "spirit": "Welcome your instinctive part without fighting it. Calm is your real strength.",
      "affirmation": "I face difficulties with calm and trust in myself.",
      "question": "Where are you fighting against yourself instead of guiding yourself with gentleness?"
    },
    "reversed": {
      "title": "Weakness, Repressed Anger and Fear",
      "keywords": [
        "Weakness",
        "Impulsiveness",
        "Doubt",
        "Submission",
        "Exhaustion"
      ],
      "desc": "Reversed, Strength shows cracked confidence: instinct takes over, or fear makes you give in. Built-up tiredness has put out the fire.",
      "love": "Submission, jealousy or outbursts of anger. The relationship asks for more listening and less fighting.",
      "work": "Little confidence and difficulty in saying no. Find your centre again before pushing forward.",
      "spirit": "Have compassion for yourself. Strength is renewed by rest, not by shame.",
      "affirmation": "I find my strength again with patience and tenderness towards myself.",
      "question": "Which instinct are you letting decide in your place?"
    }
  },
  {
    "slug": "appeso",
    "num": "XII",
    "number": 12,
    "name": "The Hanged Man",
    "element": "Acqua",
    "planet": "Neptune",
    "upright": {
      "title": "Waiting, a New Point of View and Surrender",
      "keywords": [
        "Waiting",
        "Suspension",
        "Change of view",
        "Sacrifice",
        "Reflection"
      ],
      "desc": "The Hanged Man hangs upside down and sees the world the other way round. He points to a forced pause, a change of perspective or a healthy surrender to what cannot be controlled.",
      "love": "A relationship on hold, waiting for a decision. Looking at the other person from another angle helps.",
      "work": "Projects stopped, postponements or limits. Use the time to watch and prepare the next move.",
      "spirit": "Let go of the need to control. A new understanding is born in the pause.",
      "affirmation": "I accept the pause and look at my life from a new point of view.",
      "question": "What are you trying to hold on to, when you should let it go?"
    },
    "reversed": {
      "title": "Stall, Impatience and Pointless Sacrifice",
      "keywords": [
        "Stall",
        "Impatience",
        "Refusal",
        "Vain effort",
        "Rigidity"
      ],
      "desc": "Reversed, the Hanged Man points to a wait that bears no fruit or a sacrifice made the wrong way. You wear yourself out out of habit, without really changing perspective.",
      "love": "A wait that wears you down or a relationship where you give yourself up for no reason.",
      "work": "Work stuck and efforts that do not land. Change the method, not the intensity.",
      "spirit": "Stop martyring yourself. Change asks for a decision, not more patience.",
      "affirmation": "I stop waiting in silence and act with wisdom.",
      "question": "What are you giving up in vain, and why?"
    }
  },
  {
    "slug": "morte",
    "num": "XIII",
    "number": 13,
    "name": "Death",
    "element": "Acqua",
    "planet": "Scorpio",
    "upright": {
      "title": "End, Transformation and Rebirth",
      "keywords": [
        "End",
        "Transformation",
        "Closure",
        "Rebirth",
        "Change"
      ],
      "desc": "In tarot Death is not a threat: it is the end of one cycle and the start of another. It points to a deep transformation, to letting go of what no longer has life.",
      "love": "The end of a chapter or a deep renewal of the bond. What is born after will be different.",
      "work": "A change of job, the end of a project, the closing of a phase. Making room is essential.",
      "spirit": "Accept that something in you dies: it is the price of a new life.",
      "affirmation": "I let go of what has ended and welcome what is being born.",
      "question": "Which part of your life has already stopped living, even if you keep it standing?"
    },
    "reversed": {
      "title": "Resistance to Change and Attachment",
      "keywords": [
        "Resistance",
        "Fear",
        "Attachment",
        "Stagnation",
        "Postponed rebirth"
      ],
      "desc": "Reversed, Death shows the fear of letting go: you stretch the life of something that is already over. The transformation is late and it weighs.",
      "love": "A bond dragged on out of habit or fear of loneliness. Courage is needed.",
      "work": "Finished projects kept alive by force. Better to close with dignity.",
      "spirit": "Face the grief of the old. Avoiding the passage does not spare you the pain, it makes it longer.",
      "affirmation": "I have the courage to let go of what no longer belongs to me.",
      "question": "Which door are you keeping shut for fear of what is on the other side?"
    }
  },
  {
    "slug": "temperanza",
    "num": "XIV",
    "number": 14,
    "name": "Temperance",
    "element": "Fuoco",
    "planet": "Sagittarius",
    "upright": {
      "title": "Balance, Patience and Regeneration",
      "keywords": [
        "Balance",
        "Measure",
        "Patience",
        "Healing",
        "Harmony"
      ],
      "desc": "Temperance mixes water and fire with a steady hand. It points to harmony between opposites, moderation, healing and the patience to let things ripen at the right pace.",
      "love": "A calm and mature relationship, able to mediate. For singles it is time to find balance again.",
      "work": "Mediation, collaboration, recovery of balance. No rash moves.",
      "spirit": "Unite reason and heart, action and rest. Measure is your medicine.",
      "affirmation": "I find my centre and move forward with calm and measure.",
      "question": "Which two sides of you ask to be mixed with more patience?"
    },
    "reversed": {
      "title": "Excess, Imbalance and Impatience",
      "keywords": [
        "Excess",
        "Imbalance",
        "Impatience",
        "Intolerance",
        "Scatter"
      ],
      "desc": "Reversed, Temperance points to excess, impatience or a life without measure. Energy burns fast and there is no time to regenerate.",
      "love": "Emotional swings, jealousy or lack of moderation. The relationship asks for calm.",
      "work": "Unsustainable pace or haste that produces mistakes. Do one thing at a time.",
      "spirit": "Carve out real pauses. Body and spirit ask to be heard.",
      "affirmation": "I find the right measure between my needs and my excesses.",
      "question": "Where are you overdoing it, and what is missing for you to stop?"
    }
  },
  {
    "slug": "diavolo",
    "num": "XV",
    "number": 15,
    "name": "The Devil",
    "element": "Terra",
    "planet": "Capricorn",
    "upright": {
      "title": "Desire, Bonds and Shadow",
      "keywords": [
        "Desire",
        "Temptation",
        "Bond",
        "Power",
        "Shadow"
      ],
      "desc": "The Devil shows what keeps us tied: addictions, habits, passions that rule us. It is not only punishment: it points to the force of desire and the power we give to what owns us.",
      "love": "Strong attraction, intense passion or a dependent relationship. Watch out for jealousy and possessiveness.",
      "work": "Ambition, money, binding contracts. A pleasure or a gain can become a chain.",
      "spirit": "Name your shadow without judgement: only then can you choose whether to free yourself.",
      "affirmation": "I recognise what keeps me tied and take back power over my choices.",
      "question": "Which habit or bond are you calling love or need, while it takes your freedom away?"
    },
    "reversed": {
      "title": "Release, Awareness and Loosened Chains",
      "keywords": [
        "Release",
        "Awareness",
        "Giving up",
        "Detachment",
        "Truth"
      ],
      "desc": "Reversed, the Devil points to the chance to loosen a toxic bond or to finally see the chain. Awareness makes detachment possible.",
      "love": "The end of an addiction or of a wrong relationship. You can breathe again.",
      "work": "Refusal of an unhealthy compromise; return to your own independence.",
      "spirit": "The chains are looser than they look. One step is enough to get out.",
      "affirmation": "I free myself from what holds me back and choose my freedom.",
      "question": "Which chain is ready to be loosened, if only you looked at it?"
    }
  },
  {
    "slug": "torre",
    "num": "XVI",
    "number": 16,
    "name": "The Tower",
    "element": "Fuoco",
    "planet": "Mars",
    "upright": {
      "title": "Breakdown, Truth and Sudden Change",
      "keywords": [
        "Collapse",
        "Revelation",
        "Change",
        "Truth",
        "Release"
      ],
      "desc": "The Tower is the sudden collapse of what stood on weak ground. An unexpected event tears the appearances apart: it hurts, but it frees you and forces you to rebuild on firmer truths.",
      "love": "A revelation or a sudden crisis. What was false falls; the bond can restart more honestly.",
      "work": "Abrupt changes, lay-offs or unexpected events. Certainties wobble, opportunities open.",
      "spirit": "Do not fear the collapse: what falls could not stand.",
      "affirmation": "I welcome the truth that breaks my illusions and I rebuild on solid ground.",
      "question": "Which illusion are you defending, when it would be wiser to let it fall?"
    },
    "reversed": {
      "title": "Crisis Avoided, Change Postponed or Fear of Collapse",
      "keywords": [
        "Resistance",
        "Postponed collapse",
        "Fear",
        "Tension",
        "Escape"
      ],
      "desc": "Reversed, the Tower points to a change that is feared and avoided, or a crisis brewing under the surface. The cracks are there: better to face them.",
      "love": "Unspoken problems that pile up. Postponing the crisis makes it more violent.",
      "work": "Fragile structures that barely stand. Better to act now.",
      "spirit": "Stop propping up the old. Ask yourself what you really want to rebuild.",
      "affirmation": "I look the crisis in the face and choose a conscious change.",
      "question": "Which collapse are you postponing, and what is the wait costing you?"
    }
  },
  {
    "slug": "stella",
    "num": "XVII",
    "number": 17,
    "name": "The Star",
    "element": "Aria",
    "planet": "Aquarius",
    "upright": {
      "title": "Hope, Inspiration and Healing",
      "keywords": [
        "Hope",
        "Inspiration",
        "Trust",
        "Healing",
        "Serenity"
      ],
      "desc": "The Star shines after the storm. It points to rebirth, trust found again, inspiration and the calm of someone who starts to believe in the future again.",
      "love": "A tender and sincere love, bright meetings. Healing of old wounds.",
      "work": "An inspired idea, a project you like again. Positive visibility and recognition.",
      "spirit": "Hope is not naivety: it is the guide that sets the steps.",
      "affirmation": "I believe in the future and let hope guide my choices.",
      "question": "Which wish keeps shining, even after disappointments?"
    },
    "reversed": {
      "title": "Distrust, Discouragement and Clouded Hope",
      "keywords": [
        "Distrust",
        "Discouragement",
        "Pessimism",
        "Block",
        "Disillusion"
      ],
      "desc": "Reversed, the Star shows cracked faith: you feel lost, or you look only at the sky without taking root. Disappointment has put out the enthusiasm.",
      "love": "Discouragement, fear of suffering again, little trust in the partner.",
      "work": "Projects that seem useless and blocked creativity. Go back to small joys.",
      "spirit": "Do not force hope: start from one small daily care.",
      "affirmation": "I find trust again in small things and in my light.",
      "question": "Where did you stop believing, and what could light trust again?"
    }
  },
  {
    "slug": "luna",
    "num": "XVIII",
    "number": 18,
    "name": "The Moon",
    "element": "Acqua",
    "planet": "Pisces",
    "upright": {
      "title": "Darkness, Dreams and Hidden Truths",
      "keywords": [
        "Mystery",
        "Dreams",
        "Intuition",
        "Fear",
        "Unconscious"
      ],
      "desc": "The Moon lights the night without making it clear. It points to deep emotions, dreams, fears and a path where you must trust intuition more than appearances.",
      "love": "Intense and ambiguous feelings, strong emotional attraction. There is something unsaid to discover.",
      "work": "An unclear situation, partial information. Better wait for the waters to calm down.",
      "spirit": "Listen to dreams and to the signals of your body. The dark hides a guide.",
      "affirmation": "I welcome my intuition and let the waters clear.",
      "question": "Which fear is showing you a shadow bigger than reality?"
    },
    "reversed": {
      "title": "Illusions, Groundless Fears and Clarity Found",
      "keywords": [
        "Illusion",
        "Confusion",
        "Anxiety",
        "Revelation",
        "Clarity"
      ],
      "desc": "Reversed, the Moon points to fogs that are thinning, or to giving in to fears and illusions. What was hidden starts to show.",
      "love": "A truth comes to the surface and clarifies the relationship. Fears must be faced with realism.",
      "work": "Confusion on its way to being solved; be careful not to see plots where there are none.",
      "spirit": "Trust what you can finally see: clarity is coming.",
      "affirmation": "I look at reality clearly and let illusions go.",
      "question": "Which groundless fear is fading, and what does reality show you?"
    }
  },
  {
    "slug": "sole",
    "num": "XIX",
    "number": 19,
    "name": "The Sun",
    "element": "Fuoco",
    "planet": "Sun",
    "upright": {
      "title": "Joy, Success and Light",
      "keywords": [
        "Joy",
        "Success",
        "Clarity",
        "Vitality",
        "Abundance"
      ],
      "desc": "The Sun lights everything without shadow. It points to genuine joy, success, health and clarity: this is the moment when what you want shows in the light of day.",
      "love": "A happy and open relationship, bright meetings. For singles a new and cheerful acquaintance.",
      "work": "Recognition, goals and visibility. Ideas work.",
      "spirit": "Come out into the open and share your light. Life rejoices with you.",
      "affirmation": "I welcome with gratitude the light and joy of this moment.",
      "question": "Which joy are you hiding, and who could you show it to?"
    },
    "reversed": {
      "title": "Too Much Optimism, Delays and Clouded Joy",
      "keywords": [
        "Pride",
        "Delay",
        "Distrust",
        "Excess",
        "Sadness"
      ],
      "desc": "Reversed, the Sun points to a light that gets veiled: postponed success, sadness without an apparent reason or an optimism that does not see the problems.",
      "love": "Misunderstandings or a disappointing result. You need to find sincerity and lightness again.",
      "work": "Postponed projects or results below expectations. Redefine your goals.",
      "spirit": "Do not demand to shine all the time. Grey days have something to say too.",
      "affirmation": "I find my inner joy again, even on the simplest days.",
      "question": "Where are you pretending everything is fine, instead of listening to what you feel?"
    }
  },
  {
    "slug": "giudizio",
    "num": "XX",
    "number": 20,
    "name": "Judgement",
    "element": "Fuoco",
    "planet": "Pluto",
    "upright": {
      "title": "Awakening, Assessment and Renewal",
      "keywords": [
        "Awakening",
        "Awareness",
        "Rebirth",
        "Calling",
        "Assessment"
      ],
      "desc": "Judgement marks the moment when you take stock and answer an inner call. It points to a rebirth, an awakening of conscience and the strength to leave the past behind.",
      "love": "A bond that is reborn or a truth that changes the relationship. Forgiveness and found harmony again.",
      "work": "A time of review and a decisive choice. An opportunity rethought with new eyes.",
      "spirit": "Listen to the call: something asks you to finally be yourself.",
      "affirmation": "I answer my inner call and am reborn with awareness.",
      "question": "Which call are you hearing, and what keeps you from answering?"
    },
    "reversed": {
      "title": "Self-Judgement, Guilt and Postponed Change",
      "keywords": [
        "Harsh judgement",
        "Guilt",
        "Doubt",
        "Regret",
        "Postponed rebirth"
      ],
      "desc": "Reversed, Judgement speaks of an inner voice that is too harsh, of regrets that block you or of a rebirth that is feared. You judge yourself more harshly than you deserve.",
      "love": "Criticism and guilt weigh on the relationship. You need to forgive, first of all yourself.",
      "work": "Fear of being judged or of failing. An inner exam can set you walking again.",
      "spirit": "Let go of the judgement on who you were. You can start again from here.",
      "affirmation": "I forgive myself for what has been and choose to be reborn with more lightness.",
      "question": "Which judging voice inside you could you stop listening to?"
    }
  },
  {
    "slug": "mondo",
    "num": "XXI",
    "number": 21,
    "name": "The World",
    "element": "Terra",
    "planet": "Saturn",
    "upright": {
      "title": "Completion, Integration and Success",
      "keywords": [
        "Completion",
        "Achievement",
        "Integration",
        "Goal",
        "Wholeness"
      ],
      "desc": "The World closes the journey of the arcana: a path comes to completion and every part finds its place. It points to success, fullness, recognition and the door that opens to a new adventure.",
      "love": "A complete and satisfying relationship, a couple project that comes true. For singles, a meeting that opens a new phase.",
      "work": "Goals reached, international success or recognition of your work.",
      "spirit": "Feel part of the whole. Give thanks for the path you have walked and get ready for a new beginning.",
      "affirmation": "I celebrate what I have reached and open up to the next journey.",
      "question": "Which goal are you close to reaching, and what do you want to learn before the next step?"
    },
    "reversed": {
      "title": "Lack of Closure, Delay and Sense of the Unfinished",
      "keywords": [
        "Unfinished",
        "Delay",
        "Missing closure",
        "Discomfort",
        "Scatter"
      ],
      "desc": "Reversed, the World points to a cycle that struggles to close, a goal that is near but not reached or the feeling that something is always missing. You need to complete before you start again.",
      "love": "A relationship that does not find stability or missing steps towards happiness. Close what stayed open.",
      "work": "A nearly finished project that stalls; postponed recognition. One last finish is needed.",
      "spirit": "Accept that you are almost there and enjoy the present. Fullness is built one step at a time.",
      "affirmation": "I close what stayed open and welcome the fullness of the present.",
      "question": "What do you need to complete or let go of, before you can turn the page?"
    }
  }
]
