// Sections of the fixed page text (src/i18n/*.js) shown in the admin "Page text" editor.
export const TEXT_SECTIONS = {
  home: ['Home page', 'Hero, highlights, about preview, statistics, sectors, calls to action'],
  about: ['About page', 'Firm story, vision & mission, strengths, sectors'],
  services: ['Practice areas page', 'Banner, headings and call to action'],
  serviceDetail: ['Practice area detail', 'Labels on each practice-area page'],
  team: ['Team page', 'Banner, headings and call to action'],
  faq: ['FAQ page', 'Banner, column headings and call to action'],
  contact: ['Contact page', 'Banner, contact labels, form intro'],
  consultation: ['Consultation page', 'Banner, booking steps, form intro'],
  form: ['Forms', 'Field labels, placeholders, messages'],
  nav: ['Menu', 'Navigation links and header button'],
  common: ['Buttons & shared labels', 'Labels reused across pages'],
  footer: ['Footer', 'Description, link labels, motto'],
  firm: ['Firm tagline', 'Tagline under the logo'],
  meta: ['Search engines', 'Default page title and description'],
  notFound: ['Page not found', '404 page text'],
};

const words = (k) => k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]/g, ' ').replace(/^./, (c) => c.toUpperCase());

/** "home.heroStats.0.1" → { group: 'Hero stats', label: 'Hero stats #1 · part 2' } */
export function describePath(path) {
  const [, ...rest] = path.split('.');
  const group = words(rest[0]);
  const tail = rest.slice(1).map((p, i) => (/^\d+$/.test(p) ? (i === 0 ? `#${+p + 1}` : `part ${+p + 1}`) : words(p)));
  return { group, label: tail.length ? `${group} ${tail.join(' · ')}` : group };
}
