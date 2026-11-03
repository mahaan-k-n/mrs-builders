import React from 'react';

/** Editable scene pieces: adjust each SVG independently without changing the page layout. */
function TowerCrane(){return <g className="scene-crane" aria-hidden="true">
  <g className="crane-fixed">
    <path className="crane-mast" d="M308 33h12v139h-12z"/>
    <path className="crane-mast-core" d="M312 37h4v131h-4z"/>
    <path className="crane-jib" d="M310 32 350 17h270v10H350l-34 12z"/>
    <path className="crane-counter-jib" d="m313 32-44-13h-75v10h71l45 12z"/>
    <path className="crane-truss" d="m350 27 28 0-27 0 25-9m0 9 28-9 28 9 28-9 28 9 28-9 28 9 28-9 27 9"/>
    <path className="crane-counter-truss" d="m193 25 30-7 30 11 30-10 30 13"/>
    <path className="crane-cab" d="M298 38h31v18h-31z"/>
    <path className="crane-cab-window" d="M302 42h23v9h-23z"/>
    <path className="crane-hook-cable" d="M589 27v83"/>
    <path className="crane-hook" d="M585 110h8v8c0 8-11 8-11 0"/>
    <path className="crane-base" d="m292 172 18-25h10l18 25z"/>
    <path className="crane-base-foot" d="M283 172h73v6h-73z"/>
  </g>
  <g className="crane-trolley"><rect x="564" y="24" width="38" height="9" rx="2"/><circle cx="570" cy="22" r="3"/><circle cx="596" cy="22" r="3"/></g>
</g>}

function MixerTruck(){return <g className="scene-truck" aria-hidden="true">
  <ellipse className="truck-shadow" cx="105" cy="170" rx="118" ry="8"/>
  <path className="truck-frame" d="M8 142h190v14H8z"/>
  <path className="truck-chassis-detail" d="M17 153h171m-143-7v10m102-10v10"/>
  <path className="truck-body" d="M3 83h52l21 15v42H3z"/>
  <path className="truck-cab" d="M145 96h36l30 30v17h-67z"/>
  <path className="truck-glass" d="M153 102h23l20 20h-43z"/>
  <path className="truck-door" d="M151 127h26v12h-26z"/>
  <path className="truck-mirror" d="M174 99h10v4h-10z"/>
  <path className="truck-headlamp" d="M202 129h7v8h-7z"/>
  <g className="truck-drum-group">
    <ellipse className="truck-drum-shadow" cx="92" cy="108" rx="57" ry="39"/>
    <path className="truck-drum" d="M40 90c12-18 85-26 105-7 17 16 12 45-6 58-20 15-83 13-100-5-13-14-12-32 1-46z"/>
    <path className="truck-drum-rim" d="M53 83c18-8 61-12 81-4m-90 57c24 11 70 13 94 3"/>
    <path className="truck-drum-rib" d="M65 75c-9 20-8 49 2 69m42-75c-8 21-7 48 4 68"/>
    <circle className="truck-drum-hub" cx="91" cy="108" r="5"/>
  </g>
  <path className="truck-hopper" d="M132 115h14l11 24h-16z"/>
  <path className="truck-chute" d="M143 134h39l16 16h-10l-13-9h-32z"/>
  <path className="truck-pour" d="M193 149q9 5 11 15"/>
  <g className="truck-wheel"><circle cx="39" cy="153" r="14"/><circle cx="39" cy="153" r="6"/><path d="M39 142v22m-11-11h22m-19-8 16 16m0-16-16 16"/></g>
  <g className="truck-wheel"><circle cx="169" cy="153" r="14"/><circle cx="169" cy="153" r="6"/><path d="M169 142v22m-11-11h22m-19-8 16 16m0-16-16 16"/></g>
  <g className="truck-particles"><circle cx="208" cy="163" r="2"/><circle cx="218" cy="168" r="1.5"/><circle cx="201" cy="171" r="1.5"/></g>
</g>}

function SiteEngineer(){return <g className="scene-engineer" aria-hidden="true">
  <ellipse className="engineer-shadow" cx="839" cy="174" rx="22" ry="5"/>
  <path className="engineer-leg" d="m833 136-5 24 2 9h9l1-5-1-8 5-17m2-4 5 22-1 9h9l1-5-2-7-3-22"/>
  <path className="engineer-boot" d="M829 165h10v5h-12zm13 0h11v5h-12z"/>
  <path className="engineer-body" d="m831 97 9-5 13 4 7 37-10 8-23-3z"/>
  <path className="engineer-vest" d="m836 96 6 2 3 41-12-1 3-21-5-17zm9 2 7-2 6 37-9 4-3-23z"/>
  <path className="engineer-reflective" d="m834 113 20 1m-21 10 22 1"/>
  <path className="engineer-arm" d="m832 101-10 15-9 4-2 6 5 3 12-5 12-15m11-6 8 12 10 2 2 5-5 4-13-3-10-12"/>
  <path className="engineer-hand" d="m808 123-4 4 3 4 6-2m55-7 5 3-2 5-7-2"/>
  <path className="engineer-neck" d="M839 88h11v10h-11z"/>
  <ellipse className="engineer-face" cx="845" cy="78" rx="12" ry="15"/>
  <path className="engineer-ear" d="M833 76q-6 0-3 8h4m23-8q6 0 3 8h-4"/>
  <path className="engineer-hair" d="M833 77q-3-16 10-19 15-2 16 15l-5-5-4-6-6 5-8 1z"/>
  <path className="engineer-helmet" d="M828 70q2-17 17-17t17 17h-34zm-3 0h40v6h-40z"/>
  <path className="engineer-helmet-rim" d="M832 71h32"/>
  <path className="engineer-tablet" d="M862 107h15v21h-15z"/>
</g>}

function Foundation(){return <g className="scene-foundation" aria-hidden="true">
  <path className="foundation-shadow" d="M702 165h246l-18 14H716z"/>
  <path className="foundation-pad" d="M711 151h219l18 14H702z"/>
  <path className="foundation-side" d="m702 165 14 9h222l10-9z"/>
  <path className="foundation-grid" d="M725 154h192m-172-3v13m33-13v13m34-13v13m34-13v13m34-13v13m34-13v13"/>
  <path className="foundation-rebar" d="M755 151V97m20 54V87m20 64V101m20 50V80m20 71V92m20 59V84m20 67V98"/>
  <path className="foundation-ties" d="M752 111h129m-129 18h129m-129 18h129"/>
  <path className="foundation-concrete" d="M702 165q14-18 29-6t24 1q17-13 30 4h-83z"/>
</g>}

export default function ConstructionScene(){return <div className="construction-scene" aria-label="Animated construction site">
  <div className="construction-asset construction-asset-crane"><picture><source srcSet="/assets/construction-animations/hero-crane-build-static.svg" media="(prefers-reduced-motion: reduce)"/><img src="/assets/construction-animations/hero-crane-build.svg" alt="Tower crane raising a building structure"/></picture></div>
  <div className="construction-asset construction-asset-mixer"><picture><source srcSet="/assets/construction-animations/process-mixer-truck-static.svg" media="(prefers-reduced-motion: reduce)"/><img src="/assets/construction-animations/process-mixer-truck.svg" alt="Concrete mixer truck moving through a construction site"/></picture></div>
 </div>}
