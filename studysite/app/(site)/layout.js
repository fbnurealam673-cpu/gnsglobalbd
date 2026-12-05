import Link from 'next/link';
import { getContent } from '@/lib/content'; import { studentSession } from '@/lib/auth';
import Header from '@/components/Header'; import AuthModal from '@/components/AuthModal';
export const dynamic = 'force-dynamic';
export default async function SiteLayout({ children }) {
  const { site, nav } = await getContent(); const st = await studentSession();
  return (<>
    <div className="hidden md:block bg-brand text-white text-xs"><div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap gap-4 justify-between">
      <span>{site.phone} &nbsp; {site.email} &nbsp; {site.address}</span>
      <span className="flex gap-3"><a href={site.facebook}>Facebook</a><a href={site.youtube}>YouTube</a><a href={site.linkedin}>LinkedIn</a></span></div></div>
    <Header site={site} nav={nav} loggedIn={!!st} />
    <AuthModal site={site} />
    <main>{children}</main>
    <footer className="bg-brand text-white mt-16"><div className="max-w-6xl mx-auto px-4 py-8 flex flex-wrap gap-4 justify-between items-center">
      <div><b className="text-lg">{site.name}</b><p className="text-xs opacity-80 mt-1">{site.footerText}</p></div>
      <nav className="flex flex-wrap gap-4 text-sm">{nav.map((n, i) => <Link key={i} href={n.href}>{n.label}</Link>)}</nav></div></footer>
  </>);
}
