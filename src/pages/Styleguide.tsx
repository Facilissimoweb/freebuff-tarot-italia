import { ArrowRight, Heart, Mail, Search } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { AppreciateButton } from '../components/Appreciate'
import { EmptyState, PageHeader, SectionLabel, Skeleton, SpecList, Stat, Tag, type TagTone } from '../components/Bits'
import { ArrowLink, Button, ButtonLink, IconButton, type ButtonSize, type ButtonVariant, type Force } from '../components/Button'
import { Chip } from '../components/Chip'
import { Dots } from '../components/Dots'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Monogram } from '../components/Logo'
import { Lightbox } from '../components/Overlay'
import { ProductRender } from '../components/ProductRender'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { TONES, type RenderKind, type ToneKey } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Rispecchia @theme in src/styles.css.
const COLORS = [
  { name: 'Carta', token: '--color-paper', hex: '#f5f5f3', use: 'Sfondo della pagina' },
  { name: 'Superficie', token: '--color-surface', hex: '#ffffff', use: 'Schede, campi' },
  { name: 'Foschia', token: '--color-mist', hex: '#ebebe8', use: 'Fondi immagine, etichette neutre' },
  { name: 'Linea', token: '--color-line', hex: '#e1e1dd', use: 'Fili sottili' },
  { name: 'Linea forte', token: '--color-line-strong', hex: '#c6c6c0', use: 'Bordi dei controlli' },
  { name: 'Inchiostro', token: '--color-ink', hex: '#17181b', use: 'Testo, il nome, bottoni pieni' },
  { name: 'Inchiostro 2', token: '--color-ink-2', hex: '#2c2d31', use: 'Passa sul bottone pieno' },
  { name: 'Tenue', token: '--color-muted', hex: '#5d5e63', use: 'Testo secondario (AA su carta)' },
  { name: 'Sbiadito', token: '--color-faint', hex: '#9a9a9f', use: 'Segnaposto, puntini a riposo' },
  { name: 'Verde acqua', token: '--color-teal', hex: '#8db3bc', use: 'Colore di marca, disegni' },
  { name: 'Verde acqua scuro', token: '--color-teal-deep', hex: '#3a6570', use: 'Anello di focus, testo d’accento' },
  { name: 'Verde acqua chiaro', token: '--color-teal-soft', hex: '#e3edef', use: 'Etichetta d’accento, selezione' },
  { name: 'Successo', token: '--color-success', hex: '#2d6a4f', use: 'Conferme' },
  { name: 'Pericolo', token: '--color-danger', hex: '#b0392c', use: 'Errori' },
  { name: 'Velo', token: '--color-scrim', hex: '#0e0f11', use: 'Dietro il menu a cassetto' },
]

const TYPE = [
  { name: 'Hero', cls: 'font-display text-hero', spec: 'Inter Tight 600, clamp(68px, 9.6vw, 172px), 0.8, -0.065em', sample: 'tarot' },
  { name: 'Display', cls: 'font-display text-display', spec: 'Inter Tight 600, clamp(48px, 4.6vw, 96px), 0.92', sample: 'le mie letture' },
  { name: 'Titolo', cls: 'text-3xl font-semibold tracking-[-0.04em]', spec: '30px 600, -0.04em', sample: 'Lettura generale' },
  { name: 'Guida', cls: 'text-2xl leading-snug tracking-[-0.015em]', spec: '24px 400, 1.375', sample: 'Una fotografia del momento che stai vivendo.' },
  { name: 'Testo', cls: 'text-base', spec: '16px 400, 1.55', sample: 'Le carte aiutano a vedere con chiarezza quello che già senti.' },
  { name: 'Introduzione', cls: 'text-[15px] leading-[1.3] font-medium tracking-[-0.01em]', spec: '15px 500, 1.3', sample: 'Letture di tarocchi online e dal vivo con Maria Teresa Rogani.' },
  { name: 'Piccolo', cls: 'text-sm text-muted', spec: '14px 400 tenue', sample: 'Lettura generale, crescita personale' },
  { name: 'Menu', cls: 'text-[13px] text-muted', spec: '13px 400 tenue', sample: 'Home  Letture  Chi sono  Contatti' },
]

const SECTIONS = [
  { id: 'colour', label: 'Colori' },
  { id: 'type', label: 'Tipografia' },
  { id: 'space', label: 'Spazio' },
  { id: 'motion', label: 'Movimento' },
  { id: 'buttons', label: 'Bottoni' },
  { id: 'forms', label: 'Moduli' },
  { id: 'controls', label: 'Controlli' },
  { id: 'content', label: 'Contenuti' },
  { id: 'renders', label: 'Disegni' },
  { id: 'overlays', label: 'Sovrapposizioni' },
]

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
const RADII = [
  { name: 'xs', v: '4px' },
  { name: 'sm', v: '8px' },
  { name: 'md', v: '12px' },
  { name: 'lg', v: '20px' },
  { name: 'xl', v: '28px' },
  { name: 'full', v: '9999px' },
]
const SHADOWS = [
  { name: 'card', v: 'var(--shadow-card)' },
  { name: 'float', v: 'var(--shadow-float)' },
  { name: 'focus', v: 'var(--shadow-focus)' },
]
const MOTION = [
  { name: 'fast', token: '--duration-fast', v: '160ms', use: 'Passa, pressione' },
  { name: 'base', token: '--duration-base', v: '280ms', use: 'Sottolineature, puntini' },
  { name: 'slow', token: '--duration-slow', v: '700ms', use: 'Rivelazioni, zoom' },
  { name: 'slide', token: '--duration-slide', v: '1100ms', use: 'Cambio schermata' },
  { name: 'float', token: '--duration-float', v: '7s', use: 'Fluttuare a riposo' },
]
const STATES: (Force | undefined | 'disabled')[] = [undefined, 'hover', 'focus', 'pressed', 'disabled']
const stateName = (s: Force | undefined | 'disabled') => s ?? 'default'

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-24 border-t border-line py-14">
      <h2 id={`${id}-t`} className="font-display mb-8 text-4xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-3 py-3 md:grid-cols-[9rem_minmax(0,1fr)]">
      <p className="text-xs text-muted">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export function Styleguide() {
  useDocumentTitle('Guida di stile', 'Guida di stile del sito Tarot Italia.')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [seg, setSeg] = useState<'grid' | 'list'>('grid')
  const [dot, setDot] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const LIGHTBOX_VIEWS = [
    { kind: 'puck' as RenderKind, tone: 'teal' as ToneKey, angle: -14, caption: 'Disegno con profondità di campo' },
    { kind: 'speaker' as RenderKind, tone: 'sand' as ToneKey, angle: -8, caption: 'Lettura sentimentale' },
    { kind: 'lamp' as RenderKind, tone: 'coral' as ToneKey, angle: 0, caption: 'Lettura lavoro e carriera' },
  ]
  const variants: ButtonVariant[] = ['solid', 'outline', 'ghost']
  const sizes: ButtonSize[] = ['sm', 'md', 'lg']

  return (
    <>
      <PageHeader eyebrow="Sistema di design" title="guida di stile" intro="Colori e componenti, disegnati dallo stesso codice che usa il sito. Gli stati di passaggio, focus e pressione sono fissi per confrontarli." />
      <div className="container-page">
        <nav aria-label="Sezioni della guida" className="mb-4 flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-[13px] font-medium hover:border-ink">
              {s.label}
            </a>
          ))}
        </nav>

        <Section id="colour" title="colori">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map((c) => {
              const onPaper = contrast(c.hex, '#f5f5f3')
              return (
                <li key={c.token} className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-surface">
                  <div className="h-20" style={{ background: `var(${c.token})` }} />
                  <div className="p-3 text-xs">
                    <p className="text-sm font-semibold">{c.name}</p>
                    <p className="font-mono text-muted">{c.hex}</p>
                    <p className="mt-1 text-muted">{c.use}</p>
                    <p className="mt-1 text-muted tabular-nums">{onPaper.toFixed(1)}:1 su carta</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <h3 className="mt-10 mb-4 text-lg font-semibold">Palette dei disegni</h3>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {(Object.keys(TONES) as ToneKey[]).map((k) => (
              <li key={k} className="rounded-[var(--radius-md)] border border-line bg-surface p-3 text-xs">
                <div className="flex h-10 overflow-hidden rounded-[var(--radius-sm)]">
                  {(['light', 'base', 'shade', 'deep', 'well'] as const).map((s) => (
                    <span key={s} className="flex-1" style={{ background: TONES[k][s] }} title={`${s} ${TONES[k][s]}`} />
                  ))}
                </div>
                <p className="mt-2 text-sm font-semibold">{TONES[k].name}</p>
                <p className="font-mono text-muted">{TONES[k].base}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="type" title="tipografia">
          <p className="mb-6 text-sm text-muted">Un solo carattere, Inter Tight, da Google Fonts. I titoli grandi sono in minuscolo con spaziatura molto stretta.</p>
          <div className="divide-y divide-line">
            {TYPE.map((t) => (
              <div key={t.name} className="grid gap-2 py-5 md:grid-cols-[12rem_minmax(0,1fr)] md:items-baseline">
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.spec}</p>
                </div>
                <p className={cx(t.cls, 'min-w-0 truncate')}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="space" title="spazio, angoli, ombre">
          <h3 className="mb-4 text-lg font-semibold">Spaziatura (px)</h3>
          <ul className="flex flex-wrap items-end gap-4">
            {SPACING.map((s) => (
              <li key={s} className="flex flex-col items-center gap-2 text-xs text-muted">
                <span className="block bg-teal" style={{ width: s, height: s }} />
                {s}
              </li>
            ))}
          </ul>
          <h3 className="mt-10 mb-4 text-lg font-semibold">Angoli</h3>
          <ul className="flex flex-wrap gap-4">
            {RADII.map((r) => (
              <li key={r.name} className="flex flex-col items-center gap-2 text-xs text-muted">
                <span className={cx('block size-20 border border-line-strong bg-surface', r.name === 'full' && 'round')} style={{ borderRadius: r.v }} />
                {r.name} {r.v}
              </li>
            ))}
          </ul>
          <h3 className="mt-10 mb-4 text-lg font-semibold">Ombre</h3>
          <ul className="flex flex-wrap gap-6">
            {SHADOWS.map((s) => (
              <li key={s.name} className="flex flex-col items-center gap-3 text-xs text-muted">
                <span className="block h-20 w-32 rounded-[var(--radius-md)] bg-surface" style={{ boxShadow: s.v }} />
                {s.name}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="motion" title="movimento">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <ul className="divide-y divide-line border-y border-line text-sm">
              {MOTION.map((m) => (
                <li key={m.token} className="grid grid-cols-1 gap-3 py-2.5 md:grid-cols-[5rem_5rem_minmax(0,1fr)]">
                  <span className="font-medium">{m.name}</span>
                  <span className="font-mono text-muted">{m.v}</span>
                  <span className="text-muted">{m.use}</span>
                </li>
              ))}
              <li className="py-2.5 text-muted">Curva: out-soft cubic-bezier(0.22, 1, 0.36, 1). Con il movimento ridotto attivo, oscillazioni e rivelazioni si spengono.</li>
            </ul>
            <div>
              <div className="flex h-48 items-center justify-center gap-6 overflow-hidden rounded-[var(--radius-lg)] bg-mist" key={replay}>
                <motion.p className="font-display text-[clamp(2.5rem,5vw,3.75rem)]" initial={{ opacity: 0, y: '40%' }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
                  tarot
                </motion.p>
                <motion.div className="h-28 w-40" initial={{ opacity: 0, x: '20%', rotate: 4 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
                  <div className="h-full w-full animate-float">
                    <ProductRender kind="puck" tone="teal" angle={-14} />
                  </div>
                </motion.div>
              </div>
              <Button variant="outline" size="sm" className="mt-4" onClick={() => setReplay((r) => r + 1)}>
                Riproduci il movimento
              </Button>
            </div>
          </div>
        </Section>

        <Section id="buttons" title="bottoni e link">
          {variants.map((v) => (
            <Row key={v} label={v}>
              {STATES.map((s) => (
                <Button key={stateName(s)} variant={v} force={s === 'disabled' ? undefined : s} disabled={s === 'disabled'}>
                  {stateName(s)}
                </Button>
              ))}
              <Button variant={v} loading>
                Attesa
              </Button>
            </Row>
          ))}
          <Row label="chiaro, su inchiostro">
            <div className="flex gap-3 rounded-[var(--radius-md)] bg-ink p-3">
              <Button variant="light">Base</Button>
              <Button variant="light" force="hover">
                Passa
              </Button>
            </div>
          </Row>
          <Row label="misure">
            {sizes.map((s) => (
              <Button key={s} size={s} iconRight={<ArrowRight className="size-4" aria-hidden />}>
                Misura {s}
              </Button>
            ))}
            <ButtonLink to="/contatti" variant="outline">
              Bottone come link
            </ButtonLink>
          </Row>
          <Row label="bottone icona">
            {(['outline', 'ghost', 'solid'] as const).map((t) =>
              STATES.slice(0, 4).map((s) => (
                <IconButton key={t + stateName(s)} tone={t} force={s as Force | undefined} aria-label={`${t} ${stateName(s)}`}>
                  <Mail className="size-4" aria-hidden />
                </IconButton>
              )),
            )}
            <IconButton aria-label="Disabilitato" disabled>
              <Mail className="size-4" aria-hidden />
            </IconButton>
          </Row>
          <Row label="link con freccia">
            <ArrowLink to="/letture">Base</ArrowLink>
            <ArrowLink to="/letture" force="hover">
              Passa
            </ArrowLink>
            <ArrowLink to="/letture" force="focus">
              Focus
            </ArrowLink>
          </Row>
          <Row label="salva">
            <AppreciateButton slug="styleguide-demo" title="Demo" />
            <AppreciateButton slug="styleguide-demo-2" title="Demo" force="hover" />
            <AppreciateButton slug="styleguide-demo" title="Demo" variant="icon" />
          </Row>
        </Section>

        <Section id="forms" title="moduli">
          <div className="grid gap-6 md:grid-cols-3">
            <Field label="Base">
              <Input placeholder="nome@esempio.it" />
            </Field>
            <Field label="Passa">
              <Input force="hover" placeholder="nome@esempio.it" />
            </Field>
            <Field label="Focus">
              <Input force="focus" defaultValue="maria@" />
            </Field>
            <Field label="Con suggerimento" hint="Ti rispondo entro due giorni lavorativi.">
              <Input defaultValue="Maria Teresa Rogani" />
            </Field>
            <Field label="Errore" error="Inserisci un indirizzo email valido.">
              <Input defaultValue="maria@esempio" />
            </Field>
            <Field label="Disabilitato">
              <Input disabled defaultValue="Non modificabile" />
            </Field>
            <Field label="Menu a tendina" optional>
              <Select defaultValue="">
                <option value="">Scegli una voce</option>
                <option>Consulto Essenziale</option>
              </Select>
            </Field>
            <Field label="Area di testo" className="md:col-span-2">
              <Textarea placeholder="Racconta in poche righe cosa ti porta qui." />
            </Field>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <FormMessage tone="error">Non riusciamo a raggiungere il server. Controlla la connessione e riprova.</FormMessage>
            <FormMessage tone="success">Grazie, Maria. Il riferimento della tua richiesta è TI-7Q2KXD.</FormMessage>
          </div>
        </Section>

        <Section id="controls" title="controlli">
          <Row label="pastiglia">
            <Chip>Base</Chip>
            <Chip force="hover">Passa</Chip>
            <Chip data-force="focus">Focus</Chip>
            <Chip force="pressed">Premuta</Chip>
            <Chip selected count={4}>
              Scelta
            </Chip>
            <Chip disabled>Disabilitata</Chip>
          </Row>
          <Row label="segmentato">
            <Segmented label="Vista demo" value={seg} onChange={setSeg} options={[{ value: 'grid', label: 'Griglia' }, { value: 'list', label: 'Elenco' }]} />
          </Row>
          <Row label="puntini">
            <Dots count={4} index={dot} onSelect={setDot} />
            <Dots count={4} index={1} onSelect={() => {}} force="hover" />
          </Row>
          <Row label="etichetta">
            {(['neutral', 'teal', 'ink', 'success'] as TagTone[]).map((t) => (
              <Tag key={t} tone={t}>
                {t === 'neutral' ? 'Neutra' : t === 'teal' ? 'Accento' : t === 'ink' ? 'Inchiostro' : 'Successo'}
              </Tag>
            ))}
          </Row>
          <Row label="avviso">
            <Button variant="outline" size="sm" onClick={() => toast('Aggiunta alle letture salvate')}>
              Mostra un avviso
            </Button>
          </Row>
          <Row label="monogramma">
            <Monogram className="text-[40px]" />
          </Row>
        </Section>

        <Section id="content" title="contenuti">
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Stat value="2.000+" label="Letture svolte" />
            <SpecList
              items={[
                { label: 'Modalità', value: 'Online e dal vivo' },
                { label: 'Durata', value: '60 min' },
              ]}
            />
            <div className="space-y-3">
              <SectionLabel index="01">Etichetta di sezione</SectionLabel>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-24" />
              <p className="text-xs text-muted">Segnaposto di caricamento</p>
            </div>
          </div>
          <div className="mt-10">
            <EmptyState icon={<Heart className="size-5" aria-hidden />} title="Nessuna lettura salvata" body="Tocca il cuore su una lettura per ritrovarla qui." action={<Button variant="outline">Mostra tutte le letture</Button>} />
          </div>
          <div className="mt-6">
            <EmptyState icon={<Search className="size-5" aria-hidden />} title="Nessuna nota trovata" body="Nel diario non c’è nulla che corrisponda alla ricerca." />
          </div>
        </Section>

        <Section id="renders" title="disegni">
          <p className="mb-6 text-sm text-muted">Disegni segnaposto in SVG. Ogni forma in ogni palette; assegna una foto a una lettura per sostituirli.</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {(['puck', 'speaker', 'lamp', 'dial'] as RenderKind[]).map((k, i) => (
              <div key={k} className="aspect-[5/4] rounded-[var(--radius-lg)] p-4" style={{ background: TONES[(Object.keys(TONES) as ToneKey[])[i]].well }}>
                <ProductRender kind={k} tone={(Object.keys(TONES) as ToneKey[])[i]} mark={k} label={`disegno ${k}`} />
              </div>
            ))}
          </div>
          <div className="mt-4 aspect-[16/7] rounded-[var(--radius-lg)] bg-paper">
            <ProductRender kind="puck" tone="teal" angle={-14} mark="tarot" focus label="Disegno con profondità di campo" />
          </div>
        </Section>

        <Section id="overlays" title="sovrapposizioni">
          <Row label="visore">
            <Button variant="outline" onClick={() => setLightbox(0)}>
              Apri il visore
            </Button>
          </Row>
          <p className="text-sm text-muted">Il menu a cassetto si apre dal bottone menu sotto i 768px. Entrambi trattengono il focus, si chiudono con Esc e restituiscono il focus.</p>
        </Section>
      </div>
      <Lightbox open={lightbox != null} index={lightbox ?? 0} count={LIGHTBOX_VIEWS.length} onIndex={setLightbox} onClose={() => setLightbox(null)} caption={LIGHTBOX_VIEWS[lightbox ?? 0].caption}>
        {lightbox != null && <ProductRender kind={LIGHTBOX_VIEWS[lightbox].kind} tone={LIGHTBOX_VIEWS[lightbox].tone} angle={LIGHTBOX_VIEWS[lightbox].angle} label={LIGHTBOX_VIEWS[lightbox].caption} />}
      </Lightbox>
    </>
  )
}
