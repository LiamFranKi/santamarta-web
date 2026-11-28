import type { Metadata } from 'next'
import LibroReclamaciones from '@/components/sections/LibroReclamaciones'
import PaginaMarco from '@/components/santamarta/PaginaMarco'
import ComplaintsNotice from '@/components/santa-premium/ComplaintsNotice'
import { obtenerInstitucionPublica } from '@/lib/institucion-publica'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Libro de Reclamaciones | Santa Marta School',
  description: 'Canal institucional del Libro de Reclamaciones de Santa Marta School.',
}

export default async function LibroDeReclamacionesPage() {
  const institution = await obtenerInstitucionPublica()
  if (!/santa\s*marta/i.test(institution.nombreComercial) || !institution.ruc || !/@santamartaschool\.edu\.pe$/i.test(institution.email)) {
    return <ComplaintsNotice />
  }

  return (
    <PaginaMarco kicker="pRecK" titulo="pRecT" texto="pRecP">
      <section className="sm-wrap sm-content">
        <p>{institution.razonSocial} · RUC {institution.ruc}</p>
        <LibroReclamaciones />
      </section>
    </PaginaMarco>
  )
}
