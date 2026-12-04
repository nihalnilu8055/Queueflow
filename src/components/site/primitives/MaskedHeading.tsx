import { useEffect, useRef, type ElementType } from "react";
import { useInView } from "./use-in-view";

interface Props {
  /** Each string is one line, revealed with a small stagger. */
  lines: string[];
  as?: ElementType;
  className?: string;
  /** Optional per-line class, e.g. to gradient/outline a specific line. */
  lineClassName?: (i: number) => string | undefined;
  /** Skip scroll wait — for hero / above-the-fold headings. */
  eager?: boolean;
}

/**
 * Masked text reveal: each line slides up from behind a clip. SSR-safe — the
 * text renders visible, and only after mount (`is-ready`) does the hidden state
 * apply, so the heading is never blank if JS fails or motion is reduced.
 */
export function MaskedHeading({ lines, as, className = "", lineClassName, eager = false }: Props) {
  const Tag = (as ?? "h2") as ElementType;
  const { ref, inView } = useInView<HTMLElement>({
    rootMargin: "0px 0px -18% 0px",
    eager,
  });
  const ready = useRef(false);

  // Mark ready on mount so the no-JS / pre-hydration state stays visible.
  const rootRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ready.current = true;
    rootRef.current?.classList.add("is-ready");
  }, []);

  const setRefs = (el: HTMLElement | null) => {
    rootRef.current = el;
    (ref as React.MutableRefObject<HTMLElement | null>).current = el;
  };

  return (
    <Tag
      ref={setRefs}
      className={`site-mask ${inView ? "in" : ""} ${className}`}
      aria-label={lines.join(" ")}
    >
      {lines.map((line, i) => (
        <span key={i} className="site-mask-line" aria-hidden="true">
          <span className={lineClassName?.(i)} style={{ ["--line" as string]: i }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
