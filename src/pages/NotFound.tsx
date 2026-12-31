import { ArrowRight } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { ProductRender } from '../components/ProductRender'
import { useContent } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound({ what }: { what?: string }) {
  const { NOT_FOUND } = useContent()
  const label = what ?? NOT_FOUND.whatPage
  useDocumentTitle(NOT_FOUND.metaTitle, NOT_FOUND.metaDescription)
  return (
    <section className="container-page flex min-h-[80svh] flex-col justify-end pt-28 pb-6">
      <div className="mx-auto h-64 w-full max-w-2xl md:h-80" aria-hidden>
        <ProductRender kind="puck" tone="ivory" angle={168} />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-end">
        <h1 className="font-display text-hero">
          <span className="block">{NOT_FOUND.line1}</span>
          <span className="block">{NOT_FOUND.line2}</span>
        </h1>
        <div className="space-y-5 md:pb-3">
          <p className="max-w-xs text-[15px] leading-snug font-medium">{NOT_FOUND.body(label)}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              {NOT_FOUND.home}
            </ButtonLink>
            <ButtonLink to="/letture" variant="outline">
              {NOT_FOUND.readings}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
