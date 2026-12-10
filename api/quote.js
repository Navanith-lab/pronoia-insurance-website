import { send, readBody, refId, clean, isPhone, isEmail, toSheet } from './_lib.js';

// Illustrative premium model (indicative only, not an insurer quote).
export function estimate({ product = 'term', age = 30, cover = 1e7, term = 25, smoker = false, members = 1, city = 'tier2' }) {
  age = Math.min(65, Math.max(18, Number(age) || 30));
  cover = Math.min(5e7, Math.max(1e5, Number(cover) || 1e6));
  term = Math.min(40, Math.max(5, Number(term) || 20));
  members = Math.min(8, Math.max(1, Number(members) || 1));
  const ageF = 1 + Math.pow(Math.max(0, age - 18) / 47, 1.8) * 3.2;
  let annual;
  if (product === 'health') {
    const cityF = city === 'metro' ? 1.2 : city === 'tier3' ? 0.9 : 1;
    annual = (cover / 1e5) * 520 * ageF * (1 + (members - 1) * 0.42) * cityF;
  } else if (product === 'pa') {
    annual = (cover / 1e5) * 85 * (1 + (members - 1) * 0.6);
  } else {
    const termF = 0.85 + term / 100;
    annual = (cover / 1e5) * 60 * ageF * termF;
  }
  if (smoker) annual *= 1.55;
  annual = Math.round(annual / 10) * 10;
  const gst = Math.round(annual * 0.18);
  const total = annual + gst;
  return {
    product, age, cover, term, members, smoker: !!smoker,
    annualBase: annual, gst, annualTotal: total,
    monthly: Math.round(total / 12),
    daily: Math.round((total / 365) * 10) / 10,
    taxSaving80: product === 'health' ? Math.min(total, 25000) : Math.min(total, 150000),
  };
}

export default async function handler(req, res) {
  if (req.method === 'GET') return send(res, 200, estimate(req.query || {}));
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const b = await readBody(req);
  const quote = estimate(b);
  if (!b.lead) return send(res, 200, quote);
  const name = clean(b.name, 80), phone = clean(b.phone, 15), email = clean(b.email, 120);
  if (!name || !isPhone(phone)) return send(res, 400, { error: 'Please enter your name and a valid 10-digit mobile number.' });
  if (!isEmail(email)) return send(res, 400, { error: 'Please enter a valid email address.' });
  const ref = refId('PQ');
  const saved = await toSheet('Quotes', { ref, name, phone, email, dob: clean(b.dob, 20), ...quote });
  send(res, 200, { ok: true, ref, quote, ...saved, message: `Thanks ${name.split(' ')[0]}! An advisor will call you within 1 working hour with comparative quotes.` });
}
