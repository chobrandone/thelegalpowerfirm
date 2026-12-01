'use client';

import { useState, useEffect, useRef } from 'react';
import { useCounter } from '@/hooks/useReveal';

export function StatItem({ target, suffix, label }) {
  const [ref, val] = useCounter(target, suffix);
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-num">{val}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/** testimonials: [{ id, text, name, company, initials }] */
export function TestiSlider({ testimonials }) {
  const [cur, setCur] = useState(0);
  const trackRef = useRef(null);
  const total = Math.max(1, Math.ceil(testimonials.length / 2));

  const goTo = (idx) => {
    const n = ((idx % total) + total) % total;
    setCur(n);
    if (trackRef.current) {
      const w = (trackRef.current.children[0]?.offsetWidth || 0) + 28;
      trackRef.current.style.transform = `translateX(-${n * w * 2}px)`;
    }
  };

  useEffect(() => {
    if (total < 2) return undefined;
    const timer = setInterval(() => goTo(cur + 1), 5500);
    return () => clearInterval(timer);
  }, [cur, total]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!testimonials.length) return null;

  return (
    <div>
      <div style={{ overflow: 'hidden' }}>
        <div className="testi-track" ref={trackRef}>
          {testimonials.map((t) => (
            <div key={t.id} className="testi-card">
              <div className="testi-quote">&ldquo;</div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-author">
                <div className="testi-av">{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-co">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {total > 1 && (
        <div className="testi-dots">
          {Array.from({ length: total }).map((_, i) => (
            <button key={i} aria-label={`${i + 1}`} className={`testi-dot${cur === i ? ' active' : ''}`} onClick={() => goTo(i)} />
          ))}
        </div>
      )}
    </div>
  );
}
