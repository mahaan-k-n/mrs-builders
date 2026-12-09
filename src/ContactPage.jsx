import React, {useMemo, useState} from 'react';
import {ArrowUpRight, Phone, MessageCircle, Mail, MapPin, Check} from 'lucide-react';
import {CONTACT, whatsappGeneral, whatsappEnquiry} from './contactInfo.js';
import {SocialLinks, Email} from './SiteChrome.jsx';
import {plannerBrief} from './WhatWeBuild.jsx';
import './contact-page.css';

const TYPES = ['Home', 'Apartments', 'Commercial', 'Industrial', 'Layout', 'Farmhouse', 'Green build', 'Not sure yet'];
const FROM_PLANNER = {Residential: 'Home', Commercial: 'Commercial', Apartments: 'Apartments', Industrial: 'Industrial', Layout: 'Layout', Farmhouse: 'Farmhouse'};
const WHEN = ['Within 3 months', 'In 3–12 months', 'Just exploring'];
const PLANNER_WHEN = {soon: WHEN[0], later: WHEN[1], exploring: WHEN[2]};

/* Contact page: contact options on the left, a short enquiry form on the right, all on one screen.
   Enquiries are emailed to MRS through CONTACT.formEndpoint (FormSubmit). If that fails, or no endpoint
   is set, the form falls back to opening WhatsApp with the enquiry written out, so nothing is lost. */
export default function ContactPage(){
  const brief = plannerBrief.current;
  const [form, setForm] = useState(() => ({
    type: FROM_PLANNER[brief?.type] || 'Home',
    name: '', phone: '', place: '',
    when: PLANNER_WHEN[brief?.when] || WHEN[0],
    note: brief?.summary || '',
  }));
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);   // {name, via: 'email' | 'whatsapp'}
  const [sending, setSending] = useState(false);
  const [honey, setHoney] = useState('');    // hidden field: real visitors leave it empty
  const set = k => e => setForm(f => ({...f, [k]: e.target.value}));

  const message = useMemo(() => [
    'Hi MRS Builders, I would like to discuss a project.',
    `Project: ${form.type}`,
    `Name: ${form.name}`, `Phone: ${form.phone}`,
    form.place && `Location: ${form.place}`,
    `Start: ${form.when}`,
    form.note && `Details: ${form.note}`,
  ].filter(Boolean).join('\n'), [form]);
  const waHref = whatsappEnquiry(form);
  const mailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Project enquiry: ${form.type}`)}&body=${encodeURIComponent(message)}`;

  const send = async e => {
    e.preventDefault();
    if (sending) return;
    const err = {};
    if (!form.name.trim()) err.name = 'Please add your name.';
    if (form.phone.replace(/\D/g, '').length < 10) err.phone = 'Please add a 10-digit phone number.';
    setErrors(err);
    if (Object.keys(err).length) return;
    const first = form.name.trim().split(' ')[0];
    if (honey) { setSent({name: first, via: 'email'}); return; }          // likely a bot: pretend success, send nothing
    if (CONTACT.formEndpoint) {
      setSending(true);
      try {
        const res = await fetch(CONTACT.formEndpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify({
            _subject: `New enquiry: ${form.type} – ${form.name.trim()}`,
            _template: 'table', _captcha: 'false',
            'Project type': form.type, Name: form.name.trim(), Phone: form.phone.trim(),
            'Plot location': form.place.trim() || '-', 'When to start': form.when, Details: form.note.trim() || '-',
            Page: location.href,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || String(data.success) === 'false') throw new Error(data.message || 'Form service error');
        setSent({name: first, via: 'email'}); plannerBrief.current = null; setSending(false); return;
      } catch (_) { setSending(false); /* fall through to WhatsApp */ }
    }
    window.open(waHref, '_blank', 'noopener');
    setSent({name: first, via: 'whatsapp'});
    plannerBrief.current = null;
  };

  return <section className="ct" aria-labelledby="ct-title">
    <div className="ct-left">
      <p className="ct-eyebrow">CONTACT</p>
      <h1 id="ct-title">Let's talk about <em>your build.</em></h1>
      <p className="ct-lead">Tell us what you're planning. A real person from the team calls you back, usually within one working day.</p>
      <ul className="ct-ways">
        <li><a href={CONTACT.phoneHref}><Phone size={18}/><span><small>Call</small><b>{CONTACT.phoneDisplay}</b></span></a></li>
        <li><a href={whatsappGeneral('/contact')} target="_blank" rel="noreferrer" className="is-wa"><MessageCircle size={18}/><span><small>WhatsApp</small><b>Message us</b></span></a></li>
        <li><a href={`mailto:${CONTACT.email}`}><Mail size={18}/><span><small>Email</small><b><Email/></b></span></a></li>
        <li><a href={CONTACT.mapsHref} target="_blank" rel="noreferrer"><MapPin size={18}/><span><small>Visit · {CONTACT.hours}</small><b>{CONTACT.addressShort}</b></span></a></li>
      </ul>
      <p className="ct-address"><MapPin size={15}/> {CONTACT.addressLines.join(', ')}</p>
      <div className="ct-follow"><span>Follow our projects</span><SocialLinks/></div>
      <ol className="ct-next" aria-label="What happens next">
        <li><b>Call back</b><span>We understand your plot, budget and timing.</span></li>
        <li><b>Site visit</b><span>We walk the site with you.</span></li>
        <li><b>Plan &amp; estimate</b><span>Drawings and an itemised estimate.</span></li>
      </ol>
    </div>

    <div className="ct-card">
      {sent ? <div className="ct-done" role="status">
        <span className="ct-done-ic"><Check size={26}/></span>
        <h2>Thanks, {sent.name}.</h2>
        {sent.via === 'email'
          ? <p>Your enquiry has reached the MRS team. We'll call you on {form.phone} within one working day.</p>
          : <p>WhatsApp has opened with your enquiry written out. Press send there and we'll get back to you within one working day.</p>}
        <div className="ct-done-row">
          {sent.via === 'email'
            ? <a className="ct-btn" href={waHref} target="_blank" rel="noreferrer">Need it sooner? WhatsApp us <ArrowUpRight size={16}/></a>
            : <><a className="ct-btn" href={waHref} target="_blank" rel="noreferrer">Open WhatsApp again <ArrowUpRight size={16}/></a>
               <a className="ct-btn ct-btn-ghost" href={mailHref}>Email it instead</a></>}
        </div>
        <button className="ct-link" onClick={() => setSent(null)}>Edit my enquiry</button>
      </div> :
      <form onSubmit={send} noValidate>
        <h2>Request a call back</h2>
        <input className="ct-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honey} onChange={e => setHoney(e.target.value)}/>
        <fieldset className="ct-types">
          <legend>What are you building?</legend>
          <div className="ct-chips">{TYPES.map(t => <label key={t} className="ct-chip"><input type="radio" name="ct-type" id={`ct-type-${t.replace(/\W+/g, '-').toLowerCase()}`} value={t} checked={form.type === t} onChange={set('type')}/><span>{t}</span></label>)}</div>
        </fieldset>
        <div className="ct-row">
          <label className="ct-field">Your name<input id="ct-name" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'ct-name-err' : undefined}/>{errors.name && <em id="ct-name-err">{errors.name}</em>}</label>
          <label className="ct-field">Phone / WhatsApp<input id="ct-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxx xxxxx" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'ct-phone-err' : undefined}/>{errors.phone && <em id="ct-phone-err">{errors.phone}</em>}</label>
        </div>
        <div className="ct-row">
          <label className="ct-field">Plot location<input id="ct-place" placeholder="e.g. Vijayanagar, Mysuru" value={form.place} onChange={set('place')}/></label>
          <label className="ct-field">When to start<select id="ct-when" value={form.when} onChange={set('when')}>{WHEN.map(w => <option key={w}>{w}</option>)}</select></label>
        </div>
        <label className="ct-field"><span className="ct-lbl">Anything else? <i>(optional)</i></span><textarea id="ct-note" rows={2} placeholder="Plot size, floors, budget range…" value={form.note} onChange={set('note')}/></label>
        <div className="ct-submit">
          <button className="ct-btn" type="submit" disabled={sending}>{sending ? 'Sending…' : <>Send enquiry <ArrowUpRight size={16}/></>}</button>
          <span>{CONTACT.formEndpoint ? 'Goes straight to the MRS team. We never share your number.' : 'Opens WhatsApp with your details ready to send.'}</span>
        </div>
      </form>}
    </div>
  </section>;
}
