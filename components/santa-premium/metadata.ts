import type { Metadata } from 'next'
import { type Language } from './copy'
import { school } from './settings'

export function homeMetadata(lang: Language): Metadata {
  const title = lang === 'en'
    ? 'Santa Marta School · Bilingual school in Comas · 2027 Admissions'
    : 'Santa Marta School · Colegio Bilingüe en Comas · Admisión 2027'
  const description = lang === 'en'
    ? 'Santa Marta School: Preschool (ages 3, 4 and 5) and Primary in Comas, Lima. 10 hours of English a week, workshops included and classes of 25 to 28 students.'
    : 'Colegio Bilingüe Santa Marta School: Inicial (3, 4 y 5 años) y Primaria en Comas, Lima. 10 horas de inglés semanales, talleres sin costo adicional y aulas de 25 a 28 alumnos.'
  const url = lang === 'en' ? '/en' : '/'
  const image = {
    url: school.shareImage,
    width: 757,
    height: 909,
    alt: school.name,
  }
  return {
    title, description,
    alternates: { canonical: url, languages: { es: '/', en: '/en', 'x-default': '/' } },
    openGraph: {
      title, description, url, siteName: school.name, type: 'website', images: [image],
      locale: lang === 'es' ? 'es_PE' : 'en_US', alternateLocale: lang === 'es' ? 'en_US' : 'es_PE',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [school.shareImage],
    },
  }
}

