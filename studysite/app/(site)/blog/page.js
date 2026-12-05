import Link from 'next/link';
import { q } from '@/lib/db'; import { getContent } from '@/lib/content';
import PostCard from '@/components/PostCard';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Blog' };
export default async function Blog({ searchParams }) {
  const { blog } = await getContent(); const cat = String(searchParams?.cat || '');
  const cats = await q("SELECT DISTINCT category FROM posts WHERE status='published'");
  const posts = await q(`SELECT title,slug,excerpt,image,category,GREATEST(1,CEIL(CHAR_LENGTH(body)/1400)) read_min FROM posts WHERE status='published' ${cat ? 'AND category=?' : ''} ORDER BY created_at DESC LIMIT 60`, cat ? [cat] : []);
  const chip = (on) => `px-4 py-1.5 rounded-full text-sm border ${on ? 'bg-brand text-white border-brand' : 'bg-white'}`;
  return (<div className="max-w-6xl mx-auto px-4 py-12"><h1 className="text-4xl font-extrabold text-brand">{blog.title}</h1><p className="mt-2">{blog.sub}</p>
    <div className="flex flex-wrap gap-2 mt-6"><Link href="/blog" className={chip(!cat)}>All</Link>{cats.map(c => <Link key={c.category} href={`/blog?cat=${encodeURIComponent(c.category)}`} className={chip(cat === c.category)}>{c.category}</Link>)}</div>
    {!posts.length && <p className="mt-8">No posts yet.</p>}
    <div className="grid md:grid-cols-3 gap-6 mt-8">{posts.map(p => <PostCard key={p.slug} p={p} />)}</div></div>);
}
