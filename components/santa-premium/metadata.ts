import type { Metadata } from 'next'
import { copy, type Language } from './copy'
import { school } from './settings'

export function homeMetadata(lang: Language): Metadata {
  const { title, description } = copy[lang]
  const url = lang === 'en' ? '/en' : '/'
  return {
    title, description,
    alternates: { canonical: url, languages: { es: '/', en: '/en', 'x-default': '/' } },
    openGraph: {
      title, description, url, siteName: school.name, type: 'website', images: [school.day],
      locale: lang === 'es' ? 'es_PE' : 'en_US', alternateLocale: lang === 'es' ? 'en_US' : 'es_PE',
    },
  }
}

