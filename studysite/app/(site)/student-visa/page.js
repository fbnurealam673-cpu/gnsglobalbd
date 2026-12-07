import Link from 'next/link';
import { getContent } from '@/lib/content';
import StudentFaq from '@/components/StudentFaq';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Student Visa' };

export default async function Visa() {
  const { visa: v } = await getContent();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-brand">{v.title}</h1>
      <p className="mt-2 text-lg">{v.intro}</p>
      {v.heroImage && <img src={v.heroImage} alt="" className="rounded-2xl mt-6 w-full" />}

      {v.sections.map((s, i) => (
        <div key={i} className="mt-8">
          <h2 className="text-2xl font-bold">{s.heading}</h2>
          <p className="mt-2 whitespace-pre-line">{s.text}</p>
        </div>
      ))}

      <h2 className="text-2xl font-bold mt-8">Requirements</h2>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        {v.requirements.map((r, i) => <li key={i}>{r}</li>)}
      </ul>

      <div className="mt-12">
        <StudentFaq />
      </div>

      <Link
        href="/contact"
        className="inline-block mt-8 bg-accent font-semibold rounded-full px-7 py-3"
      >
        Apply now
      </Link>
    </div>
  );
}
