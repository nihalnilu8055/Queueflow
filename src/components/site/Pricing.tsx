import { useTilt } from "@/hooks/use-tilt";
import { AnimatedCounter, MagneticButton, MaskedHeading, SectionTransition } from "./primitives";
import { PRICING, PRICING_NOTE, type PricingTier } from "./content";
import { ComparisonTable } from "./ComparisonTable";

/**
 * Pricing — three INR tiers (Basic ₹999 / Pro ₹2,499 / Premium ₹6,999 per
 * month), exact owner-supplied features, a comparison table and a reassurance
 * band. Light section, anchor "#pricing". Prices/features are not altered.
 */
export function Pricing() {
  return (
    <section id="pricing" className="site-section is-tint">
      <div className="site-container is-wide">
        <div className="site-section-head pr-head">
          <p className="site-eyebrow">Pricing</p>
          <MaskedHeading
            as="h2"
            className="site-h2"
            lines={["Simple pricing,", "in rupees."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
          <SectionTransition variant="rise" delay={0.08}>
            <p className="pr-note">{PRICING_NOTE}</p>
          </SectionTransition>
        </div>

        <div className="pr-grid">
          {PRICING.map((t) => (
            <PricingCard key={t.name} tier={t} />
          ))}
        </div>

        <ComparisonTable />

        <SectionTransition variant="rise" className="pr-reassure">
          <p className="pr-reassure-lead">
            Start with a 15-day free trial. No credit card required.
          </p>
          <p className="pr-reassure-sub">
            Choose the plan that fits your business. Upgrade as your queue grows.
          </p>
        </SectionTransition>
      </div>
    </section>
  );
}

function PricingCard({ tier }: { tier: PricingTier }) {
  const tilt = useTilt<HTMLDivElement>(5);
  return (
    <article className={`pr-card${tier.featured ? " is-featured" : ""}`} ref={tilt}>
      {tier.featured && <span className="pr-badge">Most Popular</span>}
      <h3 className="pr-name">{tier.name}</h3>
      <p className="pr-tagline">{tier.tagline}</p>
      <p className="pr-price">
        <AnimatedCounter className="pr-amount" value={tier.price} prefix="₹" />
        <span className="pr-per">/ month</span>
      </p>
      <SectionTransition as="ul" variant="stagger" className="pr-features">
        {tier.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </SectionTransition>
      <MagneticButton
        href={tier.cta.href}
        external
        variant={tier.featured ? "primary" : "ghost"}
        className="pr-cta"
        ariaLabel={`${tier.cta.label} — ${tier.name} plan`}
      >
        {tier.cta.label}
      </MagneticButton>
    </article>
  );
}
