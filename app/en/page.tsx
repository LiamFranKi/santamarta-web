import Home from '@/components/sms-propuesta/Home'
import { homeMetadata } from '@/components/santa-premium/metadata'
import { getFaqs } from '@/lib/faqs'
import { getCalendarizacion } from '@/lib/calendarizacion'
import { obtenerMarcaPublica } from '@/lib/marca-publica'
import { obtenerContactoInstitucional } from '@/lib/contacto-institucional'
import { prepararDatosSantaMarta } from '@/lib/santamarta-datos'
import { EVENTOS_RESPALDO, eventosDesdeCalendarizacion } from '@/components/sms-propuesta/data'

export const dynamic = 'force-dynamic'
export const metadata = homeMetadata('en')

export default async function EnglishPage() {
  const [faqs, calendario, marca, contacto] = await Promise.all([
    getFaqs(),
    getCalendarizacion(),
    obtenerMarcaPublica(),
    obtenerContactoInstitucional(),
  ])
  const datos = prepararDatosSantaMarta(marca, contacto)
  const desdeIntranet = eventosDesdeCalendarizacion(calendario)
  return (
    <Home
      faqs={faqs}
      eventos={desdeIntranet.length ? desdeIntranet : EVENTOS_RESPALDO}
      agendaDesdeIntranet={desdeIntranet.length > 0}
      datos={{
        correo: datos.correo,
        whatsapp: datos.whatsapp,
        telefonos: datos.telefonos,
        direccion: datos.direccion,
        mapa: datos.mapa,
      }}
    />
  )
}
