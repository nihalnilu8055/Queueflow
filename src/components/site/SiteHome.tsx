import "./site.css";
import { SiteNav } from "./SiteNav";
import { HeroCinematic } from "./HeroCinematic";
import { ScrollProgress } from "./ScrollProgress";
import { HowItWorks } from "./HowItWorks";
import { TraditionalVsFlow } from "./TraditionalVsFlow";
import { Roles } from "./Roles";
import { ProductShowcase } from "./ProductShowcase";
import { Industries } from "./Industries";
import { Pricing } from "./Pricing";
import { Platform } from "./Platform";
import { Faq } from "./Faq";
import { SiteFooter } from "./SiteFooter";
import { useSmoothScroll } from "./useSmoothScroll";

/**
 * Production QueueFlow homepage rendered at "/".
 *
 *  M3 — navigation + cinematic hero
 *  M4 — scroll & animation architecture (Lenis, progress bar, horizontal rail)
 *  M5 — main product storytelling: how it works, traditional vs QueueFlow, roles
 *  M7 — industries, platform, INR pricing, FAQ, footer
 *
 * All copy is product-accurate (see content.ts). The older dark Motion Culture
 * preview remains at /design-lab/home-preview and is not the live homepage.
 */
export function SiteHome() {
  useSmoothScroll();

  return (
    <div className="site">
      <a href="#main" className="site-skip">
        Skip to content
      </a>
      <ScrollProgress />
      <SiteNav />
      <main id="main">
        <HeroCinematic />
        <HowItWorks />
        <TraditionalVsFlow />
        <Roles />
        <ProductShowcase />
        <Industries />
        <Platform />
        <Pricing />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  );
}
