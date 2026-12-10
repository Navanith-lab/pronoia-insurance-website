import React, { useEffect, useMemo, useState } from 'react';
import { api, inr, lakhs, PHONE } from './api.js';
import { Icon, Badge, Drawer } from './ui.jsx';

/* ---------------- Products grid ---------------- */
const CATS = [['all', 'All'], ['life', 'Life'], ['health', 'Health'], ['motor', 'Motor'], ['general', 'Home & Travel'], ['business', 'Business'], ['loans', 'Loans']];
export function Products({ products, onOpen }) {
  const [cat, setCat] = useState('all');
  const list = products.filter((p) => cat === 'all' || p.cat === cat);
  return (
    <section className="section" id="products">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Our Services</p>
          <h2>Insurance & loan solutions for every stage of life</h2>
          <p>Personal, business, general and loan solutions under one roof. Choose a product to see benefits and get free quotes.</p>
        </div>
        <div className="cat-tabs reveal" role="tablist">
          {CATS.map(([k, l]) => <button key={k} role="tab" aria-selected={cat === k} className={cat === k ? 'on' : ''} onClick={() => setCat(k)}>{l}</button>)}
        </div>
        <div className="ptiles">
          {!products.length && Array.from({ length: 12 }).map((_, k) => <div key={k} className="ptile skel" />)}
          {list.map((p, k) => (
            <button className="ptile" key={p.id} onClick={() => onOpen(p.id)} style={{ animationDelay: `${k * 40}ms` }}>
              <span className={`ribbon ${p.tone}`}>{p.tag}</span>
              <Badge name={p.icon} tone={p.tone} />
              <b>{p.name}</b>
              <small>{p.from ? <>from <strong>{inr(p.from)}</strong>/{p.unit.split(' ')[0]}</> : 'Free eligibility check'}</small>
              <span className="go"><Icon name="ArrowRight" size={16} /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductDrawer({ product, onClose, onQuote, onEstimate }) {
  if (!product) return null;
  const p = product;
  return (
    <Drawer onClose={onClose}>
      <div className={`dr-head ${p.tone}`}>
        <Badge name={p.icon} tone={p.tone} size="lg" />
        <span className={`ribbon static ${p.tone}`}>{p.tag}</span>
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <div className="dr-price">{p.from ? <>Premium from <b>{inr(p.from)}</b> / {p.unit}*</> : <b>Free eligibility check</b>}</div>
      </div>
      <div className="dr-body">
        <h4>Key benefits</h4>
        <ul className="checks">{p.benefits.map((b) => <li key={b}><Icon name="CircleCheck" size={18} /> {b}</li>)}</ul>
        <h4>How Pronoia helps</h4>
        <ul className="helps">
          <li><Icon name="Scale" size={18} /> We compare plans from leading insurers side by side</li>
          <li><Icon name="FileText" size={18} /> We explain inclusions, exclusions and waiting periods in plain language</li>
          <li><Icon name="HeartHandshake" size={18} /> We assist your family at claim time</li>
        </ul>
        <div className="dr-cta">
          <button className="btn cta full" onClick={() => onQuote(p.name)}>Get free quotes <Icon name="ArrowRight" size={18} /></button>
          {p.calc && <button className="btn ghost-blue full" onClick={() => onEstimate(p.calc)}><Icon name="Calculator" size={18} /> Estimate my premium</button>}
          <a className="btn link full" href={`tel:${PHONE}`}><Icon name="Phone" size={16} /> Or call +91 82202 08283</a>
        </div>
        <p className="fine">*Indicative starting premium. Actual premium depends on age, health, cover and insurer. Insurance is the subject matter of solicitation.</p>
      </div>
    </Drawer>
  );
}

/* ---------------- Offer cards ---------------- */
export function Offers({ onQuote, setTool }) {
  return (
    <section className="offers-wrap">
      <div className="wrap offers">
        <div className="offer o1 reveal">
          <Icon name="ShieldCheck" size={30} className="oi" />
          <small>Term Life Insurance</small>
          <h3>₹1 Crore cover<br />for less than <b>₹30/day*</b></h3>
          <button className="btn white sm" onClick={() => { setTool('premium'); document.getElementById('tools').scrollIntoView(); }}>Calculate premium</button>
        </div>
        <div className="offer o2 reveal">
          <Icon name="Stethoscope" size={30} className="oi" />
          <small>Health Insurance</small>
          <h3>Book a <b>free</b> health insurance consultation</h3>
          <button className="btn white sm" onClick={() => onQuote('Health insurance consultation')}>Book a callback</button>
        </div>
        <div className="offer o3 reveal">
          <Icon name="Landmark" size={30} className="oi" />
          <small>Loan Solutions</small>
          <h3>Check your <b>loan eligibility</b> in minutes</h3>
          <button className="btn white sm" onClick={() => onQuote('Loan eligibility check')}>Check eligibility</button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Calculators ---------------- */
export function Tools({ tool, setTool, calcProduct, onQuote }) {
  return (
    <section className="section alt" id="tools">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Calculators</p>
          <h2>Plan smarter with live calculators</h2>
          <p>Numbers update instantly from our pricing engine. Turn any estimate into exact quotes with one click.</p>
        </div>
        <div className="tool-tabs reveal">
          <button className={tool === 'premium' ? 'on' : ''} onClick={() => setTool('premium')}><Icon name="Calculator" size={18} /> Premium calculator</button>
          <button className={tool === 'cover' ? 'on' : ''} onClick={() => setTool('cover')}><Icon name="Target" size={18} /> How much cover do I need?</button>
        </div>
        {tool === 'premium' ? <Premium key={calcProduct} initial={calcProduct} onQuote={onQuote} /> : <CoverNeed onQuote={onQuote} />}
      </div>
    </section>
  );
}

const PRODS = [['term', 'Term Life', 'ShieldCheck'], ['health', 'Health', 'HeartPulse'], ['pa', 'Personal Accident', 'Activity']];
function Premium({ initial = 'term', onQuote }) {
  const [f, setF] = useState({ product: initial, age: 30, cover: initial === 'term' ? 10000000 : 1000000, term: 30, smoker: false, members: 4, city: 'tier2' });
  const [q, setQ] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  useEffect(() => {
    setBusy(true);
    const t = setTimeout(() => api('quote', f).then(setQ).catch(() => {}).finally(() => setBusy(false)), 180);
    return () => clearTimeout(t);
  }, [f]);
  const isTerm = f.product === 'term';
  const range = isTerm ? [2500000, 50000000, 2500000] : [300000, 5000000, 100000];
  const pct = q ? Math.round((q.annualBase / q.annualTotal) * 100) : 85;
  return (
    <div className="calc reveal in">
      <div className="calc-form">
        <div className="seg">
          {PRODS.map(([id, l, ic]) => (
            <button key={id} className={f.product === id ? 'on' : ''} onClick={() => setF((s) => ({ ...s, product: id, cover: id === 'term' ? 10000000 : 1000000 }))}><Icon name={ic} size={18} /> {l}</button>
          ))}
        </div>
        <Slider label="Your age" value={f.age} min={18} max={65} step={1} fmt={(v) => `${v} years`} onChange={(v) => set('age', v)} />
        <Slider label={isTerm ? 'Life cover' : 'Sum insured'} value={Math.min(Math.max(f.cover, range[0]), range[1])} min={range[0]} max={range[1]} step={range[2]} fmt={(v) => '₹' + lakhs(v)} onChange={(v) => set('cover', v)} />
        {isTerm
          ? <Slider label="Cover till age" value={f.age + f.term} min={f.age + 5} max={85} step={1} fmt={(v) => `${v} years`} onChange={(v) => set('term', v - f.age)} />
          : <Slider label="Members covered" value={f.members} min={1} max={6} step={1} fmt={(v) => `${v} ${v > 1 ? 'members' : 'member'}`} onChange={(v) => set('members', v)} />}
        {f.product === 'health' && (
          <div className="row-choice"><span>City</span>
            {[['metro', 'Metro'], ['tier2', 'Tier 2'], ['tier3', 'Tier 3']].map(([k, l]) => <button key={k} className={f.city === k ? 'chip on' : 'chip'} onClick={() => set('city', k)}>{l}</button>)}
          </div>
        )}
        <label className="toggle"><input type="checkbox" checked={f.smoker} onChange={(e) => set('smoker', e.target.checked)} /><span className="sw" /> I use tobacco products</label>
      </div>
      <div className={`calc-out ${busy ? 'busy' : ''}`}>
        <p className="co-label">Estimated premium</p>
        <div className="co-big">{q ? inr(q.monthly) : '—'}<small>/month</small></div>
        <p className="co-day">That is about <b>{q ? inr(q.daily) : '—'}</b> a day</p>
        <div className="co-bar" aria-hidden><span style={{ width: pct + '%' }} /></div>
        <dl>
          <div><dt>Base premium / year</dt><dd>{q ? inr(q.annualBase) : '—'}</dd></div>
          <div><dt>GST (18%)</dt><dd>{q ? inr(q.gst) : '—'}</dd></div>
          <div className="tot"><dt>Total / year</dt><dd>{q ? inr(q.annualTotal) : '—'}</dd></div>
          <div><dt>Eligible for tax deduction*</dt><dd className="good">{q ? inr(q.taxSaving80) : '—'}</dd></div>
        </dl>
        <button className="btn cta full" onClick={() => onQuote(PRODS.find((p) => p[0] === f.product)[1], f)}>Get exact quotes <Icon name="ArrowRight" size={18} /></button>
        <p className="fine">*Indicative only, under Sec 80C/80D as applicable. Not an offer of insurance.</p>
      </div>
    </div>
  );
}

function CoverNeed({ onQuote }) {
  const [f, setF] = useState({ age: 32, income: 800000, expenses: 50, loans: 0, savings: 200000, kids: 1 });
  const [r, setR] = useState(null);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  useEffect(() => {
    const t = setTimeout(() => api('cover', f).then(setR).catch(() => {}), 180);
    return () => clearTimeout(t);
  }, [f]);
  return (
    <div className="calc reveal in">
      <div className="calc-form">
        <Slider label="Your age" value={f.age} min={18} max={60} step={1} fmt={(v) => `${v} years`} onChange={(v) => set('age', v)} />
        <Slider label="Annual income" value={f.income} min={200000} max={5000000} step={100000} fmt={(v) => '₹' + lakhs(v)} onChange={(v) => set('income', v)} />
        <Slider label="Share of income your family spends" value={f.expenses} min={20} max={90} step={5} fmt={(v) => `${v}%`} onChange={(v) => set('expenses', v)} />
        <Slider label="Outstanding loans" value={f.loans} min={0} max={10000000} step={100000} fmt={(v) => (v ? '₹' + lakhs(v) : 'None')} onChange={(v) => set('loans', v)} />
        <Slider label="Existing savings & cover" value={f.savings} min={0} max={10000000} step={100000} fmt={(v) => (v ? '₹' + lakhs(v) : 'None')} onChange={(v) => set('savings', v)} />
        <div className="row-choice"><span>Children</span>
          {[0, 1, 2, 3].map((k) => <button key={k} className={f.kids === k ? 'chip on' : 'chip'} onClick={() => set('kids', k)}>{k}</button>)}
        </div>
      </div>
      <div className="calc-out">
        <p className="co-label">Recommended life cover</p>
        <div className="co-big">{r ? '₹' + lakhs(r.recommended) : '—'}</div>
        <p className="co-day">About <b>{r ? r.multiple : '—'}×</b> your annual income</p>
        <div className="gauge" aria-hidden><span style={{ width: r ? Math.min(100, (r.multiple / 20) * 100) + '%' : '0%' }} /></div>
        <ul className="why-list">
          <li><Icon name="Home" size={16} /> Replaces household income for your family</li>
          <li><Icon name="GraduationCap" size={16} /> Funds your children’s education goals</li>
          <li><Icon name="Landmark" size={16} /> Clears outstanding loans</li>
        </ul>
        <button className="btn cta full" onClick={() => onQuote(`Term life cover of ₹${r ? lakhs(r.recommended) : ''}`)}>Get quotes for this cover <Icon name="ArrowRight" size={18} /></button>
        <p className="fine">A guide based on income replacement. Your advisor will fine-tune it with you.</p>
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step, fmt, onChange }) {
  const p = ((value - min) / (max - min)) * 100;
  return (
    <label className="slider">
      <span className="sl-top"><span>{label}</span><b>{fmt(value)}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} style={{ '--p': p + '%' }} onChange={(e) => onChange(+e.target.value)} />
    </label>
  );
}

/* ---------------- How it works ---------------- */
export function HowItWorks() {
  const steps = [
    ['ClipboardList', 'Share your need', 'Tell us about your family, health or business in two minutes.'],
    ['Scale', 'Compare plans', 'Your advisor shortlists the best plans from leading insurers.'],
    ['BadgeCheck', 'Buy with confidence', 'We help with forms, medicals and documents. No hidden charges.'],
    ['HeartHandshake', 'Claim support', 'When it matters most, we stay with your family until settlement.'],
  ];
  return (
    <section className="section">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">How it works</p>
          <h2>Insurance made simple in 4 steps</h2>
        </div>
        <ol className="steps4">
          {steps.map(([ic, t, d], k) => (
            <li key={t} className="reveal" style={{ transitionDelay: `${k * 90}ms` }}>
              <span className="st-n">{String(k + 1).padStart(2, '0')}</span>
              <span className="st-i"><Icon name={ic} size={26} /></span>
              <b>{t}</b>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Cover finder ---------------- */
const QUIZ = [
  { q: 'Who depends on your income?', key: 'dep', opts: [['none', 'Just me', 'UserRound'], ['spouse', 'Spouse / partner', 'Heart'], ['kids', 'Spouse & children', 'Users'], ['parents', 'Parents too', 'HeartHandshake']] },
  { q: 'What matters most right now?', key: 'goal', opts: [['protect', 'Protecting my family', 'ShieldCheck'], ['health', 'Medical expenses', 'HeartPulse'], ['save', 'Saving for goals', 'PiggyBank'], ['business', 'My business', 'Building2']] },
  { q: 'Do you have health cover today?', key: 'hc', opts: [['none', 'No cover', 'CircleX'], ['office', 'Only from employer', 'Briefcase'], ['own', 'Yes, my own plan', 'CircleCheck']] },
];
function recommend(a) {
  const out = [];
  if (a.goal === 'business') out.push(['Building2', 'Business & Group cover', 'Protects assets and keeps your team covered.', 'business']);
  if (a.dep !== 'none' || a.goal === 'protect') out.push(['ShieldCheck', 'Term Life Insurance', 'A financial safety net for your family at the lowest cost.', 'term']);
  if (a.hc !== 'own' || a.goal === 'health') out.push(['HeartPulse', 'Family Health Floater', a.hc === 'office' ? 'Employer cover ends when you change jobs. Your own plan stays with you.' : 'Covers hospital bills for the whole family.', 'family']);
  if (a.goal === 'save' || a.dep === 'kids') out.push(['GraduationCap', 'Child Education Plan', 'Builds a guaranteed fund for education goals.', 'child']);
  if (a.dep === 'parents') out.push(['Stethoscope', 'Senior Citizen Health', 'Dedicated cover for your parents.', 'senior']);
  if (!out.length) out.push(['Activity', 'Personal Accident Cover', 'Low-cost protection for your income.', 'term']);
  return out.slice(0, 3);
}
export function Finder({ onOpen }) {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState({});
  const done = step >= QUIZ.length;
  const recs = useMemo(() => (done ? recommend(ans) : []), [done, ans]);
  return (
    <section className="section alt" id="finder">
      <div className="wrap finder">
        <div className="reveal">
          <p className="eyebrow">Find my cover</p>
          <h2>Not sure what you need? Answer 3 quick questions.</h2>
          <p className="muted">Our planner suggests the right mix of cover for your life stage. No sign-up needed.</p>
          <div className="prog"><span style={{ width: `${(Math.min(step, 3) / 3) * 100}%` }} /></div>
          <small className="muted">{done ? 'Your plan is ready' : `Question ${step + 1} of 3`}</small>
        </div>
        <div className="finder-box reveal">
          {!done ? (
            <div key={step} className="q-anim">
              <h3>{QUIZ[step].q}</h3>
              <div className="opts">
                {QUIZ[step].opts.map(([v, l, ic]) => (
                  <button key={v} onClick={() => { setAns((a) => ({ ...a, [QUIZ[step].key]: v })); setStep(step + 1); }}>
                    <span className="mi"><Icon name={ic} size={20} /></span>{l}
                  </button>
                ))}
              </div>
              {step > 0 && <button className="back" onClick={() => setStep(step - 1)}><Icon name="ArrowLeft" size={16} /> Back</button>}
            </div>
          ) : (
            <div className="q-anim">
              <h3>We recommend</h3>
              <ul className="recs">
                {recs.map(([ic, t, d, id]) => (
                  <li key={t}><span className="mi"><Icon name={ic} size={22} /></span><div><b>{t}</b><p>{d}</p></div><button className="btn sm" onClick={() => onOpen(id)}>View</button></li>
                ))}
              </ul>
              <button className="back" onClick={() => { setAns({}); setStep(0); }}><Icon name="RotateCcw" size={16} /> Start over</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
