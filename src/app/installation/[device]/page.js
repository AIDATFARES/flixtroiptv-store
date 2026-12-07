import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Flixtro IPTV on Firestick and Fire TV: add a player from the Amazon Appstore, enter your Xtream or M3U login and open 50,000+ channels in up to 4K. 24/7 help.',
  'android-tv': 'Flixtro IPTV on Android TV and Google TV: install a Google Play player, sign in once and get live channels plus 200,000+ movies and series on the big screen.',
  'samsung-tv': 'Flixtro IPTV on a Samsung Smart TV with no extra box: pick a Tizen player in Samsung Apps, link your playlist and watch in 4K with the TV guide.',
  'lg-tv': 'Flixtro IPTV on an LG Smart TV: add a webOS player from the LG Content Store, connect your playlist and stream sport, news and movies. Common fixes included.',
  'apple-tv': 'Flixtro IPTV on Apple TV: get a tvOS player from the App Store, sign in with the Siri Remote and watch live channels and 4K movies. Short, clear steps.',
  mag: 'Flixtro IPTV on a MAG box: send the MAC address, enter the portal URL, restart and the channel list loads with the TV guide. Error fixes and 24/7 WhatsApp help.',
  iphone: 'Flixtro IPTV on iPhone and iPad: install an App Store player, sign in and take live TV and series along, then AirPlay to the TV at home. Quick setup.',
  android: 'Flixtro IPTV on Android phones and tablets: add a Google Play player, log in and watch live channels and movies on the go, or cast to the TV in one tap.',
  windows: 'Flixtro IPTV on a Windows PC: stream live channels and 4K movies with a Microsoft Store player or VLC and your M3U link. Step-by-step setup and fixes.',
  mac: 'Flixtro IPTV on a Mac: turn a MacBook or iMac into a TV with a native player or VLC, 50,000+ live channels and 200,000+ titles. Easy setup steps.',
};

const guideTitle = (name) => {
  const long = `Flixtro IPTV | How to Install IPTV on ${name}`;
  return long.length <= 65 ? long : `Flixtro IPTV | IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Flixtro IPTV setup guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Walk me through it
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up Flixtro on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Fixes for {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} questions</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck on a step?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or look in the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Similar devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">More help</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U or MAG?</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Choose a [Flixtro plan](/pricing/) or [ask for a free trial](/free-trial/). Your login comes on WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message the team"
      />
    </>
  );
}
