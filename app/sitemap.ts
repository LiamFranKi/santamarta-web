import type { MetadataRoute } from 'next'
import { school } from '@/components/santa-premium/settings'

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages: MetadataRoute.Sitemap = ['/', '/en'].map((path) => ({
    url: new URL(path, school.origin).href,
    changeFrequency: 'monthly',
    alternates: { languages: { es: school.origin, en: school.origin + '/en' } },
  }))
  return [...homePages, ...['inicial', 'primaria'].map((level) => ({
    url: new URL('/niveles/' + level, school.origin).href,
    changeFrequency: 'monthly' as const,
  }))]
}
