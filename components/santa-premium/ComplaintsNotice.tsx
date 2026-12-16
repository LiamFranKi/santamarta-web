'use client'

import { copy } from './copy'
import { useSms } from '@/components/santamarta/SantaMartaMarco'
import { school } from './settings'

export default function ComplaintsNotice() {
  const { lang } = useSms()
  const t = copy[lang]
  return (
    <section className="sm-wrap sm-content">
      <div className="sm-panel sm-module">
        <h1>{t.complaints}</h1>
        <p>{t.complaintsPending}</p>
        <a className="sm-text-link" href={'mailto:' + school.email}>{school.email}</a>
      </div>
    </section>
  )
}

