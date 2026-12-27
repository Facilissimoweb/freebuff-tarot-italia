// Every string, project, post and photo on the site lives in this file.
// Start here when you make the template your own.

export const SITE = {
  name: 'Ardo Industrial',
  /** The two lines of the giant name on the home page. */
  heroName: ['ardo', 'industrial'],
  designer: 'Jona Ardo',
  role: 'Product and industrial design',
  heroIntro: 'Independent industrial design studio in Rotterdam, shaping products from first sketch to factory floor.',
  intro: 'Independent product and industrial design studio in Rotterdam, shaping complete product experiences from first sketch to factory floor.',
  city: 'Rotterdam',
  email: 'studio@ardo-industrial.example',
  phone: '+31 10 555 0182',
  address: ['Ardo Industrial', 'Van Nelleweg 1, Hal 4', '3044 BC Rotterdam'],
  hours: 'Monday to Friday, 9:00 to 18:00 CET',
  availability: 'Booking new projects from February 2027',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
  ],
} as const

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Works', to: '/works' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
] as const

// ---------------------------------------------------------------------------
// Photography. Every photo on the site goes through PHOTOS: point `src` at your
// own files in public/images/ (or any URL) and update the alt text.
// `cutout: true` marks a product shot on a transparent background: it is shown
// whole (object-contain) on the project's tinted well. Other photos fill their frame.
// The images that ship are generated stand-ins; swap in real photography.

export type Photo = { src: string; alt: string; cutout?: boolean }

export const PHOTOS = {
  portrait: { src: '/images/portrait.webp', alt: 'Jona Ardo in the studio, holding a foam model, tall factory windows behind' },
  'pebble-hero': { src: '/images/pebble-hero.webp', alt: 'Pebble wireless charger in glacier teal, close up, with its braided cable', cutout: true },
  'pebble-teal': { src: '/images/pebble-teal.webp', alt: 'Pebble wireless charger in glacier teal', cutout: true },
  'pebble-graphite': { src: '/images/pebble-graphite.webp', alt: 'Pebble wireless charger in graphite', cutout: true },
  'pebble-sand': { src: '/images/pebble-sand.webp', alt: 'Pebble wireless charger in dune sand', cutout: true },
  'hum-sand': { src: '/images/hum-sand.webp', alt: 'Hum knitted speaker in dune sand', cutout: true },
  'hum-graphite': { src: '/images/hum-graphite.webp', alt: 'Hum knitted speaker in graphite', cutout: true },
  'hum-sage': { src: '/images/hum-sage.webp', alt: 'Hum knitted speaker in lichen sage', cutout: true },
  'cove-coral': { src: '/images/cove-coral.webp', alt: 'Cove table lamp with a fired coral stoneware base', cutout: true },
  'cove-ivory': { src: '/images/cove-ivory.webp', alt: 'Cove table lamp with a bone ivory glaze', cutout: true },
  'cove-sage': { src: '/images/cove-sage.webp', alt: 'Cove table lamp with a lichen sage glaze', cutout: true },
  'tern-graphite': { src: '/images/tern-graphite.webp', alt: 'Tern thermostat dial in graphite', cutout: true },
  'tern-ivory': { src: '/images/tern-ivory.webp', alt: 'Tern thermostat dial with a bone ivory ring', cutout: true },
  'tern-teal': { src: '/images/tern-teal.webp', alt: 'Tern thermostat dial with a glacier teal ring', cutout: true },
  'drift-sage': { src: '/images/drift-sage.webp', alt: 'Drift bedside speaker in lichen sage felt, its light ring glowing', cutout: true },
  'drift-ivory': { src: '/images/drift-ivory.webp', alt: 'Drift bedside speaker in bone ivory felt', cutout: true },
  'nook-ivory': { src: '/images/nook-ivory.webp', alt: 'Nook spun aluminium pendant in bone ivory', cutout: true },
  'nook-graphite': { src: '/images/nook-graphite.webp', alt: 'Nook spun aluminium pendant in graphite', cutout: true },
  'ridge-graphite': { src: '/images/ridge-graphite.webp', alt: 'Ridge home hub in graphite with a cork base', cutout: true },
  'ridge-ivory': { src: '/images/ridge-ivory.webp', alt: 'Ridge home hub with a bone ivory fabric top', cutout: true },
  'journal-clay': { src: '/images/journal-clay.webp', alt: 'Hands sanding a clay model of a charging pad on a workbench' },
  'journal-dark': { src: '/images/journal-dark.webp', alt: 'A small lamp glowing on a bedside table in a dark room' },
  'journal-harbour': { src: '/images/journal-harbour.webp', alt: 'Colour samples in rust, concrete and harbour teal beside a harbour photograph' },
  'journal-studio': { src: '/images/journal-studio.webp', alt: 'The studio workbench with foam models, clay forms and sketches' },
} as const satisfies Record<string, Photo>
export type PhotoKey = keyof typeof PHOTOS

// ---------------------------------------------------------------------------
// Product renders. The SVG "renders" in src/components/ProductRender.tsx are the
// placeholders and fallbacks. Each view's `photo` key shows a PHOTOS image instead; the SVG returns if it is
// missing or fails to load. `heroPhoto` optionally overrides the first view on the home hero and project header.

export type RenderKind = 'puck' | 'speaker' | 'lamp' | 'dial'
export type ToneKey = 'teal' | 'sand' | 'coral' | 'graphite' | 'sage' | 'ivory'

/** Colour, material and finish palettes for the renders: highlight, base, shade, deep. */
export const TONES: Record<ToneKey, { name: string; light: string; base: string; shade: string; deep: string; well: string }> = {
  teal: { name: 'Glacier teal', light: '#c9dde2', base: '#8db3bc', shade: '#5f8791', deep: '#3d5e67', well: '#eef3f4' },
  sand: { name: 'Dune sand', light: '#efe5d6', base: '#d8c6ab', shade: '#ae977a', deep: '#7c6a54', well: '#f4f1ec' },
  coral: { name: 'Fired coral', light: '#f4c9b8', base: '#e0957b', shade: '#b8674f', deep: '#83442f', well: '#f6eeea' },
  graphite: { name: 'Graphite', light: '#9a9ca2', base: '#5e6067', shade: '#3c3e44', deep: '#222327', well: '#ececea' },
  sage: { name: 'Lichen sage', light: '#d9e2cf', base: '#a9b99a', shade: '#7d8f6e', deep: '#56664a', well: '#f0f2ec' },
  ivory: { name: 'Bone ivory', light: '#fbf8f1', base: '#e8e1d2', shade: '#c4b9a4', deep: '#8f8470', well: '#f5f4f0' },
}

export type View = { kind: RenderKind; tone: ToneKey; angle: number; caption: string; photo?: PhotoKey }

export const CATEGORIES = ['Consumer electronics', 'Audio', 'Lighting', 'Smart home'] as const
export type Category = (typeof CATEGORIES)[number]

export type Project = {
  slug: string
  title: string
  tagline: string
  client: string
  year: number
  category: Category
  kind: RenderKind
  tone: ToneKey
  /** Word engraved on the render, like a product mark. */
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
  /** Optional close-up for the home hero and the project header; defaults to the first view's photo. */
  heroPhoto?: PhotoKey
  award?: string
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    slug: 'pebble',
    title: 'Pebble',
    tagline: 'A wireless charger that sits on the desk like a smooth stone.',
    client: 'Halden Devices',
    year: 2026,
    category: 'Consumer electronics',
    kind: 'puck',
    tone: 'teal',
    mark: 'pebble',
    role: ['Industrial design', 'CMF', 'Packaging'],
    materials: ['Soft-touch PC/ABS', 'Silicone foot', 'Braided USB-C cable'],
    duration: '11 months',
    summary: 'A 15 W charging pad with a single continuous surface, no seams on the top face and a cable that leaves at the angle your hand reaches for it.',
    challenge: 'Halden wanted a charger people would leave out on the desk. Most pads look like accessories: flat, glossy and covered in logos. The coil and the heat sink set a minimum height, and the brief asked for one part, not a sandwich of three.',
    approach: 'We worked from clay and hand-sanded foam first, chasing a section that hides its height in a soft shoulder. The cable exit moved four times until it pointed where a right-handed reach lands. A single overmould replaced the usual glued foot.',
    outcome: 'Pebble shipped in three colours in spring 2026. Part count fell from seven to four, and the tooling cost came in 18% under the first estimate.',
    stats: [
      { value: '4', label: 'Parts, down from seven' },
      { value: '18%', label: 'Under the tooling estimate' },
      { value: '3', label: 'Launch colours' },
    ],
    process: [
      { title: 'Clay studies', body: 'Twenty-two hand forms to find a shoulder that hides 14 mm of height.' },
      { title: 'Cable angle', body: 'Four exit positions tested on real desks with six users.' },
      { title: 'One overmould', body: 'The silicone foot and the shell share one tool, so nothing is glued.' },
    ],
    views: [
      { kind: 'puck', tone: 'teal', angle: -14, caption: 'Pebble in glacier teal, underside', photo: 'pebble-teal' },
      { kind: 'puck', tone: 'graphite', angle: 8, caption: 'Graphite finish', photo: 'pebble-graphite' },
      { kind: 'puck', tone: 'sand', angle: -4, caption: 'Dune sand finish', photo: 'pebble-sand' },
    ],
    heroPhoto: 'pebble-hero',
    award: 'Northern Form Award 2026, product category',
    featured: true,
  },
  {
    slug: 'hum',
    title: 'Hum',
    tagline: 'A portable speaker wrapped in one piece of knitted fabric.',
    client: 'Kessel Audio',
    year: 2025,
    category: 'Audio',
    kind: 'speaker',
    tone: 'sand',
    mark: 'hum',
    role: ['Industrial design', 'Design for manufacture'],
    materials: ['Recycled PET knit', 'Glass-filled PP chassis', 'Aluminium end caps'],
    duration: '14 months',
    summary: 'A 360° speaker with a seamless knitted sleeve, a carry loop that doubles as a stand, and no visible screws.',
    challenge: 'Kessel needed a speaker that survives a beach bag and still looks at home on a bookshelf. The acoustic team needed the grille to be open across 60% of the surface.',
    approach: 'We worked with a knitting mill to engineer a sleeve with open and dense zones in one pass. The aluminium end caps clamp the fabric, so there is no glue line to fail.',
    outcome: 'Hum sold out its first run in six weeks and became Kessel’s best-reviewed product. The sleeve uses 40 recycled bottles.',
    stats: [
      { value: '60%', label: 'Open acoustic area' },
      { value: '40', label: 'Bottles in each sleeve' },
      { value: '6 wks', label: 'To sell the first run' },
    ],
    process: [
      { title: 'Knit engineering', body: 'Nine sleeve samples with the mill to balance openness and strength.' },
      { title: 'Drop testing', body: 'Fifty drops from 1.2 m onto concrete without a dent in the caps.' },
      { title: 'Stand loop', body: 'The strap tilts the speaker 12° so sound reaches seated ears.' },
    ],
    views: [
      { kind: 'speaker', tone: 'sand', angle: -8, caption: 'Hum in dune sand', photo: 'hum-sand' },
      { kind: 'speaker', tone: 'graphite', angle: 6, caption: 'Graphite sleeve', photo: 'hum-graphite' },
      { kind: 'speaker', tone: 'sage', angle: -2, caption: 'Lichen sage sleeve', photo: 'hum-sage' },
    ],
    featured: true,
  },
  {
    slug: 'cove',
    title: 'Cove',
    tagline: 'A rechargeable table lamp that dims with a turn of its shade.',
    client: 'Lumea Lighting',
    year: 2025,
    category: 'Lighting',
    kind: 'lamp',
    tone: 'coral',
    mark: 'cove',
    role: ['Industrial design', 'Interaction design', 'CMF'],
    materials: ['Glazed stoneware base', 'Opal PMMA diffuser', 'Brass pivot'],
    duration: '9 months',
    summary: 'A cordless lamp where the whole shade is the control: rotate it to dim, tilt it to aim the light.',
    challenge: 'Lumea’s lamps were sold on looks but returned for fiddly touch controls. The new lamp had to work in the dark, by feel alone.',
    approach: 'We removed every button. A magnetic encoder under the shade reads its rotation, and a weighted stoneware base makes the tilt feel deliberate. We tuned detents until dimming felt like a dial on an old radio.',
    outcome: 'Returns for control issues fell to almost none, and Cove is now Lumea’s entry point for a new cordless range.',
    stats: [
      { value: '0', label: 'Buttons' },
      { value: '24 h', label: 'Battery at 30% light' },
      { value: '92', label: 'Colour rendering index' },
    ],
    process: [
      { title: 'In the dark', body: 'Every prototype was tested with the room lights off.' },
      { title: 'Detents', body: 'Twelve encoder profiles until a turn felt like an analogue dial.' },
      { title: 'Stoneware', body: 'A glazed base gives weight and warmth and hides the battery.' },
    ],
    views: [
      { kind: 'lamp', tone: 'coral', angle: 0, caption: 'Cove in fired coral', photo: 'cove-coral' },
      { kind: 'lamp', tone: 'ivory', angle: -6, caption: 'Bone ivory glaze', photo: 'cove-ivory' },
      { kind: 'lamp', tone: 'sage', angle: 4, caption: 'Lichen sage glaze', photo: 'cove-sage' },
    ],
    award: 'Material Futures Prize 2025, shortlist',
    featured: true,
  },
  {
    slug: 'tern',
    title: 'Tern',
    tagline: 'A thermostat you set like a kitchen dial, not a phone.',
    client: 'Oro Climate',
    year: 2024,
    category: 'Smart home',
    kind: 'dial',
    tone: 'graphite',
    mark: 'tern',
    role: ['Industrial design', 'UI and display', 'Prototyping'],
    materials: ['Knurled anodised aluminium', 'Glass lens', 'Recycled PC back plate'],
    duration: '16 months',
    summary: 'A wall thermostat with a knurled ring, a single round display and an app that is optional, not required.',
    challenge: 'Oro’s customers were mostly over sixty, and its old touchscreen thermostat drew constant support calls. The new one had to be obvious from across the room.',
    approach: 'We designed around one action: turn right for warmer. The display shows one number at a time, and the ring has a firm click every half degree. The app adds schedules but never takes the dial away.',
    outcome: 'Support calls per installed unit fell by 63% in the first winter.',
    stats: [
      { value: '63%', label: 'Fewer support calls' },
      { value: '0.5°', label: 'Per click of the ring' },
      { value: '1', label: 'Number on screen' },
    ],
    process: [
      { title: 'Home visits', body: 'Twenty-four homes, to see where thermostats really hang.' },
      { title: 'Knurl samples', body: 'Seven knurl pitches, judged by touch with gloves on.' },
      { title: 'One number', body: 'The display was cut from six readings to one.' },
    ],
    views: [
      { kind: 'dial', tone: 'graphite', angle: -10, caption: 'Tern in graphite', photo: 'tern-graphite' },
      { kind: 'dial', tone: 'ivory', angle: 6, caption: 'Bone ivory ring', photo: 'tern-ivory' },
      { kind: 'dial', tone: 'teal', angle: -2, caption: 'Glacier teal ring', photo: 'tern-teal' },
    ],
    featured: true,
  },
  {
    slug: 'drift',
    title: 'Drift',
    tagline: 'A bedside speaker and sunrise alarm with no screen at all.',
    client: 'Kessel Audio',
    year: 2024,
    category: 'Audio',
    kind: 'speaker',
    tone: 'sage',
    mark: 'drift',
    role: ['Industrial design', 'Light design'],
    materials: ['Wool-blend felt', 'Bio-based PA', 'Diffused LED ring'],
    duration: '10 months',
    summary: 'A felt-wrapped speaker that wakes you with light first and sound second, and shows the time only when you tap it.',
    challenge: 'Kessel wanted a bedside product without a glowing clock that keeps people awake.',
    approach: 'The time appears through the felt for five seconds after a tap. A slow light ramp starts thirty minutes before the alarm.',
    outcome: 'Drift won Kessel its first sleep-category retail listing.',
    stats: [
      { value: '30 min', label: 'Sunrise ramp' },
      { value: '5 s', label: 'Time on tap' },
      { value: '0', label: 'Screens' },
    ],
    process: [
      { title: 'Sleep diaries', body: 'Two weeks of diaries from twelve light sleepers.' },
      { title: 'Light through felt', body: 'Thirty felt weights tested for glow and legibility.' },
      { title: 'Tap target', body: 'The whole top is the button, found by feel in the dark.' },
    ],
    views: [
      { kind: 'speaker', tone: 'sage', angle: 4, caption: 'Drift in lichen sage', photo: 'drift-sage' },
      { kind: 'speaker', tone: 'ivory', angle: -6, caption: 'Bone ivory felt', photo: 'drift-ivory' },
    ],
  },
  {
    slug: 'nook',
    title: 'Nook',
    tagline: 'A low pendant for dining tables, spun from one sheet.',
    client: 'Lumea Lighting',
    year: 2023,
    category: 'Lighting',
    kind: 'lamp',
    tone: 'ivory',
    mark: 'nook',
    role: ['Industrial design', 'Design for manufacture'],
    materials: ['Spun aluminium', 'Powder coat', 'Textile cable'],
    duration: '7 months',
    summary: 'A pendant spun from a single aluminium disc, with a deep shade that keeps glare out of diners’ eyes.',
    challenge: 'Lumea needed an affordable pendant that could be made locally in small batches.',
    approach: 'We designed for a metal spinner twenty minutes from the studio, so every curve suits one tool and one pass.',
    outcome: 'Nook is made within 50 km of the studio and ships in a flat, recyclable box.',
    stats: [
      { value: '1', label: 'Sheet of aluminium' },
      { value: '50 km', label: 'From maker to studio' },
      { value: '8', label: 'Powder-coat colours' },
    ],
    process: [
      { title: 'Spinning', body: 'Profiles drawn with the spinner at his lathe.' },
      { title: 'Glare', body: 'Shade depth set so the bulb hides from a seated eye line.' },
      { title: 'Flat pack', body: 'The canopy nests inside the shade to halve the box.' },
    ],
    views: [
      { kind: 'lamp', tone: 'ivory', angle: 0, caption: 'Nook in bone ivory', photo: 'nook-ivory' },
      { kind: 'lamp', tone: 'graphite', angle: 3, caption: 'Graphite powder coat', photo: 'nook-graphite' },
    ],
  },
  {
    slug: 'ridge',
    title: 'Ridge',
    tagline: 'A home hub that lives on a shelf, not in a cupboard.',
    client: 'Oro Climate',
    year: 2023,
    category: 'Smart home',
    kind: 'puck',
    tone: 'graphite',
    mark: 'ridge',
    role: ['Industrial design', 'CMF'],
    materials: ['Recycled aluminium', 'Fabric top', 'Cork base'],
    duration: '8 months',
    summary: 'A wireless hub with a fabric top, a cork base and one status light, made to sit beside books rather than behind them.',
    challenge: 'Hubs get hidden, which hurts their wireless range. Oro wanted one people would happily leave on display.',
    approach: 'We borrowed materials from furniture rather than electronics, and moved the antennas to the rim for a clear signal on a shelf.',
    outcome: 'Average signal strength in customer homes rose by 9 dB against the hidden-cupboard baseline.',
    stats: [
      { value: '9 dB', label: 'Better average signal' },
      { value: '1', label: 'Status light' },
      { value: '100%', label: 'Recycled aluminium' },
    ],
    process: [
      { title: 'Shelf audit', body: 'Photos of 80 real shelves to size the footprint.' },
      { title: 'Antennas', body: 'Moved to the rim for clear signal on a shelf.' },
      { title: 'Cork', body: 'A cork base that stops slide and dampens hum.' },
    ],
    views: [
      { kind: 'puck', tone: 'graphite', angle: 6, caption: 'Ridge in graphite', photo: 'ridge-graphite' },
      { kind: 'puck', tone: 'ivory', angle: -8, caption: 'Bone ivory top', photo: 'ridge-ivory' },
    ],
  },
]

export const FEATURED = PROJECTS.filter((p) => p.featured)

// ---------------------------------------------------------------------------
// Services and process

export const SERVICES = [
  {
    title: 'Product strategy',
    body: 'Workshops, research and a clear brief before a single sketch. We map who the product is for and what it must never be.',
    items: ['Research and home visits', 'Brief writing', 'Range planning'],
  },
  {
    title: 'Industrial design',
    body: 'Form, proportion and interaction, worked by hand in foam and clay and refined in CAD.',
    items: ['Concept sketching', 'Form development', 'Surface CAD'],
  },
  {
    title: 'Colour, material and finish',
    body: 'Palettes, textures and finishes that suit the brand and survive the factory.',
    items: ['CMF strategy', 'Supplier sampling', 'Colour standards'],
  },
  {
    title: 'Design for manufacture',
    body: 'We stay through tooling, so the product you approved is the product that ships.',
    items: ['Part-count reduction', 'Tooling reviews', 'Factory visits'],
  },
]

export const PROCESS = [
  { title: 'Listen', weeks: '1 to 2 weeks', body: 'Interviews, visits and a written brief we agree on together.' },
  { title: 'Sketch', weeks: '2 to 4 weeks', body: 'Broad concepts on paper and in foam, narrowed to three directions.' },
  { title: 'Form', weeks: '4 to 8 weeks', body: 'Looks-like models, CMF boards and user tests on one chosen direction.' },
  { title: 'Refine', weeks: '6 to 12 weeks', body: 'Surface CAD, engineering reviews and works-like prototypes.' },
  { title: 'Make', weeks: 'Until launch', body: 'Tooling sign-off, first-off samples and colour approval at the factory.' },
]

export const ENGAGEMENTS = [
  { title: 'Sprint', price: 'From €18k', length: '3 to 4 weeks', body: 'A focused concept study: three directions, one recommendation, foam models.' },
  { title: 'Product', price: 'From €60k', length: '4 to 9 months', body: 'Brief to tooling sign-off for one product, with prototypes and CMF.' },
  { title: 'Partner', price: 'Retainer', length: '12 months or more', body: 'A part-time design team for a range or a whole brand, booked monthly.' },
]

// ---------------------------------------------------------------------------
// About

export const ABOUT = {
  headline: 'Objects that feel obvious the first time you touch them.',
  bio: [
    'Ardo Industrial is the studio of Jona Ardo, an industrial designer who spent nine years designing audio and kitchen products for large manufacturers before opening the studio in a former coffee warehouse in Rotterdam in 2019.',
    'We are a team of five: designers, a CMF specialist and a model maker. We take on four or five products a year, so each one gets a senior designer from the first sketch to the first production sample.',
    'We care about part count, repairability and what happens to a product after it is put away. Most of our clients come back for a second product.',
  ],
  stats: [
    { value: '38', label: 'Products shipped' },
    { value: '7', label: 'Years as a studio' },
    { value: '12', label: 'Design awards' },
    { value: '80%', label: 'Clients who return' },
  ],
  clients: ['Halden Devices', 'Kessel Audio', 'Lumea Lighting', 'Oro Climate', 'Fieldwork Coffee', 'Tamsin Labs', 'Nordvik Home', 'Veld Bicycles'],
  recognition: [
    { year: 2026, title: 'Northern Form Award', detail: 'Pebble, product category' },
    { year: 2025, title: 'Material Futures Prize', detail: 'Cove, shortlist' },
    { year: 2024, title: 'Dutch Object Annual', detail: 'Tern, selected' },
    { year: 2023, title: 'Northern Form Award', detail: 'Nook, honourable mention' },
  ],
  timeline: [
    { years: '2019 to now', title: 'Founder, Ardo Industrial', place: 'Rotterdam' },
    { years: '2014 to 2019', title: 'Senior industrial designer, audio', place: 'Copenhagen' },
    { years: '2010 to 2014', title: 'Designer, small kitchen appliances', place: 'Eindhoven' },
    { years: '2006 to 2010', title: 'BA Industrial Design', place: 'Delft' },
  ],
}

// ---------------------------------------------------------------------------
// Journal

export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string
  readMinutes: number
  topic: 'Process' | 'Materials' | 'Studio'
  cover: { photo: PhotoKey } | { kind: RenderKind; tone: ToneKey; angle: number }
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'why-we-still-sculpt-in-clay',
    title: 'Why we still sculpt in clay',
    excerpt: 'CAD is precise, but your hand knows a good shoulder before the screen does.',
    date: '2026-10-14',
    readMinutes: 5,
    topic: 'Process',
    cover: { photo: 'journal-clay' },
    body: [
      'Every project at the studio starts away from the screen. We sketch, then we cut foam, then we push clay around until a form feels right in the hand.',
      'CAD is wonderful for precision, but it is slow to tell you that an edge is too sharp to hold or that a curve looks heavy from across a room. Clay tells you in minutes.',
      'For Pebble we made twenty-two hand forms before opening CAD. The final shoulder came from a model that had been dropped and squashed on one side.',
      'We scan the best models and rebuild them as clean surfaces. The clay is never the final answer, but it is almost always the first good one.',
    ],
  },
  {
    slug: 'designing-for-the-dark',
    title: 'Designing for the dark',
    excerpt: 'What we learned testing a lamp with the lights off.',
    date: '2026-08-02',
    readMinutes: 4,
    topic: 'Process',
    cover: { photo: 'journal-dark' },
    body: [
      'Cove had one rule: you must be able to use it with your eyes closed. So we tested every prototype in a dark room.',
      'Touch controls failed straight away. People could not find them, and when they did, a stray brush changed the brightness.',
      'A rotating shade worked because the hand already knows where it is. The detents gave feedback without light.',
    ],
  },
  {
    slug: 'a-palette-from-the-harbour',
    title: 'A palette from the harbour',
    excerpt: 'How the Maas, rust and wet concrete became our colour library.',
    date: '2026-05-20',
    readMinutes: 6,
    topic: 'Materials',
    cover: { photo: 'journal-harbour' },
    body: [
      'Our studio looks out over the harbour. For two years we photographed it at the same hour each week and pulled colours from the images.',
      'Glacier teal is the river on a grey morning. Graphite is wet concrete. Fired coral is the rust on the old cranes.',
      'Clients rarely use the palette as it is, but it gives every CMF conversation a starting point that is ours.',
    ],
  },
  {
    slug: 'five-people-four-products-a-year',
    title: 'Five people, four products a year',
    excerpt: 'Why we keep the studio small on purpose.',
    date: '2026-02-11',
    readMinutes: 3,
    topic: 'Studio',
    cover: { photo: 'journal-studio' },
    body: [
      'We are asked often why we do not grow. The answer is that small means the person who sketched your product also stands at the factory for the first samples.',
      'Four or five products a year is enough to stay sharp and few enough to give each one our full attention.',
    ],
  },
]

export const POST_TOPICS = ['Process', 'Materials', 'Studio'] as const

// ---------------------------------------------------------------------------
// Contact form choices (shared with the Worker's validation)

export const PROJECT_TYPES = ['New product', 'Redesign', 'CMF study', 'Prototyping', 'Something else'] as const
export const BUDGETS = ['Under €25k', '€25k to €75k', '€75k to €150k', 'Over €150k'] as const
export const TIMELINES = ['As soon as possible', 'Within 3 months', 'Within 6 months', 'Just exploring'] as const

export const CLIENTS_LINE = `Trusted by ${ABOUT.clients.slice(0, -1).join(', ')} and ${ABOUT.clients[ABOUT.clients.length - 1]}.`
