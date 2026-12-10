import { send, readBody, refId, clean, isPhone, isEmail, toSheet } from './_lib.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const b = await readBody(req);
  const name = clean(b.name, 80), phone = clean(b.phone, 15), email = clean(b.email, 120);
  if (!name || !isPhone(phone)) return send(res, 400, { error: 'Please enter your name and a valid 10-digit mobile number.' });
  if (!isEmail(email)) return send(res, 400, { error: 'Please enter a valid email address.' });
  const ref = refId('CB');
  const saved = await toSheet('Callbacks', { ref, name, phone, email, topic: clean(b.topic, 60), slot: clean(b.slot, 40), message: clean(b.message, 800) });
  send(res, 200, { ok: true, ref, ...saved, message: 'Callback booked. Our expert will reach you in your chosen slot.' });
}
