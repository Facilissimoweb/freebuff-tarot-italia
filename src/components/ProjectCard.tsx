import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { TONES, type Project } from '../data'
import { cx } from '../lib/cx'
import { pad } from '../lib/format'
import { AppreciateButton } from './Appreciate'
import type { Force } from './Button'
import { ProductRender } from './ProductRender'

/** A project tile: a render on its tinted well, title, client and year. */
export function ProjectCard({ project, index, size = 'md', force, className }: { project: Project; index?: number; size?: 'md' | 'lg'; force?: Force; className?: string }) {
  const tone = TONES[project.tone]
  return (
    <article className={cx('group relative', className)}>
      <Link to={`/letture/${project.slug}`} data-force={force === 'focus' ? 'focus' : undefined} className="block rounded-[var(--radius-lg)]">
        <div
          className={cx('relative overflow-hidden rounded-[var(--radius-lg)]', size === 'lg' ? 'aspect-[4/3]' : 'aspect-[5/4]')}
          style={{ background: tone.well }}
        >
          <div
            className={cx(
              'absolute inset-[8%] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.04] group-hover:-rotate-1',
              force === 'hover' && 'scale-[1.04] -rotate-1',
            )}
          >
            <ProductRender kind={project.kind} tone={project.tone} angle={project.views[0].angle} mark={project.mark} photo={project.views[0].photo} />
          </div>
          {index != null && <span className="absolute top-4 left-4 text-xs font-medium text-muted tabular-nums">{pad(index + 1)}</span>}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="flex items-center gap-1 text-lg leading-tight font-semibold tracking-[-0.02em]">
              {project.title}
              <ArrowUpRight className={cx('size-4 opacity-0 transition-opacity duration-[var(--duration-fast)] group-hover:opacity-100', force === 'hover' && 'opacity-100')} aria-hidden />
            </h3>
            <p className="mt-0.5 text-sm text-muted">
              {project.client}, {project.category.toLowerCase()}
            </p>
          </div>
          <span className="pt-0.5 text-sm text-muted tabular-nums">{project.year}</span>
        </div>
      </Link>
      <div className="absolute top-3 right-3">
        <AppreciateButton slug={project.slug} title={project.title} variant="icon" />
      </div>
    </article>
  )
}

/** The same project as one row of the index list. */
export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const tone = TONES[project.tone]
  return (
    <li className="group border-t border-line last:border-b">
      <Link to={`/letture/${project.slug}`} className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 py-4 md:grid-cols-[4rem_minmax(0,2fr)_minmax(0,1.4fr)_minmax(0,1fr)_4rem_5rem]">
        <span className="text-sm text-muted tabular-nums">{pad(index + 1)}</span>
        <span className="font-display text-3xl leading-none transition-transform duration-[var(--duration-base)] group-hover:translate-x-1 md:text-4xl">{project.title.toLowerCase()}</span>
        <span className="hidden text-sm text-muted md:block">{project.client}</span>
        <span className="hidden text-sm text-muted md:block">{project.category}</span>
        <span className="text-sm text-muted tabular-nums max-md:hidden">{project.year}</span>
        <span className="relative ml-auto h-12 w-20 overflow-hidden rounded-[var(--radius-sm)]" style={{ background: tone.well }}>
          <ProductRender kind={project.kind} tone={project.tone} angle={project.views[0].angle} photo={project.views[0].photo} className="scale-110" />
        </span>
      </Link>
    </li>
  )
}
