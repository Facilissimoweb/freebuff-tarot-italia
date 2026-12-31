import { useContent } from '../lib/i18n'
import { PageHeader } from './Bits'
import { Reveal } from './Reveal'

export function LegalPage({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  const { LEGAL } = useContent()
  return (
    <>
      <PageHeader eyebrow={LEGAL.eyebrow} title={title} intro={intro} />
      <article className="container-page max-w-3xl pb-24 text-[15px] leading-relaxed">
        {LEGAL.notice && (
          <p className="mb-10 rounded-[var(--radius-md)] border border-line bg-surface px-4 py-3 text-sm text-muted">
            {LEGAL.notice}
          </p>
        )}
        {children}
      </article>
    </>
  )
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <Reveal>
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
        <div className="mt-4 space-y-4 text-muted">{children}</div>
      </Reveal>
    </section>
  )
}
