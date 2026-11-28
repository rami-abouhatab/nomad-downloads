/**
 * Pricing, set like a printed price list (Rami, 2026-11-28: "the same premium feel without their
 * components and style"). No window chrome, no cards. The three MeridianOS plans stand as open
 * columns divided by hairlines, each led by the one number that tells them apart: storage. Pro is
 * marked by a single ink rule above it, not a badge. The apps follow as a ledger: mark, name, what
 * it adds, price, verb. Nothing on this page moves except the price figures following the switch.
 */
import { dead } from '../downloads';
import { AX_PLANS, APP_PLANS, PRICES, PRICE_FOOT, type Plan } from '../data';
import { buyFor, useHeld } from './held';
import { LinkButton, ProductMark, Sym, type ProductKey } from './kit';
import { PeriodSwitch, usePeriod } from './period';

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((s, i) => (s.startsWith('**') ? <b key={i}>{s.slice(2, -2)}</b> : <span key={i}>{s}</span>))}
    </>
  );
}

/** "**512 GB** of storage" → "512 GB"; the plan's headline figure. */
const figure = (plan: Plan, word: RegExp) => {
  const l = plan.lines.find((x) => word.test(x));
  return l ? /\*\*([^*]+)\*\*/.exec(l)?.[1] : undefined;
};

function Price({ plan }: { plan: Plan }) {
  const period = usePeriod();
  const p = PRICES[plan.id];
  return (
    <div className="pl-price">
      <p className="pl-amount">
        {period === 'yearly' ? p.yearly : p.monthly}
        <span>{period === 'yearly' ? '/year' : '/month'}</span>
      </p>
      <p className="pl-sub">{period === 'yearly' ? `${p.perMonthYearly} a month, billed yearly` : `or ${p.yearly} a year, two months free`}</p>
    </div>
  );
}

function PlanColumn({ plan }: { plan: Plan }) {
  const period = usePeriod();
  const buy = buyFor(plan.id, plan.name, period, useHeld(), plan.cta);
  const storage = figure(plan, /storage/);
  const desks = figure(plan, /desktop/);
  const rest = plan.lines.filter((l) => !/storage|\*\*\d+ desktops?\*\*/.test(l));
  return (
    <article className={plan.lit ? 'pl-col lit' : 'pl-col'} aria-labelledby={`pl-${plan.id.replace(':', '-')}`}>
      <p className="pl-note">{buy.yours ? 'Your plan' : plan.note}</p>
      <h3 className="pl-name" id={`pl-${plan.id.replace(':', '-')}`}>
        {plan.name.replace('Meridian ', '')}
      </h3>
      <p className="pl-pitch">{plan.pitch}</p>
      <p className="pl-figure">
        {storage}
        <span>{desks}</span>
      </p>
      <Price plan={plan} />
      <LinkButton href={buy.href} variant={plan.lit && !buy.yours ? 'primary' : 'secondary'} size="md" className="pl-cta">
        {buy.label}
      </LinkButton>
      <p className="pl-lead">{plan.lead}</p>
      <ul className="pl-lines">
        {rest.map((l) => (
          <li key={l}>
            <Rich text={l} />
          </li>
        ))}
      </ul>
    </article>
  );
}

export function AppRow({ plan }: { plan: Plan }) {
  const period = usePeriod();
  const buy = buyFor(plan.id, plan.name, period, useHeld(), 'Buy');
  const p = PRICES[plan.id];
  return (
    <li className="pl-app" id={plan.mark}>
      <ProductMark product={plan.mark as ProductKey} size={48} />
      <div className="pl-app-text">
        <h3 className="pl-app-name">{plan.name}</h3>
        <p className="pl-app-what">{plan.pitch}</p>
        {plan.free ? (
          <p className="pl-app-free">
            Free: {plan.free.what}.{' '}
            {dead(plan.free.href) ? null : <a href={plan.free.href}>{plan.free.verb}</a>}
          </p>
        ) : null}
      </div>
      <p className="pl-app-price">
        {period === 'yearly' ? p.yearly : p.monthly}
        <span>{period === 'yearly' ? '/year' : '/month'}</span>
      </p>
      <a className="pl-app-buy" href={buy.href}>
        {buy.yours ? 'Manage' : buy.label}
        <Sym name="caretRight" size={14} />
      </a>
    </li>
  );
}

export function PriceList() {
  return (
    <div className="pl">
      <div className="pl-switch">
        <PeriodSwitch />
      </div>

      <div className="pl-cols" id="meridian">
        {AX_PLANS.map((p) => (
          <PlanColumn key={p.id} plan={p} />
        ))}
      </div>

      <section className="pl-apps" id="apps" aria-labelledby="pl-apps-title">
        <header className="pl-apps-head">
          <h2 id="pl-apps-title" className="pl-apps-title">
            Or just the app you need.
          </h2>
          <p className="pl-apps-lede">Each works on your own computer, on the web, and on your MeridianOS desktop.</p>
        </header>
        <ul className="pl-ledger">
          {APP_PLANS.map((p) => (
            <AppRow key={p.id} plan={p} />
          ))}
          <li className="pl-app" id="polaris">
            <ProductMark product="polaris" size={48} />
            <div className="pl-app-text">
              <h3 className="pl-app-name">Polaris Browser</h3>
              <p className="pl-app-what">A fast, quiet browser that blocks ads and trackers.</p>
            </div>
            <p className="pl-app-price">Free</p>
            {/* Rami, 2026-11-28: the button stays while downloads are off; its address comes later. */}
            <a className="pl-app-buy" href="#polaris">
              Download
              <Sym name="caretRight" size={14} />
            </a>
          </li>
        </ul>
      </section>
      <p className="pl-foot">{PRICE_FOOT}</p>
    </div>
  );
}

/** One app's row from the pricing ledger, alone on its own page (Nomad Office). The page's section head carries the switch. */
export function AppLedger({ id }: { id: Plan['mark'] }) {
  const plan = APP_PLANS.find((p) => p.mark === id)!;
  return (
    <div className="pl">
      <ul className="pl-ledger">
        <AppRow plan={plan} />
      </ul>
    </div>
  );
}

/** The three MeridianOS plans as on pricing, for the MeridianOS page. */
export function MeridianPlans() {
  return (
    <div className="pl">
      <div className="pl-cols" id="meridian">
        {AX_PLANS.map((p) => (
          <PlanColumn key={p.id} plan={p} />
        ))}
      </div>
    </div>
  );
}
