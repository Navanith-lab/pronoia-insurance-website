import { send, readBody, refId, clean, isPhone, isEmail, toSheet } from './_lib.js';

const OPENINGS = [
  { id: 'agency', title: 'Agency Channel', type: 'Full-time', mode: 'Field + Office', desc: 'Build and lead a network of insurance advisors. Ideal for people who love meeting customers.', positions: ['Team Leader', 'Senior Team Leader', 'Team Manager', 'Asst. Branch Head', 'Branch Head', 'Senior Branch Head', 'Area Manager', 'Regional Head'] },
  { id: 'digital', title: 'Digital Channel', type: 'Full-time', mode: 'Hybrid', desc: 'Grow online sales through leads, calls and WhatsApp. Great for tech-savvy communicators.', positions: ['Executive Manager', 'Senior Executive Manager', 'Territory Manager', 'Senior Territory Manager'] },
  { id: 'finserv', title: 'Financial Services', type: 'Full-time', mode: 'Office', desc: 'Advise clients on loans, investments and protection plans end to end.', positions: ['Asst. Manager', 'Deputy Manager', 'Senior Deputy Manager', 'Branch Head'] },
  { id: 'women', title: "Women's Force Channel", type: 'Flexible', mode: 'Part-time / Full-time', desc: 'Flexible-hours advisor role built for women returning to work or starting a career.', positions: ['Manager', 'Executive Manager', 'Senior Manager'] },
  { id: 'intern', title: 'Internship (UG / PG)', type: 'Internship', mode: '2–6 months', desc: 'Hands-on training in sales, marketing and operations with a certificate.', positions: ['Internship for UG / PG Students'] },
];

export default async function handler(req, res) {
  if (req.method === 'GET') return send(res, 200, { openings: OPENINGS });
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const b = await readBody(req);
  const name = clean(b.name, 80), phone = clean(b.phone, 15), email = clean(b.email, 120);
  if (!name || !isPhone(phone)) return send(res, 400, { error: 'Please enter your name and a valid 10-digit mobile number.' });
  if (!isEmail(email)) return send(res, 400, { error: 'Please enter a valid email address.' });
  const role = [OPENINGS.find((o) => o.id === b.role)?.title || 'General', clean(b.position, 60)].filter(Boolean).join(' - ');
  const ref = refId('JOB');
  const saved = await toSheet('Careers', { ref, name, phone, email, role, qualification: clean(b.qualification, 80), experience: clean(b.experience, 40), city: clean(b.city, 60) });
  send(res, 200, { ok: true, ref, ...saved, message: `Application received for ${role}. HR will contact you shortly.` });
}
