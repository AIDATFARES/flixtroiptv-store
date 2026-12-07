import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Flixtro IPTV | Order Your IPTV Subscription: Plan, Screens, Device';
const description =
  'Flixtro IPTV order form: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. Every plan has 4K, the TV guide and 24/7 support.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your Flixtro IPTV subscription"
        lead="Select a plan, the screens and your device, and this form writes the WhatsApp message for you. Someone from the team then confirms the total, payment and activation in the chat. Want to compare first? Open the [prices](/pricing/) or read the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
