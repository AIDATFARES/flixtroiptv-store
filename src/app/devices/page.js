import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Flixtro IPTV | IPTV on Firestick, Smart TV, MAG, Phone and PC';
const description =
  'Flixtro IPTV runs on Firestick, Samsung and LG Smart TVs, Android TV, Apple TV, MAG boxes, iPhone, Android, Windows and Mac, with Xtream, M3U or MAG login in 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Devices that run Flixtro IPTV"
        lead="Flixtro plays inside player apps, so almost any recent TV, streaming stick, set-top box, phone, tablet or computer can run it. Find yours below, see which store its player comes from and open its [setup guide](/installation/). One plan covers every device you own; the screen count sets how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is not listed? Anything that can run a player reading Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before you order, or read the{' '}
            <Link href="/support/getting-started/#login-types">answer on IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device to pick?"
        text="Tell the [team](/contact/) what is plugged into your TV and we suggest the simplest route. The [login types answer](/support/getting-started/#login-types) compares the options as well."
        primary={{ href: '/installation/', label: 'Browse the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
