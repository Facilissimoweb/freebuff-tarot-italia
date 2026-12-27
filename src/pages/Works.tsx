import { Heart, LayoutGrid, Rows3 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useSearchParams } from 'react-router'

import { EmptyState, PageHeader } from '../components/Bits'
import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { ProjectCard, ProjectRow } from '../components/ProjectCard'
import { Segmented } from '../components/Segmented'
import { CATEGORIES, PROJECTS, type Category } from '../data'
import { KEYS, useAppreciated, useStored } from '../lib/storage'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Works() {
  useDocumentTitle('Letture')
  const [params, setParams] = useSearchParams()
  const [view, setView] = useStored<'grid' | 'list'>(KEYS.worksView, 'grid')
  const { list: appreciated } = useAppreciated()
  const rawCategory = params.get('category')
  const category = (CATEGORIES as readonly string[]).includes(rawCategory ?? '') ? (rawCategory as Category) : null
  const onlyLiked = params.get('appreciated') === '1'

  const update = (next: { category?: Category | null; appreciated?: boolean }) => {
    const p = new URLSearchParams(params)
    if ('category' in next) next.category ? p.set('category', next.category) : p.delete('category')
    if ('appreciated' in next) next.appreciated ? p.set('appreciated', '1') : p.delete('appreciated')
    setParams(p, { replace: true })
  }

  const shown = PROJECTS.filter((p) => (!category || p.category === category) && (!onlyLiked || appreciated.includes(p.slug)))

  return (
    <>
      <PageHeader
        eyebrow={`${PROJECTS.length} letture, online e dal vivo`}
        title="letture"
        intro="Le letture che offro: amore, lavoro, crescita personale e il consulto annuale. Ogni incontro si può fare online o dal vivo, su appuntamento."
      />
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-line py-3">
          <div role="group" aria-label="Filtra per argomento" className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
            <Chip selected={!category} count={PROJECTS.length} onClick={() => update({ category: null })}>
              Tutte
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c} selected={category === c} count={PROJECTS.filter((p) => p.category === c).length} onClick={() => update({ category: c })}>
                {c}
              </Chip>
            ))}
            <Chip selected={onlyLiked} count={appreciated.length} onClick={() => update({ appreciated: !onlyLiked })}>
              <Heart className="size-3.5" aria-hidden />
              Salvate
            </Chip>
          </div>
          <Segmented
            label="Vista"
            value={view}
            onChange={setView}
            options={[
              { value: 'grid', label: <span className="sr-only">Griglia</span>, icon: <LayoutGrid className="size-4" aria-hidden /> },
              { value: 'list', label: <span className="sr-only">Elenco</span>, icon: <Rows3 className="size-4" aria-hidden /> },
            ]}
          />
        </div>

        <p className="sr-only" role="status">
          {shown.length} {shown.length === 1 ? 'lettura mostrata' : 'letture mostrate'}
        </p>

        {shown.length === 0 ? (
          <EmptyState
            icon={<Heart className="size-5" aria-hidden />}
            title={onlyLiked ? 'Nessuna lettura salvata' : 'Nessuna lettura qui'}
            body={onlyLiked ? 'Tocca il cuore su una lettura per ritrovarla qui. Le tue scelte restano in questo browser.' : 'Prova un altro argomento.'}
            action={
              <Button variant="outline" onClick={() => update({ category: null, appreciated: false })}>
                Mostra tutte le letture
              </Button>
            }
          />
        ) : view === 'grid' ? (
          <motion.div layout className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                  <ProjectCard project={p} index={PROJECTS.indexOf(p)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <ul>
            {shown.map((p) => (
              <ProjectRow key={p.slug} project={p} index={PROJECTS.indexOf(p)} />
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
