import { HomePreviewMotion } from "../design-lab/HomePreviewMotion";

/**
 * ARCHIVED — not imported by any route.
 *
 * Previously wrapped the dark Motion Culture homepage for "/". Production "/"
 * now renders `src/components/site/SiteHome`. The same preview remains at
 * `/design-lab/home-preview` via `HomePreviewMotion` directly.
 *
 * Kept so the Motion Culture composition can be restored without rewriting.
 */
export function MotionLanding() {
  return <HomePreviewMotion preview={false} />;
}
