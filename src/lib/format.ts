import type { Lang } from './i18n'

export const formatDate = (iso: string, lang: Lang = 'it') =>
  new Date(iso + 'T12:00:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

export const pad = (n: number) => String(n).padStart(2, '0')
