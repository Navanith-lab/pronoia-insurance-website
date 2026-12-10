import React, { useEffect, useRef, useState } from 'react';
import { api, PHONE, PHONE2, EMAIL } from './api.js';
import { Icon, IMG, PHOTOS, Logo, LeadForm, Modal } from './ui.jsx';

/* ---------------- About ---------------- */
export function About() {
  return (
    <section className="section about-sec" id="about">
      <div className="wrap about">
        <div className="about-img reveal">
          <img src={IMG(PHOTOS.coupleBaby, 900)} alt="Indian parents smiling with their baby" loading="lazy" />
          <img className="small" src={IMG(PHOTOS.threeGen, 500)} alt="Three generations of an Indian family" loading="lazy" />
          <div className="about-chip"><Icon name="Award" size={22} /><div><b>Experienced · Trusted</b><small>Professional advisors</small></div></div>
        </div>
        <div className="reveal">
          <p className="eyebrow">About Pronoia</p>
          <h2>Insurance creates wealth for everyone</h2>
          <p className="muted">Pronoia Insurance Marketing Pvt. Ltd. helps individuals, families and businesses choose the right insurance and loans with clarity. We compare plans across insurers, explain every clause in plain language, and stand beside you when it is time to claim.</p>
          <div className="promises">
            {[['Clock', 'Callback within', '1 working hour'], ['HandCoins', 'Advisory fee', '₹0, always free'], ['Star', 'Client rating', '5 out of 5'], ['Headset', 'Experts available', 'Mon – Fri, 9 to 5']].map(([ic, a, b]) => (
              <div key={a}><Icon name={ic} size={22} /><small>{a}</small><b>{b}</b></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
const REVIEWS = [
  ['Anish L', 'Claim support', 'Prompt and efficient service. My claim was processed seamlessly and the team kept me updated at every step.'],
  ['Suganthi W', 'Family health plan', 'A truly personal approach. They listened to what my family needed and tailored the plan for us.'],
  ['Raju R', 'Term life plan', 'Competitive rates with comprehensive coverage. Comparing insurers on my own would have taken weeks.'],
];
export function Reviews() {
  return (
    <section className="section alt" id="reviews">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Customer stories</p>
          <h2>Families who trust Pronoia</h2>
          <div className="rating-sum"><span className="stars5">{[0, 1, 2, 3, 4].map((k) => <Icon key={k} name="Star" size={20} fill="currentColor" stroke={0} />)}</span><b>5.0</b><span>average client rating</span></div>
        </div>
        <div className="reviews">
          {REVIEWS.map(([n, t, q], k) => (
            <figure className="review reveal" key={n} style={{ transitionDelay: `${k * 90}ms` }}>
              <Icon name="Quote" size={30} className="qmark" />
              <span className="stars5">{[0, 1, 2, 3, 4].map((j) => <Icon key={j} name="Star" size={16} fill="currentColor" stroke={0} />)}</span>
              <blockquote>{q}</blockquote>
              <figcaption><span className="av">{n.split(' ').map((x) => x[0]).join('')}</span><div><b>{n}</b><small>{t} · Verified client</small></div></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Claims ---------------- */
export function Claims({ notify }) {
  return (
    <section className="section claims-sec" id="claims">
      <div className="wrap claims">
        <div className="reveal">
          <p className="eyebrow light">Claim assistance</p>
          <h2>When you need us most, we are right there</h2>
          <p className="muted-l">A claim is the moment insurance proves its worth. Our claims desk guides you through every step with your insurer, at no extra cost.</p>
          <ol className="claim-steps">
            {[['PhoneCall', 'Inform us', 'Call or raise a request. We notify the insurer with you.'], ['FolderCheck', 'Documents', 'We give you a checklist and review documents before submission.'], ['Activity', 'Follow-up', 'We track the claim with the insurer and keep you updated.'], ['BadgeCheck', 'Settlement', 'We stay with you until the claim is settled.']].map(([ic, t, d]) => (
              <li key={t}><span><Icon name={ic} size={20} /></span><div><b>{t}</b><p>{d}</p></div></li>
            ))}
          </ol>
        </div>
        <div className="card-form reveal">
          <h3><Icon name="FileCheck2" size={24} /> Request claim help</h3>
          <LeadForm endpoint="claim" cta="Request claim help"
            fields={[['name', 'Policyholder name', 'text', true], ['phone', 'Mobile number', 'tel', true], ['policyType', 'Policy type', 'select', false, ['Health', 'Life / Term', 'Motor', 'Home', 'Travel', 'Business', 'Other']], ['insurer', 'Insurance company', 'text'], ['details', 'What happened? (optional)', 'textarea']]}
            onDone={(r) => notify({ type: 'ok', text: r.message, ref: r.ref })} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Careers ---------------- */
export function Careers({ notify }) {
  const [jobs, setJobs] = useState([]);
  const [apply, setApply] = useState(null);
  useEffect(() => { api('careers').then((d) => setJobs(d.openings)).catch(() => {}); }, []);
  const ICONS = { agency: 'Users', digital: 'MonitorSmartphone', finserv: 'Landmark', women: 'Sparkles', intern: 'GraduationCap' };
  return (
    <section className="section" id="careers">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Careers</p>
          <h2>Build a rewarding career in insurance</h2>
          <p>We are hiring across channels, with internships for UG/PG students.</p>
        </div>
        <div className="jobs">
          {jobs.map((j) => (
            <div className="job" key={j.id}>
              <span className="mi lg"><Icon name={ICONS[j.id]} size={24} /></span>
              <div className="job-main">
                <h3>{j.title}</h3>
                <p>{j.desc}</p>
                <div className="tags"><span><Icon name="Briefcase" size={13} /> {j.type}</span><span><Icon name="MapPin" size={13} /> {j.mode}</span><span>{j.positions.length} {j.positions.length > 1 ? 'roles' : 'role'}</span></div>
              </div>
              <button className="btn ghost-blue sm" onClick={() => setApply(j)}>Apply now</button>
            </div>
          ))}
        </div>
      </div>
      {apply && (
        <Modal title={`Apply: ${apply.title}`} sub="Takes less than a minute. Our HR team will contact you." onClose={() => setApply(null)}>
          <LeadForm endpoint="careers" extra={{ role: apply.id }} cta="Submit application"
            fields={[['position', 'Position', 'select', false, apply.positions], ['name', 'Full name', 'text', true], ['phone', 'Mobile number', 'tel', true], ['email', 'Email', 'email'], ['qualification', 'Qualification', 'text'], ['city', 'City', 'text']]}
            onDone={(r) => { setApply(null); notify({ type: 'ok', text: r.message, ref: r.ref }); }} />
        </Modal>
      )}
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  ['Is Pronoia an insurance company?', 'Pronoia Insurance Marketing Pvt. Ltd. is an insurance marketing firm. We help you compare and buy plans from insurers, and we support you with servicing and claims. Your policy is issued by the insurer.'],
  ['Do I pay anything for your advice?', 'No. Our advice and comparison are free. You pay only the premium charged by the insurer.'],
  ['How much life cover do I need?', 'A common starting point is 10–15 times your annual income plus loans, minus savings. Use our cover calculator, then let an advisor fine-tune it.'],
  ['Is the premium shown on this website final?', 'No. It is an indicative estimate. The final premium depends on the insurer, your medical details and underwriting.'],
  ['How long does a claim take?', 'Cashless health claims are often approved within hours. Reimbursement and life claims depend on documents; our claims desk helps you prepare and track them.'],
  ['Can I get tax benefits?', 'Life premiums may qualify under Section 80C and health premiums under Section 80D, as per prevailing tax laws.'],
  ['Do you help with loans?', 'Yes. We compare lenders for home loans, personal loans, loans against property and loans against policies.'],
];
export function Faq() {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(0);
  const list = FAQS.filter(([a, b]) => (a + b).toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="section alt" id="faq">
      <div className="wrap faq-grid">
        <div className="reveal">
          <p className="eyebrow">FAQ</p>
          <h2>Questions, answered</h2>
          <p className="muted">Can’t find what you’re looking for? Our experts are a call away.</p>
          <a className="btn ghost-blue" href={`tel:${PHONE}`}><Icon name="Phone" size={17} /> Call +91 82202 08283</a>
        </div>
        <div>
          <div className="search"><Icon name="Search" size={18} /><input placeholder="Search questions, e.g. claim, tax, loan" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="faqs">
            {list.map(([a, b], i) => (
              <div key={a} className={`faq ${open === i ? 'open' : ''}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{a}<Icon name="Plus" size={20} /></button>
                <div className="ans"><p>{b}</p></div>
              </div>
            ))}
            {!list.length && <p className="muted">No match. Try the assistant at the bottom right.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function Contact({ notify }) {
  return (
    <section className="section" id="contact">
      <div className="wrap contact">
        <div className="reveal">
          <p className="eyebrow">Contact</p>
          <h2>Talk to our insurance experts</h2>
          <p className="muted">Book a callback at a time that suits you. We will call with clear, honest options.</p>
          <div className="c-list">
            <a href={`tel:${PHONE}`}><span className="mi"><Icon name="Phone" size={20} /></span><div><b>+91 82202 08283</b><small>Sales & service</small></div></a>
            <a href={`tel:${PHONE2}`}><span className="mi"><Icon name="Headset" size={20} /></span><div><b>+91 63832 46134</b><small>Experts desk</small></div></a>
            <a href={`mailto:${EMAIL}`}><span className="mi"><Icon name="Mail" size={20} /></span><div><b>{EMAIL}</b><small>Email us</small></div></a>
            <div><span className="mi"><Icon name="Clock" size={20} /></span><div><b>Mon – Fri, 9:00 AM – 5:00 PM</b><small>Working hours</small></div></div>
          </div>
          <div className="fraud-card">
            <Icon name="ShieldAlert" size={24} />
            <div><b>Beware of spurious calls and fraudulent offers</b><p>IRDAI does not sell insurance, invest premiums or announce bonuses. Pronoia never asks for OTPs or advance fees. Report such calls to the police.</p></div>
          </div>
        </div>
        <div className="card-form reveal">
          <h3><Icon name="CalendarClock" size={24} /> Book a free callback</h3>
          <LeadForm endpoint="contact" cta="Book my callback"
            fields={[['name', 'Your name', 'text', true], ['phone', 'Mobile number', 'tel', true], ['topic', 'I need help with', 'select', false, ['Life insurance', 'Health insurance', 'Motor / Home / Travel', 'Business insurance', 'Loans', 'Renewal', 'Other']], ['slot', 'Preferred time', 'select', false, ['9 – 11 AM', '11 AM – 1 PM', '2 – 3 PM', '3 – 5 PM']], ['message', 'Message (optional)', 'textarea']]}
            onDone={(r) => notify({ type: 'ok', text: r.message, ref: r.ref })} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
// Add Pronoia's IRDAI IMF registration number here to show it in the footer.
const IMF_REG = '';
export function Footer({ onProduct }) {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <span className="foot-logo"><Logo h={42} /></span>
          <p>Insurance creates wealth for everyone. Personal, business, general and loan solutions from one trusted team.</p>
          <div className="soc">
            <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z" /></svg></a>
            <a href="#" aria-label="X"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-6.9L4.8 22H1.4l7.9-9L1 2h7l4.8 6.3L18.2 2zm-1.2 18h1.9L7.1 4H5.1L17 20z" /></svg></a>
            <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z" /></svg></a>
          </div>
        </div>
        <div><h4>Insurance</h4>{[['term', 'Term Life'], ['health', 'Health'], ['car', 'Car'], ['bike', 'Two-Wheeler'], ['travel', 'Travel']].map(([id, l]) => <button key={id} onClick={() => onProduct(id)}>{l}</button>)}</div>
        <div><h4>Company</h4><a href="#about">About us</a><a href="#claims">Claims</a><a href="#careers">Careers</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div>
        <div><h4>Reach us</h4><a href={`tel:${PHONE}`}>+91 82202 08283</a><a href={`tel:${PHONE2}`}>+91 63832 46134</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><span>Mon – Fri, 9 AM – 5 PM</span></div>
      </div>
      <div className="wrap foot-legal">
        <p><b>Pronoia Insurance Marketing Pvt. Ltd.</b>{IMF_REG && <> · IRDAI IMF Registration No. {IMF_REG}</>}</p>
        <p>Insurance is the subject matter of solicitation. For more details on risk factors, terms and conditions, please read the sales brochure carefully before concluding a sale. Premiums shown on this website are indicative.</p>
        <div className="foot-b"><span>© {new Date().getFullYear()} Pronoia Insurance Marketing Pvt. Ltd. All rights reserved.</span><span><a href="#">Privacy Policy</a> · <a href="#">Terms & Conditions</a></span></div>
      </div>
    </footer>
  );
}

/* ---------------- Track request ---------------- */
export function TrackModal({ onClose }) {
  const [ref, setRef] = useState('');
  const [r, setR] = useState(null);
  const [err, setErr] = useState('');
  const go = async (e) => {
    e.preventDefault(); setErr(''); setR(null);
    try { setR(await api(`track?ref=${encodeURIComponent(ref)}`)); } catch (x) { setErr(x.message); }
  };
  return (
    <Modal title="Track your request" sub="Enter the reference number you received, e.g. PQ-20261210-AB12C" onClose={onClose}>
      <form className="track" onSubmit={go}>
        <input placeholder="Reference number" value={ref} onChange={(e) => setRef(e.target.value)} required />
        <button className="btn">Track</button>
      </form>
      {err && <p className="err"><Icon name="TriangleAlert" size={16} /> {err}</p>}
      {r && (
        <div className="track-res">
          <p><b>{r.kind}</b> · {r.ref}</p>
          <ol className="tl">
            {r.steps.map((s, k) => <li key={s} className={k <= r.current ? 'done' : ''}><span>{k <= r.current ? <Icon name="Check" size={14} /> : k + 1}</span>{s}</li>)}
          </ol>
        </div>
      )}
    </Modal>
  );
}

/* ---------------- Chat assistant + floating + mobile bar ---------------- */
export function Floating({ onQuote }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ me: false, t: 'Hello! I’m the Pronoia assistant. Ask me about life, health or motor insurance, claims, loans or careers.' }]);
  const [sug, setSug] = useState(['Term life cover', 'Health insurance', 'How do claims work?', 'Careers']);
  const [txt, setTxt] = useState('');
  const [typing, setTyping] = useState(false);
  const end = useRef();
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [msgs, typing, open]);
  const ask = async (m) => {
    if (!m.trim()) return;
    setMsgs((x) => [...x, { me: true, t: m }]); setTxt(''); setTyping(true);
    try {
      const r = await api('chat', { message: m });
      await new Promise((res) => setTimeout(res, 450));
      setMsgs((x) => [...x, { me: false, t: r.reply }]); setSug(r.suggestions);
    } catch { setMsgs((x) => [...x, { me: false, t: 'Sorry, I could not connect. Please call +91 82202 08283.' }]); }
    setTyping(false);
  };
  const wa = `https://wa.me/918220208283?text=${encodeURIComponent('Hi Pronoia, I would like to know more about insurance.')}`;
  return (
    <>
      <div className="fabs">
        <a className="fab wa" href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" aria-hidden><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" /></svg>
        </a>
        <button className={`fab chatbtn ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-label="Open assistant"><Icon name={open ? 'X' : 'MessageCircleMore'} size={26} /></button>
      </div>
      {open && (
        <div className="chat">
          <div className="chat-h"><span className="bot-av"><Icon name="Bot" size={20} /></span><div><b>Pronoia Assistant</b><small><i /> Online · instant replies</small></div></div>
          <div className="chat-b">
            {msgs.map((m, i) => <div key={i} className={`bub ${m.me ? 'me' : ''}`}>{m.t}</div>)}
            {typing && <div className="bub typing"><i /><i /><i /></div>}
            <div ref={end} />
          </div>
          <div className="chat-s">{sug.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div>
          <form className="chat-f" onSubmit={(e) => { e.preventDefault(); ask(txt); }}>
            <input value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Type your question…" aria-label="Message" />
            <button aria-label="Send"><Icon name="SendHorizontal" size={18} /></button>
          </form>
        </div>
      )}
      <nav className="mbar" aria-label="Quick actions">
        <a href={`tel:${PHONE}`}><Icon name="Phone" size={20} />Call</a>
        <a href={wa} target="_blank" rel="noreferrer"><Icon name="MessageCircle" size={20} />WhatsApp</a>
        <button className="q" onClick={() => onQuote()}><Icon name="FileText" size={20} />Get Quote</button>
      </nav>
    </>
  );
}
