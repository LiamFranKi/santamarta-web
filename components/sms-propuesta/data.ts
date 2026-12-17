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
    id: 21, slug: 'laboratorio-de-ciencia-primaria', fecha: '2026-12-04', destacada: true,
    categoria: { es: 'Ciencia', en: 'Science' },
    titulo: { es: 'Ciencia en el laboratorio: Primaria investiga con microscopios', en: 'Science in the lab: Primary students investigate with microscopes' },
    resumen: { es: 'Con bata blanca, libros de Ciencia y Tecnología y microscopios, nuestros alumnos observaron células y modelos del cuerpo humano en una clase práctica.', en: 'In white lab coats, with Science and Technology books and microscopes, our students observed cells and human body models in a hands-on class.' },
    imagen: ASSETS + '/real/noticia-laboratorio-ciencia.jpg', posicion: 'center 45%',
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

export type FaqSms = { pregunta: Bilingual; respuesta: Bilingual }

/** Preguntas frecuentes 2027 (documento oficial del colegio). */
export const FAQ_SMS_2027: FaqSms[] = [
  {
    pregunta: { es: '¿Cuál es el horario de clases?', en: 'What are the school hours?' },
    respuesta: {
      es: 'Inicial 3 años: ingreso 7:30 a 8:00 a. m. · salida 12:40 p. m.\nInicial 4 y 5 años: ingreso 7:30 a 8:00 a. m. · salida 1:15 p. m.\nPrimaria: ingreso 7:20 a 7:35 a. m. · salida 2:20 p. m.\n\nEs una exigencia cumplir con el horario establecido; de lo contrario se pierde la primera hora de clase.',
      en: 'Preschool age 3: drop-off 7:30–8:00 am · pick-up 12:40 pm.\nPreschool ages 4 and 5: drop-off 7:30–8:00 am · pick-up 1:15 pm.\nPrimary: drop-off 7:20–7:35 am · pick-up 2:20 pm.\n\nPunctuality is required; otherwise the first class period is missed.',
    },
  },
  {
    pregunta: { es: '¿Cuál es el procedimiento de matrícula?', en: 'What is the enrolment process?' },
    respuesta: {
      es: 'Alumnos nuevos:\n1) Desde el 1 de octubre, pagar por Yape (993 779 369) la evaluación psicológica (S/ 50), según el cronograma del colegio.\n2) Luego completar la cédula de admisión en la web.\n3) Al aprobarse, reciben por WhatsApp o correo el enlace de matrícula. En un plazo máximo de 24 horas se indica el pago a la cuenta IEP Santa Marta School (19102104041093) · CCI 00219110210404109353.\n4) Enviar el voucher con el nombre y grado del postulante al WhatsApp 993 779 369.\n\nLos nuevos de Primaria matriculados hasta el lunes 4 de enero rinden evaluación de inglés el 8 de enero (gratuita) para ubicar su nivel. Quienes se matriculen después tendrán nuevas fechas.\nDesde el 15 de marzo se habilita el código del alumno (su DNI) para la plataforma y los pagos de pensión.\n\nAlumnos antiguos:\nDesde el 1 de diciembre completan la cédula en la web; el resto del proceso (enlace de matrícula, pago y voucher) es el mismo. El código para la plataforma y pagos es el DNI del alumno.\nImportante: no enviar el voucher al número del maestro Luis.',
      en: 'New students:\n1) From 1 October, pay the psychological assessment (S/ 50) via Yape (993 779 369) on the school schedule.\n2) Then complete the admission form on the website.\n3) Once approved, you receive the enrolment link by WhatsApp or email. Within 24 hours you are asked to pay IEP Santa Marta School (19102104041093) · CCI 00219110210404109353.\n4) Send the voucher with the applicant’s name and grade to WhatsApp 993 779 369.\n\nNew Primary students enrolled by Monday 4 January take a free English placement test on 8 January. Later enrolments get new dates.\nFrom 15 March the student code (their ID number) is enabled for the platform and fee payments.\n\nReturning students:\nFrom 1 December they complete the admission form online; the rest of the process is the same. The platform and payment code is the student’s ID number.\nImportant: do not send the voucher to teacher Luis’s number.',
    },
  },
  {
    pregunta: { es: '¿Cuántos descansos de horas pedagógicas hay en Primaria?', en: 'How many breaks are there in Primary?' },
    respuesta: {
      es: 'Primer recreo: de 10:40 a. m. a 11:20 a. m.',
      en: 'First break: 10:40 am to 11:20 am.',
    },
  },
  {
    pregunta: { es: '¿Cuál es la presentación adecuada de los alumnos?', en: 'What is the correct student appearance / uniform?' },
    respuesta: {
      es: 'Inicial: buzo completo (lazo rojo, polo rojo, zapatillas rojas y medias rojas).\nPrimaria: uniforme de verano (short, polo, medias blancas y zapatillas blancas). Las alumnas usan trenza, lazo blanco y vincha elástica blanca gruesa.\nA partir del 17 de mayo usan el uniforme de vestir según el modelo del colegio.',
      en: 'Preschool: full tracksuit (red bow, red polo, red sneakers and red socks).\nPrimary: summer uniform (shorts, polo, white socks and white sneakers). Girls wear a braid, white bow and thick white elastic headband.\nFrom 17 May they wear the formal school uniform.',
    },
  },
  {
    pregunta: { es: '¿Hay algún pago adicional?', en: 'Are there any extra fees?' },
    respuesta: {
      es: 'No. La institución no cobra cuotas extraordinarias en julio ni en diciembre, ni organiza actividades para recaudar fondos.',
      en: 'No. The school does not charge extraordinary fees in July or December, and does not run fundraising activities.',
    },
  },
  {
    pregunta: { es: '¿Hay descuento en caso de hermanos?', en: 'Is there a sibling discount?' },
    respuesta: {
      es: 'Sí. A partir del segundo hermano hay un descuento de S/ 20.00 en las mensualidades.',
      en: 'Yes. From the second sibling there is a S/ 20.00 discount on monthly fees.',
    },
  },
  {
    pregunta: { es: '¿Hay psicólogo en el colegio?', en: 'Is there a school psychologist?' },
    respuesta: {
      es: 'Sí, contamos con dicha especialista.',
      en: 'Yes, we have a specialist on staff.',
    },
  },
  {
    pregunta: { es: '¿Los talleres en horario de clase tienen costo aparte?', en: 'Do in-school workshops cost extra?' },
    respuesta: {
      es: 'No. Están considerados dentro de las actividades académicas semanales.',
      en: 'No. They are included in the weekly academic activities.',
    },
  },
  {
    pregunta: { es: '¿Qué talleres se desarrollarán este año?', en: 'Which workshops run this year?' },
    respuesta: {
      es: 'Inicial: Edubótika, ballet, TKD y minichef (dentro del horario regular).\nPrimaria: Edubótika, canto, música, computación, cultura general, baile contemporáneo y oratoria (dentro del horario regular).',
      en: 'Preschool: Edubótika, ballet, TKD and mini chef (during regular hours).\nPrimary: Edubótika, singing, music, computing, general knowledge, contemporary dance and public speaking (during regular hours).',
    },
  },
  {
    pregunta: { es: '¿Cuál es la capacidad de alumnos por aula?', en: 'How many students are in each classroom?' },
    respuesta: {
      es: 'De acuerdo con nuestra infraestructura, la capacidad de las aulas es de 25 a 28 alumnos.',
      en: 'Based on our facilities, classrooms hold 25 to 28 students.',
    },
  },
  {
    pregunta: { es: '¿En Inicial solo trabaja la maestra?', en: 'In Preschool, is there only one teacher?' },
    respuesta: {
      es: 'No. Trabajan la maestra y la asistenta.',
      en: 'No. Each class has a teacher and an assistant.',
    },
  },
  {
    pregunta: { es: '¿Es obligatoria la participación en las actividades del colegio?', en: 'Is participation in school activities mandatory?' },
    respuesta: {
      es: 'Sí. Forman parte del programa anual, por lo que se espera la participación; no se pide permiso para ausentarse de ellas.',
      en: 'Yes. They are part of the annual programme, so participation is expected; absences are not authorised as optional.',
    },
  },
  {
    pregunta: { es: '¿Cuántas horas de inglés llevan en Primaria?', en: 'How many hours of English are there in Primary?' },
    respuesta: {
      es: '10 horas a la semana: Grammar (4), Science (3), preparación Cambridge (1) y Conversation (2).\nLos alumnos nuevos rinden una prueba de entrada para ubicar su nivel y definir si pasan al programa de refuerzo y nivelación.',
      en: '10 hours a week: Grammar (4), Science (3), Cambridge preparation (1) and Conversation (2).\nNew students take a placement test to set their level and decide if they join the catch-up programme.',
    },
  },
  {
    pregunta: { es: '¿Cuándo inician las clases y hay descansos vacacionales?', en: 'When do classes start and are there holiday breaks?' },
    respuesta: {
      es: 'Las clases empiezan el 1 de marzo de 2027. Los descansos vacacionales se dan al terminar cada bimestre, según el plan anual.',
      en: 'Classes start on 1 March 2027. Holiday breaks come at the end of each bimester, as set in the annual plan.',
    },
  },
  {
    pregunta: { es: '¿Tienen algún plan de pago para los libros?', en: 'Is there a payment plan for books?' },
    respuesta: {
      es: 'Primaria: costo total S/ 600.00 (físicos y virtuales). Se recogen con una inicial de S/ 100.00 y el saldo en cuotas de S/ 100.00 (2 de abril, 2 de mayo, 2 de junio y 2 de julio).\nInicial: pack de 5 libros por S/ 400.00. Inicial de S/ 100.00 y saldo en tres cuotas de S/ 100.00 (2 de abril, 2 de mayo y 2 de junio).\nLa cuota de libros se incluye en el pago de la mensualidad.\nLa inicial se deposita en BCP 19197751766055 o Yape 993 779 369 (Martha Rodríguez).',
      en: 'Primary: total S/ 600.00 (print and digital). Pick-up with an initial S/ 100.00, then S/ 100.00 instalments (2 April, 2 May, 2 June and 2 July).\nPreschool: 5-book pack for S/ 400.00. Initial S/ 100.00, then three S/ 100.00 instalments (2 April, 2 May and 2 June).\nBook instalments are included with the monthly fee.\nThe initial payment goes to BCP 19197751766055 or Yape 993 779 369 (Martha Rodríguez).',
    },
  },
  {
    pregunta: { es: '¿Puedo registrar más de un celular en la matrícula?', en: 'Can I register more than one mobile number at enrolment?' },
    respuesta: {
      es: 'No. Solo se registra un único número de celular del apoderado. Si cambia, hay que informarlo de inmediato a la tutora o tutor para actualizar los datos.',
      en: 'No. Only one guardian mobile number is registered. If it changes, notify the tutor immediately so records can be updated.',
    },
  },
  {
    pregunta: { es: '¿Cuántos momentos de alimentación hay en la jornada?', en: 'How many meal times are there during the school day?' },
    respuesta: {
      es: 'Hay dos momentos de alimentación: refrigerio y snack.',
      en: 'There are two meal times: break snack and a later snack.',
    },
  },
  {
    pregunta: { es: '¿En qué momentos se dan la alimentación y la recreación?', en: 'When are meal and play times scheduled?' },
    respuesta: {
      es: 'En los bloques de alimentación (con lavado de manos previo) y en el recreo de juego libre.\nRecreo / refrigerio: 10:35 a 11:15 a. m. (lonchera nutritiva: por ejemplo pan integral, huevo, queso fresco, pollo, yogurt, frutas y agua o refrescos naturales bajos en azúcar).\nSnack: 12:35 a 12:50 p. m. (fruta y agua).',
      en: 'During the meal blocks (after handwashing) and free-play break.\nBreak / snack: 10:35–11:15 am (nutritious lunchbox: e.g. wholegrain bread, egg, fresh cheese, chicken, yogurt, fruit and water or low-sugar natural drinks).\nSnack: 12:35–12:50 pm (fruit and water).',
    },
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
