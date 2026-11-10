'use client'

import { useEffect, useState } from 'react'
import { FiX } from 'react-icons/fi'

interface BannerModalProps {
  isOpen: boolean
  onClose: () => void
  imagenUrl: string
  enlace?: string
}

export default function BannerModal({ isOpen, onClose, imagenUrl, enlace }: BannerModalProps) {
  const [ampliada, setAmpliada] = useState(false)

  useEffect(() => {
    if (!isOpen) setAmpliada(false)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [isOpen, onClose])

  if (!isOpen || !imagenUrl) return null

  const destino = String(enlace || '').trim()

  return (
    <div
      className="fixed inset-0 z-[9999] bg-slate-950/80 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Aviso de inicio"
      onClick={() => (ampliada ? setAmpliada(false) : onClose())}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        className="absolute right-3 top-3 z-[10001] flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg ring-1 ring-black/10 transition hover:bg-slate-100 sm:right-5 sm:top-5"
        aria-label="Cerrar aviso"
      >
        <FiX size={22} />
      </button>

      <div className="flex h-[100dvh] w-screen items-center justify-center px-3 pb-16 pt-16 sm:px-6">
        <div
          className={
            ampliada
              ? 'max-h-[calc(100dvh-5.5rem)] max-w-[calc(100vw-1.5rem)] overflow-auto rounded-2xl bg-black/40'
              : 'flex max-h-[calc(100dvh-5.5rem)] max-w-[calc(100vw-1.5rem)] items-center justify-center'
          }
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={imagenUrl}
            alt="Aviso"
            onClick={() => setAmpliada((v) => !v)}
            className={
              ampliada
                ? 'block h-auto w-[min(1600px,180vw)] max-w-none cursor-zoom-out'
                : 'block h-auto max-h-[calc(100dvh-5.5rem)] w-auto max-w-[calc(100vw-1.5rem)] cursor-zoom-in object-contain'
            }
          />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-[10001] flex justify-center px-3">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setAmpliada((v) => !v)
            }}
            className="rounded-full bg-white/15 px-3 py-1.5 text-sm text-white ring-1 ring-white/25 backdrop-blur-md"
          >
            {ampliada ? 'Volver al tamaño de la pantalla' : 'Toca para ampliar'}
          </button>
          {destino ? (
            <a
              href={destino}
              className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              Ver más
            </a>
          ) : null}
        </div>
      </div>
    </div>
  )
}
