'use client';

import { useState } from 'react';

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className={`faq-item${isOpen ? ' open' : ''}`}>
      <button type="button" className="faq-q" onClick={onToggle} aria-expanded={isOpen}>
        {q}
        <span className="faq-ic"><i className="fas fa-plus" /></span>
      </button>
      <div className="faq-a">
        <div className="faq-a-inner">{a}</div>
      </div>
    </div>
  );
}

/**
 * Two (or more) groups of questions sharing one "open" state.
 * groups: [{ key, header: ReactNode, items: [{ id, q, a }] }]
 */
export default function FaqAccordion({ groups, footer }) {
  const first = groups.find((g) => g.items.length)?.items[0]?.id ?? null;
  const [openId, setOpenId] = useState(first);
  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div className="grid-2" style={{ gap: '80px', alignItems: 'start' }}>
      {groups.map((g, gi) => (
        <div key={g.key}>
          {g.header}
          {g.items.map((f) => (
            <FAQItem key={f.id} q={f.q} a={f.a} isOpen={openId === f.id} onToggle={() => toggle(f.id)} />
          ))}
          {gi === groups.length - 1 && footer}
        </div>
      ))}
    </div>
  );
}
