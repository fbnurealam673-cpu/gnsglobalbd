import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db'; import { getContent } from '@/lib/content';
export const dynamic = 'force-dynamic';
export async function GET() { const g = await guard(); if (g) return g; return NextResponse.json(await getContent()); }
export async function PUT(req) { const g = await guard(); if (g) return g;
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== 'object' || JSON.stringify(b).length > 500000) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  delete b.nav;
  await q("INSERT INTO settings(k,v) VALUES('content',?) ON DUPLICATE KEY UPDATE v=VALUES(v)", [JSON.stringify(b)]);
  return NextResponse.json({ ok: true });
}
