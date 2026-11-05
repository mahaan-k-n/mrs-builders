import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowUpRight, Sun, Droplets, Wind, Leaf, Layers, Trees} from 'lucide-react';
import './green.css';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Hotspots on the 3D diorama (positions in % of the image). */
const SPOTS = [
  {x: 52, y: 17, Icon: Sun, title: 'Rooftop solar', text: 'Panels on the roof slab cover a large share of the daytime power, with the meter running backwards on sunny days.'},
  {x: 64, y: 40, Icon: Droplets, title: 'Rainwater harvesting', text: 'Every downpipe leads to a storage tank or recharge pit, so monsoon water refills your borewell instead of the drain.'},
  {x: 43, y: 30, Icon: Wind, title: 'Daylight & shade', text: 'Deep overhangs and big openings on the right sides: bright rooms without harsh sun, and breezes that cross the house.'},
  {x: 27, y: 45, Icon: Layers, title: 'Local, low-carbon materials', text: 'Local stone, AAC or stabilised earth blocks keep walls cooler and cut the carbon of the build.'},
  {x: 70, y: 17, Icon: Trees, title: 'Trees that do work', text: 'Shade trees on the west side keep afternoon heat off the walls and the garden cool.'},
  {x: 66, y: 73, Icon: Leaf, title: 'Native, water-wise garden', text: 'Native plants, permeable paths and a small pond that collects run-off: a garden that needs little watering.'},
];

const IDEAS = [
  ['Energy', 'Rooftop solar', 'On-grid panels with net metering; size them to your bill.'],
  ['Energy', 'Solar water heater', 'Hot water from the sun, with an electric backup for cloudy days.'],
  ['Energy', 'EV-ready parking', 'A dedicated circuit and point in the car porch for a home charger.'],
  ['Energy', 'Efficient lighting & controls', 'LED throughout, with sensors and timers in stairs, porches and yards.'],
  ['Water', 'Rainwater harvesting', 'Roof water to a sump for use, with the overflow into a recharge pit.'],
  ['Water', 'Greywater reuse', 'Water from basins and showers, filtered for flushing and the garden.'],
  ['Water', 'Low-flow fixtures', 'Aerated taps and dual-flush cisterns that use less without feeling less.'],
  ['Comfort', 'Orientation & shading', 'Rooms placed for the sun path, with overhangs and fins on the hot sides.'],
  ['Comfort', 'Cross & stack ventilation', 'Openings across rooms and a high vent to let hot air out naturally.'],
  ['Comfort', 'Cool roof', 'Reflective tiles or coating on the terrace to keep the top floor cooler.'],
  ['Materials', 'AAC & fly-ash blocks', 'Lighter, better-insulating blocks that use industrial by-products.'],
  ['Materials', 'Stabilised earth blocks', 'Pressed from site soil with a little cement: low-carbon and naturally cool.'],
  ['Materials', 'Low-VOC finishes', 'Paints and adhesives that keep indoor air cleaner.'],
  ['Landscape', 'Permeable paving', 'Driveways and paths that let rain soak into the ground.'],
  ['Landscape', 'Native planting', 'Plants suited to Mysuru\'s climate that need far less water.'],
];
const CATS = ['All', 'Energy', 'Water', 'Comfort', 'Materials', 'Landscape'];

const PROJECTS = [
  {name: 'Net-zero-ready home', img: '/assets/residential-model.webp', tag: 'Residential',
    points: ['Solar sized to the family\'s bill', 'Rainwater to sump and recharge pit', 'Shaded west wall, cross-ventilated rooms']},
  {name: 'Eco farmhouse', img: '/assets/farmhouse-model.webp', tag: 'Farmhouse',
    points: ['Stabilised earth or stone walls', 'Solar pump and rain-fed pond', 'Native landscape that needs little water']},
  {name: 'Green workplace', img: '/assets/commercial-model.webp', tag: 'Commercial',
    points: ['Daylit floors with shaded glass', 'Rooftop or car-park solar', 'Designed with a green rating in mind, if you want one']},
  {name: 'Sustainable layout', img: '/assets/layout-development-model.webp', tag: 'Layout',
    points: ['Recharge wells along the storm drains', 'Tree-lined roads and green open spaces', 'Solar street lights and permeable walkways']},
  {name: 'Efficient factory & warehouse', img: '/assets/industrial-model-v2.webp', tag: 'Industrial', boxed: true,
    points: ['Big roofs turned into solar plants', 'Skylights to cut daytime lighting', 'Roof water collected for process use']},
];

function Hero({setRoute}){
  const [i, setI] = useState(0), [auto, setAuto] = useState(() => !reduceMotion());
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI(n => (n + 1) % SPOTS.length), 4200);
    return () => clearTimeout(t);
  }, [auto, i]);
  const s = SPOTS[i];
  const pick = k => { setI(k); setAuto(false); };
  return <section className="gr-hero" aria-labelledby="gr-title">
    <div className="gr-hero-copy">
      <p className="gr-eyebrow">GREEN BUILDING</p>
      <h1 id="gr-title">Build green. <em>Live lighter.</em></h1>
      <p className="gr-lead">Homes and buildings that make their own power, save the rain and stay cool without working the AC hard. Planned in from the first drawing, not added on later.</p>
      <div className="gr-spot-card" aria-live="polite">
        <span className="gr-spot-ic"><s.Icon size={20}/></span>
        <div><b>{s.title}</b><p>{s.text}</p></div>
      </div>
      <div className="gr-spot-dots" role="tablist" aria-label="Green features in this home">
        {SPOTS.map((sp, k) => <button key={sp.title} role="tab" aria-selected={k === i} aria-label={sp.title} className={k === i ? 'is-on' : ''} onClick={() => pick(k)}/>)}
      </div>
      <div className="gr-hero-cta">
        <button className="gr-btn gr-btn-gold" onClick={() => setRoute('/contact')}>Plan a green build <ArrowUpRight size={16}/></button>
        <button className="gr-btn" onClick={() => document.getElementById('gr-calc')?.scrollIntoView({behavior: reduceMotion() ? 'auto' : 'smooth'})}>Estimate my savings</button>
      </div>
    </div>
    <figure className="gr-hero-art">
      <img src="/assets/mrs-sustainable-diorama-3d.webp" alt="3D model of a green home with rooftop solar, rainwater tank, terraced native garden and a small pond"/>
      {SPOTS.map((sp, k) => <button key={sp.title} className={`gr-hot ${k === i ? 'is-on' : ''}`} style={{left: `${sp.x}%`, top: `${sp.y}%`}} onClick={() => pick(k)} aria-label={sp.title}><sp.Icon size={15}/></button>)}
    </figure>
  </section>;
}

function Ideas(){
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? IDEAS : IDEAS.filter(x => x[0] === cat);
  return <section className="gr-sec gr-ideas" aria-labelledby="gr-ideas-title">
    <div className="gr-head">
      <h2 id="gr-ideas-title">Green ideas we can <em>build into yours.</em></h2>
      <div className="gr-filters" role="group" aria-label="Filter ideas">{CATS.map(c => <button key={c} aria-pressed={cat === c} className={cat === c ? 'is-on' : ''} onClick={() => setCat(c)}>{c}<small>{c === 'All' ? IDEAS.length : IDEAS.filter(x => x[0] === c).length}</small></button>)}</div>
    </div>
    <ul className="gr-idea-grid">
      {list.map(([c, t, d]) => <li key={t} className={`gr-idea is-${c.toLowerCase()}`}><small>{c}</small><b>{t}</b><span>{d}</span></li>)}
    </ul>
  </section>;
}

function Projects({setRoute}){
  const [a, setA] = useState(0);
  return <section className="gr-sec gr-projects" aria-labelledby="gr-proj-title">
    <div className="gr-head">
      <h2 id="gr-proj-title">Sustainable projects, <em>by type.</em></h2>
      <p>Whatever you're building, there's a greener version of it. Here's what that usually looks like.</p>
    </div>
    <div className="gr-proj-row">
      {PROJECTS.map((p, k) => <article key={p.name} className={`gr-proj ${k === a ? 'is-on' : ''} ${p.boxed ? 'is-boxed' : ''}`} onMouseEnter={() => setA(k)}>
        <button className="gr-proj-hit" aria-expanded={k === a} onClick={() => setA(k)} onFocus={() => setA(k)}><span className="gr-proj-tag">{p.tag}</span><b>{p.name}</b></button>
        <img src={p.img} alt="" loading="lazy"/>
        <div className="gr-proj-body">
          <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
          <button className="gr-link" tabIndex={k === a ? 0 : -1} onClick={() => setRoute('/contact')}>Plan a {p.name.toLowerCase()} <ArrowUpRight size={15}/></button>
        </div>
      </article>)}
    </div>
  </section>;
}

const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');

function Calculators(){
  const [units, setUnits] = useState(450), [tariff, setTariff] = useState(7);
  const [roof, setRoof] = useState(1200), [rain, setRain] = useState(800);
  const solar = useMemo(() => {
    const kw = Math.max(1, Math.round(units / 120 * 2) / 2);   // ~4 units per kW per day ≈ 120 per month
    const covered = Math.min(units, kw * 120);
    return {kw, area: kw * 100, panels: Math.ceil(kw * 1000 / 540), monthly: covered * tariff};
  }, [units, tariff]);
  const litres = Math.round(roof * 0.0929 * rain * 0.8);           // area m² × rainfall mm × 0.8 run-off = litres
  return <section className="gr-sec gr-calc" id="gr-calc" aria-labelledby="gr-calc-title">
    <div className="gr-head">
      <h2 id="gr-calc-title">What could green <em>save you?</em></h2>
      <p>Two quick estimates. Change the numbers to match your bill and your plot; we'll do the exact sums on a site visit.</p>
    </div>
    <div className="gr-calc-grid">
      <div className="gr-calc-card">
        <h3><Sun size={18}/> Rooftop solar</h3>
        <label className="gr-range" htmlFor="gr-units">Monthly electricity use<b>{units} units</b></label>
        <input id="gr-units" type="range" min="100" max="2000" step="10" value={units} onChange={e => setUnits(+e.target.value)}/>
        <label className="gr-num" htmlFor="gr-tariff">Your tariff (₹ per unit)<input id="gr-tariff" type="number" min="1" max="20" step="0.5" value={tariff} onChange={e => setTariff(Math.max(0, +e.target.value))}/></label>
        <dl className="gr-out">
          <div><dt>System size</dt><dd>{solar.kw} kW</dd></div>
          <div><dt>Roof space</dt><dd>~{solar.area} sq ft</dd></div>
          <div><dt>Panels</dt><dd>~{solar.panels}</dd></div>
          <div className="is-big"><dt>Bill saving</dt><dd>{inr(solar.monthly)}<small>/month</small></dd></div>
        </dl>
        <p className="gr-assume">Assumes about 4 units per kW per day and 540 W panels. Actual output depends on roof direction and shade.</p>
      </div>
      <div className="gr-calc-card">
        <h3><Droplets size={18}/> Rainwater</h3>
        <label className="gr-range" htmlFor="gr-roof">Roof area<b>{roof.toLocaleString('en-IN')} sq ft</b></label>
        <input id="gr-roof" type="range" min="300" max="10000" step="50" value={roof} onChange={e => setRoof(+e.target.value)}/>
        <label className="gr-num" htmlFor="gr-rain">Yearly rainfall (mm)<input id="gr-rain" type="number" min="100" max="4000" step="50" value={rain} onChange={e => setRain(Math.max(0, +e.target.value))}/></label>
        <dl className="gr-out">
          <div className="is-big"><dt>Water you can collect</dt><dd>{litres.toLocaleString('en-IN')}<small> litres a year</small></dd></div>
          <div><dt>Water tankers</dt><dd>~{Math.round(litres / 6000)}</dd></div>
          <div><dt>Per day, averaged</dt><dd>~{Math.round(litres / 365).toLocaleString('en-IN')} L</dd></div>
        </dl>
        <p className="gr-assume">Assumes 80% of roof rain is collected and 6,000-litre tankers. Check your area's average rainfall and edit it above.</p>
      </div>
    </div>
  </section>;
}

export default function GreenPage({setRoute}){
  return <div className="gr"><Hero setRoute={setRoute}/><Ideas/><Projects setRoute={setRoute}/><Calculators/></div>;
}
