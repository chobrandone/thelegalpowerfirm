import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getBaseDictionary, flattenDictionary } from '@/lib/i18n';
import { TEXT_SECTIONS, describePath } from '@/lib/admin/pageText';
import { savePageText, resetPageText } from '@/lib/actions/admin';
import { PageHead, Flash, DeleteForm } from '@/components/admin/ui';

const PUBLIC_PATH = { home: '', about: '/about', services: '/services', serviceDetail: '/services/intellectual-property', team: '/team', faq: '/faq', contact: '/contact', consultation: '/consultation', form: '/consultation' };

export async function generateMetadata({ params }) {
  const { section } = await params;
  return { title: `Page text · ${TEXT_SECTIONS[section]?.[0] || ''}` };
}

function TextInput({ name, value, def, label }) {
  const long = String(def).length > 70 || String(value).includes('\n');
  const props = { id: name, name, defaultValue: value, placeholder: String(def), className: value !== String(def) ? 'is-edited' : undefined };
  return (
    <div className="ad-field">
      <label htmlFor={name}>{label}</label>
      {long ? <textarea rows={Math.min(8, Math.ceil(String(value).length / 70) + 1)} {...props} /> : <input type="text" {...props} />}
    </div>
  );
}

export default async function ContentSection({ params, searchParams }) {
  const { section } = await params;
  const sp = await searchParams;
  if (!TEXT_SECTIONS[section]) notFound();

  const inSection = (e) => e.path.startsWith(`${section}.`);
  const en = flattenDictionary(getBaseDictionary('en')).filter(inSection);
  const frDefaults = Object.fromEntries(flattenDictionary(getBaseDictionary('fr')).filter(inSection).map((e) => [e.path, e.value]));
  const rows = await prisma.pageText.findMany({ where: { path: { startsWith: `${section}.` } } });
  const saved = Object.fromEntries(rows.map((r) => [`${r.locale}::${r.path}`, r.value]));

  // Group leaves by their second-level key (e.g. all "heroStats" entries together).
  const groups = [];
  for (const e of en) {
    const { group, label } = describePath(e.path);
    let g = groups.at(-1);
    if (!g || g.name !== group) groups.push((g = { name: group, items: [] }));
    g.items.push({ ...e, label, fr: frDefaults[e.path] ?? '' });
  }

  const publicPath = PUBLIC_PATH[section];

  return (
    <>
      <PageHead title={TEXT_SECTIONS[section][0]} subtitle={`Page text · ${TEXT_SECTIONS[section][1]}`}>
        <Link href="/admin/content" className="ad-btn"><i className="fas fa-arrow-left" /> All sections</Link>
        {publicPath !== undefined && (
          <>
            <a href={`/en${publicPath}`} target="_blank" rel="noopener" className="ad-btn"><i className="fas fa-eye" /> View EN</a>
            <a href={`/fr${publicPath}`} target="_blank" rel="noopener" className="ad-btn"><i className="fas fa-eye" /> View FR</a>
          </>
        )}
      </PageHead>
      <Flash sp={sp} />

      <div className="ad-tabs">
        {Object.entries(TEXT_SECTIONS).map(([key, [label]]) => (
          <Link key={key} href={`/admin/content/${key}`} className={key === section ? 'active' : ''}>{label}</Link>
        ))}
      </div>

      <section className="ad-panel">
        <p style={{ color: 'var(--muted)', marginBottom: 16 }}>
          Edited text is highlighted. Clear a box to go back to the original wording. Titles split into parts show the middle part in gold.
        </p>
        <form action={savePageText.bind(null, section)} className="ad-form">
          {groups.map((g) => (
            <div key={g.name} className="ad-text-group">
              <h3>{g.name}</h3>
              {g.items.map((it) => (
                <div key={it.path} className="ad-pair ad-text-row">
                  <TextInput name={`en::${it.path}`} label={`${it.label} (English)`} def={it.value} value={saved[`en::${it.path}`] ?? String(it.value)} />
                  <TextInput name={`fr::${it.path}`} label={`${it.label} (French)`} def={it.fr} value={saved[`fr::${it.path}`] ?? String(it.fr)} />
                </div>
              ))}
            </div>
          ))}
          <div className="ad-form-foot">
            <button type="submit" className="ad-btn primary"><i className="fas fa-save" /> Save changes</button>
          </div>
        </form>
        {rows.length > 0 && (
          <>
            <hr className="ad-hr" />
            <DeleteForm
              action={resetPageText.bind(null, section)}
              label="Restore original text for this section"
              message="Undo all edits in this section and restore the original wording?"
            />
          </>
        )}
      </section>
    </>
  );
}
