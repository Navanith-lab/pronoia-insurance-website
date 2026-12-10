export async function api(path, body) {
  const r = await fetch(`/api/${path}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}
export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
export const lakhs = (n) => (n >= 1e7 ? `${(n / 1e7).toFixed(n % 1e7 ? 1 : 0)} Cr` : `${Math.round(n / 1e5)} L`);
export const PHONE = '+918220208283';
export const PHONE2 = '+916383246134';
export const EMAIL = 'hr@pronoiaimf.com';
