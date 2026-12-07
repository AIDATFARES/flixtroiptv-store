import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Flixtro IPTV | Best IPTV Subscription Plans from $35 in 4K';
const description =
  'Flixtro IPTV plans from $35: 3, 6 and 12 months, 1 to 3 screens, 50,000+ channels, 200,000+ movies and series, 4K and Full HD, TV guide, free trial and a 5-day refund window.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Flixtro IPTV subscription plans: pick 3, 6 or 12 months"
        lead="A Flixtro plan is one payment for a fixed number of months. Each card below lists everything it covers: the 50,000+ [live channels](/channels/), the movie and series library, 4K and Full HD, the TV guide, a free trial and round-the-clock support. Choose how many screens should play together, then the length."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plans" title="Three lengths, one switch for screens" id="all-title" center>
            Use the switch to see prices for one, two or three screens. Two screens cost 10% less than two separate single-screen plans, and the 12 months card has the lowest monthly cost.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="trial-title">
        <div className="container">
          <div className="trial-strip">
            <Icon name="gift" />
            <div>
              <h2 id="trial-title">Test Flixtro before you pay</h2>
              <p>Send us your device and a few channels you follow, and a trial login arrives on WhatsApp. You see the picture on your own TV and your own internet line first. See the <Link href="/refund-policy/">refund policy</Link> for what happens if a fault stays unsolved after you subscribe.</p>
            </div>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 22 }}>
            Selling to clients of your own? The <Link href="/reseller/">reseller program</Link> uses credit packages from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Questions about plans and payment" id="pfaq-title">
            Something else on your mind? The [full FAQ](/faq/) also covers devices, setup and the brand name.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Not sure which card fits?"
        text="Tell us who watches and on how many screens, and we point to the plan that makes sense. Or begin with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
