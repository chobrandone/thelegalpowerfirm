'use client';

import { useState } from 'react';
import { submitInquiry } from '@/lib/actions/inquiry';

const EMPTY = {
  firstName: '', lastName: '', email: '', phone: '', company: '', service: '', message: '',
  meetingMode: '', preferredDate: '', preferredTime: '', consent: false, website: '',
};

/**
 * Contact / consultation form.
 * type: 'CONTACT' | 'CONSULTATION'; f: dictionary.form; services: [title strings]
 */
export default function InquiryForm({ type, locale, f, title, subtitle, services, defaultService = '' }) {
  const isConsult = type === 'CONSULTATION';
  const [form, setForm] = useState({ ...EMPTY, service: defaultService });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const today = new Date().toISOString().slice(0, 10);

  const onChange = (e) => {
    const { name, value, type: inputType, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: inputType === 'checkbox' ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const required = ['firstName', 'lastName', 'email', 'service', 'message', ...(isConsult ? ['phone', 'meetingMode'] : [])];
    if (required.some((k) => !String(form[k]).trim())) return setStatus({ type: 'error', msg: f.errRequired });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setStatus({ type: 'error', msg: f.errEmail });
    if (!form.consent) return setStatus({ type: 'error', msg: f.errConsent });

    setStatus({ type: 'loading', msg: '' });
    try {
      const res = await submitInquiry({ ...form, type, locale });
      if (res?.ok) {
        setStatus({ type: 'success', msg: isConsult ? f.successConsultation : f.successContact });
        setForm({ ...EMPTY, service: defaultService });
      } else {
        setStatus({ type: 'error', msg: f[res?.error] || f.errServer });
      }
    } catch {
      setStatus({ type: 'error', msg: f.errServer });
    }
  };

  const req = <span aria-hidden="true"> *</span>;

  return (
    <div className="form-card">
      <h3>{title}</h3>
      <p>{subtitle}</p>
      <form onSubmit={onSubmit} noValidate>
        {/* Honeypot — hidden from people, tempting for bots */}
        <input type="text" name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" />

        <div className="form-row">
          <div className="form-group"><label htmlFor="if-first">{f.firstName}{req}</label><input id="if-first" name="firstName" value={form.firstName} onChange={onChange} placeholder={f.ph.firstName} autoComplete="given-name" required /></div>
          <div className="form-group"><label htmlFor="if-last">{f.lastName}{req}</label><input id="if-last" name="lastName" value={form.lastName} onChange={onChange} placeholder={f.ph.lastName} autoComplete="family-name" required /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label htmlFor="if-email">{f.email}{req}</label><input id="if-email" type="email" name="email" value={form.email} onChange={onChange} placeholder={f.ph.email} autoComplete="email" required /></div>
          <div className="form-group"><label htmlFor="if-phone">{f.phone}{isConsult && req}</label><input id="if-phone" type="tel" name="phone" value={form.phone} onChange={onChange} placeholder={f.ph.phone} autoComplete="tel" required={isConsult} /></div>
        </div>
        <div className="form-group"><label htmlFor="if-company">{f.company}</label><input id="if-company" name="company" value={form.company} onChange={onChange} placeholder={f.ph.company} autoComplete="organization" /></div>
        <div className="form-group">
          <label htmlFor="if-service">{f.service}{req}</label>
          <select id="if-service" name="service" value={form.service} onChange={onChange} required>
            <option value="" disabled>{f.ph.service}</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
            <option value={f.other}>{f.other}</option>
          </select>
        </div>

        {isConsult && (
          <>
            <div className="form-group">
              <label htmlFor="if-mode">{f.meetingMode}{req}</label>
              <select id="if-mode" name="meetingMode" value={form.meetingMode} onChange={onChange} required>
                <option value="" disabled>{f.ph.mode}</option>
                {Object.entries(f.modes).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group"><label htmlFor="if-date">{f.preferredDate}</label><input id="if-date" type="date" name="preferredDate" min={today} value={form.preferredDate} onChange={onChange} /></div>
              <div className="form-group">
                <label htmlFor="if-time">{f.preferredTime}</label>
                <select id="if-time" name="preferredTime" value={form.preferredTime} onChange={onChange}>
                  <option value="">{f.ph.time}</option>
                  {Object.entries(f.times).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            </div>
          </>
        )}

        <div className="form-group">
          <label htmlFor="if-msg">{f.message}{req}</label>
          <textarea id="if-msg" name="message" value={form.message} onChange={onChange} placeholder={f.ph.message} required />
        </div>
        <div className="form-group form-consent">
          <input id="if-consent" type="checkbox" name="consent" checked={form.consent} onChange={onChange} required />
          <label htmlFor="if-consent">{f.consent}</label>
        </div>

        {status.msg && (
          <div className={`form-status ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.msg}</div>
        )}

        <button type="submit" className="btn btn-gold form-submit" disabled={status.type === 'loading'}>
          {status.type === 'loading'
            ? <><i className="fas fa-spinner fa-spin" /> {f.sending}</>
            : <>{isConsult ? f.request : f.send} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg></>}
        </button>
      </form>
    </div>
  );
}
