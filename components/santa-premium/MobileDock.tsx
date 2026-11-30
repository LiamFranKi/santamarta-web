'use client'

import { useRef } from 'react'
import { FiBookOpen, FiGrid, FiHome, FiMail, FiSend } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { copy, type Language } from './copy'
import { school } from './settings'

export default function MobileDock({ home, lang }: { home: string; lang: Language }) {
  const t = copy[lang]
  const levels = useRef<HTMLDetailsElement>(null)
  const closeLevels = () => { if (levels.current) levels.current.open = false }

  return (
    <nav className="sm-dock" aria-label={t.quickNav} onKeyDown={(event) => {
      if (event.key === 'Escape' && levels.current?.open) {
        closeLevels()
        levels.current.querySelector('summary')?.focus()
      }
    }}>
      <a href={home} onClick={closeLevels}><FiHome aria-hidden />{t.nav[0]}</a>
      <details ref={levels}>
        <summary><FiBookOpen aria-hidden />{t.nav[2]}</summary>
        <div className="sm-dock-levels">
          <a href="/niveles/inicial" onClick={closeLevels}><FiGrid aria-hidden />{t.levels[0].name}</a>
          <a href="/niveles/primaria" onClick={closeLevels}><FiBookOpen aria-hidden />{t.levels[1].name}</a>
        </div>
      </details>
      <a className="sm-dock-admission" href={home + '#admision'} onClick={closeLevels}>
        <span><FiSend aria-hidden /></span>{t.admissionShort}
      </a>
      <a href={home + '#contacto'} onClick={closeLevels}><FiMail aria-hidden />{t.nav[3]}</a>
      <a href={'https://wa.me/' + school.whatsapp} target="_blank" rel="noreferrer" onClick={closeLevels}><FaWhatsapp aria-hidden />WhatsApp</a>
    </nav>
  )
}
