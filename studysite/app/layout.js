import './globals.css';
import { getContent } from '@/lib/content';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Malaysia Study Abroad', description: 'Malaysia student visa consultancy' };
export default async function Root({ children }) {
  const c = await getContent(); const t = c.theme;
  const f = encodeURIComponent(t.font).replace(/%20/g, '+');
  return (<html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href={`https://fonts.googleapis.com/css2?family=${f}:wght@400;500;600;700;800&display=swap`} rel="stylesheet" />
    <style dangerouslySetInnerHTML={{ __html: `:root{--brand:${/^#[0-9a-f]{6}$/i.test(t.brand) ? t.brand : '#0b3a9e'};--accent:${/^#[0-9a-f]{6}$/i.test(t.accent) ? t.accent : '#fbbf24'};--font:'${t.font.replace(/[^\w ]/g, '')}'}` }} />
  <noscript><style>{`.rv{opacity:1!important;transform:none!important}`}</style></noscript>
  </head><body>{children}</body></html>);
}
