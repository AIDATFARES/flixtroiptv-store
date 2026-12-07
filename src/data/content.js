/** Marketing blocks. Every claim in this file must stay true for Flixtro. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football leagues and cups', text: 'Domestic leagues, club competitions in Europe and international tournaments, each fixture listed in the guide ahead of kick-off.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'American sports networks', text: 'NFL, NBA, MLB and NHL coverage on national sports channels, with extra event channels opened for individual games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Race weekends, practice sessions, boxing and MMA cards sit in their own groups, so they are easy to spot on busy nights.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Movies from every decade', text: 'New releases, long-time favourites and genre shelves across 200,000+ titles, each with artwork, a score and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Shows are filed by season and episode: start at the pilot, or resume exactly where you left off.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A separate 4K section', text: 'Ultra HD channels and titles have their own groups, with Full HD copies nearby for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News at every hour', text: 'National and international bulletins running day and night, from the morning round-up to breaking live coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their regional stations grouped by city, with now and next shown for each.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music, lifestyle', text: 'Nature, travel, food, reality and music channels for the evenings when there is no match on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoon and kids’ channels are grouped separately, and most players let you keep them apart from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film nights', text: 'Animated features and all-ages movies in the on-demand library for weekend afternoons.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other regions', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, so a bilingual household can watch in both languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a length and screens', text: 'Choose 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/). Rather test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send the order on WhatsApp', text: `Your choice turns into a ready-made message. When payment is agreed, your [Xtream, M3U or MAG login](${LOGIN}) comes back in the same chat.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Sign in and press play', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list loads. If you get stuck, someone is online.', href: '/installation/', cta: 'Browse setup guides' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'series-library', cat: 'vod', tag: 'Series', image: S('fx-series-library'), title: 'Series sorted by streaming brand', text: 'A series section with a long list of groups on the left and a wall of posters on the right, each with its year and score.' },
  { id: 'football-live', cat: 'sport', tag: 'American football', image: S('fx-football-live'), title: 'A college football game, live', text: 'A game at the line of scrimmage in the preview window, with the sports channel list running down the left.' },
  { id: 'world-news', cat: 'live', tag: 'News', image: S('fx-world-news'), title: 'Round-the-clock news channels', text: 'A news group with a report playing in the preview and the day’s channels stacked beside it.' },
  { id: 'movie-shelf', cat: 'vod', tag: 'Movies', image: S('fx-movie-shelf'), title: 'Movie categories and poster shelves', text: 'A movie section sorted by date added, showing artwork, scores and release years for every title.' },
  { id: 'motorsport-talk', cat: 'sport', tag: 'Motorsport', image: S('fx-motorsport-talk'), title: 'Race weekend interview', text: 'A motorsport group with channels in several languages, here showing an interview in the paddock.' },
  { id: 'cinema-night', cat: 'vod', tag: 'Film', image: S('fx-cinema-night'), title: 'A film playing from the library', text: 'A dark period drama in the player, with transport controls at the bottom and the title above.' },
  { id: 'sports-desk', cat: 'sport', tag: 'Sports TV', image: S('fx-sports-desk'), title: 'Numbered sports channels with a studio show', text: 'A sports package listed channel by channel while a studio discussion plays in the preview.' },
  { id: 'family-musical', cat: 'vod', tag: 'Family', image: S('fx-family-musical'), title: 'An animated musical for younger viewers', text: 'A cartoon feature playing in the built-in player with the movie categories on the left.' },
  { id: 'baseball-night', cat: 'sport', tag: 'Baseball', image: S('fx-baseball-night'), title: 'One channel per baseball game', text: 'A baseball package where each game has its own channel named after the teams, with a batter at the plate.' },
  { id: 'spider-feature', cat: 'vod', tag: 'Movies', image: S('fx-spider-feature'), title: 'Superhero film on demand', text: 'A superhero movie opened from the movie list, shown in the large preview with its title on top.' },
  { id: 'football-replay', cat: 'sport', tag: 'Football', image: S('fx-football-replay'), title: 'Match replays by competition', text: 'A replay channel for European football with a player in yellow on screen and the replay list at the side.' },
  { id: 'hockey-arena', cat: 'sport', tag: 'Ice hockey', image: S('fx-hockey-arena'), title: 'Hockey with the schedule underneath', text: 'A live ice hockey game in the preview window with the day’s schedule laid out along the bottom.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'stream quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K pictures', text: 'Many channels and titles play in 4K Ultra HD and the others in Full HD. What reaches your screen also depends on the source, your device and [your connection](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide that fills itself', text: 'The [EPG](/support/troubleshooting/#empty-guide) loads inside supported players, so tonight’s schedule is one scroll away instead of endless channel flipping.' },
  { icon: 'devices', title: 'Works on what you own', text: 'Put a player on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: `Xtream Codes, an M3U link or a MAG portal. The [login types answer](${LOGIN}) tells you which one your app prefers.` },
  { icon: 'grid', title: 'An organised line-up', text: 'Sport, news, films, kids’ and international TV are sorted by type and country, which keeps the [channel line-up](/channels/) quick to scan.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'You decide how many devices play at once. Install the player wherever you like; the [screen count on your plan](/pricing/) limits what streams together.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Message the [support team](/support/) at any hour. Someone looks at your actual setup and answers with a fix.' },
  { icon: 'gift', title: 'Trial on request', text: 'Ask for a [free trial](/free-trial/) and see the picture on your own TV and line before spending a cent.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'See it before you pay', text: 'A [free trial](/free-trial/) puts Flixtro on your own screen first.' },
  { icon: 'plans', title: 'Clear totals', text: '[Each plan](/pricing/) shows its full price, length and screens. No contract and no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels collected from around the world.' },
];
