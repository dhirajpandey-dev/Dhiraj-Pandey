// Shared rules for spotting repeat job applications.
// An application counts as a repeat when the SAME email address OR the SAME phone
// number has already applied for the SAME position within the cool-down period.
import { createHash } from 'node:crypto';

export const STORE_NAME = 'job-applications';
export const COOLDOWN_DAYS = Number(process.env.APPLY_COOLDOWN_DAYS || 180);

const clean = s => String(s || '').trim().toLowerCase();
export const normEmail = e => clean(e);
export const normPhone = p => String(p || '').replace(/\D/g, '').slice(-10);      // last 10 digits
export const normPosition = p => clean(p).replace(/\s+/g, ' ');

const hash = s => createHash('sha256').update(s).digest('hex');                     // no personal data stored in plain text

export function keysFor({ email, phone, position }) {
  const pos = normPosition(position), keys = [];
  if (!pos) return keys;
  if (normEmail(email)) keys.push('email-' + hash(normEmail(email) + '|' + pos));
  if (normPhone(phone).length >= 8) keys.push('phone-' + hash(normPhone(phone) + '|' + pos));
  return keys;
}

const fresh = rec => rec && rec.date && (Date.now() - new Date(rec.date).getTime()) < COOLDOWN_DAYS * 864e5;

/** Returns the earlier application record if this one is a repeat, otherwise null. */
export async function findPrevious(store, fields, ignoreId) {
  for (const k of keysFor(fields)) {
    const rec = await store.get(k, { type: 'json' });
    if (fresh(rec) && rec.id !== ignoreId) return rec;
  }
  return null;
}

export async function remember(store, fields, id, date) {
  const rec = { id, date: date || new Date().toISOString(), position: normPosition(fields.position) };
  await Promise.all(keysFor(fields).map(k => store.setJSON(k, rec)));
  return rec;
}
