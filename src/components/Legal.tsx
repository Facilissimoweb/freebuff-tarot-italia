import { useContent } from '../lib/i18n'
import type { LegalBlock, LegalDoc, LegalRun } from '../shared/legal'
import { PageHeader } from './Bits'
import { Reveal } from './Reveal'

function Run({ run }: { run: LegalRun }) {
  if (typeof run === 'string') return <>{run}</>
  if ('strong' in run) return <strong className="text-ink">{run.strong}</strong>
  if ('code' in run)
    return <code className="rounded bg-mist px-1 py-0.5 font-mono text-[13px]">{run.code}</code>
  return (
    <a
      href={run.href}
      target={run.external ? '_blank' : undefined}
      rel={run.external ? 'noreferrer' : undefined}
      className="link-underline text-ink"
    >
      {run.label}
    </a>
  )
}

function Block({ block }: { block: LegalBlock }) {
  if ('p' in block) {
    return (
      <p>
        {block.p.map((run, i) => (
          <Run key={i} run={run} />
        ))}
      </p>
    )
  }
  return (
    <ul className="list-disc space-y-2 pl-5">
      {block.list.map((item, i) => (
        <li key={i}>
          {item.map((run, j) => (
            <Run key={j} run={run} />
          ))}
        </li>
      ))}
    </ul>
  )
}

export function LegalDocPage({ doc }: { doc: LegalDoc }) {
  const { LEGAL } = useContent()
  return (
    <>
      <PageHeader eyebrow={LEGAL.eyebrow} title={doc.heading} intro={doc.intro} />
      <article className="container-page max-w-3xl pb-24 text-[15px] leading-relaxed">
        {LEGAL.notice && (
          <p className="mb-10 rounded-[var(--radius-md)] border border-line bg-surface px-4 py-3 text-sm text-muted">
            {LEGAL.notice}
          </p>
        )}
        {doc.lead && (
          <div className="space-y-4 text-muted">
            {doc.lead.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        )}
        {doc.sections.map((section) => (
          <section key={section.title} className="mt-12">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">{section.title}</h2>
              <div className="mt-4 space-y-4 text-muted">
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </div>
            </Reveal>
          </section>
        ))}
      </article>
    </>
  )
}
