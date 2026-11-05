/* Tiny router: real page addresses (/team, /contact) using the browser History API.
   The private preview link can only use '#…' addresses, so a build made with VITE_HASH_ROUTER=1 falls back to them. */
import {PAGES, NOT_FOUND, SITE_URL} from './seo.js';

export const HASH_MODE = import.meta.env.VITE_HASH_ROUTER === '1';

export function readRoute(){
  if (HASH_MODE) return location.hash.slice(1) || '/';
  if (location.hash.startsWith('#/')) return location.hash.slice(1);   // old '#/team' links keep working
  return location.pathname.replace(/\/+$/, '') || '/';
}

export const href = path => HASH_MODE ? '#' + path : path;

export function writeRoute(path, replace = false){
  if (HASH_MODE) { if (location.hash.slice(1) !== path) location.hash = path; return; }
  if (location.pathname !== path || location.hash) history[replace ? 'replaceState' : 'pushState'](null, '', path);
}

export const isKnown = path => Object.prototype.hasOwnProperty.call(PAGES, path);

function setMeta(selector, attr, value, create){
  let el = document.head.querySelector(selector);
  if (!el && value) { el = create(); document.head.appendChild(el); }
  if (el) { if (value) el.setAttribute(attr, value); else el.remove(); }
}

/* Browser tab title, Google description and canonical address for the current page. */
export function applyMeta(path){
  const page = PAGES[path] || NOT_FOUND;
  document.title = page.title;
  setMeta('meta[name="description"]', 'content', page.description, () => Object.assign(document.createElement('meta'), {name: 'description'}));
  setMeta('meta[property="og:title"]', 'content', page.title, () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:title'); return m; });
  setMeta('meta[property="og:description"]', 'content', page.description, () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:description'); return m; });
  setMeta('link[rel="canonical"]', 'href', SITE_URL && isKnown(path) ? SITE_URL + (path === '/' ? '/' : path) : '', () => Object.assign(document.createElement('link'), {rel: 'canonical'}));
}
