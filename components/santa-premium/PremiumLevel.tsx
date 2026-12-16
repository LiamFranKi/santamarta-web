'use client'

import { FiBookOpen, FiMonitor, FiMusic, FiSmile } from 'react-icons/fi'
import { COPIA } from '@/components/santamarta/copia'
import { copy } from './copy'
import { useSms } from '@/components/santamarta/SantaMartaMarco'
import { levelPhotos } from './settings'

const levels = {
  inicial: { index: 0, kicker: 'dIniK', title: 'dIniT', intro: 'dIniP', experiences: 'experiencias', points: ['i1', 'i2', 'i3', 'i4'], note: 'iNota' },
  primaria: { index: 1, kicker: 'dPriK', title: 'dPriT', intro: 'dPriP', experiences: 'explorar', points: ['p1', 'p2', 'p3', 'p4'], note: 'pNota' },
} as const

const features = [
  { photo: levelPhotos.computo, icon: FiMonitor, tone: 'sky',
    es: ['Cómputo', 'El uso guiado de las computadoras ayuda a los estudiantes a practicar habilidades digitales y explorar ideas.'],
    en: ['Computing', 'Guided computer use helps students practise digital skills and explore ideas.'] },
  { photo: levelPhotos.ballet, icon: FiMusic, tone: 'rose',
    es: ['Ballet', 'La música y el movimiento favorecen la coordinación, la expresión corporal y el trabajo en grupo.'],
    en: ['Ballet', 'Music and movement encourage coordination, self-expression and teamwork.'] },
  { photo: levelPhotos.alimentacion, icon: FiSmile, tone: 'mint',
    es: ['Alimentación saludable', 'Una alimentación variada acompaña el bienestar y los hábitos de cuidado desde la infancia.'],
    en: ['Healthy eating', 'A varied diet supports well-being and helps children develop healthy habits.'] },
] as const

const labels = {
  es: { activities: 'Actividades y bienestar', other: 'También en Santa Marta' },
  en: { activities: 'Activities and well-being', other: 'Also at Santa Marta' },
}

export default function PremiumLevel({ level }: { level: keyof typeof levels }) {
  const { lang } = useSms()
  const t = COPIA[lang]
  const home = copy[lang]
  const content = levels[level]
  const other = level === 'inicial' ? 'primaria' : 'inicial'
  const base = lang === 'en' ? '/en' : '/'
  const detail = level === 'inicial' ? levelPhotos.juegos : levelPhotos.primariaDetail

  return (
    <article className={'sm-level-page sm-level-page-' + level}>
      <section className="sm-level-hero" aria-labelledby="sm-level-title">
        <div className="sm-wrap sm-level-hero-grid">
          <div className="sm-level-hero-copy">
            <p className="sm-level-eyebrow"><FiBookOpen aria-hidden /> {t[content.kicker]} · {home.levels[content.index].range}</p>
            <h1 id="sm-level-title">{t[content.title]}</h1>
            <p>{t[content.intro]}</p>
            <a className="sm-button sm-primary" href={base + '#admision'}>{home.admission}</a>
          </div>
          <figure className="sm-level-hero-picture">
            <img src={levelPhotos[level]} alt="" fetchPriority="high" />
          </figure>
        </div>
      </section>
      <div className="sm-wrap sm-level-sections">
        <section className="sm-level-experiences" aria-labelledby="sm-experiences-title">
          <figure className="sm-level-experience-picture">
            <img src={detail} alt="" loading="lazy" />
          </figure>
          <div>
            <h2 id="sm-experiences-title">{t[content.experiences]}</h2>
            <ul>{content.points.map((point) => <li key={point}>{t[point]}</li>)}</ul>
          </div>
        </section>
        <section className="sm-level-activities" aria-labelledby="sm-activities-title">
          <h2 id="sm-activities-title">{labels[lang].activities}</h2>
          {features.map(({ photo, icon: Icon, tone, ...translations }) => {
            const [title, description] = translations[lang]
            return (
              <article className={'sm-level-activity sm-level-activity-' + tone} key={photo}>
                <figure>
                  <img src={photo} alt="" loading="lazy" />
                </figure>
                <div><Icon aria-hidden /><h3>{title}</h3><p>{description}</p></div>
              </article>
            )
          })}
        </section>
        <div className="sm-level-next">
          <div><p>{t[content.note]}</p><a className="sm-button sm-primary" href="/admision">{t['consultar']}</a></div>
          <div><p>{labels[lang].other}</p><a className="sm-text-link" href={'/niveles/' + other}>{home.levels[levels[other].index].explore}</a></div>
        </div>
      </div>
    </article>
  )
}
