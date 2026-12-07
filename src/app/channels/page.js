import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Flixtro IPTV | 50,000+ Live Channels in 4K and Full HD';
const description =
  'Flixtro IPTV channel list: 50,000+ live channels and 200,000+ movies and series in 4K and Full HD, covering sport, news, kids and world TV, with a full TV guide.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="Flixtro IPTV channels: 50,000+ live, 200,000+ on demand"
        lead="Flixtro sorts its line-up by genre and by country, which keeps live sport, news, children’s TV and world packages close at hand. All of it is part of every [plan](/pricing/), in 4K or Full HD, with the TV guide included."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface and 4K feeds" title="The line-up as the player really shows it" id="gallery-title">
            Every capture was taken in a player app signed in to the service: live games beside the channel list, news channels, films and the on-demand library. Filter by type, then open any tile at full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery filters />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own screen?</p>
              <p>Choose a <Link href="/pricing/">plan</Link>, or check your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is arranged" title="Five areas, one login" id="groups-title">
            Channel names and packages shift over time, so instead of a list that goes out of date, this page shows how the line-up is organised. Hunting for one particular channel? [Ask us](/contact/) or check it in a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/sections/fx-living-room-iptv.webp" alt="A viewer on a sofa watching an IPTV home screen on a wall-mounted television" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture and guide" title="What to expect on screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles stream in 4K and the others in Full HD. Your connection and device set the limit, as the <Link href="/blog/stop-iptv-buffering/">buffering guide</Link> shows.</span></li>
              <li><Icon name="check" /> <span><strong>A working TV guide.</strong> Now and next for each channel in players that support EPG. If it stays empty, try the <Link href="/support/troubleshooting/#empty-guide">guide fix</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Capacity is sized for busy evenings and big events. If a single channel acts up, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to check.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Is your favourite channel in the line-up?"
        text="Ask before you buy, or see it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See Flixtro IPTV plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
