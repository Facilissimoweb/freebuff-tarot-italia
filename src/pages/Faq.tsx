import { PageHeader } from '../components/Bits'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const FAQS = [
  {
    q: 'How do Tarot Italia cards read the present and foresee the future?',
    a: 'In the Tarot Italia method the Arcana illuminate current dynamics and trace predictive lines of future developments. Predictive reading identifies scenarios, opportunities and upcoming junctions while always respecting your free will, so you can make lucid, conscious choices.',
  },
  {
    q: 'What is the scope of a Holistic Practitioner under Italian Law 4/2013?',
    a: 'Maria Teresa Rogani works as a Holistic Practitioner under Law 4/2013 on non-organised professions. Counselling offers empathic listening, symbolic and predictive reading and stimuli for inner awareness, without ever replacing doctors, psychotherapists, psychiatrists or legal advisers.',
  },
  {
    q: 'Which requests are excluded for professional ethics?',
    a: 'No medical diagnoses or indications, no prognoses on illness or death, and no binding legal or financial advice. Magical rituals, bindings or promises of guaranteed results are categorically excluded.',
  },
  {
    q: 'How should I prepare for a 20, 45, 60 or 90-minute reading?',
    a: 'Bring one or more clear questions about your present path or future developments — professional, creative or relational. Online readings happen exclusively as a private voice call: after booking you will receive connection details or the Via Crispi 37 address in Macerata for an in-person meeting.',
  },
  {
    q: 'Do themes shared in the meeting stay confidential?',
    a: 'Yes. Every dialogue respects maximum professional confidentiality: sessions are neither recorded nor shared with third parties, and booking data are processed solely to manage the appointment.',
  },
] as const

export function Faq() {
  useDocumentTitle('FAQ')

  return (
    <>
      <PageHeader eyebrow="Domande frequenti" title="faq" intro="Essential clarifications on the holistic method, ethical boundaries and how sessions unfold." />
      <article className="container-page max-w-3xl space-y-10 pb-24">
        {FAQS.map((f) => (
          <section key={f.q}>
            <h2 className="text-xl font-semibold tracking-[-0.02em]">{f.q}</h2>
            <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
          </section>
        ))}
      </article>
    </>
  )
}