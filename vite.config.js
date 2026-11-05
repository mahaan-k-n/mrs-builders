import {defineConfig} from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import {PAGES, NOT_FOUND, SITE_URL} from './src/seo.js';
import {CONTACT} from './src/contactInfo.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* Structured data so Google can show the business (name, phone, address, socials) in search. */
const schema = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: CONTACT.name,
  telephone: CONTACT.phoneHref.replace('tel:', ''),
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 376, 1st Phase, 4th Cross, 2nd Main, behind Bharat Petroleum petrol bunk, Nivedithanagar',
    addressLocality: 'Mysuru', addressRegion: 'Karnataka', postalCode: '570026', addressCountry: 'IN',
  },
  areaServed: 'Mysuru',
  sameAs: [CONTACT.instagram, CONTACT.facebook],
  ...(SITE_URL ? {url: SITE_URL + '/', logo: SITE_URL + '/assets/mrs-builders-3d-logo.webp'} : {}),
};

function pageHtml(base, route, page, {noindex = false} = {}){
  const canonical = SITE_URL && !noindex ? `<link rel="canonical" href="${SITE_URL}${route === '/' ? '/' : route}">` : '';
  const head = [
    `<meta name="description" content="${esc(page.description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(CONTACT.name)}">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    noindex ? '<meta name="robots" content="noindex">' : '',
    canonical,
    `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
  ].filter(Boolean).join('\n');
  return base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', head + '\n</head>');
}

/* After the build: one real HTML file per page (so /team works when opened directly on any host,
   and Google sees each page's own title), a 404 page, robots.txt and, once SITE_URL is set, sitemap.xml. */
function staticPages(){
  let outDir = 'dist';
  return {
    name: 'mrs-static-pages',
    apply: 'build',
    configResolved(c){ outDir = c.build.outDir; },
    closeBundle(){
      if (process.env.VITE_HASH_ROUTER === '1') return;
      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      for (const [route, page] of Object.entries(PAGES)) {
        const file = route === '/' ? path.join(outDir, 'index.html') : path.join(outDir, route.slice(1), 'index.html');
        fs.mkdirSync(path.dirname(file), {recursive: true});
        fs.writeFileSync(file, pageHtml(base, route, page));
      }
      fs.writeFileSync(path.join(outDir, '404.html'), pageHtml(base, '/404', NOT_FOUND, {noindex: true}));
      const robots = ['User-agent: *', 'Allow: /'];
      if (SITE_URL) {
        const today = new Date().toISOString().slice(0, 10);
        const urls = Object.keys(PAGES).map(r => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`).join('\n');
        fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
        robots.push(`Sitemap: ${SITE_URL}/sitemap.xml`);
      }
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robots.join('\n') + '\n');
    },
  };
}

export default defineConfig({plugins: [staticPages()]});
