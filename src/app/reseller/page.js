import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Flixtro IPTV | IPTV Reseller Panel: Credit Packages from $399';
const description =
  'Flixtro IPTV reseller panel: credit packages from $399, your own client panel and your own prices. Resell 50,000+ channels in 4K with 24/7 WhatsApp support.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, choose the length and screens, then hand over the login.' },
  { icon: 'clock', title: 'Renew ahead of time', text: 'Extend active lines before they expire so clients never lose a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever fits the client’s device.' },
  { icon: 'coins', title: 'A visible balance', text: 'Check the credits left and the cost of a new line before you create it.' },
  { icon: 'gift', title: 'Trial lines', text: 'Let prospects test before they pay, the way Flixtro does for its own viewers.' },
  { icon: 'chat', title: 'Team backup', text: 'Message the Flixtro team on WhatsApp 24/7 about anything the panel cannot do.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Request a demo', text: 'Watch the panel in action and ask your questions before spending anything.' },
  { title: 'Pick a package', text: 'Choose a credit package above and send the request on WhatsApp.' },
  { title: 'Receive panel access', text: 'We confirm payment and send your reseller login.' },
  { title: 'Open your first line', text: 'Create a client line, share the login and point the client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Flixtro IPTV reseller program"
        lead="A Flixtro reseller gets a personal panel and a credit balance. You create client lines, renew them and choose your own prices. Your clients get the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct viewers, under your own name."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packages <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits turn into client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you create or renew a line, so you know your cost before each sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditTable.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label} line</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => (
                    <li key={n}><Icon name="check" /> <span>{n} screen{n > 1 ? 's' : ''}: <strong>{r.months * n} credits</strong></span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packages" title="Pick your starting balance" id="packs-title">
            Larger packages make each credit cheaper. Every package is confirmed and paid in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <ul className="pack-cards" aria-label="All credit packages">
            {packs.map((p) => (
              <li key={p.credits} className="card pack-card">
                <h3>{p.credits} credits</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} per credit</p>
                <a className="btn btn--secondary btn--block" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Buy on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Estimate your margin" id="calc-title">
            Type how many single-screen clients you expect and the monthly price you plan to charge. The figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do in the panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients may use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">help centre</Link> at no cost. Buying only for your own home? The <Link href="/pricing/">standard plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling Flixtro IPTV"
        text="Request a demo or order your first credit package on WhatsApp. We answer day and night."
        primary={{ href: '#packs', label: 'Choose a credit package' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the reseller team"
      />
    </>
  );
}
