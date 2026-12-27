import { useEffect } from 'react'

import { SITE } from '../data'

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
  title?: string,
  description?: string,
  jsonLd?: Record<string, unknown>,
) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE.name}` : `${SITE.name} — ${SITE.role}`
    document.title = fullTitle
    if (description) {
      setMeta('description', description)
      setMeta('og:description', description, 'property')
    }
    setMeta('og:title', fullTitle, 'property')
    setMeta('og:type', 'website', 'property')

    document.getElementById('page-jsonld')?.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'page-jsonld'
      script.text = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
    return () => { document.getElementById('page-jsonld')?.remove() }
  }, [title, description, jsonLd])
}