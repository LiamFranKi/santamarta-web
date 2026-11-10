'use client'

import { useEffect, useState } from 'react'
import BannerModal from './BannerModal'

interface Aviso {
  activo: boolean
  tiene_imagen: boolean
  enlace: string
  updated_at: string | null
}

export default function BannerButton() {
  const [abierto, setAbierto] = useState(false)
  const [aviso, setAviso] = useState<Aviso | null>(null)

  useEffect(() => {
    let cancel = false
    ;(async () => {
      try {
        const res = await fetch('/api/aviso-inicio?t=' + Date.now(), { cache: 'no-store' })
        if (!res.ok) return
        const data = (await res.json()) as Aviso
        if (!cancel) setAviso(data)
      } catch {
        /* sin botón */
      }
    })()
    return () => {
      cancel = true
    }
  }, [])

  if (!aviso?.activo || !aviso.tiene_imagen) return null

  const imagen = `/api/aviso-inicio/imagen?v=${encodeURIComponent(aviso.updated_at || '')}`

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="fixed bottom-[6.35rem] right-6 z-50 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#0b3a78] shadow-2xl ring-4 ring-white transition hover:scale-105"
        aria-label="Ver aviso"
        title="Ver aviso"
      >
        <img
          src={imagen}
          alt=""
          className="h-full w-full object-cover"
        />
        <span className="absolute inset-x-0 bottom-0 bg-[#0b3a78]/90 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
          Aviso
        </span>
      </button>
      <BannerModal
        isOpen={abierto}
        onClose={() => setAbierto(false)}
        imagenUrl={imagen}
        enlace={aviso.enlace}
      />
    </>
  )
}
