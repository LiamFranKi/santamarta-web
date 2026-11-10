'use client'

import { useEffect, useState } from 'react'
import BannerModal from './BannerModal'

interface Aviso {
  activo: boolean
  tiene_imagen: boolean
  enlace: string
  updated_at: string | null
}

export default function BannerModalWrapper() {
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
        /* la portada sigue sin el aviso */
      }
    })()
    return () => {
      cancel = true
    }
  }, [])

  useEffect(() => {
    if (!aviso?.activo || !aviso.tiene_imagen) return
    const clave = `aviso-inicio:${aviso.updated_at || '1'}`
    if (sessionStorage.getItem(clave) === '1') return
    const timer = window.setTimeout(() => {
      setAbierto(true)
      sessionStorage.setItem(clave, '1')
    }, 400)
    return () => window.clearTimeout(timer)
  }, [aviso])

  if (!aviso?.activo || !aviso.tiene_imagen) return null

  const imagen = `/api/aviso-inicio/imagen?v=${encodeURIComponent(aviso.updated_at || '')}`

  return (
    <BannerModal
      isOpen={abierto}
      onClose={() => setAbierto(false)}
      imagenUrl={imagen}
      enlace={aviso.enlace}
    />
  )
}
