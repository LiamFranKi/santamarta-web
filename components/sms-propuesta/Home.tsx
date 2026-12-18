'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { ASSETS, EN, JS } from './copy'
import { T, usePropuesta } from './Frame'
import { Icon } from './Icons'
import {
  COMUNICADOS_RESPALDO, EVENTOS_RESPALDO, FAQ_SMS_2027, NOTICIAS_RESPALDO, txt,
  type Comunicado, type EventoAgenda,
} from './data'
import type { FaqItem } from '@/lib/faqs'

const GALERIA = [
  { src: ASSETS + '/real/galeria/01-curiosidad.jpg', altEs: 'Alumno creando un globo terráqueo en clase', altEn: 'Student crafting a globe in class' },
  { src: ASSETS + '/real/galeria/02-reconocidos.jpg', altEs: 'Docente reconociendo a un alumno con una medalla', altEn: 'Teacher recognising a student with a ribbon' },
  { src: ASSETS + '/real/galeria/03-colegio-correcto.jpg', altEs: 'Alumno sonriendo en el tobogán del colegio', altEn: 'Student smiling on the school slide' },
  { src: ASSETS + '/real/galeria/04-antes-de-escoger.jpg', altEs: 'Alumnos de Primaria con el uniforme de vestir', altEn: 'Primary students in the formal school uniform' },
  { src: ASSETS + '/real/galeria/05-maestros-escuchan.jpg', altEs: 'Maestro acompañando de cerca a un estudiante', altEn: 'Teacher closely supporting a student' },
  { src: ASSETS + '/real/galeria/06-parte-de-su-mundo.jpg', altEs: 'Alumnos sonriendo en el aula con materiales de arte', altEn: 'Students smiling in class with art materials' },
] as const

export type HomeProps = {
  faqs: FaqItem[]
  eventos: EventoAgenda[]
  agendaDesdeIntranet: boolean
  datos: {
    correo: string
    whatsapp: string
    telefonos: { visible: string; href: string }[]
    direccion: string
    mapa: string
  }
}

function parseDate(s: string) {
  const p = s.split('-')
  return new Date(+p[0], +p[1] - 1, +p[2])
}

function fmt(s: string, lang: 'es' | 'en', opts: Intl.DateTimeFormatOptions) {
  return parseDate(s).toLocaleDateString(JS[lang].locale, opts)
}

export default function Home({ eventos, agendaDesdeIntranet, datos }: HomeProps) {
  const { lang } = usePropuesta()
  const js = JS[lang]
  const [filtro, setFiltro] = useState<'todos' | 'inicial' | 'primaria'>('todos')
  const [tab, setTab] = useState<'inicial' | 'primaria'>('inicial')
  const [note, setNote] = useState('')
  const [noteError, setNoteError] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const comunicados = COMUNICADOS_RESPALDO
  const noticias = NOTICIAS_RESPALDO
  const agenda = eventos.length ? eventos : EVENTOS_RESPALDO
  const shown = useMemo(
    () => comunicados.filter((c) => filtro === 'todos' || c.nivel === filtro || c.nivel === 'todos'),
    [comunicados, filtro],
  )
  const destacado = comunicados.find((c) => c.destacado)
  const faqsVista = FAQ_SMS_2027.map((item) => ({
    q: txt(item.pregunta, lang),
    a: txt(item.respuesta, lang),
  }))

  useEffect(() => {
    if (lightbox == null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'ArrowRight') setLightbox((i) => (i == null ? i : (i + 1) % GALERIA.length))
      if (event.key === 'ArrowLeft') setLightbox((i) => (i == null ? i : (i - 1 + GALERIA.length) % GALERIA.length))
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = Array.from(form.querySelectorAll('input, select')) as (HTMLInputElement | HTMLSelectElement)[]
    const bad = fields.find((f) => {
      const ok = f.checkValidity()
      f.setAttribute('aria-invalid', String(!ok))
      return !ok
    })
    if (bad) {
      setNote(js.formError)
      setNoteError(true)
      bad.focus()
      return
    }
    const d = new FormData(form)
    const lines = [js.waIntro, js.fields[0] + ': ' + d.get('name'), js.fields[1] + ': ' + d.get('phone'), js.fields[2] + ': ' + d.get('grade')]
    if (d.get('email')) lines.push(js.fields[3] + ': ' + d.get('email'))
    if (d.get('visit')) lines.push(js.waVisit)
    const email = String(d.get('email') || '').trim()
    if (email) {
      fetch('/api/formulario?tipo=contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: d.get('name'),
          email,
          telefono: d.get('phone'),
          mensaje: lines.join('\n'),
        }),
      }).catch(() => {})
    }
    window.open('https://wa.me/' + datos.whatsapp + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener')
    setNote(js.formOk)
    setNoteError(false)
  }

  return (
    <>
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero__media" aria-hidden="true">
          <img className="hero__img hero__img--day" src={ASSETS + '/hero-uniforme-dia.jpg'} alt="" width={1536} height={508} />
          <img className="hero__img hero__img--night" src={ASSETS + '/hero-uniforme-noche.jpg'} alt="" width={1536} height={508} />
        </div>
        <div className="wrap hero__in">
          <div className="hero__copy">
            <p className="pill pill--glass"><span className="pulse" aria-hidden="true" /><T k="hero.kicker">Admisión 2027 · Vacantes abiertas en Inicial y Primaria</T></p>
            <h1 id="hero-title"><T k="hero.title">Pequeños pasos,<br /><em>grandes posibilidades.</em></T></h1>
            <p className="hero__lead"><T k="hero.lead">Colegio bilingüe en Comas con más de 50 años formando niños seguros, curiosos y con valores. Inicial y Primaria, con 10 horas de inglés semanales y talleres incluidos.</T></p>
            <div className="hero__actions">
              <a className="btn btn--yellow btn--lg" href="#admision"><T k="hero.cta1">Inicia tu admisión</T><Icon id="i-arrow" /></a>
              <a className="btn btn--glass btn--lg" href="#niveles"><T k="hero.cta2">Conoce los niveles</T></a>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap facts" aria-label={lang === 'en' ? EN['facts.label'] : 'Datos clave'}>
        <div className="fact fact--navy"><strong>50+</strong><span><T k="facts.1">años educando en Comas</T></span></div>
        <div className="fact fact--red"><strong>10 h</strong><span><T k="facts.2">de inglés por semana en Primaria</T></span></div>
        <div className="fact fact--yellow"><strong>25–28</strong><span><T k="facts.3">alumnos por aula, atención cercana</T></span></div>
        <div className="fact fact--green"><strong>S/ 0</strong><span><T k="facts.4">en talleres y cuotas extraordinarias</T></span></div>
      </section>

      {destacado ? (
        <div className="wrap">
          <a className="alert" href="#comunicados">
            <span className="alert__tag"><Icon id="i-bell" /><T k="alert.tag">Comunicado</T></span>
            <span className="alert__date">{fmt(destacado.fecha, lang, { day: 'numeric', month: 'short' })}</span>
            <span className="alert__title">{txt(destacado.titulo, lang)}</span>
            <Icon id="i-arrow" className="ic alert__go" />
          </a>
        </div>
      ) : null}

      <section className="section" id="nosotros" aria-labelledby="about-title">
        <div className="wrap about">
          <div className="about__copy">
            <p className="kicker"><T k="about.kicker">Nuestro colegio</T></p>
            <h2 id="about-title"><T k="about.title">Una escuela cercana, bilingüe y con valores para toda la vida.</T></h2>
            <p className="lead"><T k="about.p1">Somos una comunidad educativa con más de medio siglo en Comas. Integramos conocimientos, habilidades, talentos y valores para que cada niño descubra lo que es capaz de lograr.</T></p>
            <div className="mv">
              <div><h3><T k="about.mission">Misión</T></h3><p><T k="about.missionP">Formar plenamente a la persona: conocimientos, habilidades, talentos y valores, desarrollando liderazgo e innovación.</T></p></div>
              <div><h3><T k="about.vision">Visión</T></h3><p><T k="about.visionP">Ser una institución líder e innovadora, con alumnos creativos, maestros actualizados y familias comprometidas.</T></p></div>
            </div>
            <ul className="values" aria-label={lang === 'en' ? EN['about.values'] : 'Valores'}>
              <li className="v--navy"><T k="val.1">Responsabilidad</T></li>
              <li className="v--red"><T k="val.2">Solidaridad</T></li>
              <li className="v--yellow"><T k="val.3">Respeto</T></li>
              <li className="v--green"><T k="val.4">Honestidad</T></li>
            </ul>
          </div>
          <figure className="about__media">
            <img src={ASSETS + '/real/nosotros-alumnos-aula.jpg'} alt={lang === 'en' ? EN['about.alt'] : 'Alumnos de Primaria con el buzo del colegio participando en clase frente a la pizarra digital'} width={819} height={1024} style={{ objectPosition: 'center 42%' }} />
          </figure>
        </div>
        <div className="wrap">
          <div className="head head--center">
            <p className="kicker"><T k="why.kicker">¿Por qué Santa Marta?</T></p>
            <h2><T k="why.title">Seis razones que las familias valoran</T></h2>
          </div>
          <div className="pillars">
            <article className="pillar"><span className="pillar__ic t-navy"><Icon id="i-globe" /></span><h3><T k="why.1t">Bilingüe de verdad</T></h3><p><T k="why.1p">10 horas de inglés a la semana en Primaria: Grammar, Science, Conversation y preparación Cambridge.</T></p></article>
            <article className="pillar"><span className="pillar__ic t-red"><Icon id="i-users" /></span><h3><T k="why.2t">Aulas a escala humana</T></h3><p><T k="why.2p">De 25 a 28 alumnos por aula. En Inicial, cada salón trabaja con maestra y asistenta.</T></p></article>
            <article className="pillar"><span className="pillar__ic t-yellow"><Icon id="i-star" /></span><h3><T k="why.3t">Talleres incluidos</T></h3><p><T k="why.3p">Edubótika, ballet, taekwondo, canto, oratoria y más, sin costo adicional.</T></p></article>
            <article className="pillar"><span className="pillar__ic t-green"><Icon id="i-heart" /></span><h3><T k="why.4t">Bienestar emocional</T></h3><p><T k="why.4p">Psicóloga en el colegio y Escuela para Padres para acompañar a cada familia.</T></p></article>
            <article className="pillar"><span className="pillar__ic t-navy"><Icon id="i-monitor" /></span><h3><T k="why.5t">Tecnología en el aula</T></h3><p><T k="why.5p">Pantallas táctiles en las aulas de Primaria, contenido digital y sala de cómputo.</T></p></article>
            <article className="pillar"><span className="pillar__ic t-red"><Icon id="i-wallet" /></span><h3><T k="why.6t">Cuentas claras</T></h3><p><T k="why.6p">Sin cuotas extraordinarias y S/ 20 de descuento desde el segundo hermano.</T></p></article>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="niveles" aria-labelledby="levels-title">
        <div className="wrap">
          <div className="head">
            <p className="kicker"><T k="levels.kicker">Niveles educativos</T></p>
            <h2 id="levels-title"><T k="levels.title">Acompañamos cada etapa, de los 3 años a 6.º grado</T></h2>
          </div>
          <div className="levels">
            <article className="level level--ini" id="nivel-inicial">
              <div className="level__media"><img src={ASSETS + '/real/inicial-edubotika-engranajes.jpg'} alt={lang === 'en' ? EN['lvl.ini.alt'] : 'Alumnas de Inicial con el polo rojo del uniforme armando engranajes en el aula'} width={960} height={1280} style={{ objectPosition: 'center 58%' }} /><span className="level__age"><T k="lvl.ini.range">3, 4 y 5 años</T></span></div>
              <div className="level__body">
                <h3><T k="lvl.ini.title">Educación Inicial</T></h3>
                <p><T k="lvl.ini.desc">Aprenden jugando, explorando y creando. Cada aula cuenta con maestra y asistenta para que ningún niño quede sin atención.</T></p>
                <ul className="ticks">
                  <li><T k="lvl.ini.b1">Maestra y asistenta en cada aula</T></li>
                  <li><T k="lvl.ini.b2">Talleres: Edubótika, ballet, TKD y minichef</T></li>
                  <li><T k="lvl.ini.b3">Psicóloga y acompañamiento a familias</T></li>
                </ul>
                <div className="level__foot">
                  <a className="btn btn--navy" href="#admision"><T k="lvl.cta">Solicitar vacante</T></a>
                  <a className="link" href="/lista-utiles"><T k="lvl.supplies">Lista de útiles</T><Icon id="i-download" /></a>
                </div>
              </div>
            </article>
            <article className="level level--pri" id="nivel-primaria">
              <div className="level__media"><img src={ASSETS + '/real/primaria-aula.jpg'} alt={lang === 'en' ? EN['lvl.pri.alt'] : 'Alumnos de Primaria con el uniforme de vestir sonriendo en el aula'} width={819} height={1024} style={{ objectPosition: 'center 28%' }} /><span className="level__age"><T k="lvl.pri.range">1.º a 6.º grado</T></span></div>
              <div className="level__body">
                <h3><T k="lvl.pri.title">Educación Primaria</T></h3>
                <p><T k="lvl.pri.desc">Bases académicas sólidas, inglés intensivo y tecnología para aprender a pensar, crear y expresarse con confianza.</T></p>
                <ul className="ticks">
                  <li><T k="lvl.pri.b1">10 horas semanales de inglés</T></li>
                  <li><T k="lvl.pri.b2">Pantallas táctiles y sala de cómputo</T></li>
                  <li><T k="lvl.pri.b3">7 talleres incluidos, de canto a oratoria</T></li>
                </ul>
                <div className="level__foot">
                  <a className="btn btn--navy" href="#admision"><T k="lvl.cta">Solicitar vacante</T></a>
                  <a className="link" href="/lista-utiles"><T k="lvl.supplies">Lista de útiles</T><Icon id="i-download" /></a>
                </div>
              </div>
            </article>
          </div>

          <div className="schedule" id="horarios">
            <div className="schedule__head">
              <span className="schedule__ic"><Icon id="i-clock" /></span>
              <div><h3><T k="hours.title">Horario escolar 2027</T></h3><p><T k="hours.sub">Ingreso flexible dentro de la franja indicada.</T></p></div>
            </div>
            <div className="schedule__rows" role="table">
              <div className="srow srow--head" role="row"><span role="columnheader"><T k="hours.level">Nivel</T></span><span role="columnheader"><T k="hours.in">Ingreso</T></span><span role="columnheader"><T k="hours.out">Salida</T></span></div>
              <div className="srow" role="row"><span role="cell"><i className="dot dot--green" /><T k="hours.r1">Inicial 3 años</T></span><span role="cell">7:30 – 8:00 a. m.</span><span role="cell"><b>12:40 p. m.</b></span></div>
              <div className="srow" role="row"><span role="cell"><i className="dot dot--yellow" /><T k="hours.r2">Inicial 4 y 5 años</T></span><span role="cell">7:30 – 8:00 a. m.</span><span role="cell"><b>1:15 p. m.</b></span></div>
              <div className="srow" role="row"><span role="cell"><i className="dot dot--navy" /><T k="hours.r3">Primaria (1.º a 6.º)</T></span><span role="cell">7:20 – 7:35 a. m.</span><span role="cell"><b>2:20 p. m.</b></span></div>
            </div>
          </div>

          <div className="gallery" id="galeria">
            <div className="head head--center">
              <p className="kicker"><T k="gallery.kicker">Vida en Santa Marta</T></p>
              <h2><T k="gallery.title">Momentos que se viven en el colegio</T></h2>
              <p className="gallery__lead"><T k="gallery.sub">Pasa el cursor o toca una foto para verla en grande.</T></p>
            </div>
            <div className="gallery__rail" role="list">
              {GALERIA.map((foto, i) => (
                <button
                  key={foto.src}
                  type="button"
                  className="gallery__item"
                  role="listitem"
                  onClick={() => setLightbox(i)}
                  aria-label={(lang === 'en' ? 'Open photo: ' : 'Abrir foto: ') + (lang === 'en' ? foto.altEn : foto.altEs)}
                >
                  <img src={foto.src} alt={lang === 'en' ? foto.altEn : foto.altEs} width={819} height={1024} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {lightbox != null ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lang === 'en' ? 'Photo gallery' : 'Galería de fotos'} onClick={() => setLightbox(null)}>
          <button type="button" className="lightbox__close" aria-label={lang === 'en' ? 'Close' : 'Cerrar'} onClick={() => setLightbox(null)}>×</button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label={lang === 'en' ? 'Previous photo' : 'Foto anterior'}
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + GALERIA.length) % GALERIA.length) }}
          >‹</button>
          <img
            className="lightbox__img"
            src={GALERIA[lightbox].src}
            alt={lang === 'en' ? GALERIA[lightbox].altEn : GALERIA[lightbox].altEs}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label={lang === 'en' ? 'Next photo' : 'Foto siguiente'}
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % GALERIA.length) }}
          >›</button>
        </div>
      ) : null}

      <section className="section english" id="ingles" aria-labelledby="eng-title">
        <div className="wrap english__in">
          <div>
            <p className="kicker kicker--light"><T k="eng.kicker">Programa de inglés · Primaria</T></p>
            <h2 id="eng-title"><T k="eng.title">Diez horas de inglés cada semana. Sin atajos.</T></h2>
            <p className="lead"><T k="eng.lead">El inglés no es una materia más: se usa para aprender ciencia, para conversar y para prepararse rumbo a los exámenes internacionales de Cambridge.</T></p>
            <div className="bignum" aria-hidden="true"><span>10</span><small><T k="eng.hours">horas<br />semanales</T></small></div>
          </div>
          <div className="english__plan">
            <div className="bar" role="img" aria-label={lang === 'en' ? EN['eng.barLabel'] : 'Distribución: Grammar 4 horas, Science 3, Conversation 2, preparación Cambridge 1'}>
              <span style={{ ['--h' as string]: 4 }} className="bar--a" />
              <span style={{ ['--h' as string]: 3 }} className="bar--b" />
              <span style={{ ['--h' as string]: 2 }} className="bar--c" />
              <span style={{ ['--h' as string]: 1 }} className="bar--d" />
            </div>
            <ul className="plan">
              <li><i className="sw sw--a" /><b>Grammar</b><span><T k="eng.g">Estructura y escritura</T></span><em>4 h</em></li>
              <li><i className="sw sw--b" /><b>Science</b><span><T k="eng.s">Ciencias en inglés</T></span><em>3 h</em></li>
              <li><i className="sw sw--c" /><b>Conversation</b><span><T k="eng.c">Hablar con soltura</T></span><em>2 h</em></li>
              <li><i className="sw sw--d" /><b><T k="eng.camb">Preparación Cambridge</T></b><span><T k="eng.cs">Rumbo a certificación</T></span><em>1 h</em></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="talleres" aria-labelledby="ws-title">
        <div className="wrap">
          <div className="head head--split">
            <div>
              <p className="kicker"><T k="ws.kicker">Talleres</T></p>
              <h2 id="ws-title"><T k="ws.title">Talentos que se descubren en horario escolar</T></h2>
            </div>
            <p className="tagnote"><Icon id="i-check" /><T k="ws.free">Todos sin costo adicional</T></p>
          </div>
          <div className="tabs" role="tablist">
            <button role="tab" id="tab-ini" aria-selected={tab === 'inicial'} aria-controls="panel-ini" onClick={() => setTab('inicial')}><T k="lvl.ini.name">Inicial</T></button>
            <button role="tab" id="tab-pri" aria-selected={tab === 'primaria'} aria-controls="panel-pri" onClick={() => setTab('primaria')}><T k="lvl.pri.name">Primaria</T></button>
          </div>
          <div className="ws" role="tabpanel" id="panel-ini" hidden={tab !== 'inicial'}>
            <div className="ws__grid ws__grid--row">
              <div className="wcard"><span className="t-navy"><Icon id="i-cpu" /></span><b>Edubótika</b><small><T k="ws.robot">Robótica y pensamiento lógico</T></small></div>
              <div className="wcard"><span className="t-red"><Icon id="i-star" /></span><b>Ballet</b><small><T k="ws.ballet">Postura, ritmo y expresión</T></small></div>
              <div className="wcard"><span className="t-green"><Icon id="i-shield" /></span><b>Taekwondo</b><small><T k="ws.tkd">Disciplina y coordinación</T></small></div>
              <div className="wcard"><span className="t-yellow"><Icon id="i-chef" /></span><b>Minichef</b><small><T k="ws.chef">Hábitos y alimentación sana</T></small></div>
            </div>
            <div className="mosaic mosaic--large mosaic--inicial">
              <figure className="mosaic__a">
                <img src={ASSETS + '/real/inicial-actividades.jpg'} alt={lang === 'en' ? 'Preschool children exploring learning games' : 'Niños de Inicial explorando juegos de aprendizaje'} width={819} height={1024} style={{ objectPosition: 'center 35%' }} />
                <figcaption><T k="ws.capPlay">Exploración</T></figcaption>
              </figure>
              <figure className="mosaic__b">
                <img src={ASSETS + '/real/taller-minichef.jpg'} alt={lang === 'en' ? 'Preschool Mini Chef workshop' : 'Niñas de Inicial en el taller Minichef'} width={1024} height={578} style={{ objectPosition: 'center 45%' }} />
                <figcaption>Minichef</figcaption>
              </figure>
              <figure className="mosaic__c">
                <img src={ASSETS + '/real/inicial-edubotika-bloques.jpg'} alt={lang === 'en' ? EN['ws.altIni'] : 'Niños de Inicial armando robots en Edubótika'} width={1024} height={768} style={{ objectPosition: 'center 40%' }} />
                <figcaption>Edubótika</figcaption>
              </figure>
              <figure className="mosaic__d mosaic__d--fusion">
                <img src={ASSETS + '/real/taller-computo.jpg'} alt={lang === 'en' ? EN['ws.altComp'] : 'Alumnos en la sala de cómputo programando y armando robots'} width={1600} height={700} style={{ objectPosition: 'center center' }} />
                <figcaption><T k="ws.capComp">Cómputo</T></figcaption>
              </figure>
            </div>
          </div>
          <div className="ws" role="tabpanel" id="panel-pri" hidden={tab !== 'primaria'}>
            <div className="ws__grid ws__grid--row ws__grid--pri">
              <div className="wcard"><span className="t-navy"><Icon id="i-cpu" /></span><b>Edubótika</b><small><T k="ws.robot">Robótica y pensamiento lógico</T></small></div>
              <div className="wcard"><span className="t-red"><Icon id="i-mic" /></span><b><T k="ws.sing">Canto</T></b><small><T k="ws.singS">Voz y confianza escénica</T></small></div>
              <div className="wcard"><span className="t-yellow"><Icon id="i-music" /></span><b><T k="ws.music">Música</T></b><small><T k="ws.musicS">Ritmo e instrumentos</T></small></div>
              <div className="wcard"><span className="t-green"><Icon id="i-monitor" /></span><b><T k="ws.comp">Computación</T></b><small><T k="ws.compS">Habilidades digitales</T></small></div>
              <div className="wcard"><span className="t-yellow"><Icon id="i-users" /></span><b><T k="ws.speak">Oratoria</T></b><small><T k="ws.speakS">Hablar en público</T></small></div>
            </div>
            <div className="mosaic mosaic--large mosaic--primaria">
              <figure className="mosaic__a mosaic__a--ciencia">
                <img src={ASSETS + '/real/primaria-ciencia.jpg'} alt={lang === 'en' ? 'Primary students learning anatomy in the science lab' : 'Alumnos de Primaria aprendiendo anatomía en el laboratorio'} width={430} height={433} />
                <figcaption><T k="ws.capLab">Ciencia</T></figcaption>
              </figure>
              <figure className="mosaic__b">
                <img src={ASSETS + '/real/primaria-danza.jpg'} alt={lang === 'en' ? 'Primary students in a folk dance rehearsal' : 'Alumnas de Primaria ensayando danza'} width={1024} height={576} style={{ objectPosition: 'center 40%' }} />
                <figcaption><T k="ws.capDance">Danza</T></figcaption>
              </figure>
              <figure className="mosaic__c">
                <img src={ASSETS + '/real/primaria-pizarra.jpg'} alt={lang === 'en' ? 'Primary student using the interactive whiteboard' : 'Alumna de Primaria en la pizarra interactiva'} width={451} height={502} style={{ objectPosition: 'center 40%' }} />
                <figcaption><T k="ws.capBoard">Pizarra interactiva</T></figcaption>
              </figure>
              <figure className="mosaic__d">
                <img src={ASSETS + '/real/primaria-deporte.jpg'} alt={lang === 'en' ? 'Primary students playing sports in the school court' : 'Alumnos de Primaria jugando deporte en la cancha'} width={1024} height={768} style={{ objectPosition: 'center 45%' }} />
                <figcaption><T k="ws.capSport">Deporte</T></figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="admision" aria-labelledby="adm-title">
        <div className="wrap admission">
          <div className="admission__info">
            <p className="kicker"><T k="adm.kicker">Admisión 2027</T></p>
            <h2 id="adm-title"><T k="adm.title">Tres pasos para ser parte de Santa Marta</T></h2>
            <ol className="steps">
              <li className="step"><span className="step__n">1</span><div><h3><T k="adm.s1">Evaluación psicológica</T></h3><p><T k="adm.s1p">Coordina la fecha con nuestra área de Admisión. Es breve y pensada para la edad del niño.</T></p></div></li>
              <li className="step"><span className="step__n">2</span><div><h3><T k="adm.s2">Cédula de admisión</T></h3><p><T k="adm.s2p">Completa la cédula en línea con los datos del estudiante y del apoderado.</T></p><a className="link" href="https://santamartaschool8.systeme.io/matricula" target="_blank" rel="noopener"><T k="adm.s2cta">Completar cédula</T><Icon id="i-ext" /></a></div></li>
              <li className="step"><span className="step__n">3</span><div><h3><T k="adm.s3">Matrícula</T></h3><p><T k="adm.s3p">Te enviamos el enlace de matrícula para confirmar la vacante.</T></p></div></li>
            </ol>
            <ul className="perks">
              <li><Icon id="i-check" /><T k="adm.p1">Sin cuotas extraordinarias</T></li>
              <li><Icon id="i-check" /><T k="adm.p2">S/ 20 de descuento desde el 2.º hermano</T></li>
              <li><Icon id="i-check" /><T k="adm.p3">Talleres incluidos en la pensión</T></li>
            </ul>
          </div>
          <form className="card form" id="admForm" noValidate onSubmit={submit}>
            <div className="form__head">
              <span className="form__ic"><Icon id="i-send" /></span>
              <div><h3><T k="form.title">Solicita información</T></h3><p><T k="form.sub">Te respondemos por WhatsApp en horario escolar.</T></p></div>
            </div>
            <label className="field"><span><T k="form.name">Nombre del apoderado</T></span><input name="name" autoComplete="name" required minLength={2} /></label>
            <div className="field-row">
              <label className="field"><span><T k="form.phone">Celular / WhatsApp</T></span><input name="phone" type="tel" autoComplete="tel" required pattern="[0-9 +()-]{7,}" /></label>
              <label className="field"><span><T k="form.grade">Grado al que postula</T></span>
                <select name="grade" required defaultValue="">
                  <option value="">{lang === 'en' ? EN['form.choose'] : 'Elige un grado'}</option>
                  <optgroup label={lang === 'en' ? EN['lvl.ini.name'] : 'Inicial'}><option>Inicial 3 años</option><option>Inicial 4 años</option><option>Inicial 5 años</option></optgroup>
                  <optgroup label={lang === 'en' ? EN['lvl.pri.name'] : 'Primaria'}><option>1.º</option><option>2.º</option><option>3.º</option><option>4.º</option><option>5.º</option><option>6.º</option></optgroup>
                </select>
              </label>
            </div>
            <label className="field"><span><T k="form.email">Correo (opcional)</T></span><input name="email" type="email" autoComplete="email" /></label>
            <label className="check"><input type="checkbox" name="visit" /><span><T k="form.visit">Quiero agendar una visita guiada</T></span></label>
            <button className="btn btn--red btn--block btn--lg" type="submit"><Icon id="i-whatsapp" /><T k="form.submit">Enviar por WhatsApp</T></button>
            <p className={'form__note' + (noteError ? ' is-error' : '')} role="status">{note || (lang === 'en' ? EN['form.note'] : 'Al enviar, se abrirá WhatsApp con tu mensaje listo para revisar.')}</p>
          </form>
        </div>
      </section>

      <section className="section" id="comunicados" aria-labelledby="notices-title">
        <div className="wrap">
          <div className="head head--split">
            <div>
              <p className="kicker"><T k="notices.kicker">Para familias</T></p>
              <h2 id="notices-title"><T k="notices.title">Comunicados y agenda</T></h2>
            </div>
            {!agendaDesdeIntranet ? <span className="demo-tag"><T k="demo">Datos de ejemplo</T></span> : null}
          </div>
          <div className="notices">
            <div className="notices__list">
              <div className="chips" role="group">
                {(['todos', 'inicial', 'primaria'] as const).map((id) => (
                  <button key={id} type="button" className="chip" aria-pressed={filtro === id} onClick={() => setFiltro(id)}>{id === 'todos' ? (lang === 'en' ? EN['filter.all'] : 'Todos') : js.nivel[id]}</button>
                ))}
              </div>
              <ul className="nlist">
                {shown.map((c: Comunicado) => (
                  <li className="nitem" key={c.id}>
                    <time className="nitem__date" dateTime={c.fecha}><b>{fmt(c.fecha, lang, { day: '2-digit' })}</b><span>{fmt(c.fecha, lang, { month: 'short' }).replace('.', '')}</span></time>
                    <div className="nitem__body">
                      <span className={'tag tag--' + c.nivel}>{js.nivel[c.nivel]}</span>
                      <h3>{txt(c.titulo, lang)}</h3>
                      <p>{txt(c.resumen, lang)}</p>
                    </div>
                    {c.adjunto ? <a className="nitem__file" href={c.adjunto}><Icon id="i-download" /><span>PDF</span></a> : null}
                  </li>
                ))}
              </ul>
              {shown.length === 0 ? <p className="empty"><T k="notices.empty">No hay comunicados para este nivel.</T></p> : null}
              <a className="link" href="/calendarizacion"><T k="notices.all">Ver archivo de comunicados</T><Icon id="i-arrow" /></a>
            </div>
            <aside className="agenda card" id="agenda">
              <h3><Icon id="i-cal" /><T k="nav.agenda">Agenda escolar</T></h3>
              <ol className="elist">
                {agenda.map((ev) => (
                  <li className={'eitem eitem--' + ev.nivel} key={ev.id}>
                    <time className="eitem__date" dateTime={ev.fecha}><b>{fmt(ev.fecha, lang, { day: '2-digit' })}</b><span>{fmt(ev.fecha, lang, { month: 'short' }).replace('.', '')}</span></time>
                    <div><b>{txt(ev.titulo, lang)}</b><small>{[ev.hora, txt(ev.lugar, lang)].filter(Boolean).join(' · ')}</small></div>
                  </li>
                ))}
              </ol>
              <a className="btn btn--ghost btn--block" href="/calendarizacion"><T k="agenda.full">Calendarización completa</T></a>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="noticias" aria-labelledby="news-title">
        <div className="wrap">
          <div className="head head--split">
            <div>
              <p className="kicker"><T k="news.kicker">Vida escolar</T></p>
              <h2 id="news-title"><T k="news.title">Noticias del colegio</T></h2>
            </div>
            <span className="demo-tag"><T k="demo">Datos de ejemplo</T></span>
          </div>
          <div className="news">
            {noticias.slice().sort((a, b) => Number(b.destacada) - Number(a.destacada)).map((nw, i) => (
              <article className={'ncard' + (i === 0 && nw.destacada ? ' ncard--feature' : '')} key={nw.id}>
                <a className="ncard__link" href={'/vida'}>
                  <div className="ncard__media"><img src={nw.imagen} alt="" style={nw.posicion ? { objectPosition: nw.posicion } : undefined} /></div>
                  <div className="ncard__body">
                    <p className="ncard__meta"><span className="tag">{txt(nw.categoria, lang)}</span><time dateTime={nw.fecha}>{fmt(nw.fecha, lang, { day: 'numeric', month: 'long', year: 'numeric' })}</time></p>
                    <h3>{txt(nw.titulo, lang)}</h3>
                    <p>{txt(nw.resumen, lang)}</p>
                    <span className="link"><T k="news.read">Leer más</T><Icon id="i-arrow" /></span>
                  </div>
                </a>
              </article>
            ))}
          </div>
          <div className="center"><a className="btn btn--ghost" href="/vida"><T k="news.all">Ver todas las noticias</T></a></div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq">
          <div className="faq__intro">
            <div className="faq__copy">
              <p className="kicker"><T k="faq.kicker">Preguntas frecuentes</T></p>
              <h2 id="faq-title"><T k="faq.title">Lo que las familias nos preguntan</T></h2>
              <p><T k="faq.sub">¿No encuentras tu respuesta? Escríbenos y te ayudamos.</T></p>
            </div>
            <a className="btn btn--navy" href={'https://wa.me/' + datos.whatsapp} target="_blank" rel="noopener"><Icon id="i-whatsapp" /><T k="faq.cta">Preguntar por WhatsApp</T></a>
          </div>
          <div className="faq__list">
            {faqsVista.map((item, i) => (
              <details key={i} className={`faq-item faq-item--${(i % 5) + 1}`}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact" id="contacto" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="head">
            <p className="kicker kicker--light"><T k="contact.kicker">Contacto</T></p>
            <h2 id="contact-title"><T k="contact.title">Estamos para ayudarte</T></h2>
          </div>
          <div className="contact__grid">
            <div className="ccards">
              <a className="ccard ccard--wa" href={'https://wa.me/' + datos.whatsapp} target="_blank" rel="noopener">
                <span className="ccard__ic"><Icon id="i-whatsapp" /></span>
                <span><b>WhatsApp</b><small>{datos.telefonos[0]?.visible}</small></span><Icon id="i-arrow" className="ic ccard__go" />
              </a>
              <div className="ccard">
                <span className="ccard__ic"><Icon id="i-phone" /></span>
                <span><b><T k="contact.call">Llámanos</T></b><small className="phones">{datos.telefonos.map((p) => <a key={p.href} href={p.href}>{p.visible}</a>)}</small></span>
              </div>
              <a className="ccard" href={'mailto:' + datos.correo}>
                <span className="ccard__ic"><Icon id="i-mail" /></span>
                <span><b><T k="contact.mail">Correo</T></b><small>{datos.correo}</small></span><Icon id="i-arrow" className="ic ccard__go" />
              </a>
              <a className="ccard" href={datos.mapa} target="_blank" rel="noopener">
                <span className="ccard__ic"><Icon id="i-pin" /></span>
                <span><b><T k="contact.visit">Visítanos</T></b><small>{datos.direccion}</small></span><Icon id="i-arrow" className="ic ccard__go" />
              </a>
              <div className="quick">
                <a href="#admision"><Icon id="i-cal" /><T k="contact.tour">Visita guiada</T></a>
                <a href="/trabaja-con-nosotros"><Icon id="i-users" /><T k="contact.jobs">Trabaja con nosotros</T></a>
                <a href="/libro-de-reclamaciones"><Icon id="i-file" /><T k="footer.complaints">Libro de Reclamaciones</T></a>
              </div>
            </div>
            <div className="map">
              <iframe title={lang === 'en' ? EN['contact.mapTitle'] : 'Mapa: Santa Marta School, Comas'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Santa+Marta+School+Jr.+Los+Pinos+298+Comas&z=17&output=embed" />
              <a className="map__open" href={datos.mapa} target="_blank" rel="noopener"><Icon id="i-pin" /><T k="contact.openMap">Abrir en Google Maps</T><Icon id="i-ext" /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
