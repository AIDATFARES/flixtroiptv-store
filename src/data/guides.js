import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps stay player-neutral: the Flixtro
 * team tells each customer which login type applies (Xtream Codes, M3U or MAG
 * portal) and which player currently behaves best on their hardware.
 */

const LOGIN = '/support/getting-started/#login-types';
const BUFFER = '/blog/stop-iptv-buffering/';

const loginStep = {
  title: 'Enter the login Flixtro sent you',
  body: `Choose the [login type](${LOGIN}) that matches your message: Xtream Codes (server address, username, password) or an M3U link. Fill in each field slowly. Logins are case-sensitive, and a stray space after the password is the number one cause of a failed sign-in.`,
};

const firstLoadStep = {
  title: 'Wait for the first load, then mark favourites',
  body: 'On the first sign-in the player pulls in the full channel list and the TV guide, which can take a minute or two. Once it settles, open a group, play a channel and star the ones you watch most so they sit at the top.',
};

const sharedRequirements = [
  'An active Flixtro plan or trial, with the login sent to you on WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The player rejects my login',
    a: 'Type the details by hand instead of pasting. Look at capital letters, zero against the letter O, and make sure the server address starts with http:// and ends with its port. Still no luck? Send a screenshot on the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze and buffer',
    a: `Restart the device and the router, plug in a cable if you can and pause big downloads on the network. Confirm you are inside the screen count of [your plan](/pricing/). The [buffering guide](${BUFFER}) lists every check.`,
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can take a few minutes after the first sign-in. If it stays empty, choose Refresh EPG or Update guide in the player settings. The [empty guide fix](/support/troubleshooting/#empty-guide) has more.',
  },
];

const deviceGuides = {
  firestick: {
    intro: `A Fire TV Stick gives almost any HDMI television access to Flixtro. Install one player from the Amazon Appstore, type your [login](${LOGIN}) once, and the channels are there every time the TV wakes up.`,
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV television signed in to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'On the Fire TV home screen, move to Find and open Search. You can also hold the microphone button and say the name of the player we suggested.' },
      { title: 'Install the player', body: 'On the app page press Get or Download and wait for the button to read Open. Not sure which player to pick? [Ask us](/contact/) before you install anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or quits', a: 'Open Settings, Applications, Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart from Settings, My Fire TV. A stick that is nearly full is the usual cause, so delete apps you never open.' },
    ],
  },
  'android-tv': {
    intro: 'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all install players from Google Play. Once you sign in, Flixtro behaves like any built-in channel app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV use the Apps tab and Search for apps. On older Android TV models, start the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player we named or the one on the [first steps page](/support/getting-started/), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its logo screen', a: 'Open Settings, Apps, choose the player and clear its cache and data. Restart through Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro: 'Samsung Smart TVs run Tizen and have a store with several IPTV players. Some take your Flixtro login on the TV itself; others show a device code that you activate on the player website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to look for the player we named.' },
      { title: 'Install and start it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, open the player website on a phone or computer, type the code and add your Flixtro M3U link or Xtream details there. Other apps accept the login right on the TV. You can also send the code to the [team](/contact/) so we check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'Catalogues vary by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into a spare HDMI port as a quick workaround.' },
    ],
  },
  'lg-tv': {
    intro: 'LG televisions use webOS and the LG Content Store. Install a player there and Flixtro runs on the set with no extra box. The steps mirror those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) with internet access'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and start the LG Content Store; some models label it Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, choose Install and launch it from the home bar when it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player website with your Flixtro playlist. Otherwise just type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: `Turn off TruMotion (motion smoothing) in the picture settings and use a network cable where possible. The [buffering guide](${BUFFER}) explains why a wired link is steadier.` },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Flixtro runs inside an App Store player that you control with the Siri Remote, which makes for one of the cleanest living-room setups. Other devices have their own page among the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Find the player we named, select Get and open it when the download completes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings, System, Restart. If that fails, remove and reinstall the app and [let us know](/contact/) if it comes back.' },
    ],
  },
  mag: {
    intro: `MAG boxes use no apps. They load Flixtro from a portal that recognises the box by its MAC address. We tie the box to your plan and send a [portal address](${LOGIN}) for its settings.`,
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address on the label under the box (usually starting 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Copy the MAC address from the label and send it to Flixtro [on WhatsApp](/contact/). We attach it to your plan and reply with a portal URL.' },
      { title: 'Open the portal settings', body: 'On the box go to Settings, System settings, Servers, Portals.' },
      { title: 'Type the portal', body: 'Call Portal 1 Flixtro, enter the portal URL exactly as sent and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal or unplug the box for ten seconds. The Flixtro channel list loads during start-up.' },
    ],
    troubleshooting: [
      { q: 'Start-up says authentication failed', a: `Compare the MAC address you sent with the label one character at a time, check the portal URL for typos and restart. The [login types answer](${LOGIN}) explains portals.` },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Flixtro goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: `Open Settings, Mobile Data (Cellular) and let the player use data. Live TV eats a lot of it, and the [buffering guide](${BUFFER}) shows how to keep usage down.` },
    ],
  },
  android: {
    intro: `Google Play has many IPTV players for Android phones and tablets, so Flixtro comes with you anywhere you have a [steady connection](${BUFFER}).`,
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays and choose your television.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Go to Settings, Apps, your player, Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is nearly identical.',
    requirements: ['A PC with Windows 10 or 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, sign in as described in the next step. In VLC choose Media, Open Network Stream, paste your [M3U link](${LOGIN}) and press Play.` },
      loginStep,
      { title: 'Browse the line-up', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and jump between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Flixtro in a native Mac App Store player or open the playlist in VLC, just like on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, enter your Flixtro login. In VLC choose File, Open Network, paste your [M3U link](${LOGIN}) and click Open.` },
      loginStep,
      { title: 'Browse the line-up', body: 'In VLC open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings, Privacy and Security. Download only from the App Store or the developer site, and [ask us](/contact/) if you doubt a source.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Apps change quickly, so the [Flixtro team](/contact/) names one that runs well on your exact model right now. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. How many may stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
