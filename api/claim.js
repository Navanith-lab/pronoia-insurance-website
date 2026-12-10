import { send, readBody, refId, clean, isPhone, toSheet } from './_lib.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const b = await readBody(req);
  const name = clean(b.name, 80), phone = clean(b.phone, 15);
  if (!name || !isPhone(phone)) return send(res, 400, { error: 'Please enter your name and a valid 10-digit mobile number.' });
  const ref = refId('CL');
  const saved = await toSheet('Claims', { ref, name, phone, policyType: clean(b.policyType, 40), insurer: clean(b.insurer, 80), details: clean(b.details, 800) });
  send(res, 200, { ok: true, ref, ...saved, message: 'Claim-help request received. A claims specialist will call you today.' });
}
