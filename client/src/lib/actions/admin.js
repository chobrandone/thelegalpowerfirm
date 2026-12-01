'use server';

import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { createSession, destroySession, requireAdmin } from '@/lib/auth';
import { RESOURCES, flatFields, SETTINGS_FIELDS, INQUIRY_STATUSES } from '@/lib/admin/resources';

const str = (fd, name) => String(fd.get(name) ?? '').trim();
const back = (path, params) => redirect(`${path}?${new URLSearchParams(params)}`);

// ── Auth ────────────────────────────────────────────────────────────────────

export async function login(formData) {
  const email = str(formData, 'email').toLowerCase();
  const password = String(formData.get('password') ?? '');
  if (!email || !password) back('/admin/login', { error: 'missing' });

  let user = await prisma.adminUser.findUnique({ where: { email } });

  // First-run bootstrap: if no admin exists yet, the credentials in the
  // ADMIN_EMAIL / ADMIN_PASSWORD environment variables create the first one.
  if (!user && (await prisma.adminUser.count()) === 0) {
    const envEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const envPass = process.env.ADMIN_PASSWORD || '';
    if (envEmail && envPass && email === envEmail && password === envPass) {
      user = await prisma.adminUser.create({
        data: { email, name: process.env.ADMIN_NAME || 'Administrator', passwordHash: await bcrypt.hash(password, 12) },
      });
    }
  }

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) back('/admin/login', { error: 'invalid' });

  await createSession(user);
  redirect('/admin');
}

export async function logout() {
  await destroySession();
  redirect('/admin/login');
}

// ── Generic content CRUD ────────────────────────────────────────────────────

function parseRecord(resource, formData) {
  const data = {};
  for (const f of flatFields(resource)) {
    if (f.type === 'checkbox') data[f.name] = formData.get(f.name) === 'on';
    else if (f.type === 'number') data[f.name] = Number.parseInt(str(formData, f.name), 10) || 0;
    else if (f.type === 'select') data[f.name] = f.options.some(([v]) => v === str(formData, f.name)) ? str(formData, f.name) : f.default;
    else data[f.name] = String(formData.get(f.name) ?? '').replace(/\r\n/g, '\n').trim();
    if (f.slug) data[f.name] = data[f.name].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  const missing = flatFields(resource).filter((f) => f.required && !data[f.name]).map((f) => f.label);
  return { data, missing };
}

export async function saveRecord(key, id, formData) {
  await requireAdmin();
  const resource = RESOURCES[key];
  if (!resource) throw new Error('Unknown resource');
  const { data, missing } = parseRecord(resource, formData);
  const path = `/admin/${key}/${id || 'new'}`;
  if (missing.length) back(path, { error: `Required: ${missing.join(', ')}` });

  const model = prisma[resource.model];
  let saved;
  try {
    saved = id ? await model.update({ where: { id }, data }) : await model.create({ data });
  } catch (err) {
    if (err?.code === 'P2002') back(path, { error: 'That URL slug is already used by another record.' });
    throw err;
  }
  revalidatePath('/', 'layout');
  back(`/admin/${key}/${saved.id}`, { saved: '1' });
}

export async function deleteRecord(key, id) {
  await requireAdmin();
  const resource = RESOURCES[key];
  if (!resource) throw new Error('Unknown resource');
  await prisma[resource.model].delete({ where: { id } });
  revalidatePath('/', 'layout');
  back(`/admin/${key}`, { deleted: '1' });
}

// ── Inquiries ───────────────────────────────────────────────────────────────

export async function updateInquiry(id, formData) {
  await requireAdmin();
  const status = str(formData, 'status');
  await prisma.inquiry.update({
    where: { id },
    data: {
      status: INQUIRY_STATUSES.some(([s]) => s === status) ? status : undefined,
      adminNotes: String(formData.get('adminNotes') ?? '').slice(0, 5000),
    },
  });
  back(`/admin/inquiries/${id}`, { saved: '1' });
}

export async function deleteInquiry(id) {
  await requireAdmin();
  await prisma.inquiry.delete({ where: { id } });
  back('/admin/inquiries', { deleted: '1' });
}

// ── Settings ────────────────────────────────────────────────────────────────

export async function saveSettings(formData) {
  await requireAdmin();
  const names = SETTINGS_FIELDS.flatMap((f) => f.pair || [f]).map((f) => f.name);
  await prisma.$transaction(
    names.map((key) => {
      const value = str(formData, key);
      return prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
    }),
  );
  revalidatePath('/', 'layout');
  back('/admin/settings', { saved: '1' });
}

// ── Admin users ─────────────────────────────────────────────────────────────

export async function createAdminUser(formData) {
  await requireAdmin();
  const email = str(formData, 'email').toLowerCase();
  const name = str(formData, 'name') || 'Administrator';
  const password = String(formData.get('password') ?? '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) back('/admin/users', { error: 'Enter a valid email address.' });
  if (password.length < 10) back('/admin/users', { error: 'Passwords must be at least 10 characters.' });
  if (await prisma.adminUser.findUnique({ where: { email } })) back('/admin/users', { error: 'An admin with that email already exists.' });
  await prisma.adminUser.create({ data: { email, name, passwordHash: await bcrypt.hash(password, 12) } });
  back('/admin/users', { saved: '1' });
}

export async function changePassword(formData) {
  const session = await requireAdmin();
  const current = String(formData.get('current') ?? '');
  const next = String(formData.get('next') ?? '');
  const user = await prisma.adminUser.findUnique({ where: { id: session.id } });
  if (!user || !(await bcrypt.compare(current, user.passwordHash))) back('/admin/users', { error: 'Your current password is incorrect.' });
  if (next.length < 10) back('/admin/users', { error: 'Passwords must be at least 10 characters.' });
  await prisma.adminUser.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(next, 12) } });
  back('/admin/users', { saved: 'password' });
}

export async function deleteAdminUser(id) {
  const session = await requireAdmin();
  if (id === session.id) back('/admin/users', { error: 'You cannot delete your own account.' });
  await prisma.adminUser.delete({ where: { id } });
  back('/admin/users', { deleted: '1' });
}
