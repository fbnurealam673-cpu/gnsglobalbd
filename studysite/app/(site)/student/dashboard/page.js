import StudentFaq from '@/components/StudentFaq';
import { redirect } from 'next/navigation';
import { studentSession } from '@/lib/auth'; import { q } from '@/lib/db'; import { getContent } from '@/lib/content';
import { ApplyForm, LogoutButton } from '@/components/StudentTools';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'My dashboard' };
export default async function Dash({ searchParams }) {
  const back = '/student/dashboard' + (searchParams?.country ? `?country=${encodeURIComponent(searchParams.country)}&visa=${encodeURIComponent(searchParams.visa || '')}` : '');
  const s = await studentSession(); if (!s) redirect('/?auth=login&next=' + encodeURIComponent(back));
  const [st] = await q('SELECT id,name,email,phone FROM students WHERE id=?', [s.uid]); if (!st) redirect('/?auth=login');
  const apps = await q('SELECT * FROM applications WHERE student_id=? ORDER BY created_at DESC', [st.id]);
  const { finder } = await getContent();
  const countries = finder.countries.map(c => ({ name: c.name, visas: c.visas.map(v => v.type) }));
  const col = { Approved: 'bg-green-100 text-green-700', Rejected: 'bg-red-100 text-red-700' };
  return (<div className="max-w-5xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-6">
    <aside className="bg-white border rounded-2xl p-6 h-fit"><div className="w-14 h-14 rounded-full bg-brand text-white grid place-items-center text-xl font-bold">{st.name[0]}</div>
      <h1 className="text-xl font-bold mt-3">{st.name}</h1><p className="text-sm text-slate-600">{st.email}<br />{st.phone}</p><LogoutButton /></aside>
    <section className="lg:col-span-2 space-y-6">
      <div className="bg-white border rounded-2xl p-6"><h2 className="text-xl font-bold">My applications</h2>
        {!apps.length && <p className="mt-3 text-sm">No applications yet. Submit your first one below.</p>}
        <div className="mt-4 space-y-3">{apps.map(a => <div key={a.id} className="border rounded-xl p-4 text-sm">
          <div className="flex justify-between flex-wrap gap-2"><b>{a.tracking_id}</b><span className={`px-3 py-1 rounded-full text-xs font-semibold ${col[a.status] || 'bg-sky-100 text-brand'}`}>{a.status}</span></div>
          <p className="mt-1">{a.country} · {a.visa_type}{a.university ? ` · ${a.university}` : ''}</p>
          <a href={`/track?id=${a.tracking_id}`} className="text-brand text-xs font-semibold">Track progress →</a>
          {a.admin_note && <p className="mt-2 bg-amber-50 rounded p-2">Note from our team: {a.admin_note}</p>}</div>)}</div></div>
      <div className="bg-white border rounded-2xl p-6"><h2 className="text-xl font-bold">New application</h2>
        <ApplyForm countries={countries} preCountry={searchParams?.country} preVisa={searchParams?.visa} /></div></section></div>);
}
