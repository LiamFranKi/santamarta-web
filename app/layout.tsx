import type { Metadata, Viewport } from 'next'
import './globals.css'
import PremiumFrame from '@/components/santa-premium/PremiumFrame'
import { school } from '@/components/santa-premium/settings'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }
export const metadata: Metadata = {
  metadataBase: new URL(school.origin),
  title: school.name,
  other: { google: 'notranslate' },
  icons: {
    icon: { url: '/santa-marta/favicon.png', type: 'image/png', sizes: '64x64' },
    apple: '/santa-marta/apple-touch.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" translate="no" suppressHydrationWarning>
      <body>
        <PremiumFrame>{children}</PremiumFrame>
      </body>
    </html>
  )
}

