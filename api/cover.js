import { send, readBody } from './_lib.js';

// "How much life cover do I need?" — human-life-value style estimate.
export function coverNeed({ age = 32, income = 800000, expenses = 50, loans = 0, savings = 0, kids = 1 }) {
  age = Math.min(60, Math.max(18, +age || 32));
  income = Math.max(0, +income || 0);
  expenses = Math.min(90, Math.max(10, +expenses || 50));
  const years = Math.max(5, 60 - age);
  const familyNeed = income * (expenses / 100) * Math.min(years, 25) * 0.75; // discounted
  const kidsGoal = Math.max(0, +kids || 0) * 1500000;
  const need = Math.max(0, familyNeed + kidsGoal + (+loans || 0) - (+savings || 0));
  const rounded = Math.ceil(need / 2500000) * 2500000; // nearest 25 L
  return { recommended: Math.max(2500000, rounded), multiple: income ? +(rounded / income).toFixed(1) : 0, years };
}

export default async function handler(req, res) {
  const b = req.method === 'POST' ? await readBody(req) : req.query || {};
  send(res, 200, coverNeed(b));
}
