// Shared helpers for the serverless API. No database: data lives in code,
// leads are optionally forwarded to a Google Sheet via an Apps Script webhook
// (set SHEETS_WEBHOOK_URL in Vercel → Settings → Environment Variables).
export function send(res, status, body) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).send(JSON.stringify(body));
}

export async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  return {};
}

export function refId(prefix) {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `${prefix}-${stamp}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

export const isPhone = (p) => /^[6-9]\d{9}$/.test(String(p || '').replace(/\D/g, '').slice(-10));
export const isEmail = (e) => !e || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
export const clean = (s, n = 200) => String(s ?? '').replace(/[<>]/g, '').trim().slice(0, n);

export async function toSheet(sheet, row) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) return { stored: false, mode: 'trial' };
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sheet, ...row, createdAt: new Date().toISOString() }),
    });
    return { stored: r.ok, mode: 'sheets' };
  } catch {
    return { stored: false, mode: 'sheets-error' };
  }
}
