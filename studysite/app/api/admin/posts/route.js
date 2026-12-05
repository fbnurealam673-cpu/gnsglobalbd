import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db'; import { fields, slugify } from '@/lib/posts';
export const dynamic = 'force-dynamic';
export async function GET() { const g = await guard(); if (g) return g; return NextResponse.json(await q('SELECT id,title,slug,excerpt,image,status,category,created_at FROM posts ORDER BY created_at DESC')); }
export async function POST(req) { const g = await guard(); if (g) return g;
  const b = await req.json().catch(() => ({})); const f = fields(b);
  if (!f[0]) return NextResponse.json({ error: 'Title required' }, { status: 400 });
  let slug = slugify(f[0]); if ((await q('SELECT id FROM posts WHERE slug=?', [slug])).length) slug += '-' + Date.now();
  const r = await q('INSERT INTO posts(title,excerpt,image,body,status,category,slug) VALUES(?,?,?,?,?,?,?)', [...f, slug]);
  return NextResponse.json({ ok: true, id: r.insertId });
}
