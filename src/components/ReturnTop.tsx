import { ReturnTopIcon } from './ReturnTopIcon'

export function ReturnTop() {
  const handleClick = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="round fixed right-5 bottom-5 z-[60] inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-surface text-ink shadow-sm transition-[border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] hover:border-ink active:scale-95"
      aria-label="Torna in cima alla pagina"
    >
      <ReturnTopIcon className="size-5" aria-hidden="true" />
    </button>
  )
}
