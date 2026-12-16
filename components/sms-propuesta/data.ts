import { ASSETS } from './copy'
import type { CalendarizacionData } from '@/lib/calendarizacion'

export type Bilingual = { es: string; en: string }
export type NivelAviso = 'todos' | 'inicial' | 'primaria'

export type Comunicado = {
  id: number
  fecha: string
  nivel: NivelAviso
  destacado: boolean
  titulo: Bilingual
  resumen: Bilingual
  adjunto: string | null
}

export type EventoAgenda = {
  id: number
  fecha: string
  hora: string | null
  nivel: NivelAviso
  titulo: Bilingual
  lugar: Bilingual
}

export type Noticia = {
  id: number
  slug: string
  fecha: string
  destacada: boolean
  categoria: Bilingual
  titulo: Bilingual
  resumen: Bilingual
  imagen: string
  posicion?: string
}

export const COMUNICADOS_RESPALDO: Comunicado[] = [
  {
    id: 101, fecha: '2026-12-12', nivel: 'todos', destacado: true,
    titulo: { es: 'Clausura del año escolar 2026: horario especial del 20 de diciembre', en: '2026 closing ceremony: special timetable on December 20' },
    resumen: { es: 'Ingreso 8:30 a. m. Las familias pueden acompañar la ceremonia en el patio principal.', en: 'Doors open at 8:30 am. Families are welcome at the ceremony in the main courtyard.' },
    adjunto: null,
  },
  {
    id: 100, fecha: '2026-12-05', nivel: 'primaria', destacado: false,
    titulo: { es: 'Entrega de libretas y reunión con tutores', en: 'Report cards and tutor meetings' },
    resumen: { es: 'Se realizará por grados según el cronograma adjunto.', en: 'Meetings are scheduled by grade as shown in the attached timetable.' },
    adjunto: null,
  },
  {
    id: 99, fecha: '2026-11-28', nivel: 'todos', destacado: false,
    titulo: { es: 'Lista de útiles 2027 disponible', en: '2027 school supplies lists available' },
    resumen: { es: 'Descarga la lista de tu grado desde la sección Niveles.', en: 'Download your grade’s list from the Levels section.' },
    adjunto: '/lista-utiles',
  },
  {
    id: 98, fecha: '2026-11-20', nivel: 'inicial', destacado: false,
    titulo: { es: 'Actuación navideña de Inicial: indicaciones de vestuario', en: 'Preschool Christmas show: costume guidelines' },
    resumen: { es: 'Cada aula recibirá el detalle por la agenda del alumno.', en: 'Each class will receive details through the student planner.' },
    adjunto: null,
  },
]

export const EVENTOS_RESPALDO: EventoAgenda[] = [
  { id: 1, fecha: '2026-12-18', hora: '9:00 a. m.', nivel: 'inicial', titulo: { es: 'Actuación navideña de Inicial', en: 'Preschool Christmas show' }, lugar: { es: 'Patio principal', en: 'Main courtyard' } },
  { id: 2, fecha: '2026-12-20', hora: '8:30 a. m.', nivel: 'todos', titulo: { es: 'Clausura del año escolar 2026', en: '2026 closing ceremony' }, lugar: { es: 'Todo el colegio', en: 'Whole school' } },
  { id: 3, fecha: '2027-01-11', hora: null, nivel: 'todos', titulo: { es: 'Evaluaciones psicológicas · Admisión 2027', en: 'Psychological assessments · 2027 Admissions' }, lugar: { es: 'Con cita previa', en: 'By appointment' } },
  { id: 4, fecha: '2027-03-01', hora: null, nivel: 'todos', titulo: { es: 'Inicio del año escolar 2027', en: 'First day of the 2027 school year' }, lugar: { es: 'Fecha referencial', en: 'Provisional date' } },
]

export const NOTICIAS_RESPALDO: Noticia[] = [
  {
    id: 21, slug: 'feria-de-robotica-carrusel', fecha: '2026-12-04', destacada: true,
    categoria: { es: 'Talleres', en: 'Workshops' },
    titulo: { es: 'Feria de robótica: nuestros alumnos presentaron sus proyectos', en: 'Robotics fair: our students presented their projects' },
    resumen: { es: 'Por grupos, los alumnos de Primaria explicaron cómo armaron y programaron sus modelos en el taller de Edubótika.', en: 'Working in groups, Primary students explained how they built and programmed their models in the Edubótika workshop.' },
    imagen: ASSETS + '/real/noticia-feria-robotica.jpg', posicion: 'center 42%',
  },
  {
    id: 20, slug: 'viva-la-educacion-inicial', fecha: '2026-11-25', destacada: false,
    categoria: { es: 'Inicial', en: 'Preschool' },
    titulo: { es: '¡Viva la Educación Inicial! Una celebración llena de color', en: 'Hooray for Preschool! A celebration full of colour' },
    resumen: { es: 'Nuestros niños de Inicial celebraron su día con presentaciones y mucha alegría.', en: 'Our preschoolers celebrated their day with performances and lots of joy.' },
    imagen: ASSETS + '/real/noticia-dia-educacion-inicial.jpg', posicion: '55% center',
  },
  {
    id: 19, slug: 'charlas-de-psicologia', fecha: '2026-11-18', destacada: false,
    categoria: { es: 'Bienestar', en: 'Wellbeing' },
    titulo: { es: 'Psicología en el aula: alumnos que aprenden a expresarse', en: 'Psychology in class: students learning to express themselves' },
    resumen: { es: 'Los estudiantes de Primaria compartieron lo aprendido en las sesiones con nuestra psicóloga.', en: 'Primary students shared what they learned in sessions with our psychologist.' },
    imagen: ASSETS + '/real/noticia-psicologia.jpg', posicion: 'center 70%',
  },
]

export function eventosDesdeCalendarizacion(data: CalendarizacionData): EventoAgenda[] {
  const out: EventoAgenda[] = []
  let id = 1
  const meses = Object.keys(data.meses).map(Number).sort((a, b) => a - b)
  for (const mes of meses) {
    const bloque = data.meses[String(mes)]
    if (!bloque) continue
    for (const ev of bloque.eventos) {
      const dia = ev.dia || ev.rango?.inicio || 1
      const fecha = `${data.año}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
      const texto = String(ev.texto || '').trim()
      if (!texto) continue
      out.push({
        id: id++,
        fecha,
        hora: null,
        nivel: 'todos',
        titulo: { es: texto, en: texto },
        lugar: { es: String(ev.tipo || bloque.nombre), en: String(ev.tipo || bloque.nombre) },
      })
    }
  }
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  const proximos = out.filter((ev) => {
    const p = ev.fecha.split('-')
    const d = new Date(+p[0], +p[1] - 1, +p[2])
    return d >= hoy
  })
  return (proximos.length ? proximos : out).slice(0, 8)
}

export function txt(valor: Bilingual | string, lang: 'es' | 'en') {
  if (typeof valor === 'string') return valor
  return valor[lang] || valor.es
}
