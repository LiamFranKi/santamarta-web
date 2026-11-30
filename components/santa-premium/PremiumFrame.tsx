'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { FiBookOpen, FiGrid, FiHome, FiLayers, FiMail, FiUsers, FiChevronDown, FiLock, FiMapPin, FiMenu, FiMoon, FiPhone, FiMessageCircle, FiSun, FiX } from 'react-icons/fi'
import { COPIA } from '@/components/santamarta/copia'
import { SmsCtx } from '@/components/santamarta/SantaMartaMarco'
import { copy, type Language } from './copy'
import { school } from './settings'
import MobileDock from './MobileDock'
import './premium.css'
import './premium-v2.css'

const levelIds = ['inicial', 'primaria']
const legacyData = {
  nombre: school.name, marca: 'Santa Marta', logo: school.logo, intranetUrl: school.intranet,
  telefonos: school.phones.map((visible) => ({ visible, digitos: visible.replaceAll(' ', ''), href: 'tel:+51' + visible.replaceAll(' ', '') })),
  whatsapp: school.whatsapp, correo: school.email, direccion: school.address,
  facebook: school.social[0][1], mapa: school.map,
}

const PremiumContext = createContext({ lang: 'es' as Language, night: false })
export const usePremium = () => useContext(PremiumContext)

function Brand({ href }: { href: string }) {
  return <a className="sm-brand" href={href} aria-label={school.name}>
    <img src={school.logo} alt="" width="50" height="50" />
    <span>Santa Marta <small>School</small></span>
  </a>
}

export default function PremiumFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const router = useRouter()
  const isHome = path === '/' || path === '/en'
  const isLevelPage = levelIds.some((id) => path === '/niveles/' + id)
  const [preferredLanguage, setPreferredLanguage] = useState<Language>('es')
  const lang = isHome ? (path === '/en' ? 'en' : 'es') : preferredLanguage
  const [night, setNight] = useState(false)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [hovered, setHovered] = useState(false)
  const levels = pinned || hovered
  const closeLevels = () => { setPinned(false); setHovered(false) }
  const levelButton = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const t = copy[lang]
  const base = lang === 'en' ? '/en' : '/'
  const section = (id: string) => isHome ? '#' + id : base + '#' + id
  const close = () => { setMenu(false); closeLevels() }

  useEffect(() => {
    try {
      setNight(localStorage.getItem('sms-theme') === 'night')
      setPreferredLanguage(localStorage.getItem('sms-language') === 'en' ? 'en' : 'es')
    } catch { /* Browser storage can be disabled. */ }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.smsTheme = night ? 'night' : 'day'
  }, [lang, night])

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  function language(next: Language) {
    setPreferredLanguage(next)
    try { localStorage.setItem('sms-language', next) } catch { /* Keep the in-page preference. */ }
    if (isHome) {
      const url = next === 'en' ? '/en' : '/'
      router.replace(url + location.search + location.hash, { scroll: false })
    }
  }

  function theme() {
    const next = !night
    setNight(next)
    try { localStorage.setItem('sms-theme', next ? 'night' : 'day') } catch { /* Keep the in-page preference. */ }
  }

  return (
    <PremiumContext.Provider value={{ lang, night }}>
      <SmsCtx.Provider value={{ lang, setLang: language, t: (key) => COPIA[lang][key], datos: legacyData }}>
        <div lang={lang} className={'sm-site' + (night ? ' sm-night' : '') + (isHome ? ' sm-home' : '')}>
          <a className="sm-skip" href="#contenido">{t.skip}</a>
          <header className={'sm-header' + (scrolled ? ' sm-header-floating' : '')} onKeyDown={(event) => {
            if (event.key !== 'Escape') return
            if (levels) { closeLevels(); levelButton.current?.focus() }
            else if (menu) { setMenu(false); menuButton.current?.focus() }
          }}>
            <div className={'sm-nav sm-wrap' + (menu ? ' sm-nav-open' : '')}>
              <Brand href={section('inicio')} />
              <nav className={'sm-links' + (menu ? ' sm-menu-open' : '')} id="sm-nav" aria-label={t.menu}>
                <a className={isHome ? 'sm-current' : ''} href={section('inicio')} onClick={close}><FiHome className="sm-nav-icon" aria-hidden />{t.nav[0]}</a>
                <a href={section('nosotros')} onClick={close}><FiUsers className="sm-nav-icon" aria-hidden />{t.nav[1]}</a>
                <div className="sm-level-menu"
                  onPointerEnter={(event) => { if (event.pointerType === 'mouse' && !menu) setHovered(true) }}
                  onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false) }}
                  onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeLevels() }}>
                  <button ref={levelButton} type="button" aria-expanded={levels} aria-controls="sm-level-links"
                    onClick={() => { if (pinned) closeLevels(); else setPinned(true) }}><FiLayers className="sm-nav-icon" aria-hidden />{t.nav[2]} <FiChevronDown className="sm-nav-chevron" aria-hidden /></button>
                  <div id="sm-level-links" className="sm-dropdown" hidden={!levels}>
                    {levelIds.map((id, i) => <a key={id} href={'/niveles/' + id} aria-current={path === '/niveles/' + id ? 'page' : undefined} onClick={close}>{i === 0 ? <FiGrid className="sm-nav-icon" aria-hidden /> : <FiBookOpen className="sm-nav-icon" aria-hidden />}{t.levels[i].name}</a>)}
                  </div>
                </div>
                <a href={section('contacto')} onClick={close}><FiMail className="sm-nav-icon" aria-hidden />{t.nav[3]}</a>
                <a className="sm-mobile-intranet" href={school.intranet} onClick={close} target="_blank" rel="noreferrer"><FiLock aria-hidden /> Intranet</a>
              </nav>
              <div className="sm-controls">
                <a className="sm-intranet" href={school.intranet} target="_blank" rel="noreferrer"><FiLock aria-hidden /> <span>Intranet</span></a>
                <button className="sm-control sm-language" type="button" aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'} onClick={() => language(lang === 'es' ? 'en' : 'es')}>{lang === 'es' ? 'EN' : 'ES'}</button>
                <button className="sm-control sm-theme" type="button" aria-label={t.theme[night ? 1 : 0]} onClick={theme}>{night ? <FiSun aria-hidden /> : <FiMoon aria-hidden />}</button>
                <button className="sm-control sm-menu-trigger" type="button" ref={menuButton} aria-expanded={menu} aria-controls="sm-nav" aria-label={t.menu} onClick={() => { setMenu(!menu); closeLevels() }}>{menu ? <FiX aria-hidden /> : <FiMenu aria-hidden />}</button>
              </div>
            </div>
          </header>
          <main id="contenido" className={isHome || isLevelPage ? undefined : 'sms sm-legacy'}>{children}</main>
          <footer className="sm-footer" id="contacto">
            <div className="sm-wrap sm-footer-grid">
              <div><Brand href={section('inicio')} /><p>{t.kicker}</p></div>
              <address>
                <h2>{t.nav[3]}</h2>
                <a href={school.map} target="_blank" rel="noreferrer"><FiMapPin aria-hidden /> <span>{school.address}</span></a>
                <div className="sm-phones">{legacyData.telefonos.map((phone) => <a key={phone.href} href={phone.href}><FiPhone aria-hidden /> {phone.visible}</a>)}</div>
                <a href={'mailto:' + school.email}><FiMail aria-hidden /> {school.email}</a>
                <a href={'https://wa.me/' + school.whatsapp} target="_blank" rel="noreferrer"><FiMessageCircle aria-hidden /> WhatsApp</a>
              </address>
              <div className="sm-footer-links">
                <a href="/libro-de-reclamaciones">{t.complaints}</a>
                <a href={section('preguntas-frecuentes')}>{t.faq}</a>
                {([[t.terms, school.policies.terms], [t.privacy, school.policies.privacy]] as const).map(([label, url]) =>
                  url ? <a key={label} href={url}>{label}</a> : <details key={label}><summary>{label}</summary><p>{t.legalPending} <a href={'mailto:' + school.email}>{school.email}</a></p></details>)}
              </div>
            </div>
            <div className="sm-wrap sm-footer-end">
              <span>© {school.year} {school.name}. {t.rights}</span>
              <div>{school.social.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}</div>
            </div>
          </footer>
          <MobileDock home={base} lang={lang} />
        </div>
      </SmsCtx.Provider>
    </PremiumContext.Provider>
  )
}

