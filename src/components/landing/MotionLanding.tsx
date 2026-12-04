import { HomePreviewMotion } from "../design-lab/HomePreviewMotion";

/**
 * Production landing module for "/": the dark, 3D, animated Motion Culture
 * homepage. The route file stays thin and only renders this module (per the
 * project's landing convention). The full implementation lives in
 * HomePreviewMotion; `preview={false}` swaps the design-lab chrome for the
 * production header and drops the preview banner.
 *
 * The previous landing (Opening / Journey / Features / … in Landing.tsx) is kept
 * in the codebase and still reachable, so no existing section was removed.
 */
export function MotionLanding() {
  return <HomePreviewMotion preview={false} />;
}
