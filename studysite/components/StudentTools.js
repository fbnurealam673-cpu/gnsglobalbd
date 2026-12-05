'use client';
import { useState } from 'react';
export function LogoutButton() {
  return <button onClick={async () => { await fetch('/api/student/logout', { method: 'POST' }); location.href = '/'; }} className="mt-5 border rounded-lg px-4 py-2 text-sm w-full">Log out</button>;
}
export function ApplyForm({ countries, preCountry, preVisa }) {
  const [country, setCountry] = useState(preCountry || countries[0]?.name || ''); const [visa, setVisa] = useState(preVisa || '');
  const visas = countries.find(c => c.name === country)?.visas || [];
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setMsg('');
    const d = Object.fromEntries(new FormData(e.target)); d.country = country; d.visa_type = visas.includes(visa) ? visa : visas[0];
    const r = await fetch('/api/student/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (r.ok) location.href = '/student/dashboard'; else setMsg(j.error || 'Could not submit.');
  }
  const c = 'w-full border rounded-lg px-3 py-2 text-sm';
  return (<form onSubmit={submit} className="grid md:grid-cols-2 gap-3 mt-4">
    <select value={country} onChange={e => { setCountry(e.target.value); setVisa(''); }} className={c}>{countries.map(x => <option key={x.name}>{x.name}</option>)}</select>
    <select value={visas.includes(visa) ? visa : visas[0]} onChange={e => setVisa(e.target.value)} className={c}>{visas.map(v => <option key={v}>{v}</option>)}</select>
    <input name="university" placeholder="Preferred university" maxLength={160} className={c} />
    <input name="course" placeholder="Course / program" maxLength={160} className={c} />
    <input name="intake" placeholder="Intake (e.g. Jan 2027)" maxLength={40} className={c} />
    <input name="passport_no" placeholder="Passport number" maxLength={40} className={c} />
    <label className="text-xs text-slate-500">Date of birth<input name="dob" type="date" className={c} /></label>
    <textarea name="notes" placeholder="Anything we should know?" rows={2} maxLength={2000} className={c + ' md:col-span-2'} />
    {msg && <p className="text-red-600 text-sm md:col-span-2">{msg}</p>}
    <button disabled={busy} className="md:col-span-2 bg-brand text-white rounded-lg py-2 font-semibold">{busy ? 'Submitting…' : 'Submit application'}</button></form>);
}
