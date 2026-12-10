import React, { useEffect, useState } from 'react';
import { api } from './api.js';
import { Toast, Modal, LeadForm, useReveal } from './ui.jsx';
import { UtilityBar, Header, Hero, IntentBar } from './Top.jsx';
import { Products, ProductDrawer, Offers, Tools, HowItWorks, Finder } from './Middle.jsx';
import { About, Reviews, Claims, Careers, Faq, Contact, Footer, TrackModal, Floating } from './Bottom.jsx';

export default function App() {
  const [products, setProducts] = useState([]);
  const [drawer, setDrawer] = useState(null);
  const [quote, setQuote] = useState(null);
  const [track, setTrack] = useState(false);
  const [toast, setToast] = useState(null);
  const [tool, setTool] = useState('premium');
  const [calcProduct, setCalcProduct] = useState('term');
  useEffect(() => { api('products').then((d) => setProducts(d.products)).catch(() => {}); }, []);
  useReveal(products.length + tool);

  const openProduct = (id) => setDrawer(products.find((p) => p.id === id) || null);
  const openQuote = (interest, calc) => { setDrawer(null); setQuote({ interest: typeof interest === 'string' ? interest : '', calc }); };
  const estimate = (calc) => { setDrawer(null); setTool('premium'); setCalcProduct(calc); setTimeout(() => document.getElementById('tools').scrollIntoView(), 50); };

  return (
    <>
      <UtilityBar onTrack={() => setTrack(true)} />
      <Header onQuote={() => openQuote()} onProduct={openProduct} />
      <main>
        <Hero notify={setToast} onTrack={() => setTrack(true)} onProduct={openProduct} />
        <IntentBar onProduct={openProduct} setTool={setTool} />
        <Products products={products} onOpen={openProduct} />
        <Offers onQuote={openQuote} setTool={setTool} />
        <Tools tool={tool} setTool={setTool} calcProduct={calcProduct} onQuote={openQuote} />
        <HowItWorks />
        <About />
        <Finder onOpen={openProduct} />
        <Reviews />
        <Claims notify={setToast} />
        <Careers notify={setToast} />
        <Faq />
        <Contact notify={setToast} />
      </main>
      <Footer onProduct={openProduct} />
      <Floating onQuote={() => openQuote()} />

      <ProductDrawer product={drawer} onClose={() => setDrawer(null)} onQuote={openQuote} onEstimate={estimate} />
      {quote && (
        <Modal title="Get free comparative quotes" sub={quote.interest ? `For: ${quote.interest}. An advisor will call you with the best options.` : 'Share a few details and an advisor will call you with the best options.'} onClose={() => setQuote(null)}>
          <LeadForm endpoint="quote" extra={{ lead: true, interest: quote.interest, ...(quote.calc || {}) }} cta="Get my free quotes"
            fields={[['name', 'Full name', 'text', true], ['phone', 'Mobile number', 'tel', true], ['dob', 'Date of birth', 'date'], ['email', 'Email', 'email']]}
            onDone={(r) => { setQuote(null); setToast({ type: 'ok', text: r.message, ref: r.ref }); }} />
        </Modal>
      )}
      {track && <TrackModal onClose={() => setTrack(false)} />}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
