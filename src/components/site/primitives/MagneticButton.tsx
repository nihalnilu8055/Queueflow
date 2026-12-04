import { useEffect, useRef, type ReactNode } from "react";

type Variant = "primary" | "ghost";

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  strength?: number;
  external?: boolean;
  ariaLabel?: string;
}

/**
 * Button / link with a subtle magnetic pull toward the cursor. The pull is
 * applied to an inner wrapper so layout never shifts. Disabled on touch /
 * coarse pointers and under reduced-motion.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  strength = 0.28,
  external = false,
  ariaLabel,
}: Props) {
  const wrap = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = wrap.current;
    const target = inner.current;
    if (!host || !target) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;

    const move = (e: MouseEvent) => {
      const r = host.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      target.style.transform = `translate(${x}px, ${y}px)`;
    };
    const reset = () => {
      target.style.transform = "translate(0,0)";
    };
    host.addEventListener("mousemove", move);
    host.addEventListener("mouseleave", reset);
    return () => {
      host.removeEventListener("mousemove", move);
      host.removeEventListener("mouseleave", reset);
    };
  }, [strength]);

  const cls = `site-btn site-btn-${variant} ${className}`;
  const body = <span ref={inner}>{children}</span>;

  return (
    <span ref={wrap} className="site-magnetic">
      {href ? (
        <a
          className={cls}
          href={href}
          aria-label={ariaLabel}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {body}
        </a>
      ) : (
        <button type="button" className={cls} onClick={onClick} aria-label={ariaLabel}>
          {body}
        </button>
      )}
    </span>
  );
}
