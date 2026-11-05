/* Page addresses, titles and descriptions. Used by the app (browser tab + Google) and by the
   build (vite.config.js writes a real HTML file per page, plus sitemap.xml and robots.txt). */

/* Set this to the live domain once it's known, e.g. 'https://www.mrsbuilders.in' (no trailing slash).
   While it's empty, the build skips the sitemap and canonical links rather than point Google at a wrong address. */
export const SITE_URL = 'https://mrsbuildersanddevelopers.in';

export const PAGES = {
  '/': {
    title: 'MRS Builders and Developers | Construction Company in Mysuru',
    description: 'MRS Builders and Developers, Mysuru: homes, villas, commercial buildings, pre-fab, industrial facilities, layouts and farmhouses, with home automation and green building. Call +91 63636 11259.',
  },
  '/about': {
    title: 'About Us | MRS Builders and Developers, Mysuru',
    description: 'Since 2021, MRS Builders and Developers has taken on fewer projects with deeper ownership: one accountable team from design to handover in Mysuru.',
  },
  '/team': {
    title: 'Our Team | MRS Builders and Developers',
    description: 'Meet the people behind MRS Builders and Developers: leadership, design and engineering, and technology and business.',
  },
  '/build': {
    title: 'What We Build | Homes, Commercial, Pre-fab, Industrial | MRS Builders Mysuru',
    description: 'Independent homes and villas, commercial buildings, pre-fab and modular builds, industrial facilities, plotted layouts and farmhouses in and around Mysuru.',
  },
  '/automation': {
    title: 'Home Automation | Smart Homes in Mysuru | MRS Builders',
    description: 'Smart lighting, CCTV, smart locks and lockers, gas and water leak alarms, solar and water-tank automation, planned in while we build your home.',
  },
  '/green': {
    title: 'Green Building | Sustainable Construction in Mysuru | MRS Builders',
    description: 'Rooftop solar, rainwater harvesting, passive cooling and low-carbon materials. Estimate your solar and rainwater savings for your plot.',
  },
  '/gallery': {
    title: 'Projects Gallery | MRS Builders and Developers',
    description: 'Selected residential, commercial, pre-fabricated and industrial projects by MRS Builders and Developers, Mysuru.',
  },
  '/contact': {
    title: 'Contact Us | MRS Builders and Developers, Mysuru',
    description: 'Call +91 63636 11259 or visit No. 376, 1st Phase, Nivedithanagar, Mysuru 570026. Request a call back for your home or building project.',
  },
};

export const NOT_FOUND = {title: 'Page not found | MRS Builders and Developers', description: 'This page does not exist.'};
