import { ArrowRight } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { ProductRender } from '../components/ProductRender'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound({ what = 'pagina' }: { what?: string }) {
  useDocumentTitle('Non trovata', 'Pagina non trovata su tarotitalia.com.')
  return (
    <section className="container-page flex min-h-[80svh] flex-col justify-end pt-28 pb-6">
      <div className="mx-auto h-64 w-full max-w-2xl overflow-hidden md:h-80" aria-hidden>
        <ProductRender kind="puck" tone="ivory" angle={168} />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-end">
        <h1 className="font-display text-hero">
          <span className="block">quattro</span>
          <span className="block">zero quattro</span>
        </h1>
        <div className="space-y-5 md:pb-3">
          <p className="max-w-xs text-[15px] leading-snug font-medium">Questa {what} è capovolta, oppure non è mai uscita dal mazzo.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              Torna alla home
            </ButtonLink>
            <ButtonLink to="/letture" variant="outline">
              Vedi le letture
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
