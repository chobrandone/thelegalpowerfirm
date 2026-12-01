import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { RESOURCES } from '@/lib/admin/resources';
import { saveRecord, deleteRecord } from '@/lib/actions/admin';
import { PageHead, Flash, Fields, DeleteForm } from '@/components/admin/ui';

export async function generateMetadata({ params }) {
  const { resource } = await params;
  return { title: `Edit ${RESOURCES[resource]?.singular || ''}` };
}

export default async function ResourceEdit({ params, searchParams }) {
  const { resource: key, id } = await params;
  const sp = await searchParams;
  const resource = RESOURCES[key];
  if (!resource) notFound();

  const isNew = id === 'new';
  const record = isNew ? null : await prisma[resource.model].findUnique({ where: { id } });
  if (!isNew && !record) notFound();

  const publicHref = key === 'services' && record ? `/en/services/${record.slug}` : null;

  return (
    <>
      <PageHead title={isNew ? `New ${resource.singular}` : record[resource.titleField]} subtitle={resource.label}>
        <Link href={`/admin/${key}`} className="ad-btn"><i className="fas fa-arrow-left" /> Back</Link>
        {publicHref && (
          <>
            <a href={publicHref} target="_blank" rel="noopener" className="ad-btn"><i className="fas fa-eye" /> View EN</a>
            <a href={publicHref.replace('/en/', '/fr/')} target="_blank" rel="noopener" className="ad-btn"><i className="fas fa-eye" /> View FR</a>
          </>
        )}
      </PageHead>
      <Flash sp={sp} />

      <section className="ad-panel">
        <form action={saveRecord.bind(null, key, isNew ? null : id)} className="ad-form">
          <Fields fields={resource.fields} values={record || {}} />
          <div className="ad-form-foot">
            <button type="submit" className="ad-btn primary"><i className="fas fa-save" /> {isNew ? 'Create' : 'Save changes'}</button>
          </div>
        </form>
        {!isNew && (
          <>
            <hr className="ad-hr" />
            <DeleteForm action={deleteRecord.bind(null, key, id)} label={`Delete ${resource.singular}`} />
          </>
        )}
      </section>
    </>
  );
}
