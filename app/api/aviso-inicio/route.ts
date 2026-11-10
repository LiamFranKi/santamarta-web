import { NextResponse } from 'next/server'
import { getPool } from '@/lib/db'
import { RowDataPacket } from 'mysql2/promise'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  const vacio = { activo: false, tiene_imagen: false, enlace: '', updated_at: null as string | null }
  const db = getPool()
  if (!db) return NextResponse.json(vacio)
  try {
    const [rows] = await db.execute<RowDataPacket[]>(
      `SELECT activo, imagen_ruta, enlace, updated_at FROM web_aviso_inicio WHERE id = 1 LIMIT 1`
    )
    const row = rows?.[0]
    const ruta = String(row?.imagen_ruta || '').trim()
    const enlace = String(row?.enlace || '').trim()
    return NextResponse.json({
      activo: Number(row?.activo) === 1 && ruta.startsWith('/aviso/'),
      tiene_imagen: ruta.startsWith('/aviso/'),
      enlace,
      updated_at: row?.updated_at ? String(row.updated_at) : null,
    })
  } catch {
    return NextResponse.json(vacio)
  }
}
