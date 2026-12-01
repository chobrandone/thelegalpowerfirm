// Small server-rendered building blocks for the admin dashboard.
import ConfirmButton from './ConfirmButton';

export function Flash({ sp }) {
  if (sp?.error) return <div className="ad-flash error" role="alert"><i className="fas fa-exclamation-circle" /> {sp.error}</div>;
  if (sp?.saved === 'password') return <div className="ad-flash ok" role="status"><i className="fas fa-check-circle" /> Password changed.</div>;
  if (sp?.saved) return <div className="ad-flash ok" role="status"><i className="fas fa-check-circle" /> Saved. Changes are live on the website.</div>;
  if (sp?.deleted) return <div className="ad-flash ok" role="status"><i className="fas fa-trash" /> Deleted.</div>;
  return null;
}

export function PageHead({ title, subtitle, children }) {
  return (
    <div className="ad-head">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children && <div className="ad-head-actions">{children}</div>}
    </div>
  );
}

function Input({ f, value }) {
  const id = `f-${f.name}`;
  const common = { id, name: f.name, required: f.required };
  let control;
  if (f.type === 'textarea') control = <textarea {...common} rows={f.rows || 4} defaultValue={value ?? ''} />;
  else if (f.type === 'checkbox') {
    return (
      <label className="ad-check" htmlFor={id}>
        <input type="checkbox" id={id} name={f.name} defaultChecked={value ?? f.default ?? false} /> {f.label}
      </label>
    );
  } else if (f.type === 'select') {
    control = (
      <select {...common} defaultValue={value ?? f.default}>
        {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    );
  } else {
    control = <input {...common} type={f.type === 'number' ? 'number' : f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text'} defaultValue={value ?? (f.type === 'number' ? 0 : '')} />;
  }
  return (
    <div className="ad-field">
      <label htmlFor={id}>{f.label}{f.required && <span className="req"> *</span>}</label>
      {control}
      {f.help && <small>{f.help}</small>}
    </div>
  );
}

/** Renders a list of field definitions (with EN/FR pairs side by side). */
export function Fields({ fields, values = {} }) {
  return fields.map((f, i) =>
    f.pair ? (
      <div key={i} className="ad-pair">
        {f.pair.map((p) => <Input key={p.name} f={p} value={values[p.name]} />)}
      </div>
    ) : (
      <Input key={f.name} f={f} value={values[f.name]} />
    ),
  );
}

export function DeleteForm({ action, label = 'Delete', message = 'Delete this item? This cannot be undone.' }) {
  return (
    <form action={action}>
      <ConfirmButton message={message} className="ad-btn danger"><i className="fas fa-trash" /> {label}</ConfirmButton>
    </form>
  );
}

export const Badge = ({ value }) => <span className={`ad-badge s-${String(value).toLowerCase()}`}>{value}</span>;
export const YesNo = ({ value }) => (value ? <i className="fas fa-check ad-yes" aria-label="Yes" /> : <span className="ad-no">—</span>);

export function fmtDate(d, withTime = true) {
  if (!d) return '';
  return new Date(d).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}), timeZone: 'Africa/Douala',
  });
}
