// POST /api/check-application  { email, phone, position }
// Called by the Careers form BEFORE sending, so a repeat applicant is stopped with a
// friendly message and HR never receives the duplicate.
import { getStore } from '@netlify/blobs';
import { STORE_NAME, findPrevious } from '../lib/applications.mjs';

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  let body = {};
  try { body = await req.json(); } catch {}
  const fields = { email: body.email, phone: body.phone, position: body.position };
  try {
    const prev = await findPrevious(getStore(STORE_NAME), fields);
    return Response.json(prev ? { duplicate: true, appliedOn: prev.date } : { duplicate: false }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('check-application failed', e);
    return Response.json({ duplicate: false, error: true }, { status: 200 });       // never block a genuine applicant because of an outage
  }
};

export const config = { path: '/api/check-application' };
