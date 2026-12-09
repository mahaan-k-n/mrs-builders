import React from 'react';
import './team-page.css';

const GROUPS = [
  ['Leadership', [
    ['MR', 'Mohith R Siddesh', 'Founder & Chief Executive Officer', '/assets/mohith-r-siddesh-2026.webp'],
    ['RC', 'Ruchitha CM', 'Co-Founder & Director, Administration & Operations'],
    ['S', 'Sharada', 'Co-Founder & Director']]],
  ['Design & Engineering', [
    ['HM', 'Hrithwik MM', 'Design Consultant'],
    ['SA', 'Shreyas A', 'Structural Design Consultant'],
    ['KR', 'Kushan K R', 'Project Execution Consultant']]],
  ['Technology & Business', [
    ['MK', 'Mahaan K N', 'Technology & Digital Innovation Consultant', '/assets/mahaan-kn-2026.webp'],
    ['VM', 'Vivek M', 'Marketing & Business Development Consultant']]],
];
/* Professional prefix shown before a name: 'Er.' for engineers, 'Ar.' for registered architects.
   Ar. is a protected title in India (Council of Architecture), so add it only for registered architects. */
const PREFIX = {
};
const PEOPLE = GROUPS.flatMap(([group, people]) => people.map(p => [group, ...p]));

/* Team page: heading on the left, eight large portrait cards (4 × 2) on the right, all on one screen. */
export default function TeamPage(){
  return <section className="team-one" aria-labelledby="team-title">
    <div className="team-one-head">
      <p className="team-one-eyebrow">THE PEOPLE BEHIND THE PROCESS</p>
      <h1 id="team-title">Small by choice. <em>Strong by design.</em></h1>
      <p className="team-one-lead">One close-knit team of {PEOPLE.length}, bringing design, engineering and site experience to every MRS project.</p>
      <ul className="team-one-legend">{GROUPS.map(([g, p], i) => <li key={g}><span>0{i + 1}</span>{g}<small>{p.length}</small></li>)}</ul>
    </div>
    <ul className="team-one-grid">
      {PEOPLE.map(([group, initials, name, role, photo]) => <li className="team-card" key={name}>
        <div className={`team-portrait ${photo ? 'has-photo' : ''}`}>
          {photo ? <img src={photo} alt={`${PREFIX[name] ? PREFIX[name] + ' ' : ''}${name}, ${role}`}/> : <><span aria-hidden="true">{initials}</span><i aria-hidden="true"/></>}
        </div>
        <div className="team-card-copy">
          <small>{group}</small>
          <h2>{PREFIX[name] && <span className="team-prefix">{PREFIX[name]} </span>}{name}</h2>
          <p>{role}</p>
        </div>
      </li>)}
    </ul>
  </section>;
}
