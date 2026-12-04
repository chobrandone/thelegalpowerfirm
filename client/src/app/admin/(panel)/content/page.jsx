import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { TEXT_SECTIONS } from '@/lib/admin/pageText';
import { PageHead } from '@/components/admin/ui';

export const metadata = { title: 'Page text' };

export default async function ContentIndex() {
  const rows = await prisma.pageText.findMany({ select: { path: true } });
  const edited = {};
  for (const r of rows) {
    const s = r.path.split('.')[0];
    edited[s] = (edited[s] || 0) + 1;
  }

  return (
    <>
      <PageHead
        title="Page text"
        subtitle="Edit the headings, paragraphs and labels on every page, in English and French."
      />
      <div className="ad-sections">
        {Object.entries(TEXT_SECTIONS).map(([key, [label, desc]]) => (
          <Link key={key} href={`/admin/content/${key}`} className="ad-section-card">
            <strong>{label}</strong>
            <span>{desc}</span>
            {edited[key] ? <em>{edited[key]} edited</em> : null}
          </Link>
        ))}
      </div>
    </>
  );
}
