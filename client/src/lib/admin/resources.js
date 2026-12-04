// Admin-editable content types. One config drives the list page, the edit form
// and the save action, so adding a field here is all that's needed.
//
// field.type: text (default) | textarea | checkbox | number | select | url | email | image (upload)
// field.pair: renders the EN/FR fields side by side

const order = { name: 'sortOrder', label: 'Display order', type: 'number', help: 'Lower numbers appear first.' };
const published = { name: 'published', label: 'Published (visible on the site)', type: 'checkbox', default: true };

export const RESOURCES = {
  services: {
    model: 'service',
    label: 'Practice areas',
    singular: 'practice area',
    icon: 'fas fa-briefcase',
    titleField: 'titleEn',
    columns: [['titleEn', 'Title'], ['slug', 'URL'], ['featured', 'Home page'], ['published', 'Published'], ['sortOrder', 'Order']],
    fields: [
      { pair: [{ name: 'titleEn', label: 'Title (English)', required: true }, { name: 'titleFr', label: 'Title (French)', required: true }] },
      { name: 'slug', label: 'URL slug', required: true, slug: true, help: 'Lowercase words joined by hyphens, e.g. intellectual-property → /en/services/intellectual-property' },
      { name: 'icon', label: 'Icon', help: 'Font Awesome class, e.g. "fas fa-copyright". Browse icons at fontawesome.com/icons.' },
      { pair: [{ name: 'summaryEn', label: 'Short summary (English)', type: 'textarea', rows: 3, required: true }, { name: 'summaryFr', label: 'Short summary (French)', type: 'textarea', rows: 3, required: true }] },
      { pair: [{ name: 'bodyEn', label: 'Page content (English)', type: 'textarea', rows: 10, help: 'Separate paragraphs with a blank line. Leave empty to show the summary.' }, { name: 'bodyFr', label: 'Page content (French)', type: 'textarea', rows: 10 }] },
      { pair: [{ name: 'itemsEn', label: 'Services list (English)', type: 'textarea', rows: 8, help: 'One item per line.' }, { name: 'itemsFr', label: 'Services list (French)', type: 'textarea', rows: 8 }] },
      { name: 'featured', label: 'Feature on the home page', type: 'checkbox' },
      published,
      order,
    ],
  },
  team: {
    model: 'teamMember',
    label: 'Team',
    singular: 'team member',
    icon: 'fas fa-user-tie',
    titleField: 'name',
    columns: [['name', 'Name'], ['photoUrl', 'Photo'], ['roleEn', 'Role'], ['featured', 'Lead partner'], ['published', 'Published'], ['sortOrder', 'Order']],
    fields: [
      { name: 'name', label: 'Full name', required: true },
      { pair: [{ name: 'initials', label: 'Initials', required: true, help: 'Shown when there is no photo.' }, { name: 'email', label: 'Email', type: 'email' }] },
      { name: 'photoUrl', label: 'Photo', type: 'image', help: 'A portrait photo works best; the face is kept near the top.' },
      { pair: [{ name: 'roleEn', label: 'Role (English)', required: true }, { name: 'roleFr', label: 'Role (French)', required: true }] },
      { pair: [{ name: 'bioEn', label: 'Biography (English)', type: 'textarea', rows: 8, required: true, help: 'Separate paragraphs with a blank line. Cards show the first paragraph.' }, { name: 'bioFr', label: 'Biography (French)', type: 'textarea', rows: 8, required: true }] },
      { pair: [{ name: 'specialtiesEn', label: 'Specialties (English)', help: 'Comma-separated. Shown for the lead partner.' }, { name: 'specialtiesFr', label: 'Specialties (French)' }] },
      { name: 'featured', label: 'Lead partner (shown large on the Team page)', type: 'checkbox' },
      published,
      order,
    ],
  },
  faqs: {
    model: 'faq',
    label: 'FAQs',
    singular: 'FAQ',
    icon: 'fas fa-question-circle',
    titleField: 'questionEn',
    columns: [['questionEn', 'Question'], ['category', 'Column'], ['published', 'Published'], ['sortOrder', 'Order']],
    fields: [
      { name: 'category', label: 'Column', type: 'select', options: [['general', 'General questions'], ['fees', 'Services & fees']], default: 'general' },
      { pair: [{ name: 'questionEn', label: 'Question (English)', required: true }, { name: 'questionFr', label: 'Question (French)', required: true }] },
      { pair: [{ name: 'answerEn', label: 'Answer (English)', type: 'textarea', rows: 6, required: true }, { name: 'answerFr', label: 'Answer (French)', type: 'textarea', rows: 6, required: true }] },
      published,
      order,
    ],
  },
  testimonials: {
    model: 'testimonial',
    label: 'Testimonials',
    singular: 'testimonial',
    icon: 'fas fa-quote-left',
    titleField: 'name',
    columns: [['name', 'Client'], ['companyEn', 'Company'], ['published', 'Published'], ['sortOrder', 'Order']],
    fields: [
      { pair: [{ name: 'name', label: 'Client name', required: true }, { name: 'initials', label: 'Initials', required: true }] },
      { pair: [{ name: 'companyEn', label: 'Title & company (English)', required: true }, { name: 'companyFr', label: 'Title & company (French)', required: true }] },
      { pair: [{ name: 'textEn', label: 'Testimonial (English)', type: 'textarea', rows: 5, required: true }, { name: 'textFr', label: 'Testimonial (French)', type: 'textarea', rows: 5, required: true }] },
      published,
      order,
    ],
  },
};

export const flatFields = (resource) => resource.fields.flatMap((f) => f.pair || [f]);

export const SETTINGS_FIELDS = [
  { name: 'email', label: 'Public email', type: 'email' },
  { name: 'phone', label: 'Phone' },
  { name: 'whatsapp', label: 'WhatsApp number', help: 'Digits only with country code, e.g. 237653332269' },
  { pair: [{ name: 'addressEn', label: 'Address (English)' }, { name: 'addressFr', label: 'Address (French)' }] },
  { pair: [{ name: 'hoursEn', label: 'Opening hours (English)' }, { name: 'hoursFr', label: 'Opening hours (French)' }] },
  { pair: [{ name: 'linkedin', label: 'LinkedIn URL' }, { name: 'twitter', label: 'X / Twitter URL' }] },
  { pair: [{ name: 'facebook', label: 'Facebook URL' }, { name: 'instagram', label: 'Instagram URL' }] },
  { name: 'notifyEmail', label: 'Send new request notifications to', type: 'email', help: 'Defaults to the public email. Emails are only sent when SMTP is configured on the server.' },
];

export const INQUIRY_STATUSES = [
  ['NEW', 'New'],
  ['CONTACTED', 'Contacted'],
  ['SCHEDULED', 'Scheduled'],
  ['CLOSED', 'Closed'],
];
