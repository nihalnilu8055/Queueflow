import type { ElementType, ReactNode } from "react";
import { useInView } from "./use-in-view";

type Variant = "rise" | "fade" | "clip" | "stagger";

const CLASS: Record<Variant, string> = {
  rise: "site-reveal",
  fade: "site-reveal-fade",
  clip: "site-reveal-clip",
  stagger: "site-stagger",
};

interface Props {
  children: ReactNode;
  as?: ElementType;
  variant?: Variant;
  delay?: number;
  className?: string;
  once?: boolean;
  /** Skip scroll wait — for hero / above-the-fold content. */
  eager?: boolean;
}

/**
 * Wraps content in a scroll-triggered reveal (rise / fade / clip / stagger).
 * SSR-safe and reduced-motion-safe via useInView, which resolves immediately
 * when motion is reduced so nothing ever stays hidden.
 */
export function SectionTransition({
  children,
  as,
  variant = "rise",
  delay = 0,
  className = "",
  once = true,
  eager = false,
}: Props) {
  const Tag = (as ?? "div") as ElementType;
  const { ref, inView } = useInView<HTMLElement>({ once, eager });
  return (
    <Tag
      ref={ref}
      className={`${CLASS[variant]} ${inView ? "in" : ""} ${className}`}
      style={delay ? ({ ["--delay" as string]: `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
