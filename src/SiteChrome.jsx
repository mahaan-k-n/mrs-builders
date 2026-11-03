import React, {useEffect, useState} from 'react';
import {ArrowUpRight, Phone, MessageCircle, Mail, MapPin, Clock3, X} from 'lucide-react';
import {CONTACT} from './contactInfo.js';
import './site-chrome.css';

/* Contact band + footer shown at the bottom of every page. */
export function ContactFooter({route, setRoute}){
  const onContact = route === '/contact';
  const year = new Date().getFullYear();
  return <footer className="site-footer">
    {!onContact && <section className="cf-band" aria-labelledby="cf-title">
      <div className="cf-copy">
        <p className="cf-eyebrow">TALK TO MRS BUILDERS</p>
        <h2 id="cf-title">Planning something <em>worth building?</em></h2>
        <p className="cf-lead">Call, message or drop by the office. {CONTACT.replyPromise}.</p>
        <button className="cf-btn" onClick={() => setRoute('/contact')}>Start a project <ArrowUpRight size={17}/></button>
      </div>
      <ul className="cf-ways">
        <li><a href={CONTACT.phoneHref}><span className="cf-ic"><Phone size={19}/></span><span><small>Call us</small><b>{CONTACT.phoneDisplay}</b></span></a></li>
        <li><a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer"><span className="cf-ic is-wa"><MessageCircle size={19}/></span><span><small>WhatsApp</small><b>Chat with the team</b></span></a></li>
        <li><a href={`mailto:${CONTACT.email}`}><span className="cf-ic"><Mail size={19}/></span><span><small>Email</small><b>{CONTACT.email}</b></span></a></li>
        <li><a href={CONTACT.mapsHref} target="_blank" rel="noreferrer"><span className="cf-ic"><MapPin size={19}/></span><span><small>Office · {CONTACT.hours}</small><b>{CONTACT.addressLines.join(', ')}</b></span></a></li>
      </ul>
    </section>}
    <div className="cf-base">
      <a href="#/" className="cf-brand" aria-label="MRS Builders home" onClick={e => { e.preventDefault(); setRoute('/'); }}><img src="/assets/mrs-builders-3d-logo.png" alt="MRS Builders"/></a>
      <nav aria-label="Footer">
        {[['What We Build', '/build'], ['Home Automation', '/automation'], ['Green Building', '/green'], ['Gallery', '/gallery'], ['Contact', '/contact']].map(([n, p]) =>
          <a key={p} href={`#${p}`} onClick={e => { e.preventDefault(); setRoute(p); }}>{n}</a>)}
      </nav>
      <p>© {year} MRS Builders &amp; Developers · Mysuru</p>
    </div>
  </footer>;
}

/* Floating quick-contact button, available on every page. */
export function ContactDock({route, setRoute}){
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [route]);
  useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);
  if (route === '/contact') return null;
  return <div className={`dock ${open ? 'is-open' : ''}`}>
    <div className="dock-menu" id="dock-menu" hidden={!open}>
      <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer"><span className="dock-ic is-wa"><MessageCircle size={18}/></span>WhatsApp us</a>
      <a href={CONTACT.phoneHref}><span className="dock-ic"><Phone size={18}/></span>Call {CONTACT.phoneDisplay}</a>
      <button onClick={() => setRoute('/contact')}><span className="dock-ic is-gold"><ArrowUpRight size={18}/></span>Send an enquiry</button>
      <p><Clock3 size={13}/> {CONTACT.hours}</p>
    </div>
    <button className="dock-toggle" aria-expanded={open} aria-controls="dock-menu" onClick={() => setOpen(o => !o)}>
      {open ? <X size={20}/> : <MessageCircle size={20}/>}<span>{open ? 'Close' : 'Contact'}</span>
    </button>
  </div>;
}
