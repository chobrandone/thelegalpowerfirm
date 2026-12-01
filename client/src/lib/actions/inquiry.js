'use server';

import { prisma } from '@/lib/prisma';
import { getSettings } from '@/lib/content';
import { sendNotification } from '@/lib/mailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MODES = ['in-person', 'phone', 'video'];
const TIMES = ['morning', 'afternoon', 'late'];
const clip = (v, n = 200) => String(v ?? '').trim().slice(0, n);

/**
 * Saves a contact message or consultation request.
 * Returns { ok: true } or { ok: false, error: 'errRequired' | 'errEmail' | 'errConsent' | 'errDate' | 'errServer' }
 * (error values are dictionary keys so the client can show them in the visitor's language).
 */
export async function submitInquiry(input) {
  // Honeypot: real visitors never fill the hidden "website" field
  if (input?.website) return { ok: true };

  const type = input?.type === 'CONSULTATION' ? 'CONSULTATION' : 'CONTACT';
  const data = {
    type,
    firstName: clip(input.firstName, 80),
    lastName: clip(input.lastName, 80),
    email: clip(input.email, 160).toLowerCase(),
    phone: clip(input.phone, 40),
    company: clip(input.company, 160),
    service: clip(input.service, 160),
    message: clip(input.message, 5000),
    locale: input.locale === 'fr' ? 'fr' : 'en',
    meetingMode: '',
    preferredTime: '',
    preferredDate: null,
  };

  const required = [data.firstName, data.lastName, data.email, data.service, data.message];
  if (type === 'CONSULTATION') {
    data.meetingMode = MODES.includes(input.meetingMode) ? input.meetingMode : '';
    data.preferredTime = TIMES.includes(input.preferredTime) ? input.preferredTime : '';
    required.push(data.phone, data.meetingMode);
    if (input.preferredDate) {
      const date = new Date(`${input.preferredDate}T12:00:00Z`);
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      if (Number.isNaN(date.getTime()) || date < today) return { ok: false, error: 'errDate' };
      data.preferredDate = date;
    }
  }

  if (required.some((v) => !v)) return { ok: false, error: 'errRequired' };
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: 'errEmail' };
  if (!input.consent) return { ok: false, error: 'errConsent' };

  try {
    const inquiry = await prisma.inquiry.create({ data });
    const settings = await getSettings();
    await sendNotification(inquiry, settings.notifyEmail || settings.email);
    return { ok: true };
  } catch (err) {
    console.error('submitInquiry failed', err);
    return { ok: false, error: 'errServer' };
  }
}
