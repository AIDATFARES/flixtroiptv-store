import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Flixtro IPTV | About Us: Premium IPTV With Real People Behind It';
const description =
  'Flixtro IPTV is a premium IPTV service for the USA, Canada and Europe: 50,000+ channels, 200,000+ movies and series, a free trial, a 5-day refund window and 24/7 support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) are all published, so you can decide with the full picture.' },
  { icon: 'devices', title: 'No extra hardware', text: 'Flixtro runs on the [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) covers one device only, so you follow just the steps that apply.' },
  { icon: 'chat', title: 'Replies from people', text: 'Your message goes to a team member who looks at your real setup. Write through the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Flixtro"
        lead="Flixtro IPTV (also written Flixtro, FlixtroIPTV or Flixtro TV) is a [premium 4K IPTV service](/features/) for people who want live TV, sport and movies when it suits them, with no cable contract, no dish and no technical background needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/fx-movie-shelf.webp" alt="Flixtro IPTV player showing a movie section with posters, scores and release years" width={1920} height={953} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What Flixtro IPTV does</h2>
            <p>
              Flixtro sends live channels and an on-demand library to you over the internet, in up to 4K. You install a player on a <Link href="/devices/">device you already have</Link>, type the login we give you, and the whole line-up appears, sorted by genre and country.
            </p>
            <h2>Why it exists</h2>
            <p>
              Few homes share a single screen any more. A match is on in the lounge, a drama plays on a tablet and the news runs on a phone, often together. Flixtro is shaped around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Flixtro at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four principles we work by" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Built for the USA, Canada and Europe</h2>
            <p>
              Flixtro serves viewers across the USA, Canada and Europe, with national and local channels from those regions next to packages from the rest of the world. Need something specific? Read the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer Flixtro to their own customers through the <Link href="/reseller/">reseller program</Link>, using a personal panel and credit packages.
            </p>
            <h2>Content owners</h2>
            <p>
              Flixtro keeps a published <Link href="/dmca/">copyright policy</Link> and acts on valid notices from rights holders.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/fx-world-news.webp" alt="Flixtro IPTV player with a news channel group and a report playing in the preview" width={1920} height={950} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Want to speak with the team?" text="Write to us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
