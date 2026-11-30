'use client'

import { useState, type FormEvent } from 'react'
import { FiArrowRight, FiBookOpen, FiBox, FiCalendar, FiFileText, FiGlobe, FiGrid, FiHeart, FiTool, FiMail, FiMonitor, FiMusic, FiPhone, FiPlayCircle, FiSend, FiUser, FiUsers } from 'react-icons/fi'
import { copy } from './copy'
import { levelPhotos, school } from './settings'
import { usePremium } from './PremiumFrame'

const features = [
  { icon: FiBookOpen, href: '/nosotros' },
  { icon: FiUsers, href: '/equipo' },
  { icon: FiHeart, href: '/nosotros#psicologia' },
  { icon: FiUsers, href: '/nosotros#familias' },
  { icon: FiGlobe, href: '/niveles/primaria' },
  { icon: FiTool, href: '/vida' },
]
const levels = [{ id: 'inicial', icon: FiGrid }, { id: 'primaria', icon: FiBookOpen }]
const activities = [
  { image: levelPhotos.computo, icon: FiMonitor },
  { image: levelPhotos.ballet, icon: FiMusic },
  { image: levelPhotos.juegos, icon: FiBox },
  { image: school.schoolLife, icon: FiUsers },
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
  const banner = night ? school.night : school.day
  const t = copy[lang]
  return (
    <>
      <section className="sm-hero sm-v2-hero" id="inicio" aria-labelledby="sm-title">
        <div className="sm-hero-media" aria-hidden="true">
          <picture>
            <img src={banner} width={1536} height={508} alt="" fetchPriority="high" />
          </picture>
        </div>
        <span className="sm-v2-ribbons" aria-hidden="true" />
        <div className="sm-wrap sm-hero-inner">
          <div className="sm-hero-copy">
            <p className="sm-kicker">{t.kicker}</p>
            <h1 id="sm-title">{t.hero[0]}<br />{t.hero[1]} <em>{t.hero[2]}</em></h1>
            <p className="sm-lead">{t.lead}</p>
            <div className="sm-actions">
              <a className="sm-button sm-primary" href="#admision"><FiSend aria-hidden /> {t.admission} <FiArrowRight aria-hidden /></a>
              <a className="sm-button sm-secondary" href="#nosotros"><FiPlayCircle aria-hidden /> {t.discover}</a>
            </div>
          </div>
        </div>
      </section>

      <div className="sm-wrap sm-v2-content">
        <section className="sm-v2-features" id="nosotros" aria-label={t.why}>
          {[...t.features, t.bilingual, t.workshops].map(([title, description], index) => {
            const { icon: Icon, href } = features[index]
            return (
              <a key={href} className={'sm-v2-feature sm-v2-tone-' + index} href={href}>
                <Icon className="sm-v2-feature-icon" aria-hidden />
                <div><h2>{title}</h2><p>{description}</p></div>
                <FiArrowRight className="sm-v2-arrow" aria-hidden />
              </a>
            )
          })}
        </section>
        <div className="sm-v2-showcase">
          <section className="sm-v2-levels" id="niveles" aria-labelledby="sm-levels-title">
            <h2 id="sm-levels-title">{t.levelsTitle}</h2>
            <p>{t.levelsIntro}</p>
            {levels.map(({ id, icon: Icon }, index) => (
              <a key={id} href={'/niveles/' + id}><Icon aria-hidden />{t.levels[index].name}<FiArrowRight className="sm-v2-arrow" aria-hidden /></a>
            ))}
          </section>
          <section className="sm-v2-life" aria-labelledby="sm-life-title">
            <h2 id="sm-life-title">{t.facilities}</h2>
            <div className="sm-v2-photos">
              {activities.map(({ image, icon: Icon }, index) => (
                <figure key={image}>
                  <img src={image} alt="" loading="lazy" />
                  <figcaption><Icon aria-hidden />{t.activities[index]}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
        <div className="sm-v2-callouts">
          <a className="sm-v2-callout sm-v2-news" href={school.social[0][1]}>
            <div><FiCalendar aria-hidden /><h2>{t.news}</h2><p>{t.updates}</p><FiArrowRight className="sm-v2-arrow" aria-hidden /></div>
            <img src={school.schoolLife} alt="" loading="lazy" />
          </a>
          <a className="sm-v2-callout sm-v2-contact" href="#contacto">
            <div><FiMail aria-hidden /><h2>{t.nav[3]}</h2><p>{t.contactIntro}</p><FiArrowRight className="sm-v2-arrow" aria-hidden /></div>
            <img src={levelPhotos.primaria} alt="" loading="lazy" />
          </a>
        </div>
        <div className="sm-v2-resources">
          <InformationForm />
          <section className="sm-panel sm-module sm-faq" id="preguntas-frecuentes">
            <h2>{t.faq}</h2>
            {t.questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section>
        </div>
      </div>
    </>
  )
}
