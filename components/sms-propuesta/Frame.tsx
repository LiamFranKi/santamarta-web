'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { COPIA, type ClaveSms } from '@/components/santamarta/copia'
import { SmsCtx } from '@/components/santamarta/SantaMartaMarco'
import type { DatosSantaMarta } from '@/lib/santamarta-datos'
import { ASSETS, EN, JS, type Lang } from './copy'
import { Icon, Sprite } from './Icons'
import './propuesta.css'
import '@/components/santamarta/santamarta.css'
import '@/components/santa-premium/premium.css'
import '@/components/santa-premium/premium-v2.css'

const FrameCtx = createContext({ lang: 'es' as Lang, home: '/' })
export const usePropuesta = () => useContext(FrameCtx)

export function T({ k, children }: { k: string; children: React.ReactNode }) {
  const { lang } = usePropuesta()
  if (lang === 'es') return <>{children}</>
  const html = EN[k]
  if (html == null) return <>{children}</>
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

export default function Frame({
  children,
  datos,
}: {
  children: React.ReactNode
  datos: DatosSantaMarta
}) {
  const path = usePathname()
  const router = useRouter()
  const isHome = path === '/' || path === '/en'
  const [lang, setLangState] = useState<Lang>(path === '/en' ? 'en' : 'es')
  const [dark, setDark] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [sheet, setSheet] = useState<string | null>(null)
  const [drop, setDrop] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [hiddenDock, setHiddenDock] = useState(false)
  const [spy, setSpy] = useState('inicio')
  const home = lang === 'en' ? '/en' : '/'
  const href = (id: string) => (isHome ? '#' + id : home + '#' + id)
  const js = JS[lang]
  const phone = datos.telefonos[0]
  const intranet = datos.intranetUrl.includes('/login') ? datos.intranetUrl : datos.intranetUrl.replace(/\/?$/, '/') + 'login'

  useEffect(() => {
    try {
      const storedLang = localStorage.getItem('sms-lang')
      if (path === '/en') setLangState('en')
      else if (path === '/') setLangState('es')
      else if (storedLang === 'en') setLangState('en')
      const storedTheme = localStorage.getItem('sms-theme')
      const nextDark = storedTheme ? storedTheme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
      setDark(nextDark)
      document.documentElement.dataset.theme = nextDark ? 'dark' : 'light'
    } catch { /* almacenamiento desactivado */ }
  }, [path])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', dark ? '#081631' : '#0E2A6E')
  }, [lang, dark])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', drawer || Boolean(sheet))
    return () => document.body.classList.remove('no-scroll')
  }, [drawer, sheet])

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (!sheet && Math.abs(y - lastY) > 6) {
        setHiddenDock(y > lastY && y > 300 && window.innerHeight + y < document.body.scrollHeight - 40)
        lastY = y
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sheet])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !isHome) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setSpy(en.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main > section[id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [isHome, path])

  function setLang(next: Lang) {
    setLangState(next)
    try { localStorage.setItem('sms-lang', next) } catch { /* ignore */ }
    if (isHome) router.replace((next === 'en' ? '/en' : '/') + location.hash, { scroll: false })
  }

  function toggleTheme() {
    const next = !dark
    setDark(next)
    try { localStorage.setItem('sms-theme', next ? 'dark' : 'light') } catch { /* ignore */ }
  }

  const smsValue = useMemo(() => ({
    lang,
    setLang,
    t: (clave: ClaveSms) => COPIA[lang][clave],
    datos,
  }), [lang, datos])

  function Brand({ light }: { light?: boolean }) {
    return (
      <a className={'brand' + (light ? ' brand--light' : '')} href={href('inicio')} aria-label="Santa Marta School">
        <span className="brand__logo"><img src={datos.logo} alt="" width="40" height="48" /></span>
        <span className="brand__txt"><strong>Santa Marta School</strong><small><T k="brand.sub">Colegio Bilingüe · Comas</T></small></span>
      </a>
    )
  }

  return (
    <SmsCtx.Provider value={smsValue}>
      <FrameCtx.Provider value={{ lang, home }}>
        <div className="sms-propuesta" lang={lang}>
          <Sprite />
          <a className="skip" href="#contenido"><T k="skip">Ir al contenido</T></a>

          <div className="topbar" role="region" aria-label={lang === 'en' ? EN['topbar.label'] : 'Datos de contacto'}>
            <div className="wrap topbar__in">
              <div className="topbar__info">
                <a href={phone.href}><Icon id="i-phone" />{phone.visible}</a>
                <a href={'mailto:' + datos.correo}><Icon id="i-mail" />{datos.correo}</a>
                <a href={datos.mapa} target="_blank" rel="noopener"><Icon id="i-pin" /><span><T k="topbar.addr">Jr. Los Pinos 298, La Libertad · Comas</T></span></a>
              </div>
              <div className="topbar__social">
                <a href="https://www.facebook.com/santamartaschool" aria-label="Facebook" target="_blank" rel="noopener"><Icon id="i-facebook" /></a>
                <a href="https://www.instagram.com/santamartaschool" aria-label="Instagram" target="_blank" rel="noopener"><Icon id="i-instagram" /></a>
                <a href="https://www.tiktok.com/@santamartaschool" aria-label="TikTok" target="_blank" rel="noopener"><Icon id="i-tiktok" /></a>
                <a href="https://www.youtube.com/@santamartaschool1765" aria-label="YouTube" target="_blank" rel="noopener"><Icon id="i-youtube" /></a>
              </div>
            </div>
          </div>

          <header className={'header' + (scrolled ? ' is-scrolled' : '')} id="header">
            <div className="brandbar" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
            <div className="wrap header__in">
              <Brand />
              <nav className="nav" aria-label={lang === 'en' ? EN['nav.label'] : 'Principal'}>
                <a href={href('nosotros')}><T k="nav.about">Nosotros</T></a>
                <div className="nav__drop"
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') setDrop('niveles') }}
                  onPointerLeave={(e) => { if (e.pointerType === 'mouse') setDrop(null) }}>
                  <button type="button" aria-expanded={drop === 'niveles'} aria-controls="drop-niveles" onClick={() => setDrop(drop === 'niveles' ? null : 'niveles')}>
                    <T k="nav.levels">Niveles</T><Icon id="i-chev" className="ic ic--sm" />
                  </button>
                  <div className="nav__menu" id="drop-niveles" hidden={drop !== 'niveles'}>
                    <a href={href('nivel-inicial')} onClick={() => setDrop(null)}><span className="dot dot--green" /><span><b><T k="lvl.ini.name">Inicial</T></b><small><T k="lvl.ini.range">3, 4 y 5 años</T></small></span></a>
                    <a href={href('nivel-primaria')} onClick={() => setDrop(null)}><span className="dot dot--navy" /><span><b><T k="lvl.pri.name">Primaria</T></b><small><T k="lvl.pri.range">1.º a 6.º grado</T></small></span></a>
                    <a href={href('horarios')} onClick={() => setDrop(null)}><span className="dot dot--yellow" /><span><b><T k="nav.hours">Horarios</T></b><small><T k="nav.hoursSub">Ingreso y salida por nivel</T></small></span></a>
                    <span className="nav__sep" aria-hidden="true" />
                    <a href={href('ingles')} onClick={() => setDrop(null)}><span className="dot dot--red" /><span><b><T k="nav.english">Inglés</T></b><small><T k="nav.englishSub">10 horas semanales en Primaria</T></small></span></a>
                    <a href={href('talleres')} onClick={() => setDrop(null)}><span className="dot dot--green" /><span><b><T k="nav.workshops">Talleres</T></b><small><T k="nav.workshopsSub">Incluidos, sin costo adicional</T></small></span></a>
                  </div>
                </div>
                <div className="nav__drop"
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') setDrop('actualidad') }}
                  onPointerLeave={(e) => { if (e.pointerType === 'mouse') setDrop(null) }}>
                  <button type="button" aria-expanded={drop === 'actualidad'} aria-controls="drop-actualidad" onClick={() => setDrop(drop === 'actualidad' ? null : 'actualidad')}>
                    <T k="nav.news">Actualidad</T><Icon id="i-chev" className="ic ic--sm" />
                  </button>
                  <div className="nav__menu" id="drop-actualidad" hidden={drop !== 'actualidad'}>
                    <a href={href('comunicados')} onClick={() => setDrop(null)}><span className="dot dot--red" /><span><b><T k="nav.notices">Comunicados</T></b><small><T k="nav.noticesSub">Avisos oficiales para familias</T></small></span></a>
                    <a href={href('agenda')} onClick={() => setDrop(null)}><span className="dot dot--yellow" /><span><b><T k="nav.agenda">Agenda escolar</T></b><small><T k="nav.agendaSub">Próximas fechas</T></small></span></a>
                    <a href={href('noticias')} onClick={() => setDrop(null)}><span className="dot dot--navy" /><span><b><T k="nav.stories">Noticias</T></b><small><T k="nav.storiesSub">Lo que pasa en el colegio</T></small></span></a>
                  </div>
                </div>
                <a href={href('contacto')}><T k="nav.contact">Contacto</T></a>
              </nav>
              <div className="controls">
                <button className="iconbtn langbtn" type="button" lang={lang === 'es' ? 'en' : 'es'} aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'} onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>{lang === 'es' ? 'EN' : 'ES'}</button>
                <button className="iconbtn" type="button" id="themeToggle" aria-label={dark ? js.themeLight : js.themeDark} onClick={toggleTheme}>
                  <Icon id="i-moon" className="ic ic--moon" /><Icon id="i-sun" className="ic ic--sun" />
                </button>
                <a className="btn btn--ghost btn--sm btn--intranet hide-tablet" href={intranet} target="_blank" rel="noopener"><Icon id="i-lock" />Intranet</a>
                <a className="btn btn--red btn--sm hide-tablet" href={href('admision')}><T k="cta.admission">Admisión 2027</T></a>
                <button className="iconbtn show-tablet" type="button" aria-expanded={drawer} aria-controls="drawer" aria-label={lang === 'en' ? EN['menu.open'] : 'Abrir menú'} onClick={() => setDrawer(true)}><Icon id="i-menu" /></button>
              </div>
            </div>
          </header>

          <div className={'drawer' + (drawer ? ' is-open' : '')} id="drawer" hidden={!drawer}>
            <div className="drawer__panel" role="dialog" aria-modal="true" aria-label={lang === 'en' ? EN['menu.label'] : 'Menú'}>
              <div className="drawer__head">
                <Brand />
                <button className="iconbtn" type="button" aria-label={lang === 'en' ? EN['menu.close'] : 'Cerrar menú'} onClick={() => setDrawer(false)}><Icon id="i-x" /></button>
              </div>
              <nav className="drawer__nav" aria-label={lang === 'en' ? EN['nav.label'] : 'Principal'}>
                <p className="drawer__group"><T k="drawer.school">El colegio</T></p>
                <a href={href('nosotros')} onClick={() => setDrawer(false)}><Icon id="i-users" /><span><T k="nav.about">Nosotros</T></span></a>
                <a href={href('nivel-inicial')} onClick={() => setDrawer(false)}><Icon id="i-grid" /><span><T k="lvl.ini.title">Educación Inicial</T></span></a>
                <a href={href('nivel-primaria')} onClick={() => setDrawer(false)}><Icon id="i-book" /><span><T k="lvl.pri.title">Educación Primaria</T></span></a>
                <a href={href('horarios')} onClick={() => setDrawer(false)}><Icon id="i-clock" /><span><T k="nav.hours">Horarios</T></span></a>
                <p className="drawer__group"><T k="drawer.families">Familias</T></p>
                <a href={href('comunicados')} onClick={() => setDrawer(false)}><Icon id="i-bell" /><span><T k="nav.notices">Comunicados</T></span></a>
                <a href={href('agenda')} onClick={() => setDrawer(false)}><Icon id="i-cal" /><span><T k="nav.agenda">Agenda escolar</T></span></a>
                <a href={href('noticias')} onClick={() => setDrawer(false)}><Icon id="i-news" /><span><T k="nav.stories">Noticias</T></span></a>
                <a href={href('faq')} onClick={() => setDrawer(false)}><Icon id="i-smile" /><span><T k="nav.faq">Preguntas frecuentes</T></span></a>
                <a href={href('contacto')} onClick={() => setDrawer(false)}><Icon id="i-mail" /><span><T k="nav.contact">Contacto</T></span></a>
              </nav>
              <div className="drawer__foot">
                <a className="btn btn--red btn--block" href={href('admision')} onClick={() => setDrawer(false)}><Icon id="i-send" /><T k="cta.admission">Admisión 2027</T></a>
                <a className="btn btn--ghost btn--block" href={intranet} target="_blank" rel="noopener"><Icon id="i-lock" />Intranet</a>
              </div>
            </div>
          </div>

          <main id="contenido">
            {isHome ? children : <div className={'sms sms-inner' + (dark ? ' sm-night' : '')}>{children}</div>}
          </main>

          <footer className="footer">
            <div className="brandbar" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
            <div className="wrap footer__grid">
              <div className="footer__brand">
                <Brand light />
                <p><T k="footer.tag">Inicial y Primaria bilingüe. Más de 50 años formando niños con conocimiento, confianza y valores.</T></p>
                <div className="social">
                  <a href="https://www.facebook.com/santamartaschool" aria-label="Facebook" target="_blank" rel="noopener"><Icon id="i-facebook" /></a>
                  <a href="https://www.instagram.com/santamartaschool" aria-label="Instagram" target="_blank" rel="noopener"><Icon id="i-instagram" /></a>
                  <a href="https://www.tiktok.com/@santamartaschool" aria-label="TikTok" target="_blank" rel="noopener"><Icon id="i-tiktok" /></a>
                  <a href="https://www.youtube.com/@santamartaschool1765" aria-label="YouTube" target="_blank" rel="noopener"><Icon id="i-youtube" /></a>
                </div>
              </div>
              <nav aria-labelledby="f1"><h2 id="f1"><T k="drawer.school">El colegio</T></h2><a href={href('nosotros')}><T k="nav.about">Nosotros</T></a><a href={href('niveles')}><T k="nav.levels">Niveles</T></a><a href={href('ingles')}><T k="nav.english">Inglés</T></a><a href={href('talleres')}><T k="nav.workshops">Talleres</T></a><a href={href('admision')}><T k="cta.admission">Admisión 2027</T></a></nav>
              <nav aria-labelledby="f2"><h2 id="f2"><T k="drawer.families">Familias</T></h2><a href={href('comunicados')}><T k="nav.notices">Comunicados</T></a><a href="/calendarizacion"><T k="footer.calendar">Calendarización</T></a><a href="/lista-utiles"><T k="lvl.supplies">Lista de útiles</T></a><a href="/documentos"><T k="footer.docs">Documentos institucionales</T></a><a href={intranet} target="_blank" rel="noopener">Intranet</a></nav>
              <nav aria-labelledby="f3"><h2 id="f3"><T k="footer.help">Atención</T></h2><a href={href('contacto')}><T k="nav.contact">Contacto</T></a><a href="/preguntas-frecuentes"><T k="nav.faq">Preguntas frecuentes</T></a><a href="/trabaja-con-nosotros"><T k="contact.jobs">Trabaja con nosotros</T></a><a href="/libro-de-reclamaciones" className="complaints"><Icon id="i-file" /><span><T k="footer.complaints">Libro de Reclamaciones</T></span></a></nav>
            </div>
            <div className="wrap footer__end">
              <span>© 2027 I.E.P. Santa Marta School · <T k="footer.rights">Todos los derechos reservados.</T></span>
              <span>
                {datos && <><a href={'mailto:' + datos.correo}><T k="footer.privacy">Política de privacidad</T></a> · <a href={'mailto:' + datos.correo}><T k="footer.terms">Términos y condiciones</T></a></>}
              </span>
            </div>
          </footer>

          <div className={'sheet-backdrop' + (sheet ? ' is-open' : '')} hidden={!sheet} onClick={() => setSheet(null)} />

          <div className={'sheet' + (sheet === 'sheet-niveles' ? ' is-open' : '')} role="dialog" aria-modal="true" hidden={sheet !== 'sheet-niveles'}>
            <span className="sheet__grip" aria-hidden="true" />
            <h2><T k="nav.levels">Niveles</T></h2>
            <a className="sheet__item" href={href('nivel-inicial')} onClick={() => setSheet(null)}><span className="si t-green"><Icon id="i-grid" /></span><span><b><T k="lvl.ini.title">Educación Inicial</T></b><small><T k="lvl.ini.range">3, 4 y 5 años</T></small></span><Icon id="i-arrow" /></a>
            <a className="sheet__item" href={href('nivel-primaria')} onClick={() => setSheet(null)}><span className="si t-navy"><Icon id="i-book" /></span><span><b><T k="lvl.pri.title">Educación Primaria</T></b><small><T k="lvl.pri.range">1.º a 6.º grado</T></small></span><Icon id="i-arrow" /></a>
            <div className="sheet__row">
              <a href={href('horarios')} onClick={() => setSheet(null)}><Icon id="i-clock" /><span><T k="nav.hours">Horarios</T></span></a>
              <a href={href('ingles')} onClick={() => setSheet(null)}><Icon id="i-globe" /><span><T k="nav.english">Inglés</T></span></a>
              <a href={href('talleres')} onClick={() => setSheet(null)}><Icon id="i-star" /><span><T k="nav.workshops">Talleres</T></span></a>
            </div>
          </div>

          <div className={'sheet' + (sheet === 'sheet-contacto' ? ' is-open' : '')} role="dialog" aria-modal="true" hidden={sheet !== 'sheet-contacto'}>
            <span className="sheet__grip" aria-hidden="true" />
            <h2><T k="dock.talk">¿Cómo te ayudamos?</T></h2>
            <a className="sheet__item sheet__item--wa" href={'https://wa.me/' + datos.whatsapp} target="_blank" rel="noopener"><span className="si"><Icon id="i-whatsapp" /></span><span><b>WhatsApp</b><small><T k="dock.waSub">Respuesta más rápida</T></small></span><Icon id="i-ext" /></a>
            <a className="sheet__item" href={phone.href}><span className="si t-navy"><Icon id="i-phone" /></span><span><b><T k="dock.call">Llamar al colegio</T></b><small>{phone.visible}</small></span><Icon id="i-arrow" /></a>
            <div className="sheet__row">
              <a href={'mailto:' + datos.correo}><Icon id="i-mail" /><span><T k="contact.mail">Correo</T></span></a>
              <a href={datos.mapa} target="_blank" rel="noopener"><Icon id="i-pin" /><span><T k="dock.map">Cómo llegar</T></span></a>
              <a href={href('contacto')} onClick={() => setSheet(null)}><Icon id="i-users" /><span><T k="dock.more">Más datos</T></span></a>
            </div>
          </div>

          <nav className={'dock' + (hiddenDock ? ' is-hidden' : '')} aria-label={lang === 'en' ? EN['dock.label'] : 'Accesos rápidos'}>
            <a className={'dock__item' + (spy === 'inicio' ? ' is-active' : '')} href={href('inicio')}><Icon id="i-home" /><span><T k="dock.home">Inicio</T></span></a>
            <button className={'dock__item' + (['niveles', 'ingles', 'talleres'].includes(spy) ? ' is-active' : '')} type="button" aria-expanded={sheet === 'sheet-niveles'} onClick={() => setSheet(sheet === 'sheet-niveles' ? null : 'sheet-niveles')}><Icon id="i-grid" /><span><T k="nav.levels">Niveles</T></span></button>
            <a className={'dock__item dock__item--main' + (spy === 'admision' ? ' is-active' : '')} href={href('admision')}><span className="dock__fab"><Icon id="i-send" /></span><span><T k="dock.admission">Admisión</T></span></a>
            <a className={'dock__item' + (['comunicados', 'noticias'].includes(spy) ? ' is-active' : '')} href={href('comunicados')}><Icon id="i-bell" /><span><T k="dock.notices">Avisos</T></span></a>
            <button className={'dock__item' + (['contacto', 'faq'].includes(spy) ? ' is-active' : '')} type="button" aria-expanded={sheet === 'sheet-contacto'} onClick={() => setSheet(sheet === 'sheet-contacto' ? null : 'sheet-contacto')}><Icon id="i-whatsapp" /><span><T k="nav.contact">Contacto</T></span></button>
          </nav>
        </div>
      </FrameCtx.Provider>
    </SmsCtx.Provider>
  )
}

export { ASSETS }
