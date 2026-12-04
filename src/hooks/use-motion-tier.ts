import { useEffect, useState } from "react";

/**
 * Performance / accessibility tier for the 3D + heavy-animation layer.
 *  - "off"  : prefers-reduced-motion — render static fallbacks, never mount a canvas.
 *  - "lite" : touch / small / low-core devices — mount 3D but simplified (lower DPR, fewer effects).
 *  - "full" : capable desktops — the complete experience.
 */
export type MotionTier = "off" | "lite" | "full";

export interface MotionState {
  /** True only after client mount (SSR renders the static fallback first). */
  mounted: boolean;
  tier: MotionTier;
  /** A precise hover pointer is available (desktop mouse) — gates cursor-follow effects. */
  pointerFine: boolean;
}

export function useMotionTier(): MotionState {
  const [state, setState] = useState<MotionState>({
    mounted: false,
    tier: "off",
    pointerFine: false,
  });

  useEffect(() => {
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallMq = window.matchMedia("(max-width: 1023px)");
    const pointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");

    const compute = () => {
      const cores = navigator.hardwareConcurrency ?? 4;
      let tier: MotionTier = "full";
      if (reduceMq.matches) tier = "off";
      else if (smallMq.matches || cores <= 4) tier = "lite";
      setState({ mounted: true, tier, pointerFine: pointerMq.matches });
    };

    compute();
    const mqs = [reduceMq, smallMq, pointerMq];
    mqs.forEach((m) => m.addEventListener("change", compute));
    return () => mqs.forEach((m) => m.removeEventListener("change", compute));
  }, []);

  return state;
}
