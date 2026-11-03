import React, {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Sunrise, Briefcase, Sunset, Moon, Lightbulb, Thermometer, ShieldCheck, DoorOpen, Sun, Droplets, Minus, Plus, Check, X,
  Vault, Cctv, BellRing, KeyRound, DoorClosed, Flame, TriangleAlert, Droplet, HeartPulse, Footprints, BatteryCharging, Blinds, Speaker, Wind, Mic, Gauge, ShowerHead, Sprout, PlugZap} from 'lucide-react';
import './automation.css';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Four moments in a day. The house illustration and the status chips follow the selected scene. */
const SCENES = [
  {key: 'morning', time: '6:45 AM', name: 'Morning', Icon: Sunrise,
    line: 'Curtains open, the geyser has hot water ready, the garden is watered and the tank fills before anyone is up.',
    status: [['Curtains', 'Opening'], ['Geyser', 'Hot water ready'], ['Garden', 'Watered 15 min'], ['Water pump', 'Filling tank'], ['Solar', '1.4 kW'], ['Locker', 'Unlocked · alert sent']]},
  {key: 'away', time: '11:30 AM', name: 'Away', Icon: Briefcase,
    line: 'Everyone has left. Doors and the locker lock, every window is checked, cameras watch, and the doorbell tells you a parcel arrived.',
    status: [['Doors & locker', 'Locked'], ['Windows', 'All 14 closed'], ['Alarm', 'Armed'], ['Doorbell', 'Parcel at gate'], ['Solar', '4.2 kW'], ['Lights', 'All off']]},
  {key: 'evening', time: '7:10 PM', name: 'Evening', Icon: Sunset,
    line: 'The gate opens as your car arrives, warm lights and music come on, and the bedroom is cooled to 24°C.',
    status: [['Gate', 'Opened for you'], ['Lights', 'Warm scene'], ['Music', 'Living room'], ['Bedroom AC', '24°C'], ['Smoke & gas', 'All clear'], ['Curtains', 'Closing']]},
  {key: 'night', time: '11:00 PM', name: 'Night', Icon: Moon,
    line: 'One tap on "Good night": lights off, doors locked, soft path lights, the car charging and the alarm in night mode.',
    status: [['Doors & locker', 'Locked'], ['Path lights', '10%'], ['EV', 'Charging · cheaper hours'], ['Bedroom AC', '26°C · sleep'], ['Alarm', 'Night mode'], ['Windows', 'All closed']]},
];

function House({scene}){
  return <svg className="ha-house" data-scene={scene} viewBox="0 0 640 520" role="img" aria-label={`Illustrated two-storey home in the ${scene} scene`}>
    <defs>
      <linearGradient id="ha-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f86d9"/><stop offset="1" stopColor="#a9d2f5"/></linearGradient>
      <linearGradient id="ha-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a5fae"/><stop offset=".7" stopColor="#f2b58a"/><stop offset="1" stopColor="#ffd9a0"/></linearGradient>
      <linearGradient id="ha-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2a6b"/><stop offset=".65" stopColor="#7d4a8f"/><stop offset="1" stopColor="#ff8a5c"/></linearGradient>
      <linearGradient id="ha-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#030b22"/><stop offset="1" stopColor="#0c1f4a"/></linearGradient>
      <radialGradient id="ha-glow" cx=".5" cy=".35" r=".75"><stop offset="0" stopColor="#ffe3a3"/><stop offset=".6" stopColor="#ffbe5c" stopOpacity=".75"/><stop offset="1" stopColor="#ff9f43" stopOpacity=".15"/></radialGradient>
      <clipPath id="ha-sky-clip"><rect width="640" height="520" rx="28"/></clipPath>
      <clipPath id="ha-tank-clip"><rect x="452" y="104" width="54" height="58" rx="8"/></clipPath>
    </defs>
    <g clipPath="url(#ha-sky-clip)">
      <rect className="sky sky-night" width="640" height="520" fill="url(#ha-night)"/>
      <rect className="sky sky-dusk" width="640" height="520" fill="url(#ha-dusk)"/>
      <rect className="sky sky-day" width="640" height="520" fill="url(#ha-day)"/>
      <rect className="sky sky-dawn" width="640" height="520" fill="url(#ha-dawn)"/>
      <g className="stars">{[[60,60],[140,40],[220,90],[330,30],[560,70],[600,140],[90,150],[400,70]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3?1.4:2}/>)}</g>
      <g className="sun"><circle r="34" fill="#FFC233"/><circle r="48" fill="#FFC233" opacity=".25"/></g>
      <g className="moon"><circle r="22" fill="#EAF2FF"/><circle cx="9" cy="-6" r="20" fill="#0b1a44"/></g>
      <path className="hill" d="M0 410 Q160 360 330 400 T640 380 V520 H0Z"/>
      <rect className="ground" y="440" width="640" height="80"/>
      <path className="road" d="M0 470 H640" />

      {/* solar panels + energy flow */}
      <g className="solar">
        <path d="M150 166 l18 -34 h62 l-18 34z M232 166 l18 -34 h62 l-18 34z"/>
        <path className="solar-lines" d="M170 149 h70 M252 149 h70 M190 132 l-18 34 M214 132 l-18 34 M272 132 l-18 34 M296 132 l-18 34"/>
      </g>
      <path className="flow" d="M300 168 V190 H534 V380"/>
      <g className="inverter"><rect x="522" y="380" width="26" height="34" rx="4"/><path d="M528 392 h14 M528 400 h14"/></g>

      {/* water tank */}
      <g className="tank">
        <rect x="448" y="100" width="62" height="66" rx="10" className="tank-body"/>
        <g clipPath="url(#ha-tank-clip)"><rect className="tank-water" x="452" y="104" width="54" height="58"/></g>
        <path className="tank-pipe" d="M500 166 V176"/>
      </g>

      {/* house shell */}
      <rect className="slab" x="110" y="166" width="420" height="14" rx="3"/>
      <rect className="wall" x="120" y="180" width="400" height="260"/>
      <rect className="slab" x="114" y="304" width="412" height="10"/>

      {/* rooms: each has a light layer and blinds */}
      {[
        ['bed', 132, 192, 180, 100], ['study', 328, 192, 180, 100],
        ['living', 132, 326, 220, 102], ['kitchen', 364, 326, 144, 102],
      ].map(([k, x, y, w, h]) => <g key={k} className={`room room-${k}`}>
        <rect className="room-bg" x={x} y={y} width={w} height={h} rx="4"/>
        <rect className="room-light" x={x} y={y} width={w} height={h} rx="4" fill="url(#ha-glow)"/>
        <rect className="blind" x={x} y={y} width={w} height={h} rx="4"/>
        <rect className="frame" x={x} y={y} width={w} height={h} rx="4"/>
      </g>)}
      {/* furniture silhouettes */}
      <path className="furn" d="M150 282 h80 v-18 h-80z M150 264 h16 v-12 h-16z"/>
      <path className="furn" d="M350 282 h60 v-26 h-60z M440 282 v-40 M430 242 h20"/>
      <path className="furn" d="M160 418 h110 v-26 h-110z M150 418 h12 v-36 h-12z M268 418 h12 v-36 h-12z M300 418 v-60 M290 358 h20"/>
      <path className="furn" d="M380 418 h112 v-30 h-112z M396 360 h26 v14 h-26z"/>
      {/* bedroom AC with airflow */}
      <rect className="ac" x="244" y="200" width="56" height="14" rx="4"/>
      <path className="air" d="M250 222 q8 8 0 16 M266 222 q8 8 0 16 M282 222 q8 8 0 16"/>
      {/* CCTV + door */}
      <g className="cctv"><path d="M120 330 l-22 6 v8 l22 -2z"/><path className="cone" d="M98 340 L20 400 L70 430 Z"/></g>
      <rect className="door" x="300" y="372" width="34" height="56" rx="2"/>
      <circle className="lock-dot" cx="327" cy="402" r="4"/>

      {/* gate and car */}
      <g className="car"><path d="M548 452 h70 l-6 -16 -14 -10 h-30 l-14 10 z"/><circle cx="562" cy="454" r="7"/><circle cx="604" cy="454" r="7"/></g>
      <rect className="gate-post" x="536" y="404" width="6" height="56"/>
      <rect className="gate-post" x="626" y="404" width="6" height="56"/>
      <g className="gate gate-l"><rect x="542" y="410" width="42" height="46"/><path d="M552 410v46M562 410v46M572 410v46"/></g>
      <g className="gate gate-r"><rect x="584" y="410" width="42" height="46"/><path d="M594 410v46M604 410v46M614 410v46"/></g>

      {/* ---- extra features shown in the scenes ---- */}
      {/* smart locker in the study */}
      <g className="locker"><rect className="locker-body" x="466" y="250" width="32" height="32" rx="3"/><rect className="locker-door" x="468" y="252" width="28" height="28" rx="2"/><circle className="locker-dial" cx="482" cy="266" r="5"/><circle className="locker-led" cx="492" cy="257" r="2.2"/></g>
      {/* door & window sensors */}
      {[[306,198],[502,198],[346,332],[502,332]].map(([x,y],i) => <circle key={i} className="win-sensor" cx={x} cy={y} r="3.2"/>)}
      {/* smoke & gas detector + geyser in the kitchen */}
      <g className="smoke"><path d="M408 326 h20 a10 6 0 0 1 -20 0z"/><circle className="smoke-led" cx="418" cy="330" r="1.8"/></g>
      <g className="geyser"><rect x="478" y="336" width="18" height="26" rx="6"/><path className="steam" d="M482 332 q-4 -6 0 -12 M490 332 q-4 -6 0 -12"/></g>
      {/* music notes from the living room speaker */}
      <g className="music"><rect className="speaker" x="140" y="380" width="10" height="38" rx="2"/><path className="note n1" d="M168 372 v-14 l10 -3 v14"/><circle className="note n1" cx="166" cy="372" r="3"/><path className="note n2" d="M196 360 v-12"/><circle className="note n2" cx="194" cy="360" r="3"/></g>
      {/* night path lights along the floor */}
      <g className="path-lights">{[156,196,236,276,316].map(x => <ellipse key={x} cx={x} cy="426" rx="9" ry="2.5"/>)}</g>
      {/* video doorbell by the main door */}
      <g className="doorbell"><rect x="338" y="384" width="7" height="12" rx="2"/><path className="ring r1" d="M349 384 q5 6 0 12"/><path className="ring r2" d="M353 380 q8 10 0 20"/></g>
      {/* parcel left at the gate */}
      <g className="parcel"><rect x="600" y="440" width="18" height="14" rx="2"/><path d="M609 440 v14 M600 446 h18"/></g>
      {/* EV charger + cable */}
      <g className="ev"><rect className="ev-box" x="524" y="418" width="14" height="20" rx="3"/><path className="ev-bolt" d="M532 422 l-4 7 h4 l-3 6"/><path className="ev-cable" d="M531 438 q10 14 30 8"/></g>
      {/* garden sprinkler */}
      <g className="sprinkler"><path className="spr-post" d="M64 446 v-8"/><path className="spray" d="M64 438 q-14 -18 -30 -8 M64 438 q0 -22 0 -26 M64 438 q14 -18 30 -8"/></g>

      {/* security shield badge */}
      <g className="shield" transform="translate(40 470)"><circle className="ring" r="18"/><path d="M0 -12 l11 4 v7 c0 8 -5 13 -11 15 c-6 -2 -11 -7 -11 -15 v-7 z"/></g>
    </g>
  </svg>;
}

function Hero(){
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(() => !reduceMotion());
  const [visible, setVisible] = useState(true);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {threshold: .3});
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !visible) return;
    const t = setTimeout(() => setI(n => (n + 1) % SCENES.length), 5200);
    return () => clearTimeout(t);
  }, [auto, visible, i]);
  const s = SCENES[i];
  const pick = k => { setI(k); setAuto(false); };
  return <section className="ha-hero" ref={ref} aria-labelledby="ha-title">
    <div className="ha-hero-copy">
      <p className="ha-eyebrow">HOME AUTOMATION</p>
      <h1 id="ha-title">A home that knows <em>what time it is.</em></h1>
      <p className="ha-lead">Lights, climate, locks, lockers, cameras, safety alarms, solar and water, planned into the walls while we build, and run from one app. Pick a moment to see your day.</p>
      <div className="ha-scenes" role="tablist" aria-label="Scenes through the day">
        {SCENES.map(({key, time, name, Icon}, k) => <button key={key} role="tab" aria-selected={k === i} className={k === i ? 'is-on' : ''} onClick={() => pick(k)}>
          <Icon size={18}/><span><b>{name}</b><small>{time}</small></span>
          {k === i && auto && <i className="ha-scene-progress" key={`p${i}`}/>}
        </button>)}
      </div>
      <p className="ha-scene-line" aria-live="polite">{s.line}</p>
      <ul className="ha-status" aria-label="What the house is doing">
        {s.status.map(([k, v]) => <li key={s.key + k}><small>{k}</small><b>{v}</b></li>)}
      </ul>
    </div>
    <div className="ha-hero-art"><House scene={s.key}/></div>
  </section>;
}

/* 24 features in four groups. Every card has a small working control so visitors can try it.
   kind: 'switch' (on/off with two status lines), 'action' (a button that shows a result for a few seconds),
   or a custom widget (climate, curtains, solar, tank, gate). */
const FEATURE_GROUPS = [
  {key: 'security', name: 'Security', items: [
    {id: 'locker', Icon: Vault, title: 'Smart locker & safe', text: 'Fingerprint or PIN locker for cash, gold and documents, with an alert every time it opens.', kind: 'switch', on: false, labels: ['Unlock', 'Lock'], status: ['Locked · last opened 2 days ago', 'Opened with fingerprint · alert sent to your phone']},
    {id: 'cctv', Icon: Cctv, title: 'CCTV & alarm', text: 'Cameras you can watch from anywhere, and an alarm that arms with one tap.', kind: 'switch', on: false, labels: ['Arm', 'Disarm'], status: ['Disarmed · 4 cameras live', 'Armed · cameras recording, alerts on']},
    {id: 'doorbell', Icon: BellRing, title: 'Video doorbell', text: 'See and talk to whoever is at the gate, even when you are away.', kind: 'action', button: 'Ring the bell', status: 'Visitor at the gate · tap to talk or open', idle: 'No visitors right now'},
    {id: 'locks', Icon: KeyRound, title: 'Smart door locks', text: 'Open with fingerprint, PIN or phone. Send a guest a code that works for one day.', kind: 'action', button: 'Send guest code', status: 'Code 4817 sent · valid until midnight', idle: 'Main door locked'},
    {id: 'sensors', Icon: DoorClosed, title: 'Door & window sensors', text: 'Know if a door or window is left open, and get an alert if one opens while you are out.', kind: 'switch', on: true, labels: ['Watch', 'Stop watching'], status: ['Not monitoring', 'All 14 doors and windows closed']},
    {id: 'gate', Icon: DoorOpen, title: 'Automatic gate', text: 'Open the gate for a delivery or a guest from your phone.', kind: 'gate'},
  ]},
  {key: 'safety', name: 'Safety & care', items: [
    {id: 'fire', Icon: Flame, title: 'Smoke & fire alarm', text: 'Connected smoke detectors that alert every phone in the family, not just the house.', kind: 'action', button: 'Test alarm', status: 'Test alert sent to 3 phones', idle: 'All detectors OK'},
    {id: 'gas', Icon: TriangleAlert, title: 'Gas leak detection', text: 'A kitchen sensor that shuts the gas valve and alerts you if it smells a leak.', kind: 'action', button: 'Simulate a leak', status: 'Leak detected · valve shut, exhaust fan on', idle: 'Kitchen air normal'},
    {id: 'leak', Icon: Droplet, title: 'Water leak sensors', text: 'Sensors under sinks and near the geyser stop the water before it damages floors.', kind: 'action', button: 'Simulate a leak', status: 'Leak under kitchen sink · main valve closed', idle: 'No leaks'},
    {id: 'sos', Icon: HeartPulse, title: 'SOS & elder care', text: 'A panic button and fall alerts for parents at home, straight to family phones.', kind: 'action', button: 'Press SOS', status: 'SOS sent to 3 family members with location', idle: 'Ready'},
    {id: 'path', Icon: Footprints, title: 'Night path lights', text: 'Soft lights that come on as someone walks to the bathroom or kitchen at night.', kind: 'switch', on: true, labels: ['Turn on', 'Turn off'], status: ['Off', 'On from 10 PM · 10% brightness']},
    {id: 'power', Icon: BatteryCharging, title: 'Power-cut backup', text: 'Inverter and battery status on your phone, with heavy loads switched off in a power cut.', kind: 'switch', on: false, labels: ['Simulate power cut', 'Restore power'], status: ['Mains power · battery 100%', 'On backup · 6 h left, AC and geyser paused']},
  ]},
  {key: 'comfort', name: 'Comfort', items: [
    {id: 'lights', Icon: Lightbulb, title: 'Lighting & scenes', text: 'One tap for "Evening", "Movie" or "Good night" instead of ten switches.', kind: 'switch', on: true, labels: ['Turn on', 'Turn off'], status: ['All lights off', 'Evening scene · 4 lights at 60%, warm white'], glow: true},
    {id: 'climate', Icon: Thermometer, title: 'Climate', text: 'AC and fans on a schedule, so rooms are cool before you walk in.', kind: 'climate'},
    {id: 'curtains', Icon: Blinds, title: 'Motorised curtains', text: 'Curtains that open with sunrise and close for privacy at dusk.', kind: 'curtains'},
    {id: 'audio', Icon: Speaker, title: 'Home theatre & audio', text: 'Music that follows you room to room, and a one-tap movie mode.', kind: 'switch', on: false, labels: ['Play', 'Stop'], status: ['Off', 'Playing in living room & kitchen']},
    {id: 'air', Icon: Wind, title: 'Air quality', text: 'Indoor air monitoring that switches the purifier and exhaust on when needed.', kind: 'switch', on: false, labels: ['Auto mode', 'Manual'], status: ['PM2.5 · 42 (moderate)', 'Purifier on auto · PM2.5 down to 18']},
    {id: 'voice', Icon: Mic, title: 'Voice control', text: 'Works with Alexa or Google Assistant, in English, Hindi or Kannada.', kind: 'action', button: 'Say "Good night"', status: 'Lights off · doors locked · AC to 26°C', idle: 'Listening for your command'},
  ]},
  {key: 'energy', name: 'Energy & water', items: [
    {id: 'solar', Icon: Sun, title: 'Solar & usage', text: 'See what the roof produces and what the house uses, hour by hour.', kind: 'solar'},
    {id: 'tank', Icon: Droplets, title: 'Water tank & pump', text: 'The pump fills the overhead tank and stops itself when it is full.', kind: 'tank'},
    {id: 'meter', Icon: Gauge, title: 'Energy monitor', text: 'Room-by-room use, so you know what drives the bill.', kind: 'switch', on: false, labels: ['Show today', 'Hide'], status: ['Tap to see today', 'Today 14.2 units · AC 46%, geyser 18%']},
    {id: 'geyser', Icon: ShowerHead, title: 'Geyser timer', text: 'Hot water ready at 6 AM, and the geyser never left on all day.', kind: 'switch', on: true, labels: ['Turn on', 'Turn off'], status: ['Timer off', 'Heats 6:00–6:30 AM daily']},
    {id: 'garden', Icon: Sprout, title: 'Garden irrigation', text: 'Drip watering at sunrise that skips a day after rain.', kind: 'switch', on: true, labels: ['Turn on', 'Turn off'], status: ['Off', '15 min at 6 AM · skipped today, it rained']},
    {id: 'ev', Icon: PlugZap, title: 'EV charging', text: 'A charging point in the car porch, scheduled for cheaper night hours.', kind: 'switch', on: false, labels: ['Schedule', 'Cancel'], status: ['Not charging', 'Charging 11 PM–5 AM · 82% by morning']},
  ]},
];

function FeatureCard({f}){
  const [on, setOn] = useState(!!f.on);
  const [done, setDone] = useState(false);
  const [temp, setTemp] = useState(24);
  const [open, setOpen] = useState(60);
  const [gate, setGate] = useState(false);
  const [level, setLevel] = useState(35), [pump, setPump] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 4000); return () => clearTimeout(t); }, [done]);
  useEffect(() => {
    if (!pump) return;
    if (level >= 100) { setPump(false); return; }
    const t = setTimeout(() => setLevel(l => Math.min(100, l + 5)), 120);
    return () => clearTimeout(t);
  }, [pump, level]);
  const active = f.kind === 'switch' ? on : f.kind === 'action' ? done : f.kind === 'gate' ? gate : f.kind === 'tank' ? pump : false;
  let control = null, status = null;
  if (f.kind === 'switch') {
    status = f.status[on ? 1 : 0];
    control = <button className="ha-switch" role="switch" aria-checked={on} aria-label={`${f.title}: ${on ? 'on' : 'off'}`} onClick={() => setOn(v => !v)}><i/>{f.labels[on ? 1 : 0]}</button>;
  } else if (f.kind === 'action') {
    status = done ? f.status : f.idle;
    control = <button className="ha-btn" onClick={() => setDone(true)} disabled={done}>{f.button}</button>;
  } else if (f.kind === 'climate') {
    status = `Bedroom set to ${temp}°C`;
    control = <div className="ha-stepper"><button aria-label="Cooler" onClick={() => setTemp(t => Math.max(18, t - 1))}><Minus size={16}/></button><b aria-live="polite">{temp}°C</b><button aria-label="Warmer" onClick={() => setTemp(t => Math.min(30, t + 1))}><Plus size={16}/></button></div>;
  } else if (f.kind === 'curtains') {
    status = open === 0 ? 'Closed' : open === 100 ? 'Fully open' : `${open}% open`;
    control = <div className="ha-curtain"><span className="ha-curtain-vis" style={{'--o': open / 100}} aria-hidden="true"><i/><i/></span><input type="range" min="0" max="100" step="10" value={open} aria-label="Curtain opening" onChange={e => setOpen(+e.target.value)}/></div>;
  } else if (f.kind === 'gate') {
    status = gate ? 'Gate open · closes in 60 s' : 'Gate closed';
    control = <div className="ha-gate-row"><div className="ha-gate" aria-hidden="true"><i/><i/></div><button className="ha-btn" onClick={() => setGate(g => !g)}>{gate ? 'Close gate' : 'Open gate'}</button></div>;
  } else if (f.kind === 'solar') {
    status = 'Today 18.6 units made · 11.2 used';
    control = <div className="ha-bars" aria-hidden="true">{[8, 22, 48, 74, 92, 100, 88, 63, 30, 10].map((b, k) => <i key={k} style={{'--h': `${b}%`, '--d': `${k * 60}ms`}}/>)}</div>;
  } else if (f.kind === 'tank') {
    status = level >= 100 ? 'Tank full · pump stopped' : pump ? 'Pump running…' : `Tank ${level}% full`;
    control = <div className="ha-gate-row"><div className="ha-tank" aria-hidden="true"><i style={{width: `${level}%`}}/><b>{level}%</b></div><button className="ha-btn" disabled={pump || level >= 100} onClick={() => setPump(true)}>{level >= 100 ? 'Full' : pump ? 'Filling…' : 'Run pump'}</button></div>;
  }
  return <article data-id={f.id} className={`ha-card ${active ? 'is-on' : ''} ${f.glow && on ? 'is-lit' : ''} ${f.kind === 'gate' && gate ? 'is-open' : ''}`}>
    <div className="ha-card-top"><span className="ha-ic"><f.Icon size={19}/></span><h3>{f.title}</h3></div>
    <p>{f.text}</p>
    <p className="ha-state" aria-live="polite"><span/>{status}</p>
    {control}
  </article>;
}

function Systems(){
  const [g, setG] = useState(0);
  const group = FEATURE_GROUPS[g];
  return <section className="ha-sec ha-systems" aria-labelledby="ha-sys-title">
    <div className="ha-head">
      <h2 id="ha-sys-title">One app for <em>the whole house.</em></h2>
      <p>{FEATURE_GROUPS.reduce((n, x) => n + x.items.length, 0)} features to choose from. Try them, then start with a few and add more any time.</p>
    </div>
    <div className="ha-tabs" role="tablist" aria-label="Feature groups">
      {FEATURE_GROUPS.map((x, k) => <button key={x.key} role="tab" id={`ha-tab-${x.key}`} aria-selected={k === g} aria-controls="ha-panel" className={k === g ? 'is-on' : ''} onClick={() => setG(k)}>{x.name}<small>{x.items.length}</small></button>)}
    </div>
    <div className="ha-grid" id="ha-panel" role="tabpanel" aria-labelledby={`ha-tab-${group.key}`} key={group.key}>
      {group.items.map(f => <FeatureCard key={f.id} f={f}/>)}
    </div>
  </section>;
}

function Planned({setRoute}){
  return <section className="ha-sec ha-planned" aria-labelledby="ha-plan-title">
    <div className="ha-head">
      <h2 id="ha-plan-title">Planned at the wiring stage, <em>not patched in later.</em></h2>
      <p>Because we build the house, the automation goes in with the walls: cleaner, cheaper and more reliable than adding it after you move in.</p>
    </div>
    <div className="ha-compare">
      <div className="ha-col is-bad">
        <h3>Added after move-in</h3>
        <ul>{['Surface wiring and visible cables', 'Wi-Fi dead spots in far rooms', 'Chasing finished walls and repainting', 'Devices from different apps that don\'t talk'].map(t => <li key={t}><X size={16}/>{t}</li>)}</ul>
      </div>
      <div className="ha-col is-good">
        <h3>Planned with MRS</h3>
        <ul>{['Conduits laid during brickwork', 'Neutral wire at every switchboard', 'Network cable and access points placed in the plan', 'One hub and one app for everything'].map(t => <li key={t}><Check size={16}/>{t}</li>)}</ul>
      </div>
    </div>
    <ol className="ha-steps">
      {[['At design', 'Pick what you want automated; we mark every point on the drawings.'], ['At wiring', 'Conduits, boxes and network cable go in with the electricals.'], ['At finishing', 'Smart switches, sensors, cameras and the hub are fitted.'], ['At handover', 'We set up the app on your phone and show you how it works.']].map(([t, d]) =>
        <li key={t}><b>{t}</b><span>{d}</span></li>)}
    </ol>
    <div className="ha-cta">
      <p>Not sure what you need? Start "smart-ready" with just the wiring, and add devices whenever you like.</p>
      <button className="ha-btn ha-btn-gold" onClick={() => setRoute('/contact')}>Plan my smart home <ArrowUpRight size={16}/></button>
    </div>
  </section>;
}

export default function AutomationPage({setRoute}){
  return <div className="ha"><Hero/><Systems/><Planned setRoute={setRoute}/></div>;
}
