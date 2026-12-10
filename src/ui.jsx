import React, { useEffect, useState } from 'react';
import * as L from 'lucide-react';
import { api } from './api.js';

export const LOGO = 'https://pronoiaimf.com/wp-content/uploads/2023/11/logo__b.png';
export const IMG = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
export const PHOTOS = {
  familyBaby: 'photo-1657912230234-87f45165424d',
  coupleBaby: 'photo-1657912230172-23f8b31665ed',
  threeGen: 'photo-1567122087721-47b09b61e1d1',
  family4: 'photo-1659352787906-f809a3b9e86e',
};

/* Icon by name, consistent stroke everywhere */
export function Icon({ name, size = 22, stroke = 1.8, ...rest }) {
  const C = L[name] || L.Circle;
  return <C size={size} strokeWidth={stroke} aria-hidden {...rest} />;
}

/* Duotone product badge */
export function Badge({ name, tone = 'blue', size = 'md' }) {
  return (
    <span className={`badge ${tone} ${size}`}>
      <span className="badge-dot" />
      <Icon name={name} size={size === 'lg' ? 30 : 26} stroke={1.7} />
    </span>
  );
}

export function Logo({ h = 48 }) {
  const [ok, setOk] = useState(true);
  return ok ? (
    <img className="logo" src={LOGO} alt="Pronoia Insurance Marketing Pvt. Ltd." style={{ height: h, width: 'auto' }} onError={() => setOk(false)} />
  ) : (
    <span className="logo-txt"><b>Pronoia</b><i>Insurance</i><small>Marketing Pvt. Ltd.</small></span>
  );
}

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 7000);
    return () => clearTimeout(t);
  }, [toast]);
  if (!toast) return null;
  return (
    <div className={`toast ${toast.type}`} role="status">
      <Icon name={toast.type === 'ok' ? 'CircleCheck' : 'TriangleAlert'} size={22} />
      <div>
        <strong>{toast.type === 'ok' ? 'Request received' : 'Please check'}</strong>
        <span>{toast.text}</span>
        {toast.ref && <code>Reference: {toast.ref}</code>}
      </div>
      <button onClick={onClose} aria-label="Close"><Icon name="X" size={18} /></button>
    </div>
  );
}

export function Modal({ title, sub, children, onClose, wide }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, []);
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className={`modal ${wide ? 'wide' : ''}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <button className="x" onClick={onClose} aria-label="Close"><Icon name="X" size={18} /></button>
        <h3>{title}</h3>
        {sub && <p className="muted">{sub}</p>}
        {children}
      </div>
    </div>
  );
}

export function Drawer({ children, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, []);
  return (
    <div className="drawer-bg" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="x" onClick={onClose} aria-label="Close"><Icon name="X" size={18} /></button>
        {children}
      </aside>
    </div>
  );
}

/* Phone field with +91 and no-spam promise */
export function PhoneInput({ value, onChange, light }) {
  return (
    <div className="phone-wrap">
      <div className={`ph ${light ? 'light' : ''}`}>
        <span>+91</span>
        <input type="tel" inputMode="numeric" maxLength={10} required placeholder="Mobile number" aria-label="Mobile number"
          value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, ''))} />
      </div>
      <small className="nospam"><Icon name="ShieldCheck" size={14} /> We don’t spam</small>
    </div>
  );
}

export function Consent({ checked, onChange }) {
  return (
    <label className="consent">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} required />
      <span>I authorise Pronoia Insurance Marketing Pvt. Ltd. and its representatives to contact me by call, SMS, email or WhatsApp about my enquiry. This overrides my DNC/NDNC registration.</span>
    </label>
  );
}

/* Generic lead form: fields = [key, label, type, required, options] */
export function LeadForm({ endpoint, fields, cta, extra = {}, onDone, consent = true }) {
  const init = Object.fromEntries(fields.map(([k, , t, , o]) => [k, t === 'select' ? o[0] : '']));
  const [v, setV] = useState(init);
  const [ok, setOk] = useState(true);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      const r = await api(endpoint, { ...extra, ...v });
      setV(init);
      onDone(r);
    } catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <form className="form" onSubmit={submit}>
      {fields.map(([k, label, type, req, opts]) => (
        <label key={k} className={type === 'textarea' || type === 'tel' || k === 'name' || k === 'position' ? 'wide' : ''}>
          <span>{label}{req && <em> *</em>}</span>
          {type === 'select' ? (
            <select value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })}>{opts.map((o) => <option key={o}>{o}</option>)}</select>
          ) : type === 'textarea' ? (
            <textarea rows="3" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
          ) : type === 'tel' ? (
            <PhoneInput value={v[k]} onChange={(x) => setV({ ...v, [k]: x })} light />
          ) : (
            <input type={type} required={req} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
          )}
        </label>
      ))}
      {consent && <div className="wide"><Consent checked={ok} onChange={setOk} /></div>}
      {err && <p className="err wide"><Icon name="TriangleAlert" size={16} /> {err}</p>}
      <button className="btn cta full wide" disabled={busy || !ok}>{busy ? 'Sending…' : cta} {!busy && <Icon name="ArrowRight" size={18} />}</button>
    </form>
  );
}

/* Reveal on scroll */
export function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.1 });
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}
