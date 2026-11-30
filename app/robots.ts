import type { MetadataRoute } from 'next'
import { school } from '@/components/santa-premium/settings'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/_backup_web_anterior/', '/_backup_web_premium_v1/'] },
    sitemap: school.origin + '/sitemap.xml',
  }
}
