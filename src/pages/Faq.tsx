import { useMemo } from 'react'

import { PageHeader } from '../components/Bits'
import { Reveal } from '../components/Reveal'
import { useContent } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type FaqItem = { category?: string; q: string; a: string }

export function Faq() {
  const { CONSULTI, FAQ_PAGE } = useContent()
  const items = useMemo<FaqItem[]>(
    () => [
      ...FAQ_PAGE.homepage,
      ...CONSULTI.faq.map((f) => ({ category: f.category, q: f.question, a: f.answer })),
    ],
    [CONSULTI, FAQ_PAGE],
  )
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    }),
    [items],
  )
  useDocumentTitle(FAQ_PAGE.metaTitle, FAQ_PAGE.metaDescription, jsonLd)

  return (
    <>
      <PageHeader eyebrow={FAQ_PAGE.eyebrow} title={FAQ_PAGE.title} intro={FAQ_PAGE.intro} />
      <article className="container-page max-w-3xl space-y-10 pb-24">
        {items.map((f) => (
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
