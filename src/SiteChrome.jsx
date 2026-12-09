import React, {useEffect, useState} from 'react';
import {ArrowUpRight, Phone, MessageCircle, Mail, MapPin, Clock3, X} from 'lucide-react';
import {CONTACT, whatsappGeneral} from './contactInfo.js';
import {href} from './router.js';
import './site-chrome.css';

/* MRS 3D mark with the full company name beside it, used in the header, menu and footer. */
export function BrandMark(){
  return <><img src="/assets/mrs-logo-mark.webp" alt="" width="517" height="234"/><span className="brand-words"><b>Builders &amp;</b><b>Developers</b></span></>;
}

/* Brand marks for social links (lucide no longer ships brand icons). */
export function InstagramIcon({size = 18}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;}
export function FacebookIcon({size = 18}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.6V21h3.2z"/></svg>;}
/* Lets a long email wrap at the @ instead of mid-word. */
export function Email(){const [u, d] = CONTACT.email.split('@'); return <>{u}@<wbr/>{d}</>;}
export function SocialLinks({className = ''}){
  return <div className={`social ${className}`}>
    <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="MRS Builders and Developers on Instagram"><InstagramIcon/></a>
    <a href={CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="MRS Builders and Developers on Facebook"><FacebookIcon/></a>
  </div>;
}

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
        <div className="cf-actions"><button className="cf-btn" onClick={() => setRoute('/contact')}>Start a project <ArrowUpRight size={17}/></button><SocialLinks/></div>
      </div>
      <ul className="cf-ways">
        <li><a href={CONTACT.phoneHref}><span className="cf-ic"><Phone size={19}/></span><span><small>Call us</small><b>{CONTACT.phoneDisplay}</b></span></a></li>
        <li><a href={whatsappGeneral(route)} target="_blank" rel="noreferrer"><span className="cf-ic is-wa"><MessageCircle size={19}/></span><span><small>WhatsApp</small><b>Chat with the team</b></span></a></li>
        <li><a href={`mailto:${CONTACT.email}`}><span className="cf-ic"><Mail size={19}/></span><span><small>Email</small><b><Email/></b></span></a></li>
        <li><a href={CONTACT.mapsHref} target="_blank" rel="noreferrer"><span className="cf-ic"><MapPin size={19}/></span><span><small>Office · {CONTACT.hours}</small><b>{CONTACT.addressMedium}</b></span></a></li>
      </ul>
    </section>}
    <div className="cf-base">
      <a href={href('/')} className="cf-brand brand-lockup" aria-label="MRS Builders and Developers, home" onClick={e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); setRoute('/'); }}><BrandMark/></a>
      <nav aria-label="Footer">
        {[['What We Build', '/build'], ['Home Automation', '/automation'], ['Green Building', '/green'], ['Gallery', '/gallery'], ['Contact', '/contact']].map(([n, p]) =>
          <a key={p} href={href(p)} onClick={e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); setRoute(p); }}>{n}</a>)}
      </nav>
      <SocialLinks className="is-small"/>
      <p>© {year} {CONTACT.name} · Mysuru</p>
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
      <a href={whatsappGeneral(route)} target="_blank" rel="noreferrer"><span className="dock-ic is-wa"><MessageCircle size={18}/></span>WhatsApp us</a>
      <a href={CONTACT.phoneHref}><span className="dock-ic"><Phone size={18}/></span>Call {CONTACT.phoneDisplay}</a>
      <button onClick={() => setRoute('/contact')}><span className="dock-ic is-gold"><ArrowUpRight size={18}/></span>Send an enquiry</button>
      <p><Clock3 size={13}/> {CONTACT.hours}</p>
    </div>
    <button className="dock-toggle" aria-expanded={open} aria-controls="dock-menu" onClick={() => setOpen(o => !o)}>
      {open ? <X size={20}/> : <MessageCircle size={20}/>}<span>{open ? 'Close' : 'Contact'}</span>
    </button>
  </div>;
}
