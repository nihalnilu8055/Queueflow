import { lazy, Suspense } from "react";
import { ArrowRight, Bell, Check, QrCode, Ticket } from "lucide-react";
import { useMotionTier } from "@/hooks/use-motion-tier";
import { MagneticButton, MaskedHeading, SectionTransition } from "./primitives";

/* Reuse the existing production hero scene (phone + ticket + glow). */
const HeroCanvas = lazy(() => import("@/components/three/HeroCanvas"));

const DEMO = "https://wa.me/918089007774";

/* Static phone shown during SSR, as the Suspense fallback, and under
   reduced-motion (tier "off") — keeps real token content with zero WebGL. */
function PhoneFallback() {
  return (
    <div className="site-hero-phone" aria-hidden="true">
      <span className="pk">YOUR TOKEN</span>
      <span className="pt">A-042</span>
      <span className="ps">3 ahead · ~9 min · Counter 2</span>
    </div>
  );
}

export function HeroCinematic() {
  const { mounted, tier, pointerFine } = useMotionTier();
  const use3D = mounted && tier !== "off";

  return (
    <section id="top" className="site-hero">
      <div className="site-hero-aura" aria-hidden="true" />
      <div className="site-hero-grid">
        {/* copy */}
        <div className="site-hero-copy">
          <SectionTransition variant="fade" eager>
            <p className="site-eyebrow">The virtual queue, reimagined</p>
          </SectionTransition>
          <MaskedHeading
            as="h1"
            className="site-display"
            lines={["Let customers", "wait anywhere."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
            eager
          />
          <SectionTransition variant="rise" delay={0.1} eager>
            <p className="site-lead">
              QueueFlow is the virtual queue for clinics, shops and offices. Customers scan a QR,
              join from their phone and wait wherever they like — no app, no hardware.
            </p>
          </SectionTransition>
          <SectionTransition variant="rise" delay={0.18} eager>
            <div className="site-hero-actions">
              <MagneticButton variant="primary" href={DEMO} external>
                Request a Demo <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton variant="ghost" href="#how">
                See how it works
              </MagneticButton>
            </div>
          </SectionTransition>
          <SectionTransition variant="fade" delay={0.26} eager>
            <div className="site-hero-trust">
              <span>
                <Check size={15} /> <b>15-day</b> free trial
              </span>
              <span>
                <Check size={15} /> No credit card
              </span>
              <span>
                <Check size={15} /> Cancel anytime
              </span>
            </div>
          </SectionTransition>
        </div>

        {/* 3D stage + floating product cards */}
        <div className="site-hero-stage">
          <div className="site-hero-canvas" aria-hidden="true">
            {use3D ? (
              <Suspense fallback={<PhoneFallback />}>
                <HeroCanvas tier={tier} pointerFine={pointerFine} />
              </Suspense>
            ) : (
              <PhoneFallback />
            )}
          </div>

          {/* Decorative product cues — copy already covered in hero text/CTAs. */}
          <div className="site-hero-float f-qr" aria-hidden="true">
            <span className="site-hero-float-ic">
              <QrCode size={18} />
            </span>
            <div>
              <b>Scan to join</b>
              <p>No app needed</p>
            </div>
          </div>
          <div className="site-hero-float f-next" aria-hidden="true">
            <span className="site-hero-float-ic">
              <Bell size={18} />
            </span>
            <div>
              <b>It's your turn</b>
              <p>A-042 · Counter 2</p>
            </div>
          </div>
          <div className="site-hero-float f-ticket" aria-hidden="true">
            <span className="site-hero-float-ic">
              <Ticket size={18} />
            </span>
            <div>
              <b>Digital ticket</b>
              <p>B-117 · Branch 2</p>
            </div>
          </div>
        </div>
      </div>

      <span className="site-hero-cue" aria-hidden="true">
        <i /> Scroll
      </span>
    </section>
  );
}
