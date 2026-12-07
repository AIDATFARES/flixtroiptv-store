export const faqCategories = [
  {
    id: 'basics',
    title: 'About Flixtro IPTV',
    items: [
      { q: 'What is Flixtro IPTV?', a: 'Flixtro IPTV is a subscription for watching live television and on-demand films and series over your own internet connection. There is no dish, aerial or cable box: you install a player app on a TV, stick, phone or computer and sign in with the details we send you. Each popular device has a [setup guide](/installation/).' },
      { q: 'Is it written Flixtro or Flixtro IPTV?', a: 'Both are in use. The service is called Flixtro, and most people search for it as Flixtro IPTV, Flixtro TV or FlixtroIPTV. They all lead to the same place: this site. We write Flixtro IPTV in headings and Flixtro in running text.' },
      { q: 'What is included in a subscription?', a: 'Every plan opens 50,000+ live channels, 200,000+ movies and series, 4K and Full HD streams and an electronic TV guide. Plans differ only in length and in how many screens can play together. The [channels page](/channels/) shows how the line-up is laid out.' },
      { q: 'Can I try it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and line.' },
      { q: 'Which countries is it meant for?', a: 'Flixtro is set up for homes in the USA, Canada and Europe. The line-up also carries channels from many other regions. If you live somewhere else, [ask first](/contact/) and you will get a plain answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'Three lengths are on offer: 3, 6 and 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total beside its monthly equivalent.' },
      { q: 'What counts as a screen?', a: 'A screen is one device streaming at a given moment. You may install the player on as many devices as you like; the plan limits how many of them play together.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes, by 10%. Two screens on the same length cost less than buying two one-screen plans, which suits a shared household.' },
      { q: 'Can I add a screen or renew later?', a: 'Normally yes. [Message the team](/contact/) with your current plan and we explain the steps for adding a screen or renewing.' },
      { q: 'Does my plan renew automatically?', a: 'No. This website stores no card details, so nothing is charged by itself. You renew when you decide to, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows and Mac. See the [devices page](/devices/) for each one.' },
      { q: 'Which player app do I install?', a: 'It depends on your device. When you order, we name a player that currently runs well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each kind of app asks for.' },
      { q: 'Can I watch away from home?', a: 'Yes. Your login works on any internet connection, provided you stay within the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, we send an Xtream Codes login, an M3U link or a MAG portal address in WhatsApp. The [login types answer](/support/getting-started/#login-types) describes the difference.' },
      { q: 'Is setup hard?', a: 'It is a few minutes of work: install a player, type the details, wait for the first load. Follow the [guide for your device](/installation/), or ask us to walk you through it.' },
      { q: 'Does the TV guide come with it?', a: 'Yes, the EPG is part of every plan and lists what is on now and next in players that support it. If it stays blank, the [empty guide fix](/support/troubleshooting/#empty-guide) usually solves it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your plan from the pricing page or the [order form](/order/). The team confirms how to pay and activates your line in the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and we cannot fix it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Allow around 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable beats Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) walks through every check.' },
      { q: 'One channel will not open. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Any hour of any day. People answer WhatsApp messages about setup, playback and your account around the clock.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the free trial cost anything?', a: 'No. There is no fee, and no card is requested. You only pay if you decide to pick a [plan](/pricing/) afterwards.' },
  { q: 'What does the trial include?', a: 'Test access to the same line-up as a paid plan, so you can check live channels, the TV guide and the 4K picture on your own TV and internet connection.' },
  { q: 'How long does a trial last?', a: 'The team tells you the exact length in the WhatsApp chat when access is sent. It is long enough to check your channels and your connection.' },
  { q: 'What should I check during the test?', a: 'Open the channels you watch most, play something in 4K, look at the TV guide and try the app on the device you will really use. The [buffering guide](/blog/stop-iptv-buffering/) helps if something stutters.' },
  { q: 'How do I ask for one?', a: 'Fill in the short form on this page. It opens WhatsApp with your answers typed, and you press send.' },
];

export const resellerFaq = [
  { q: 'How much is one credit worth?', a: 'A credit pays for one month of one client connection. A 12-month line on a single screen uses 12 credits, while a 3-month line on two screens uses 6.' },
  { q: 'Who sets the retail price?', a: 'You do, based on your own market. The [profit calculator](/reseller/#calculator) gives a quick idea of your margin.' },
  { q: 'How do I get into the panel?', a: 'Pick a credit package and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. Flixtro supports you, the reseller, on WhatsApp around the clock, and your clients can follow the free public [setup guides](/installation/).' },
];
