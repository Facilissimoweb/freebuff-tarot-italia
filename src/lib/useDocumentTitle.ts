import { useEffect } from 'react'

import { SITE } from '../data'

type SeoOptions = {
  title?: string
  description?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.content = content
}

export function useDocumentTitle(
  titleOrOpts?: string | SeoOptions,
  description?: string,
  jsonLd?: SeoOptions['jsonLd'],
) {
  const opts: SeoOptions =
    typeof titleOrOpts === 'string'
      ? { title: titleOrOpts, description, jsonLd }
      : (titleOrOpts ?? {})

  useEffect(() => {
    const title = opts.title ? `${opts.title} — ${SITE.name}` : `${SITE.name} — ${SITE.role}`
    document.title = title
    if (opts.description) {
      setMeta('description', opts.description)
      setMeta('og:description', opts.description, 'property')
    }
    setMeta('og:title', title, 'property')
    setMeta('og:type', 'website', 'property')

    // JSON-LD
    const prev = document.getElementById('page-jsonld')
    if (prev) prev.remove()
    if (opts.jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'page-jsonld'
      script.text = JSON.stringify(opts.jsonLd)
      document.head.appendChild(script)
    }
    return () => {
      document.getElementById('page-jsonld')?.remove()
    }
  }, [opts.title, opts.description, JSON.stringify(opts.jsonLd)])
}