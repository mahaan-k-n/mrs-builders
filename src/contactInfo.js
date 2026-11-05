/* One place for MRS Builders contact details. Every page reads from this file.
   Office hours are still the original placeholder: confirm them with MRS. */
export const CONTACT = {
  name: 'MRS Builders and Developers',
  phoneDisplay: '+91 63636 11259',
  phoneHref: 'tel:+916363611259',
  // WhatsApp uses the same number as calls
  whatsappNumber: '916363611259',
  email: 'mrsbuildersdevelopers@gmail.com',
  addressLines: ['No. 376, 1st Phase, 4th Cross, 2nd Main', 'Behind Bharat Petroleum petrol bunk, Nivedithanagar', 'Mysuru, Karnataka 570026'],
  addressShort: 'Nivedithanagar, Mysuru 570026',
  addressMedium: 'No. 376, Nivedithanagar, Mysuru 570026 (behind Bharat Petroleum)',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('No. 376, 1st Phase, 4th Cross, 2nd Main, behind Bharat Petroleum petrol bunk, Nivedithanagar, Mysuru, Karnataka 570026'),
  instagram: 'https://www.instagram.com/mrs_builders_and_developers/',
  facebook: 'https://www.facebook.com/p/MRSBuildersandDevelopers-61574982547874/',
  hours: 'Mon–Sat · 9:00 AM–6:00 PM',
  replyPromise: 'We reply within one working day',
  /* Where the Contact page form is delivered. FormSubmit emails each enquiry to the address at the end.
     The FIRST enquiry triggers a one-time "Activate form" email to that inbox: click it once, then every
     enquiry arrives as an email. Set to '' to switch the form back to WhatsApp-only. */
  formEndpoint: 'https://formsubmit.co/ajax/mrsbuildersdevelopers@gmail.com',
};

/* ---------- WhatsApp message templates ----------
   WhatsApp shows *text* in bold. Every button opens a chat with a ready-made, construction-focused
   message; blanks after a label are for the customer to fill in. */
const waLink = text => `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;

const TOPIC = {
  '/build': 'a new construction project',
  '/automation': 'home automation for my build',
  '/green': 'a green / sustainable build',
  '/gallery': 'a project similar to your work',
  '/team': 'a construction project',
};

/* Quick-contact buttons (floating button, footer, Contact page tile). Adapts to the page. */
export function whatsappGeneral(route = '/'){
  const topic = TOPIC[route] || 'a construction project';
  return waLink([
    'Hello *MRS Builders and Developers* 👋',
    '',
    `I'm interested in ${topic} and would like to speak with your team.`,
    '',
    '🏗️ *Type of build:* ',
    '📍 *Plot location:* ',
    '📐 *Plot size:* ',
    '📅 *Planning to start:* ',
    '',
    'Please call me back at a convenient time. Thank you!',
  ].join('\n'));
}

/* Contact-page enquiry, filled in from the form. */
export function whatsappEnquiry(f){
  return waLink([
    '*New project enquiry*',
    '*MRS Builders and Developers*',
    '━━━━━━━━━━━━━━',
    `👤 *Name:* ${f.name.trim()}`,
    `📞 *Phone:* ${f.phone.trim()}`,
    `🏗️ *Type of build:* ${f.type}`,
    `📍 *Plot location:* ${f.place.trim() || 'To be shared'}`,
    `📅 *Planning to start:* ${f.when}`,
    f.note.trim() ? `📝 *Details:* ${f.note.trim()}` : null,
    '━━━━━━━━━━━━━━',
    'Requesting a call back and a site visit. Thank you!',
  ].filter(l => l !== null).join('\n'));
}

