import { send, readBody } from './_lib.js';

const KB = [
  { k: ['term', 'life'], a: 'Term life pays your family a lump sum if something happens to you. A common rule of thumb is cover of 10–15× your annual income. Try the premium calculator above to see an estimate.' },
  { k: ['health', 'hospital', 'medical', 'mediclaim'], a: 'A family floater covers everyone under one sum insured, with cashless treatment at network hospitals. For a family of four in a city, ₹10–15 lakh is a sensible starting cover.' },
  { k: ['claim'], a: 'For a claim: 1) inform us or the insurer right away, 2) keep bills, reports and ID ready, 3) our team helps you fill and track the claim until settlement. Call +91 82202 08283.' },
  { k: ['tax', '80c', '80d'], a: 'Life insurance premiums can qualify under Section 80C (up to ₹1.5 lakh) and health premiums under 80D (₹25,000, more for senior parents), subject to the rules in force.' },
  { k: ['loan', 'emi'], a: 'We help with home loans, personal loans, loans against property and loans against policies, from comparing lenders to paperwork. Book a free callback to check eligibility.' },
  { k: ['job', 'career', 'hiring', 'intern', 'work'], a: 'We are hiring in the Agency, Digital, Financial Services and Women’s Force channels, plus UG/PG internships. Scroll to Careers to apply in a minute.' },
  { k: ['motor', 'car', 'bike', 'vehicle'], a: 'Motor cover starts at a few hundred rupees a month. Add zero-depreciation and roadside assistance for newer vehicles.' },
  { k: ['fraud', 'irdai', 'scam', 'bonus'], a: 'Beware of calls offering bonuses or refunds. IRDAI does not sell policies, invest premiums or announce bonuses. Report such calls to the police and verify with us directly.' },
  { k: ['time', 'hours', 'open', 'timing'], a: 'Our experts are available Monday to Friday, 9:00 AM to 5:00 PM. You can request a callback anytime and we will call in your chosen slot.' },
  { k: ['contact', 'phone', 'call', 'email', 'number'], a: 'Call +91 82202 08283 or +91 63832 46134, or email hr@pronoiaimf.com.' },
  { k: ['price', 'cost', 'premium', 'quote', 'how much'], a: 'Premiums depend on age, cover and lifestyle. Use the live calculator for an instant estimate, then tap “Get exact quotes” and an advisor will compare insurers for you.' },
  { k: ['hi', 'hello', 'hey', 'vanakkam'], a: 'Hello! 👋 I can help with life, health, motor, business cover, loans or careers. What would you like to know?' },
];

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const { message = '' } = await readBody(req);
  const m = String(message).toLowerCase();
  const hit = KB.map((e) => ({ e, s: e.k.filter((k) => m.includes(k)).length })).sort((a, b) => b.s - a.s)[0];
  const reply = hit && hit.s > 0 ? hit.e.a : 'Good question! An expert can answer that precisely. Tap “Request a callback” or call +91 82202 08283 (Mon–Fri, 9–5).';
  const suggestions = ['Term life cover', 'Health insurance', 'How do claims work?', 'Careers'];
  send(res, 200, { reply, suggestions });
}
