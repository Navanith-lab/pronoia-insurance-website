import React, { useEffect, useState } from 'react';
import { api, inr, PHONE, EMAIL } from './api.js';
import { Icon, Logo, IMG, PHOTOS, PhoneInput, Consent } from './ui.jsx';

/* ---------------- Utility bar ---------------- */
export function UtilityBar({ onTrack }) {
  return (
    <div className="ubar">
      <div className="wrap ubar-in">
        <div className="ticker" aria-label="Updates">
          <div className="ticker-track">
            {[0, 1].map((k) => (
              <span key={k}>
                <b>Free</b> comparative quotes from leading insurers<i>•</i>
                <b>₹0</b> advisory fee<i>•</i>
                Claim assistance until settlement<i>•</i>
                Beware of fraud calls: IRDAI never sells policies or announces bonuses<i>•</i>
              </span>
            ))}
          </div>
        </div>
        <div className="ubar-r">
          <button onClick={onTrack}><Icon name="Search" size={15} /> Track request</button>
          <a href="#claims"><Icon name="FileCheck2" size={15} /> Claims</a>
          <a href={`tel:${PHONE}`}><Icon name="Phone" size={15} /> +91 82202 08283</a>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Header with mega menu ---------------- */
const MEGA = [
  { title: 'Life Insurance', items: [['term', 'Term Life Insurance', 'ShieldCheck'], ['child', 'Child Education Plan', 'GraduationCap'], ['retire', 'Retirement & Pension', 'Sunset']] },
  { title: 'Health Insurance', items: [['health', 'Health Insurance', 'HeartPulse'], ['family', 'Family Floater', 'Users'], ['senior', 'Senior Citizen Health', 'Stethoscope']] },
  { title: 'Motor & General', items: [['car', 'Car Insurance', 'Car'], ['bike', 'Two-Wheeler', 'Bike'], ['home', 'Home Insurance', 'House'], ['travel', 'Travel Insurance', 'Plane']] },
  { title: 'Business & Loans', items: [['business', 'Business & Group', 'Building2'], ['loans', 'Loans', 'Landmark']] },
];
export function Header({ onQuote, onProduct }) {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const go = () => { setOpen(false); setMega(false); };
  return (
    <header className={`hdr ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap hdr-in">
        <a href="#top" className="brand" onClick={go}><Logo h={scrolled ? 40 : 46} /></a>
        <nav className={`mainnav ${open ? 'open' : ''}`} aria-label="Main">
          <div className={`has-mega ${mega ? 'on' : ''}`} onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
            <button className="navlink" onClick={() => setMega(!mega)} aria-expanded={mega}>Insurance <Icon name="ChevronDown" size={16} /></button>
            <div className="mega">
              {MEGA.map((col) => (
                <div key={col.title}>
                  <h5>{col.title}</h5>
                  {col.items.map(([id, label, ic]) => (
                    <button key={id} onClick={() => { go(); onProduct(id); }}>
                      <span className="mi"><Icon name={ic} size={18} /></span>{label}
                    </button>
                  ))}
                </div>
              ))}
              <div className="mega-cta">
                <b>Not sure what you need?</b>
                <p>Answer 3 questions and get a personalised cover plan.</p>
                <a href="#finder" onClick={go} className="btn sm">Find my cover <Icon name="ArrowRight" size={16} /></a>
              </div>
            </div>
          </div>
          <a className="navlink" href="#tools" onClick={go}>Calculators</a>
          <a className="navlink" href="#claims" onClick={go}>Claims</a>
          <a className="navlink" href="#about" onClick={go}>About Us</a>
          <a className="navlink" href="#careers" onClick={go}>Careers</a>
          <a className="navlink" href="#contact" onClick={go}>Contact</a>
          <div className="nav-btns">
            <a className="btn ghost-blue sm" href={`tel:${PHONE}`}><Icon name="Headset" size={17} /> Talk to Expert</a>
            <button className="btn cta sm" onClick={() => { go(); onQuote(); }}>Get a Quote</button>
          </div>
        </nav>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><Icon name={open ? 'X' : 'Menu'} size={26} /></button>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
const SLIDES = [
  { key: 'term', photo: PHOTOS.familyBaby, pos: '78% 30%', kicker: 'Term Life Insurance', title: ['₹1 Crore life cover', 'starting at'], q: 'product=term&age=30&cover=10000000&term=30',
    sub: 'Secure your family’s future with the right term plan, chosen with a Pronoia advisor.', points: ['Compare leading insurers', 'Tax benefit u/s 80C*', 'Claim support for your family'] },
  { key: 'health', photo: PHOTOS.family4, pos: '70% 22%', kicker: 'Family Health Insurance', title: ['₹10 Lakh family cover', 'starting at'], q: 'product=health&age=32&cover=1000000&members=4&city=tier2',
    sub: 'One plan for your whole family, with cashless treatment at network hospitals.', points: ['Cashless hospitalisation', 'Pre & post hospitalisation', 'Tax benefit u/s 80D*'] },
  { key: 'senior', photo: PHOTOS.threeGen, pos: '72% 35%', kicker: 'Health Cover for Parents', title: ['Protect your parents', 'with plans from'], q: 'product=health&age=60&cover=500000&members=2&city=tier2',
    sub: 'Dedicated senior-citizen plans, with help through every claim.', points: ['Entry up to 80 years', 'Pre-existing disease cover', 'Claims handled for you'] },
];
const HERO_PRODUCTS = [['Term', 'term', 'ShieldCheck'], ['Health', 'health', 'HeartPulse'], ['Car', 'car', 'Car'], ['Bike', 'bike', 'Bike'], ['Business', 'business', 'Building2'], ['Loans', 'loans', 'Landmark']];

export function Hero({ notify, onTrack, onProduct }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [prices, setPrices] = useState({});
  useEffect(() => {
    SLIDES.forEach((s) => api(`quote?${s.q}`).then((r) => setPrices((p) => ({ ...p, [s.key]: r.monthly }))).catch(() => {}));
  }, []);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [paused]);
  const s = SLIDES[i];
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="banner" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {SLIDES.map((sl, k) => (
            <img key={sl.key} className={`banner-photo ${k === i ? 'on' : ''}`} src={IMG(sl.photo, 1100)} srcSet={`${IMG(sl.photo, 700)} 700w, ${IMG(sl.photo, 1100)} 1100w, ${IMG(sl.photo, 1500)} 1500w`}
              sizes="(max-width: 900px) 100vw, 60vw" alt="" style={{ objectPosition: sl.pos }} fetchpriority={k === 0 ? 'high' : 'low'} />
          ))}
          <div className="banner-shade" />
          <div className="banner-copy" key={s.key}>
            <span className="kicker"><Icon name="BadgeCheck" size={16} /> {s.kicker}</span>
            <h1>{s.title[0]}<span>{s.title[1]} <b className="price">{prices[s.key] ? inr(prices[s.key]) : '₹—'}</b><small>/month*</small></span></h1>
            <p>{s.sub}</p>
            <ul>{s.points.map((p) => <li key={p}><Icon name="CircleCheck" size={18} /> {p}</li>)}</ul>
            <div className="banner-cta">
              <button className="btn cta" onClick={() => onProduct(s.key)}>View plans <Icon name="ArrowRight" size={18} /></button>
              <a className="btn glass" href={`tel:${PHONE}`}><Icon name="Phone" size={17} /> Call an expert</a>
            </div>
          </div>
          <div className="banner-dots">
            {SLIDES.map((sl, k) => <button key={sl.key} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={sl.kicker}><span style={{ animationPlayState: paused ? 'paused' : 'running' }} /></button>)}
          </div>
          <p className="banner-fine">*Indicative premium incl. GST for a healthy non-smoker; final premium depends on the insurer and underwriting. Tax benefits as per prevailing laws.</p>
        </div>

        <LeadCard notify={notify} onTrack={onTrack} />
      </div>
    </section>
  );
}

function LeadCard({ notify, onTrack }) {
  const [tab, setTab] = useState('new');
  const [prod, setProd] = useState('term');
  const [v, setV] = useState({ name: '', phone: '' });
  const [ok, setOk] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const label = HERO_PRODUCTS.find((p) => p[1] === prod)[0];
  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    try {
      const r = await api('quote', { lead: true, interest: label, product: prod === 'health' ? 'health' : 'term', ...v });
      setV({ name: '', phone: '' });
      notify({ type: 'ok', text: r.message, ref: r.ref });
    } catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <div className="leadcard">
      <div className="lc-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'new'} className={tab === 'new' ? 'on' : ''} onClick={() => setTab('new')}><Icon name="FilePlus2" size={17} /> Buy New Plan</button>
        <button role="tab" aria-selected={tab === 'old'} className={tab === 'old' ? 'on' : ''} onClick={() => setTab('old')}><Icon name="UserRound" size={17} /> Existing Customer</button>
      </div>
      {tab === 'new' ? (
        <form onSubmit={submit} className="lc-body">
          <div className="lc-prods">
            {HERO_PRODUCTS.map(([l, id, ic]) => (
              <button type="button" key={id} className={prod === id ? 'on' : ''} onClick={() => setProd(id)}>
                <Icon name={ic} size={20} /><span>{l}</span>
              </button>
            ))}
          </div>
          <h2 className="lc-title">Get the best <span>{label.toLowerCase()}</span> {prod === 'loans' ? 'offers' : 'quotes'}</h2>
          <input className="inp" placeholder="Full name" required value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-label="Full name" />
          <PhoneInput value={v.phone} onChange={(x) => setV({ ...v, phone: x })} />
          <Consent checked={ok} onChange={setOk} />
          {err && <p className="err"><Icon name="TriangleAlert" size={16} /> {err}</p>}
          <button className="btn cta full" disabled={busy || !ok}>{busy ? 'Sending…' : 'View free quotes'} {!busy && <Icon name="ArrowRight" size={18} />}</button>
          <div className="lc-foot">
            <span><Icon name="Lock" size={14} /> Secure & private</span>
            <span><Icon name="Clock" size={14} /> Callback in 1 working hour</span>
          </div>
        </form>
      ) : (
        <div className="lc-body">
          <h2 className="lc-title">How can we help you today?</h2>
          <div className="lc-service">
            {[['FileCheck2', 'Raise a claim', 'We guide you to settlement', '#claims'], ['RefreshCw', 'Renew a policy', 'Health, motor or term', '#contact'], ['FilePen', 'Policy changes', 'Nominee, address, riders', '#contact'], ['Search', 'Track a request', 'Use your reference number', null]].map(([ic, t, d, href]) => (
              href ? <a key={t} href={href}><span className="mi"><Icon name={ic} size={20} /></span><div><b>{t}</b><small>{d}</small></div><Icon name="ChevronRight" size={18} /></a>
                : <button key={t} onClick={onTrack}><span className="mi"><Icon name={ic} size={20} /></span><div><b>{t}</b><small>{d}</small></div><Icon name="ChevronRight" size={18} /></button>
            ))}
          </div>
          <a className="btn ghost-blue full" href={`tel:${PHONE}`}><Icon name="Phone" size={17} /> +91 82202 08283</a>
        </div>
      )}
    </div>
  );
}

/* ---------------- Intent bar + trust row ---------------- */
const INTENTS = [
  ['Buy a term plan', '#tools'],
  ['Buy health insurance', 'health'],
  ['Know how much cover I need', '#tools-cover'],
  ['Renew my policy', '#contact'],
  ['Get help with a claim', '#claims'],
  ['Check loan eligibility', 'loans'],
  ['Apply for a job', '#careers'],
];
export function IntentBar({ onProduct, setTool }) {
  const [sel, setSel] = useState(INTENTS[0][0]);
  const go = () => {
    const t = INTENTS.find((x) => x[0] === sel)[1];
    if (t === '#tools-cover') { setTool('cover'); document.getElementById('tools').scrollIntoView(); return; }
    if (t === '#tools') { setTool('premium'); document.getElementById('tools').scrollIntoView(); return; }
    if (t.startsWith('#')) { document.querySelector(t).scrollIntoView(); return; }
    onProduct(t);
  };
  return (
    <section className="wrap intent-wrap">
      <div className="intent">
        <span className="intent-l">I want to</span>
        <div className="sel">
          <select value={sel} onChange={(e) => setSel(e.target.value)} aria-label="I want to">{INTENTS.map(([l]) => <option key={l}>{l}</option>)}</select>
          <Icon name="ChevronDown" size={18} />
        </div>
        <button className="btn" onClick={go}>Proceed <Icon name="ArrowRight" size={18} /></button>
      </div>
      <div className="trustrow">
        {[['Scale', 'Unbiased comparison', 'Plans from leading insurers'], ['HandCoins', '₹0 advisory fee', 'Our advice is always free'], ['HeartHandshake', 'Claim assistance', 'With you until settlement'], ['Star', 'Rated 5/5', 'By our clients']].map(([ic, t, d]) => (
          <div key={t}><span className="ti"><Icon name={ic} size={22} /></span><div><b>{t}</b><small>{d}</small></div></div>
        ))}
      </div>
    </section>
  );
}
