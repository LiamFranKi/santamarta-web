import type { Metadata, Viewport } from 'next'
import './globals.css'
import Frame from '@/components/sms-propuesta/Frame'
import { school } from '@/components/santa-premium/settings'
import { obtenerMarcaPublica } from '@/lib/marca-publica'
import { obtenerContactoInstitucional } from '@/lib/contacto-institucional'
import { prepararDatosSantaMarta } from '@/lib/santamarta-datos'

export const dynamic = 'force-dynamic'
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }
export const metadata: Metadata = {
  metadataBase: new URL(school.origin),
  title: school.name,
  other: { google: 'notranslate' },
  icons: {
    icon: { url: '/santa-marta/propuesta/favicon.png', type: 'image/png' },
    apple: '/santa-marta/apple-touch.png',
  },
}

const themeBoot = `try{var t=localStorage.getItem('sms-theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [marca, contacto] = await Promise.all([obtenerMarcaPublica(), obtenerContactoInstitucional()])
  const datos = prepararDatosSantaMarta(marca, contacto)
  if (datos.logo === '/santa-marta/logo.png') datos.logo = '/santa-marta/propuesta/logo.png'
  return (
    <html lang="es" translate="no" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0E2A6E" />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,650;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Frame datos={datos}>{children}</Frame>
      </body>
    </html>
  )
}
