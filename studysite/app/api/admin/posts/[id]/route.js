import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db'; import { fields } from '@/lib/posts';
export const dynamic = 'force-dynamic';
export async function GET(_, { params }) { const g = await guard(); if (g) return g; const [p] = await q('SELECT * FROM posts WHERE id=?', [Number(params.id)]); return p ? NextResponse.json(p) : NextResponse.json({ error: 'not found' }, { status: 404 }); }
export async function PUT(req, { params }) { const g = await guard(); if (g) return g;
  const f = fields(await req.json().catch(() => ({})));
  await q('UPDATE posts SET title=?,excerpt=?,image=?,body=?,status=?,category=? WHERE id=?', [...f, Number(params.id)]);
  return NextResponse.json({ ok: true });
}
export async function DELETE(_, { params }) { const g = await guard(); if (g) return g; await q('DELETE FROM posts WHERE id=?', [Number(params.id)]); return NextResponse.json({ ok: true }); }
