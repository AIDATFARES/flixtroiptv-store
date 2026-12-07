/**
 * Flixtro help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'First steps',
    seoTitle: 'Flixtro IPTV | Setup Help: Order, Login and First Channel',
    metaDescription: 'Flixtro IPTV first steps: order on WhatsApp, receive an Xtream, M3U or MAG login, choose a player and open 50,000+ channels in 4K. A free trial is available.',
    intro: 'Everything for day one: how to order, what login you get, which kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How to place an order',
        body: [
          'Choose a length and a screen count on the [pricing page](/pricing/) or in the [order form](/order/). Either one opens WhatsApp with your choice already typed, so you only press send.',
          'Someone from the Flixtro team answers in that chat, confirms the total and how to pay, then switches your line on. This website never takes a payment.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login is mine?',
        body: [
          'An **Xtream Codes** login has three fields: server address, username and password. Most modern players prefer it because it loads channel groups, the TV guide, films and series together.',
          'An **M3U link** is a single web address holding the whole playlist. It suits VLC, older apps and some Smart TV players. A **MAG portal** is an address typed into the settings of a MAG box, which the system recognises by its MAC address.',
          'Tell us your device and we send the login that fits. Each [device guide](/installation/) shows where it goes.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Flixtro plays inside player apps made by other developers. The best one depends on your hardware, so the team names a player that currently runs well on your model.',
          'After installing it, follow the [guide for your device](/installation/). You can put the player on as many devices as you like; your plan decides how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the details exactly as sent. Usernames and passwords are case-sensitive, and a space at the end triggers an error. The first load downloads the channel list and the guide, which may take a minute or two.',
          'Afterwards, star the channels you watch most so they appear at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Asking for the free trial',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to check. It opens WhatsApp with your answers ready to send.',
          'Trial access arrives in that chat. You pay nothing and choose a plan only if you like what you see. The [plan length guide](/blog/iptv-plan-length-guide/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Fixing problems',
    seoTitle: 'Flixtro IPTV | Troubleshooting: Buffering, Login and EPG Fixes',
    metaDescription: 'Flixtro IPTV troubleshooting: fix buffering, a refused login, an empty TV guide, one channel that will not open and apps that close. 24/7 WhatsApp help.',
    intro: 'Quick fixes for what we hear about most. If none of them help, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. While testing, pause downloads, console updates and other streams in the house.',
          'Check your plan’s screen limit too: a phone or a second TV still playing in another room counts. The [buffering guide](/blog/stop-iptv-buffering/) goes through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Type the details by hand rather than pasting. Look for capital letters, zero against the letter O, and a missing http:// or port number in the server address.',
          'Still failing? Send a photo of the screen to the [team](/contact/). We check the line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is blank',
        body: [
          'The guide is a separate data feed listing what is on now and next. It often shows up a few minutes after the first sign-in. Find Refresh EPG or Update guide in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would help, and check that the device clock and time zone are right.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel does not play',
        body: [
          'Open two or three other channels. If they work, the fault is limited to that channel, so send us its exact name and the group it sits in.',
          'If nothing plays, restart the player and the router and work through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'Flixtro IPTV | Billing Help: Renewals, Extra Screens, Refunds',
    metaDescription: 'Flixtro IPTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, with no automatic renewal.',
    intro: 'Renewing, adding screens, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you may request a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or hand it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
