import { MagneticButton } from "./primitives";
import { SITE_LINKS } from "./content";

const NAV = [
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Industries", href: "#industries" },
  { label: "FAQ", href: "#faq" },
];

/**
 * Footer — a final dark CTA band plus honest navigation. Only real links
 * (product, sign in, WhatsApp demo); no invented social or legal pages.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="sf-cta">
          <h2 className="site-h2">
            Ready to let customers <span className="site-grad-text">wait anywhere?</span>
          </h2>
          <p className="site-lead">Start a 15-day trial — no credit card, cancel anytime.</p>
          <div className="sf-actions">
            <MagneticButton
              href={SITE_LINKS.demo}
              external
              variant="primary"
              ariaLabel="Request a demo"
            >
              Request a Demo
            </MagneticButton>
            <MagneticButton href={SITE_LINKS.signin} external variant="ghost" ariaLabel="Sign in">
              Sign in
            </MagneticButton>
          </div>
        </div>

        <div className="sf-bar">
          <div className="sf-brand">
            <span className="site-logo">QueueFlow</span>
            <span className="sf-by">by Techlogica</span>
          </div>
          <nav className="sf-nav" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <p className="sf-copy">© {new Date().getFullYear()} QueueFlow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
