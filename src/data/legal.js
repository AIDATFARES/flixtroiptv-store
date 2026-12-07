import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare a
 * WhatsApp message). Bracketed placeholders mark details the operator still has
 * to add. While `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Flixtro”, “we”, “us”)` : 'Flixtro (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Flixtro IPTV | Terms of Service: Orders, Screens and Household Use',
    metaDescription: 'Flixtro IPTV terms of service in plain English: how orders and activation work, the screen limit of each plan, household use, refunds, support and fair use.',
    description: 'The rules for visiting this website and for subscribing to a Flixtro plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover every visit to ${domain} and every subscription supplied by ${operator}. Placing an order means you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you get', p: ['Flixtro gives you access to an internet television service. After your order is confirmed we send login details, which you enter in a compatible player app made by someone else. We do not build, sell or control those apps.', 'Channels and titles change over time. If one channel is important to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website takes no payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a fixed number of screens play together. You may install the player on more devices, but only that number can stream at once.', 'Your login is for your own household. Sharing it outside your home, reselling it or posting it online is not allowed, and lines used that way may be suspended. Resale is only possible through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams and not to get around technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, yet your experience also depends on things we do not control, such as your internet line, your device and third-party apps. Uninterrupted access cannot be promised.'] },
      { h: '8. Copyright', p: ['We respect content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law allows, Flixtro is not responsible for indirect or consequential loss linked to the service. Nothing here limits your statutory consumer rights.'] },
      { h: '10. Changes', p: ['We may revise these terms. The date at the top shows the version in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms follow the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Flixtro IPTV | Privacy Policy: What We Keep and Why',
    metaDescription: 'Flixtro IPTV privacy policy: no user accounts, no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and how to use your rights.',
    description: 'What this website and the Flixtro team collect, why, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} treats personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. On this website', p: ['The site has no customer accounts and does not store what you type in forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work in your browser and open WhatsApp with a prepared message. Nothing is sent until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and requested pages, to serve the site safely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. One session value is kept in your browser so the WhatsApp tip stays closed after you dismiss it. If this ever changes we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages, and we use them to reply, process orders and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept only while they are needed to operate the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is passed on only to providers needed to run the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Flixtro IPTV | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'Flixtro IPTV refund policy: report a technical fault within 5 days of buying your plan and, if support cannot fix it, ask for a refund. Steps and conditions.',
    description: 'When a Flixtro subscription qualifies for a refund, and how to ask for one.',
    sections: [
      { h: '1. Before you order', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels before you pay. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot solve it within that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot repair. They are not normally given when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/stop-iptv-buffering/), are fixed quickly. Please give the team a chance to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible. How long it takes depends on that method.'] },
      { h: '6. Statutory rights', p: ['This policy does not reduce any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Flixtro IPTV | DMCA and Copyright Policy: Notices, Counter-Notices',
    metaDescription: 'Flixtro IPTV DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and how repeat infringement is treated.',
    description: 'How rights holders can raise a copyright concern with Flixtro, and how counter-notices work.',
    sections: [
      { h: '1. Our approach', p: ['Flixtro respects the rights of content owners and expects customers to do likewise. Every copyright notice is reviewed, and valid notices are acted on, which can include removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or a person authorised to act for them', 'Identification of the copyrighted work you believe is infringed', 'The material or channel concerned, described well enough for us to find it', 'Your full name, postal address, telephone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright repeatedly.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
