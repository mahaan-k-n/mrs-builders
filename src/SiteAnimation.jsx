import React from 'react';

/**
 * Animated construction SVG with a still fallback for people who turn on "reduce motion".
 * Files live in /public/assets/construction-animations/<name>.svg and <name>-static.svg.
 * They are loaded as <img> on purpose: the animation lives in each file's own <style> block.
 */
export default function SiteAnimation({name, alt = '', className = '', eager = false}){
  const base = '/assets/construction-animations/';
  return <picture className={`site-animation ${className}`}>
    <source srcSet={`${base}${name}-static.svg`} media="(prefers-reduced-motion: reduce)"/>
    <img src={`${base}${name}.svg`} alt={alt} aria-hidden={alt ? undefined : true} loading={eager ? 'eager' : 'lazy'} decoding="async"/>
  </picture>;
}
