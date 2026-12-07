import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Flixtro IPTV | Features: 4K, TV Guide, Movies and 3 Screens';
const description =
  'Flixtro IPTV features: 50,000+ live channels, 200,000+ movies and series in 4K and Full HD, TV guide, Xtream, M3U and MAG login, 1 to 3 screens and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels you can browse like a TV listing',
    text: 'Every channel sits in a group by genre or country, shown with its name and what is on right now. Jump between sport, news and entertainment with the remote and pin favourites to the top.',
    points: ['50,000+ live channels', 'Now and next for each channel in the TV guide', 'Favourites and recent channels in most players'],
    image: '/images/player/fx-sports-desk.webp',
    alt: 'Flixtro IPTV player with a numbered sports channel list and a studio programme playing in the preview',
    w: 1920,
    h: 950,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ movies and series for when live TV can wait',
    text: 'Films and series have their own sections with artwork and scores. Episodes are filed by season, and most players pick up from the minute you stopped.',
    points: ['Movies and complete series', 'Artwork, scores and short summaries', 'Resume playback in most apps'],
    image: '/images/player/fx-series-library.webp',
    alt: 'Flixtro IPTV series section showing a wall of posters with year and score',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Put the player on every device in the house. Your plan sets how many play together, so a match, a drama and a cartoon can run at the same moment.',
    points: ['1, 2 or 3 screens at the same time', 'Smart TVs, sticks, MAG, phones and computers', 'A setup guide for every device'],
    image: '/images/sections/fx-living-room-iptv.webp',
    alt: 'A viewer on a sofa watching an IPTV home screen on a television',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What a Flixtro IPTV subscription includes"
        lead="Flixtro brings live channels, an on-demand library, a TV guide and three login options into one subscription. This page explains what each part means in everyday use, so you know what you are buying before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight things every Flixtro plan includes" id="all-features-title">
            Each one comes with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            We send the login type that suits your device. The [login types answer](/support/getting-started/#login-types) describes each option.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>Server address, username and password. It brings in the channel groups, the TV guide and the on-demand library in one go, so most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost any player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the MAC address of the box. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV"
        text="Ask for a [free trial](/free-trial/), or go directly to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
