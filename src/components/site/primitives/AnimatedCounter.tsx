import { useEffect, useRef, useState } from "react";
import { useInView } from "./use-in-view";

interface Props {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

function format(n: number, decimals: number) {
  return n.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Counts up to `value` when scrolled into view. SSR renders the final number
 * (no layout shift, no hydration mismatch); the count-up only runs on the
 * client when motion is allowed.
 */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1600,
  className = "",
}: Props) {
  const { ref, inView } = useInView<HTMLSpanElement>({ rootMargin: "0px 0px -20% 0px" });
  const [display, setDisplay] = useState(value); // SSR + fallback = final value
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    started.current = true;
    setDisplay(0);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={`site-counter ${className}`}>
      {prefix}
      {format(display, decimals)}
      {suffix}
    </span>
  );
}
