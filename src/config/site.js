/**
 * Flixtro — central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for Flixtro.
 */

export const site = {
  name: 'Flixtro',
  shortName: 'Flixtro',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Flixtro IPTV', 'FlixtroIPTV', 'Flixtro TV', 'FLIXTRO', 'flixtroiptv.store'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.flixtroiptv.store',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, sport, movies and series in up to 4K on the screens you already own.',
  description:
    'Flixtro IPTV is a premium IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ movies and series in 4K, a TV guide, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/flixtro-share.png',
  themeColor: '#ffffff',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello Flixtro, could you tell me more about your IPTV plans?',
  header: 'Hi Flixtro, I have a question before I order.',
  support: 'Hi Flixtro, I need some help with my setup.',
  help: (topic) => `Hi Flixtro, I read "${topic}" in your help centre and I still need a hand.`,
  installation: (device) => `Hi Flixtro, can you help me install the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello Flixtro, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. How do we continue?`,
  planPrice: (planLabel, devices, price) =>
    `Hello Flixtro, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. How do we continue?`,
  channels: 'Hi Flixtro, can you check whether a few channels I watch are in your line-up?',
  category: (name) => `Hi Flixtro, I would like to know more about your ${name} section.`,
  freeTrial: 'Hello Flixtro, I would like to test the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello Flixtro, I am interested in the ${credits}-credit reseller package (${price}).`
      : 'Hello Flixtro, I would like details about your reseller program.',
  resellerDemo: 'Hello Flixtro, could I see a demo of the reseller panel before buying credits?',
  footer: 'Hi Flixtro, I have a question for the team.',
};
