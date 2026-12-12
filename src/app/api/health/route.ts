import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const startedAt = Date.now()

export function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: 'wacrm',
      uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
      timestamp: new Date().toISOString(),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
