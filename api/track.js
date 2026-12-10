import { send } from './_lib.js';

const KIND = { PQ: 'Quote request', CB: 'Callback request', JOB: 'Job application', CL: 'Claim-help request' };

export default function handler(req, res) {
  const ref = String(req.query?.ref || '').trim().toUpperCase();
  const m = ref.match(/^(PQ|CB|JOB|CL)-(\d{8})-([A-Z0-9]{5})$/);
  if (!m) return send(res, 404, { error: 'We could not find that reference. Please check and try again.' });
  const d = m[2];
  const created = new Date(`${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}T09:00:00+05:30`);
  const hours = (Date.now() - created.getTime()) / 36e5;
  const steps = ['Received', 'Advisor assigned', 'Contacted', 'Completed'];
  const at = hours < 1 ? 1 : hours < 24 ? 2 : 3;
  send(res, 200, { ref, kind: KIND[m[1]], created: created.toISOString(), steps, current: at,
    note: 'Live status will sync from the Pronoia team sheet once connected.' });
}
