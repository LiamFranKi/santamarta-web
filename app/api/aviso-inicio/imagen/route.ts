import { NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import { getPool } from '@/lib/db'
import { mimeOf, resolvePublicAbs } from '@/lib/web-public-file'
import { RowDataPacket } from 'mysql2/promise'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  const db = getPool()
  if (!db) return new NextResponse('Sin aviso', { status: 404 })
  try {
    const [rows] = await db.execute<RowDataPacket[]>(
      `SELECT imagen_ruta FROM web_aviso_inicio WHERE id = 1 LIMIT 1`
    )
    const rel = String(rows?.[0]?.imagen_ruta || '').replace(/^[/\\]+/, '')
    if (!rel.startsWith('aviso/') || rel.includes('..')) {
      return new NextResponse('Sin aviso', { status: 404 })
    }
    const abs = resolvePublicAbs(rel)
    if (!abs) return new NextResponse('Imagen no encontrada', { status: 404 })
    const buf = await readFile(abs)
    return new NextResponse(buf, {
      headers: {
        'Content-Type': mimeOf(abs),
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    })
  } catch {
    return new NextResponse('Sin aviso', { status: 404 })
  }
}
