import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { RESOURCES } from '@/lib/admin/resources';
import { PageHead, Flash, YesNo } from '@/components/admin/ui';

export async function generateMetadata({ params }) {
  const { resource } = await params;
  return { title: RESOURCES[resource]?.label || 'Admin' };
}

export default async function ResourceList({ params, searchParams }) {
  const { resource: key } = await params;
  const sp = await searchParams;
  const resource = RESOURCES[key];
  if (!resource) notFound();

  const rows = await prisma[resource.model].findMany({ orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }] });

  return (
    <>
      <PageHead title={resource.label} subtitle={`${rows.length} ${rows.length === 1 ? resource.singular : `${resource.singular}s`} · English and French content`}>
        <Link href={`/admin/${key}/new`} className="ad-btn primary"><i className="fas fa-plus" /> Add {resource.singular}</Link>
      </PageHead>
      <Flash sp={sp} />

      <section className="ad-panel">
        {rows.length === 0 ? (
          <p className="ad-empty">Nothing here yet.</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead><tr>{resource.columns.map(([, l]) => <th key={l}>{l}</th>)}<th /></tr></thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className={row.published === false ? 'is-muted' : ''}>
                    {resource.columns.map(([f], i) => (
                      <td key={f}>
                        {typeof row[f] === 'boolean' ? <YesNo value={row[f]} />
                          : i === 0 ? <Link href={`/admin/${key}/${row.id}`}><strong>{row[f]}</strong></Link>
                          : f === 'slug' ? <code>/services/{row[f]}</code>
                          : f === 'photoUrl' ? (row[f] ? <img src={row[f]} alt="" className="ad-thumb" /> : <span className="ad-no">—</span>)
                          : String(row[f] ?? '')}
                      </td>
                    ))}
                    <td className="ad-actions"><Link href={`/admin/${key}/${row.id}`} className="ad-btn small"><i className="fas fa-pen" /> Edit</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
