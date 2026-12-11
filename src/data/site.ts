// All page text lives here. Components hold no wording.

/** The product name. Every use on the page, in the title and in the description comes from this constant. */
export const PRODUCT = 'Neritic AI';

export const COMPANY = 'Global Storm';

/** The company's registered name, used in the structured data only. */
export const COMPANY_LEGAL = 'Global Storm sp. z o.o.';

/** One value for every demo button on the page. */
export const DEMO_URL = 'https://globalstorm.cloud/company/?topic=neritic#contact';

/** Google Analytics 4 measurement ID. Empty string = no consent bar, no cookies and no request to Google. */
export const GA4_ID = 'G-QM0QKRR694';

export const site = {
  lang: 'en',
  locale: 'en_GB',
  url: 'https://neritic.ai/',
  // shortcut: stand-ins built from the hero text below; replace if a dedicated title and description are supplied.
  title: `${PRODUCT} · Make sense of your machine noise.`,
  description: `Make sense of your machine noise. ${PRODUCT} learns what normal looks like for each of your machines, so you hear early when one starts to drift.`,
  skip: 'Skip to content',

  // Share image for link previews (metadata only; the page does not show it). File: public/og-image.png.
  // The ?v= number is the cache-bust: change it, or publish the new file under a new name, when the image changes.
  share: {
    image: '/og-image.png?v=1',
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: 'Neritic AI, by Global Storm. Three machine signals run steady, then one changes at a marked point.',
  },

  header: {
    by: `by ${COMPANY}`,
    demo: 'Book a 30-minute demo',
    navLabel: 'Sections',
    links: [
      { label: 'What it does', id: 'what' },
      { label: 'How it starts', id: 'start' },
      { label: 'Contact', id: 'contact' },
    ],
    // Last item in the menu: leaves this page for the company site.
    company: { label: COMPANY, url: 'https://globalstorm.cloud/', host: 'globalstorm.cloud' },
  },

  hero: {
    h1: 'Make sense of your machine noise.',
    lead: `Your machines already show when something’s changing. ${PRODUCT} helps you see it.`,
    demo: 'Book a 30-minute demo',
  },

  illustration: {
    tag: 'Illustration',
    caption: 'what changed, which machine, since when',
    alt: 'Illustration: four machine signals run steady, then one changes at a marked point.',
    stepAlt:
      'Illustration: four machine signals. A stretch of normal running is marked, then one signal changes at a marked point.',
  },

  does: {
    label: 'What it does',
    items: [
      'It learns what normal looks like for each of your machines, from their own data.',
      'Nothing to build or train for each machine. Setup is simple.',
      'When one starts to drift, you hear about it early, so you can plan the maintenance.',
      'It doesn’t need to know what your machine is, only to see its data.',
    ],
  },

  // Proof: only that the product is working on the vessel and which inputs it uses. No result, number or method.
  proof: {
    heading: `${PRODUCT} is working on STS Kapitan Głowacki.`,
    line: 'It monitors the vessel using CAN data, vibration and NMEA.',
    inputs: [
      { label: 'CAN data', icon: 'cable' },
      { label: 'Vibration', icon: 'audio-waveform' },
      { label: 'NMEA', icon: 'compass' },
    ],
    photo: { src: '/img/sts-kapitan-glowacki.jpg', width: 900, height: 1050, alt: 'STS Kapitan Głowacki under sail' },
    caption: 'STS Kapitan Głowacki',
  },

  starts: {
    label: 'How it starts',
    tags: { what: 'what changed', which: 'which machine', since: 'since when' },
    items: [
      { label: 'Connect a machine', text: 'Point it at your machine’s data.' },
      { label: 'Show it normal', text: 'Tell it when the machine was running well.' },
      {
        label: 'Get answers',
        text: 'Then just ask. It tells you in plain words what changed, which machine needs attention first, and since when.',
      },
    ],
  },

  contact: {
    label: 'Contact',
    heading: 'Curious how it would work on your machines? Ask us.',
    demo: 'Book a 30-minute demo',
    hello: 'Say hello:',
    email: 'contact@globalstorm.cloud',
  },

  footer: {
    by: `by ${COMPANY}`,
    byUrl: 'https://globalstorm.cloud/',
    company: 'Global Storm sp. z o.o., Warsaw, Poland',
    registryLabel: 'globalstorm.cloud/company/#registry',
    registryUrl: 'https://globalstorm.cloud/company/#registry',
    privacyLabel: 'Privacy',
    privacyUrl: 'https://globalstorm.cloud/legal/',
  },

  // Visitor statistics: asked once, loaded only after "Allow". Shown only when GA4_ID is set.
  consent: {
    label: 'Consent to visitor statistics',
    text: 'May we count visits with Google Analytics? If you decline, nothing is loaded and the site works the same.',
    link: 'Privacy policy',
    no: 'Decline',
    yes: 'Allow',
    settings: 'Cookie settings',
  },

  // Placeholders: two slots whose wording is not approved. They are drawn ONLY by a draft build
  // (NERITIC_DRAFT=1), as a visibly marked empty slot with no claim text, and never reach the normal build output.
  placeholders: {
    tag: 'Placeholder',
    proof: 'Proof line, wording to come',
    who: 'Who it is for, wording to come',
  },

  notFound: {
    title: 'Page not found',
    body: 'That page does not exist.',
    home: 'Go to the home page',
  },
} as const;
