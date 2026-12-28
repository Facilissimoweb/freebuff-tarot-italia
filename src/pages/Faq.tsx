import { PageHeader } from '../components/Bits'
import { Reveal } from '../components/Reveal'
import { CONSULTI } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type FaqItem = { category?: string; q: string; a: string }

const HOMEPAGE_FAQS: FaqItem[] = [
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
]

const READING_FAQS: FaqItem[] = CONSULTI.faq.map((f) => ({
  category: f.category,
  q: f.question,
  a: f.answer,
}))

const FAQS: FaqItem[] = [...HOMEPAGE_FAQS, ...READING_FAQS]

const FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export function Faq() {
  useDocumentTitle('FAQ', 'Domande frequenti su metodo, deontologia e svolgimento dei consulti di Tarot Italia.', FAQ_JSONLD)

  return (
    <>
      <PageHeader eyebrow="Domande frequenti" title="faq" intro="Chiarimenti sul metodo olistico, i confini deontologici e lo svolgimento dei consulti." />
      <article className="container-page max-w-3xl space-y-10 pb-24">
        {FAQS.map((f) => (
          <section key={f.q}>
            <Reveal>
              {f.category && <p className="text-xs text-muted">{f.category}</p>}
              <h2 className="mt-1 text-xl font-semibold tracking-[-0.02em]">{f.q}</h2>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </Reveal>
          </section>
        ))}
      </article>
    </>
  )
}