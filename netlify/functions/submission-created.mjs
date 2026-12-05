// Runs automatically on Netlify after EVERY verified form submission (the file name
// "submission-created" is what makes Netlify call it).
// For the Careers form it records the application, and if the same person already
// applied for the same position, it moves the new submission to the form's Spam tab.
// Moving to Spam needs an access token in the NETLIFY_AUTH_TOKEN environment variable;
// without it, duplicates are only logged.
import { connectLambda, getStore } from '@netlify/blobs';
import { STORE_NAME, findPrevious, remember } from '../lib/applications.mjs';

export const handler = async (event) => {
  connectLambda(event);
  let payload;
  try { ({ payload } = JSON.parse(event.body || '{}')); } catch { return { statusCode: 200 }; }
  if (!payload || payload.form_name !== 'job-application') return { statusCode: 200 };

  const d = payload.data || {};
  const fields = { email: d.email, phone: d.phone, position: d.position };
  const store = getStore(STORE_NAME);

  // If HR moved a flagged duplicate back to "Verified", Netlify calls this again:
  // respect HR's decision and do not flag it a second time.
  const overrideKey = 'dup-' + payload.id;
  if (await store.get(overrideKey)) { await remember(store, fields, payload.id, payload.created_at); return { statusCode: 200 }; }

  const prev = await findPrevious(store, fields, payload.id);
  if (!prev) { await remember(store, fields, payload.id, payload.created_at); return { statusCode: 200 }; }

  await store.set(overrideKey, String(Date.now()));
  console.log(`Repeat application for "${fields.position}" (previous ${prev.id} on ${prev.date}); submission ${payload.id}`);
  const token = process.env.NETLIFY_AUTH_TOKEN;
  if (token) {
    const r = await fetch(`https://api.netlify.com/api/v1/submissions/${payload.id}/spam`, { method: 'PUT', headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) console.error('Could not mark as spam', r.status, await r.text());
  }
  return { statusCode: 200 };
};
