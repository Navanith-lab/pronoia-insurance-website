import { send } from './_lib.js';

// Product catalogue used by the homepage tiles and the product drawer.
export const PRODUCTS = [
  { id: 'term', cat: 'life', name: 'Term Life Insurance', icon: 'ShieldCheck', tag: 'Tax saving', tone: 'blue', from: 490, unit: 'month', calc: 'term',
    summary: 'High life cover at a low premium, so your family stays financially secure if you are not around.',
    benefits: ['Cover from ₹25 lakh to ₹5 crore', 'Critical-illness and accident riders', 'Tax benefit under Sec 80C', 'Return-of-premium options'] },
  { id: 'health', cat: 'health', name: 'Health Insurance', icon: 'HeartPulse', tag: 'Cashless', tone: 'green', from: 820, unit: 'month', calc: 'health',
    summary: 'Cashless treatment at network hospitals with pre- and post-hospitalisation cover.',
    benefits: ['Cashless at network hospitals', 'Day-care procedures covered', 'No-claim bonus up to 100%', 'Tax benefit under Sec 80D'] },
  { id: 'family', cat: 'health', name: 'Family Floater', icon: 'Users', tag: 'Best value', tone: 'green', from: 1150, unit: 'month', calc: 'health',
    summary: 'One sum insured shared by your spouse, children and parents.',
    benefits: ['Single policy for the family', 'Maternity and newborn options', 'Restore benefit', 'Annual health check-up'] },
  { id: 'senior', cat: 'health', name: 'Senior Citizen Health', icon: 'Stethoscope', tag: 'Up to 80 yrs', tone: 'green', from: 1650, unit: 'month', calc: 'health',
    summary: 'Dedicated cover for parents, including pre-existing conditions after waiting periods.',
    benefits: ['Entry up to 80 years', 'Pre-existing disease cover', 'Domiciliary treatment', 'Co-pay options to lower premium'] },
  { id: 'child', cat: 'life', name: 'Child Education Plan', icon: 'GraduationCap', tag: 'Guaranteed', tone: 'orange', from: 1500, unit: 'month',
    summary: 'Builds a guaranteed fund for your child’s education milestones.',
    benefits: ['Payouts at key milestones', 'Premium waiver on parent’s death', 'Guaranteed maturity benefit', 'Flexible premium terms'] },
  { id: 'retire', cat: 'life', name: 'Retirement & Pension', icon: 'Sunset', tag: 'Lifelong income', tone: 'orange', from: 2000, unit: 'month',
    summary: 'Turn your savings into a steady income for life after retirement.',
    benefits: ['Guaranteed lifelong income', 'Joint-life option for spouse', 'Immediate or deferred annuity', 'Return of purchase price'] },
  { id: 'car', cat: 'motor', name: 'Car Insurance', icon: 'Car', tag: 'Instant renewal', tone: 'blue', from: 2094, unit: 'year',
    summary: 'Comprehensive or third-party cover with useful add-ons.',
    benefits: ['Zero-depreciation add-on', '24×7 roadside assistance', 'Cashless garages', 'No-claim bonus transfer'] },
  { id: 'bike', cat: 'motor', name: 'Two-Wheeler', icon: 'Bike', tag: 'Low cost', tone: 'blue', from: 538, unit: 'year',
    summary: 'Mandatory third-party plus own-damage cover for your bike or scooter.',
    benefits: ['Long-term policies', 'Personal accident cover', 'Quick claim settlement', 'Engine protection add-on'] },
  { id: 'home', cat: 'general', name: 'Home Insurance', icon: 'House', tag: 'Fire & flood', tone: 'blue', from: 180, unit: 'month',
    summary: 'Protects your home structure and contents against fire, theft and natural calamities.',
    benefits: ['Structure and contents', 'Natural calamities', 'Burglary and theft', 'Alternate accommodation'] },
  { id: 'travel', cat: 'general', name: 'Travel Insurance', icon: 'Plane', tag: 'Visa ready', tone: 'blue', from: 99, unit: 'trip',
    summary: 'Medical emergencies, lost baggage and trip cancellations covered worldwide.',
    benefits: ['Medical cover abroad', 'Passport and baggage loss', 'Trip delay and cancellation', 'Schengen compliant'] },
  { id: 'business', cat: 'business', name: 'Business & Group', icon: 'Building2', tag: 'For SMEs', tone: 'orange', from: 350, unit: 'employee / month',
    summary: 'Group health, key-person and shop/office packages for your business.',
    benefits: ['Group health from 7 employees', 'Fire and burglary package', 'Public and professional liability', 'Key-person cover'] },
  { id: 'loans', cat: 'loans', name: 'Loans', icon: 'Landmark', tag: 'Free check', tone: 'orange', from: 0, unit: 'free eligibility check',
    summary: 'Home loans, personal loans and loans against property or policy, with lender comparison.',
    benefits: ['Compare multiple lenders', 'Eligibility check in minutes', 'Documentation support', 'Loan-protection cover'] },
];

export default function handler(req, res) {
  const id = req.query?.id;
  if (id) {
    const p = PRODUCTS.find((x) => x.id === id);
    return p ? send(res, 200, p) : send(res, 404, { error: 'Product not found' });
  }
  send(res, 200, { products: PRODUCTS });
}
