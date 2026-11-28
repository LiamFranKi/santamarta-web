'use client'

import { useState, type FormEvent } from 'react'
import { FiArrowRight, FiBook, FiBookOpen, FiCalendar, FiEdit3, FiFileText, FiHeart, FiMail, FiPhone, FiPlayCircle, FiSend, FiStar, FiUser, FiUsers } from 'react-icons/fi'
import { copy } from './copy'
import { levelPhotos, school } from './settings'
import { usePremium } from './PremiumFrame'

const features = [FiStar, FiUsers, FiHeart, FiBookOpen]
const levels = [
  { id: 'inicial', icon: FiBook, detail: levelPhotos.juegos },
  { id: 'primaria', icon: FiBookOpen, detail: levelPhotos.primariaDetail },
] as const
const activities = [
  { image: levelPhotos.computo, es: 'Cómputo', en: 'Computing' },
  { image: levelPhotos.ballet, es: 'Ballet', en: 'Ballet' },
]
const fields = [
  { name: 'name', type: 'text', autocomplete: 'name', icon: FiUser },
  { name: 'email', type: 'email', autocomplete: 'email', icon: FiMail },
  { name: 'phone', type: 'tel', autocomplete: 'tel', icon: FiPhone },
]

function InformationForm() {
  const { lang } = usePremium()
  const t = copy[lang]
  const [errors, setErrors] = useState<boolean[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'failure'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const [name, email, phone] = fields.map((field) => String(values.get(field.name) ?? '').trim())
    const invalid = [name.length < 2, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), !/^\+?[\d ()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))]
    setErrors(invalid)
    setStatus('idle')
    const firstError = invalid.indexOf(true)
    if (firstError >= 0) {
      const input = form.elements.namedItem(fields[firstError].name)
      if (input instanceof HTMLInputElement) input.focus()
      return
    }

    if (!school.informationEndpoint) {
      const message = [t.message, ...[name, email, phone].map((value, i) => t.fields[i] + ': ' + value)].join('\n')
      window.open('https://wa.me/' + school.whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(school.informationEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, language: lang }),
      })
      const result = response.ok ? await response.json() : null
      if (result?.success !== true) throw new Error('Unconfirmed delivery')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('failure')
    }
  }

  return (
    <section className="sm-panel sm-form-panel" id="admision" aria-labelledby="sm-form-title">
      <div className="sm-form-heading">
        <span className="sm-icon sm-green"><FiFileText aria-hidden /></span>
        <div><h2 id="sm-form-title">{t.formTitle}</h2><p>{t.formIntro}</p></div>
      </div>
      <form onSubmit={submit} noValidate>
        {fields.map(({ name, type, autocomplete, icon: Icon }, i) =>
          <div className="sm-field" key={name}>
            <label><Icon aria-hidden />
              <span className="sr-only">{t.fields[i]}</span>
              <input required name={name} type={type} autoComplete={autocomplete} maxLength={[100, 254, 25][i]}
                placeholder={t.fields[i]} aria-invalid={Boolean(errors[i])}
                aria-describedby={errors[i] ? 'sm-error-' + name : undefined}
                onChange={() => setErrors((current) => current.map((error, index) => index === i ? false : error))} />
            </label>
            {errors[i] && <small id={'sm-error-' + name} className="sm-error">{t.validation[i]}</small>}
          </div>)}
        <button className="sm-button sm-primary" type="submit" disabled={status === 'sending'}><FiSend aria-hidden /> {status === 'sending' ? t.sending : t.submit}</button>
        <p className="sm-form-note">{school.informationEndpoint ? t.apiNote : t.formNote}</p>
        {(status === 'success' || status === 'failure') && <p role="status" className={status === 'failure' ? 'sm-error' : ''}>{t[status]}</p>}
      </form>
      <a className="sm-text-link" href={school.admission}>{t.officialForm} <FiArrowRight aria-hidden /></a>
    </section>
  )
}

export default function PremiumHome() {
  const { lang, night } = usePremium()
  const t = copy[lang]
  return (
    <>
      <section className="sm-hero" id="inicio" aria-labelledby="sm-title">
        <div className="sm-hero-media" aria-hidden="true">
          <picture>
            <source media="(max-width: 760px)" width={1024} height={764} srcSet={night ? school.mobileNight : school.mobileDay} />
            <img src={night ? school.night : school.day} width={1536} height={508} alt="" fetchPriority="high" />
          </picture>
        </div>
        <div className="sm-wrap sm-hero-inner">
          <div className="sm-hero-copy">
            <p className="sm-kicker">{t.kicker}</p>
            <h1 id="sm-title">{t.hero[0]}<br />{t.hero[1]} <em>{t.hero[2]}</em></h1>
            <p className="sm-lead">{t.lead}</p>
            <div className="sm-actions">
              <a className="sm-button sm-primary" href="#admision"><FiEdit3 aria-hidden /> {t.admission} <FiArrowRight aria-hidden /></a>
              <a className="sm-button sm-secondary" href="#nosotros"><FiPlayCircle aria-hidden /> {t.discover}</a>
            </div>
          </div>
        </div>
      </section>

      <div className="sm-wrap sm-content">
        <div className="sm-intro">
          <section className="sm-why" id="nosotros" aria-labelledby="sm-why-title">
            <h2 id="sm-why-title">{t.why}</h2>
            <p>{t.whyText}</p>
            <div className="sm-feature-grid">
              {features.map((Icon, i) => <article key={i} className={'sm-panel sm-feature sm-tone-' + i}>
                <span className="sm-icon"><Icon aria-hidden /></span>
                <h3>{t.features[i][0]}</h3>
                <p>{t.features[i][1]}</p>
              </article>)}
            </div>
          </section>
          <InformationForm />
        </div>

        <div className="sm-content-grid">
          <section className="sm-panel sm-module sm-levels" id="niveles" aria-labelledby="sm-levels-title">
            <h2 id="sm-levels-title">{t.levelsTitle}</h2>
            <div className="sm-level-grid">{levels.map(({ id, icon: Icon, detail }, i) => {
              const level = t.levels[i]
              return (
                <article className={'sm-level-card sm-level-' + i} key={id} id={id}>
                  <div className="sm-level-montage">
                    <img className="sm-level-photo" src={levelPhotos[id]} alt="" loading="lazy" />
                    <img className="sm-level-detail" src={detail} alt="" loading="lazy" />
                  </div>
                  <div className="sm-level-copy">
                    <p className="sm-level-range"><Icon aria-hidden /> {level.range}</p>
                    <h3>{level.title}</h3>
                    <p>{level.description}</p>
                    <ul>{level.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                    <a className="sm-level-link" href={'/niveles/' + id}>{level.explore} <FiArrowRight aria-hidden /></a>
                  </div>
                </article>
              )
            })}
            </div>
          </section>
          <section className="sm-panel sm-module sm-facilities" aria-labelledby="sm-facilities-title">
            <h2 id="sm-facilities-title">{t.facilities}</h2>
            <div className="sm-photo-grid sm-school-gallery">
              <figure className="sm-school-life">
                <img src={school.schoolLife} alt="" loading="lazy" />
                <figcaption>{t.schoolLife}</figcaption>
              </figure>
              <div className="sm-activity-photos">
                {activities.map((activity) => (
                  <figure key={activity.image}>
                    <img src={activity.image} alt="" loading="lazy" />
                    <figcaption>{activity[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
          <section className="sm-panel sm-module">
            <h2>{t.news}</h2>
            <div className="sm-news"><FiCalendar aria-hidden /><div><p>{t.updates}</p><a className="sm-text-link" href={school.social[0][1]}>{t.channels} <FiArrowRight aria-hidden /></a></div></div>
          </section>
          <section className="sm-panel sm-module sm-faq" id="preguntas-frecuentes">
            <h2>{t.faq}</h2>
            {t.questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section>
        </div>
      </div>
    </>
  )
}

