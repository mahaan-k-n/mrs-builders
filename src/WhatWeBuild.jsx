import React, {useEffect, useMemo, useRef, useState} from 'react';
import SiteAnimation from './SiteAnimation.jsx';
import './what-we-build.css';

/* Shared with the Contact page: the planner hands its answers over so the enquiry form starts pre-filled. */
export const plannerBrief = {current: null};

/* Timelines marked * are indicative placeholders. Confirm them with the MRS team before launch. */
const CATEGORIES = [
  {key: 'residential', name: 'Residential', bg: '#224588', img: '/assets/residential-model.webp', alt: 'Modern two-storey home with timber and glass facade',
    loop: 'build-home-structure', loopAlt: 'A house frame, roof and walls going up',
    title: 'Homes, shaped around how you live.', tag: 'Independent houses and villas on your plot, designed with you room by room.',
    facts: [['Best for', 'Independent homes, villas'], ['Typical timeline*', '10–14 months'], ['Includes', 'Design to handover']],
    plan: 'Residential', cta: 'Plan my home'},
  {key: 'commercial', name: 'Commercial', bg: '#224588', img: '/assets/commercial-model.webp', alt: 'Three-storey commercial building with glass and timber fins',
    loop: 'build-commercial-facade', loopAlt: 'Glass facade panels being fitted to a tower',
    title: 'Workplaces that work as hard as you do.', tag: 'Offices, showrooms and mixed-use buildings planned around footfall, light and daily operations.',
    facts: [['Best for', 'Offices, retail, mixed-use'], ['Typical timeline*', '12–18 months'], ['Includes', 'Approvals to fit-out']],
    plan: 'Commercial', cta: 'Plan my building'},
  {key: 'prefab', name: 'Pre-fab & Modular', bg: '#1b2625', boxed: true, img: '/assets/prefab-model-v2.webp', alt: 'Modular prefabricated building with steel frame and timber panels',
    loop: 'build-prefab-install', loopAlt: 'A crane lowering a factory-made module into place',
    title: 'Built off-site. Ready sooner.', tag: 'Factory-made modules installed on your site with less disruption and a shorter build.',
    facts: [['Best for', 'Studios, site offices, retreats'], ['Typical timeline*', '3–5 months'], ['Includes', 'Foundation to install']],
    plan: 'Pre-fab', cta: 'Plan a modular build'},
  {key: 'industrial', name: 'Industrial', bg: '#0b0c0f', boxed: true, img: '/assets/industrial-model-v2.webp', alt: 'Industrial warehouse with solar roof and loading bays',
    loop: 'build-industrial-site', loopAlt: 'Gantry crane, conveyor and forklift at work in a facility',
    title: 'Facilities built to your process.', tag: 'Warehouses, workshops and plants with the spans, loading and services your operation needs.',
    facts: [['Best for', 'Warehouses, workshops'], ['Typical timeline*', '8–12 months'], ['Includes', 'Steel, MEP, yard works']],
    plan: 'Industrial', cta: 'Plan a facility'},
  {key: 'layout', name: 'Layout Development', bg: '#163273', img: '/assets/layout-development-model.webp', alt: 'Plotted layout with roads, parks and plots',
    sitePlan: true,
    title: 'Communities with a clear sense of place.', tag: 'Plotted layouts and gated communities: roads, drainage, parks and plots planned as one whole.',
    facts: [['Best for', 'Landowners, developers'], ['Timeline*', 'Phase-wise'], ['Includes', 'Planning to infrastructure']],
    plan: 'Layout', cta: 'Discuss a layout'},
  {key: 'farmhouse', name: 'Farmhouses', bg: '#224588', img: '/assets/farmhouse-model.webp', alt: 'Single-storey farmhouse with a terracotta roof',
    title: 'Room to breathe, built to last.', tag: 'Weekend homes and country retreats that sit naturally in the landscape.',
    facts: [['Best for', 'Farm plots, retreats'], ['Typical timeline*', '8–12 months'], ['Includes', 'Design, build, landscape']],
    plan: 'Farmhouse', cta: 'Plan my farmhouse'},
];

const STEPS = [
  ['~1 week', 'Site visit & brief', 'We walk your plot and talk through needs, budget and timing.', ['Feasibility notes', 'Budget range']],
  ['3–6 weeks', 'Design & estimate', 'Plans and 3D views, refined with you until they feel right.', ['Floor plans & 3D views', 'Itemised estimate']],
  ['Varies', 'Approvals', 'We prepare the drawings and follow up on permits for you.', ['Approved plans', 'Clear start date']],
  ['By project', 'Construction', 'Stage-by-stage build with quality checks before each next step.', ['Weekly photo updates', 'Stage-wise billing']],
  ['~2 weeks', 'Handover', 'A walkthrough together, snags fixed, keys in your hand.', ['Documents & drawings', 'Care & maintenance guide']],
];

const FEED = [
  ['/assets/residential-photo.webp', 'Ground-floor slab cast', 'MON · 6:40 PM'],
  ['/assets/commercial-photo.webp', 'First-floor columns up, checked', 'THU · 5:15 PM'],
  ['/assets/prefab-photo.webp', 'Windows on site for fitting', 'SAT · 11:02 AM'],
];

const WORDS = {
  type: {Residential: 'home', Commercial: 'commercial building', 'Pre-fab': 'pre-fab build', Industrial: 'industrial facility', Layout: 'layout development', Farmhouse: 'farmhouse'},
  land: {own: ['on ', 'your own plot', ''], looking: ["while you're ", 'still finding land', '']},
  when: {soon: ['starting ', 'within 3 months', ''], later: ['starting ', 'in 3–12 months', ''], exploring: ['', 'just exploring', ' for now']},
};
const CHIPS = {
  type: [['Residential', 'Home'], ['Commercial', 'Commercial'], ['Pre-fab', 'Pre-fab'], ['Industrial', 'Industrial'], ['Layout', 'Layout'], ['Farmhouse', 'Farmhouse']],
  land: [['own', 'I have a plot'], ['looking', 'Still looking']],
  when: [['soon', 'Within 3 months'], ['later', '3–12 months'], ['exploring', 'Just exploring']],
};

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollToId = id => document.getElementById(id)?.scrollIntoView({behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start'});

/* Runs fn once, the first time el is at least `threshold` visible. */
function useOnceVisible(ref, threshold = .35){
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, {threshold});
    io.observe(el);
    return () => io.disconnect();
  }, [ref, seen, threshold]);
  return seen;
}

/* Fades its children up the first time they scroll into view. State lives in React so re-renders keep it. */
function Rv({as: Tag = 'div', className = '', delay = 0, children, innerRef, ...rest}){
  const own = useRef(null), ref = innerRef || own;
  const [seen, setSeen] = useState(() => reduceMotion());
  useEffect(() => {
    const el = ref.current;
    if (seen || !el) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, {rootMargin: '0px 0px -10% 0px'});
    io.observe(el);
    return () => io.disconnect();
  }, [seen, ref]);
  return <Tag ref={ref} className={`wwb-rv ${seen ? 'in' : ''} ${className}`} style={delay ? {transitionDelay: `${delay}ms`} : undefined} {...rest}>{children}</Tag>;
}

function SitePlan(){
  const lots = [[40,100,56,80,'a',0],[104,100,56,80,'',.3],[168,100,56,80,'m',.6],[232,100,52,80,'',.9],[40,220,56,80,'',1.2],[104,220,56,80,'m',1.5],[168,220,56,80,'',1.8],[232,220,52,80,'',2.1],[316,220,60,84,'',.45],[384,220,60,84,'m',.75],[452,220,60,84,'',1.05],[520,220,44,84,'',1.35],[316,336,80,40,'',1.65],[404,336,80,40,'',1.95]];
  return <svg className="wwb-siteplan" viewBox="0 0 600 400" role="img" aria-label="Illustrated layout plan with roads, plots and a park">
    <path className="wwb-road" d="M20 200 H580 M300 20 V380 M20 80 H300 M300 320 H580"/>
    {lots.map(([x,y,w,h,c,d],i)=><rect key={i} className={`wwb-lot ${c==='m'?'is-mint':''}`} x={x} y={y} width={w} height={h} style={{animationDelay:`${d}s`}}/>)}
    <rect className="wwb-park" x="316" y="36" width="248" height="148" rx="18"/>
    <g className="wwb-tree"><circle cx="350" cy="70" r="12"/><circle cx="390" cy="100" r="15"/><circle cx="440" cy="66" r="11"/><circle cx="500" cy="110" r="16"/><circle cx="540" cy="70" r="11"/><circle cx="460" cy="150" r="12"/><circle cx="40" cy="40" r="9"/><circle cx="70" cy="52" r="7"/><circle cx="560" cy="360" r="9"/></g>
  </svg>;
}

function Showcase({onPlan, setRoute}){
  const DUR = 6000;
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [userTook, setUserTook] = useState(false);
  const [view, setView] = useState('model');   // 'model' = 3D render, 'build' = how-it's-built animation
  useEffect(() => { setView('model'); }, [active]);
  const showRef = useRef(null), hoverT = useRef(null), panelRefs = useRef([]);
  const playing = inView && !userTook && !reduceMotion();

  useEffect(() => {
    const el = showRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {threshold: .4});
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setActive(i => (i + 1) % CATEGORIES.length), DUR);
    return () => clearInterval(t);
  }, [playing, active]);
  useEffect(() => () => clearTimeout(hoverT.current), []);

  const choose = i => { setActive(i); setUserTook(true); };
  const onKey = (e, i) => {
    const d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + CATEGORIES.length) % CATEGORIES.length;
    choose(n);
    setTimeout(() => panelRefs.current[n]?.querySelector('.wwb-panel-body .wwb-btn')?.focus(), 60);
  };
  const hoverOK = () => window.matchMedia('(hover: hover) and (min-width: 861px)').matches;

  return <Rv className="wwb-showcase-wrap"><div ref={showRef} className={`wwb-showcase ${playing ? 'is-playing' : ''}`} style={{'--dur': `${DUR}ms`}} aria-label="Building categories" onFocus={() => setUserTook(true)}>
    {CATEGORIES.map((c, i) => {
      const on = i === active, id = `wwb-p-${c.key}`;
      return <article key={c.key} ref={el => panelRefs.current[i] = el} className={`wwb-panel ${on ? 'is-active' : ''} ${c.boxed ? 'is-boxed' : ''} ${c.loop || c.sitePlan ? 'has-loop' : ''}`} style={{'--bg': c.bg}} data-key={c.key}
        onMouseEnter={() => { if (!hoverOK()) return; clearTimeout(hoverT.current); hoverT.current = setTimeout(() => choose(i), 140); }}
        onMouseLeave={() => clearTimeout(hoverT.current)}>
        <div className={`wwb-panel-media ${on && view === 'build' ? 'show-build' : ''}`}>
          <img src={c.img} alt={c.alt} loading={i < 2 ? 'eager' : 'lazy'} decoding="async"/>
          {on && (c.loop || c.sitePlan) && <div className="wwb-build-view" aria-hidden={view !== 'build'}>
            {c.loop ? <SiteAnimation name={c.loop} alt={c.loopAlt}/> : <SitePlan/>}
          </div>}
        </div>
        <div className="wwb-panel-shade"/>
        <button className="wwb-panel-toggle" aria-expanded={on} aria-controls={id} onClick={() => choose(i)} onKeyDown={e => onKey(e, i)}>
          <span className="wwb-num">0{i + 1}</span><span className="wwb-name">{c.name}</span><span className="wwb-plus" aria-hidden="true">+</span>
        </button>
        <div className="wwb-panel-body" id={id}>
          <p className="wwb-count">0{i + 1} / 0{CATEGORIES.length} · {c.name.toUpperCase()}</p>
          <h2>{c.title}</h2>
          <p className="wwb-tag">{c.tag}</p>
          <dl className="wwb-facts">{c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="wwb-cta">
            <button className="wwb-btn wwb-btn-gold" tabIndex={on ? 0 : -1} onClick={() => onPlan(c.plan)}>{c.cta} <span className="wwb-arr" aria-hidden="true">↗</span></button>
            <button className="wwb-btn wwb-btn-ghost" tabIndex={on ? 0 : -1} onClick={() => setRoute('/gallery')}>See projects</button>
          </div>
        </div>
        {(c.loop || c.sitePlan) && <div className="wwb-view-toggle" role="group" aria-label="Choose what to show">
          <button tabIndex={on ? 0 : -1} aria-pressed={view === 'model'} onClick={() => { setView('model'); setUserTook(true); }}>3D model</button>
          <button tabIndex={on ? 0 : -1} aria-pressed={view === 'build'} onClick={() => { setView('build'); setUserTook(true); }}><span className="wwb-live-dot" aria-hidden="true"/>{c.sitePlan ? 'Plot plan' : 'Watch it built'}</button>
        </div>}
        <span key={`${active}-${playing}`} className="wwb-progress"/>
      </article>;
    })}
  </div></Rv>;
}

function Steps(){
  const wrap = useRef(null), [p, setP] = useState(reduceMotion() ? 1 : 0);
  useEffect(() => {
    if (reduceMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current; if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.max(0, Math.min(1, (innerHeight * .75 - r.top) / (r.height * .9))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, {passive: true});
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return <div className="wwb-steps-wrap" ref={wrap}>
    <div className="wwb-steps-line" aria-hidden="true"><i style={{'--p': p.toFixed(3)}}/></div>
    <ol className="wwb-steps">
      {STEPS.map(([time, title, text, get], k) => <Rv as="li" key={title} delay={k * 90} className={`wwb-step ${p >= k / (STEPS.length - 1) - .02 ? 'on' : ''}`}>
        <span className="wwb-dot">0{k + 1}</span>
        <div className="wwb-step-card"><span className="wwb-time">{time}</span><h3>{title}</h3><p>{text}</p>
          <span className="wwb-get-label">You get</span><ul className="wwb-get">{get.map(g => <li key={g}>{g}</li>)}</ul></div>
      </Rv>)}
    </ol>
  </div>;
}

function Tile({className = '', delay = 0, children}){
  const ref = useRef(null);
  const move = e => { const r = ref.current.getBoundingClientRect(); ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`); ref.current.style.setProperty('--my', `${e.clientY - r.top}px`); };
  return <Rv as="article" innerRef={ref} delay={delay} className={`wwb-tile ${className}`} onPointerMove={move}>{children}</Rv>;
}

function Bento({setRoute}){
  const feedRef = useRef(null), billRef = useRef(null), qcRef = useRef(null), smartRef = useRef(null);
  const feedSeen = useOnceVisible(feedRef), billSeen = useOnceVisible(billRef), qcSeen = useOnceVisible(qcRef), smartSeen = useOnceVisible(smartRef);
  const [feedN, setFeedN] = useState(0), [qcN, setQcN] = useState(0), [sw, setSw] = useState([true, false, true]);

  useEffect(() => { if (!feedSeen) return; const r = reduceMotion(); const ts = FEED.map((_, k) => setTimeout(() => setFeedN(n => Math.max(n, k + 1)), r ? 0 : 300 + k * 650)); return () => ts.forEach(clearTimeout); }, [feedSeen]);
  useEffect(() => { if (!qcSeen) return; const r = reduceMotion(); const ts = [0, 1, 2].map(k => setTimeout(() => setQcN(n => Math.max(n, k + 1)), r ? 0 : 400 + k * 500)); return () => ts.forEach(clearTimeout); }, [qcSeen]);
  useEffect(() => { if (!smartSeen || reduceMotion()) return; let k = 0; const t = setInterval(() => { setSw(s => s.map((v, i) => i === k % 3 ? !v : v)); k++; }, 1400); return () => clearInterval(t); }, [smartSeen]);

  const tick = <svg viewBox="0 0 12 10"><path d="M1 5l3 3 7-7" stroke="#071027" strokeWidth="2" fill="none"/></svg>;
  return <div className="wwb-bento">
    <Tile className="wwb-t-feed"><div ref={feedRef} className="wwb-feed-inner">
      <h3>See your site every week</h3>
      <p>Photo updates and progress notes from your project lead, wherever you are.</p>
      <div className="wwb-feed">{FEED.map(([img, text, when], k) => <div key={text} className={`wwb-msg ${k < feedN ? 'in' : ''}`}><img src={img} alt="" loading="lazy"/><div><b>{text}</b><small>{when}</small></div></div>)}</div>
    </div></Tile>
    <Tile className={`wwb-t-bill ${billSeen ? 'in-view' : ''}`} delay={90}><div ref={billRef}>
      <h3>Pay by stage, not by guess</h3>
      <p>Billing follows completed stages, so you always see what you're paying for.</p>
      <div className="wwb-bill">
        <svg className="wwb-ring" viewBox="0 0 100 100" aria-hidden="true"><circle className="bg" cx="50" cy="50" r="42"/><circle className="fg" cx="50" cy="50" r="42"/><text x="50" y="56" textAnchor="middle">4/7</text></svg>
        <ul className="wwb-stages">{['Foundation', 'Plinth', 'Structure', 'Roof slab', 'Plaster', 'Finishes', 'Handover'].map((s, k) => <li key={s} className={k < 4 ? 'done' : ''}>{s}</li>)}</ul>
      </div>
    </div></Tile>
    <Tile className="wwb-t-lead" delay={180}>
      <h3>One person to call</h3>
      <p>A single project lead from first visit to handover.</p>
      <div className="wwb-lead"><span className="wwb-avatar" aria-hidden="true">PL</span><div><b>Your project lead</b><small>Replies within the day</small></div><span className="wwb-pulse" aria-hidden="true"/></div>
    </Tile>
    <Tile className="wwb-t-smart" delay={270}><div ref={smartRef}>
      <h3>Smart-home ready</h3>
      <p>Wiring planned in, so <button className="wwb-inline-link" onClick={() => setRoute('/automation')}>Home Automation</button> fits from day one.</p>
      <div className="wwb-toggles" aria-hidden="true">{['Lights', 'Gate & CCTV', 'Water pump'].map((t, k) => <div key={t} className="wwb-tg">{t}<span className={`wwb-sw ${sw[k] ? 'on' : ''}`}/></div>)}</div>
    </div></Tile>
    <Tile className="wwb-t-qc" delay={360}><div ref={qcRef}>
      <h3>Checked at every stage</h3>
      <p>Nothing gets covered up before it's inspected.</p>
      <ul className="wwb-checks">{['Reinforcement', 'Levels & plumb', 'Waterproofing'].map((t, k) => <li key={t} className={k < qcN ? 'ok' : ''}><span className="wwb-bx">{tick}</span>{t}</li>)}</ul>
    </div></Tile>
  </div>;
}

function Planner({choice, setChoice, setRoute}){
  const summary = useMemo(() => {
    const noun = WORDS.type[choice.type], [lp, lw, ls] = WORDS.land[choice.land], [wp, ww, ws] = WORDS.when[choice.when];
    return {noun, art: /^[aeiou]/i.test(noun) ? 'An' : 'A', lp, lw, ls, wp, ww, ws,
      text: `${/^[aeiou]/i.test(noun) ? 'An' : 'A'} ${noun} ${lp}${lw}${ls}, ${wp}${ww}${ws}.`};
  }, [choice]);
  const submit = e => {
    e.preventDefault();
    plannerBrief.current = {...choice, summary: summary.text};
    setRoute('/contact');
  };
  return <Rv as="form" className="wwb-planner" onSubmit={submit}>
    <div className="wwb-planner-grid"><div>
      <h2 id="wwb-plan-title">What are you planning?</h2>
      <p className="wwb-planner-lead">Three taps, and we'll call you with the right people for your build.</p>
      {[['type', 'Type of build'], ['land', 'Your land'], ['when', 'When']].map(([q, legend]) => <fieldset className="wwb-q" key={q}><legend>{legend}</legend><div className="wwb-chips">
        {CHIPS[q].map(([value, label]) => <label className="wwb-chip" key={value}><input type="radio" name={q} value={value} checked={choice[q] === value} onChange={() => setChoice(c => ({...c, [q]: value}))}/><span>{label}</span></label>)}
      </div></fieldset>)}
      <div className="wwb-summary">
        <p aria-live="polite">{summary.art} <em>{summary.noun}</em> {summary.lp}<em>{summary.lw}</em>{summary.ls}, {summary.wp}<em>{summary.ww}</em>{summary.ws}.</p>
        <button className="wwb-btn wwb-btn-gold" type="submit">Get a callback <span className="wwb-arr" aria-hidden="true">↗</span></button>
      </div>
    </div>
    <aside className="wwb-next" aria-label="What happens next">
      <h3>What happens next</h3>
      <ol>
        <li><div><b>We call you back</b><span>A short call to understand your plot, budget and timing.</span></div></li>
        <li><div><b>Site visit</b><span>We walk the site with you and note what's possible.</span></div></li>
        <li><div><b>Plan &amp; estimate</b><span>Drawings and an itemised estimate you can compare.</span></div></li>
      </ol>
    </aside></div>
  </Rv>;
}

export default function WhatWeBuild({setRoute}){
  const [choice, setChoice] = useState({type: 'Residential', land: 'own', when: 'soon'});
  const onPlan = type => { setChoice(c => ({...c, type})); scrollToId('wwb-plan'); };

  return <div className="wwb">
    <section className="wwb-intro" aria-labelledby="wwb-intro-title">
      <div className="wwb-wrap">
        <div className="wwb-intro-grid">
          <div>
            <p className="wwb-eyebrow">WHAT WE BUILD</p>
            <Rv as="h1" id="wwb-intro-title">One team.<span>Every kind of space.</span></Rv>
          </div>
          <Rv className="wwb-intro-side">
            <p>From a home that feels like yours to a workplace, facility or planned community: pick what you're building to see how we'd approach it.</p>
            <button className="wwb-btn wwb-btn-ghost" onClick={() => scrollToId('wwb-process')}>How a build works</button>
          </Rv>
        </div>
        <Showcase onPlan={onPlan} setRoute={setRoute}/>
        <p className="wwb-note">*Indicative. Your exact timeline is confirmed after a site visit.</p>
      </div>
    </section>

    <section className="wwb-section wwb-steps-sec" id="wwb-process" aria-labelledby="wwb-process-title">
      <div className="wwb-wrap">
        <Rv className="wwb-section-head">
          <h2 id="wwb-process-title">From first visit to handover.</h2>
          <p>Five clear stages, the same for every kind of build. At each one you know what happens and what you'll have in hand.</p>
        </Rv>
        <Steps/>
      </div>
    </section>

    <section className="wwb-section" aria-labelledby="wwb-why-title">
      <div className="wwb-wrap">
        <Rv className="wwb-section-head">
          <h2 id="wwb-why-title">Building, without the guesswork.</h2>
          <p>What working with MRS feels like, whatever you're building.</p>
        </Rv>
        <Bento setRoute={setRoute}/>
      </div>
    </section>

    <section className="wwb-section wwb-plan-sec" id="wwb-plan" aria-labelledby="wwb-plan-title">
      <div className="wwb-wrap"><Planner choice={choice} setChoice={setChoice} setRoute={setRoute}/></div>
    </section>
  </div>;
}
