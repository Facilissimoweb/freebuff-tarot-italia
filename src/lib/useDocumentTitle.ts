import { useEffect } from 'react'

import { useContent } from './i18n'

export type ShareMeta = { image?: string | null; url?: string; type?: 'website' | 'article' }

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
  share?: ShareMeta,
) {
  const { SITE } = useContent()
  const image = share?.image ?? `${SITE.url}/images/banner-home.webp`
  const url = share?.url ?? `${SITE.url}${window.location.pathname}`
  const type = share?.type ?? 'website'
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE.name}` : `${SITE.name} — ${SITE.role}`
    document.title = fullTitle
    if (description) {
      setMeta('description', description)
      setMeta('og:description', description, 'property')
      setMeta('twitter:description', description)
    }
    setMeta('og:site_name', SITE.name, 'property')
    setMeta('og:locale', 'it_IT', 'property')
    setMeta('og:title', fullTitle, 'property')
    setMeta('og:type', type, 'property')
    setMeta('og:url', url, 'property')
    setMeta('og:image', image, 'property')
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:image', image)
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    document.getElementById('page-jsonld')?.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'page-jsonld'
      script.text = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
    return () => { document.getElementById('page-jsonld')?.remove() }
  }, [title, description, jsonLd, image, url, type, SITE])
}
