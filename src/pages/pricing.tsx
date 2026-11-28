import { Layout } from '../ui/Layout';
import { Compare } from '../ui/blocks';
import { PriceList } from '../ui/pricelist';
import { Band, BandHead, FAQ } from '../ui/system';
import { CorpHeader } from '../ui/corp';

/* Pricing as a price list (Rami, 2026-11-28): open plan columns led by storage, then the apps as a ledger.
   Before that: pricing shaped like microsoft.com's Microsoft 365 plan comparison and apple.com's Apple One
   (Rami, 2026-10-14: "Apple and Microsoft don't do these structures and free-for-all cards"): one
   switch at the top for what you're shopping for, MeridianOS or an app on its own, and each side
   one row of equal plan columns: the name, the price, one verb, what you get. The free versions
   are a line under their plan, never cards of their own. Every feature side by side follows the
   Meridian plans; the billing questions close the page. */

const QA = [
  { q: 'How does the free trial work?', a: 'Meridian Starter is free for 14 days. You start it, and later change or cancel it, in your Nomad account on the web. Nothing is ever paid inside the app.' },
  { q: 'Can I cancel at any time?', a: 'Yes. Cancelling stops the next renewal, and your plan runs to the end of the period you paid for.' },
  { q: 'Can I change plans later?', a: 'Yes. Moving up starts today, with credit for what is left of your current plan. Moving down, or from yearly to monthly, starts when your current period ends, and nothing is charged until then.' },
  {
    q: 'I already pay for an app. What happens if I buy MeridianOS?',
    a: 'Nothing changes. They are separate subscriptions: MeridianOS covers the apps inside your desktop, and the app you bought keeps its own subscription, which works everywhere, your desktop included. Your plans list each one, and your data is the same in both.',
  },
  { q: 'Is yearly cheaper?', a: 'Yes. Yearly plans are two months free.' },
];

export default function PricingPage() {
  return (
    <Layout page="pricing">
      <div data-light="neutral" className="corp">
        <CorpHeader
          eyebrow="Pricing"
          title="One account. Pick what you need."
          lede="MeridianOS is the whole desktop, with every Nomad app inside. Or take an app on its own, on your own computer."
        />

        <Band id="plans" label="plans-title">
          <h2 id="plans-title" className="vh">Plans</h2>
          <PriceList />
        </Band>

        <Band id="compare" label="compare-title" tone="mist">
          <BandHead id="compare-title" title="Every MeridianOS feature, side by side." />
          <Compare />
        </Band>

        <FAQ title="Questions? Answers." items={QA} />
      </div>
    </Layout>
  );
}
