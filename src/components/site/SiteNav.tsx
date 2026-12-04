import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { MagneticButton } from "./primitives";

const LINKS = [
  ["How it works", "#how"],
  ["Features", "#features"],
  ["Pricing", "#pricing"],
  ["Industries", "#industries"],
  ["FAQ", "#faq"],
] as const;

const SIGNIN = "https://q-flow.app/auth";
const DEMO = "https://wa.me/918089007774";

function Wordmark() {
  return (
    <a href="#top" className="site-logo" aria-label="QueueFlow home">
      <span className="site-logo-mark">Q</span>
      <span>
        QueueFlow
        <small>BY TECHLOGICA</small>
      </span>
    </a>
  );
}

function sheetFocusables(sheet: HTMLElement) {
  return Array.from(
    sheet.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);
}

/**
 * Scroll-aware top navigation: transparent over the hero, frosted/solid once
 * scrolled. Desktop links + Sign in + magnetic demo CTA; mobile collapses to a
 * full-screen sheet. Active-section underline tracks the visible section.
 */
export function SiteNav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = LINKS.map(([, href]) => href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    /* Prefer the first menu content link (skip wordmark / close in the top bar). */
    const firstLink =
      sheet?.querySelector<HTMLElement>(":scope > a") ??
      (sheet ? sheetFocusables(sheet)[0] : undefined);
    firstLink?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !sheet) return;
      const list = sheetFocusables(sheet);
      if (!list.length) return;
      const first = list[0]!;
      const last = list[list.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      menuBtnRef.current?.focus();
    };
  }, [open]);

  return (
    <nav className={`site-nav ${solid ? "is-solid" : ""}`} aria-label="Primary">
      <div className="site-nav-inner">
        <Wordmark />

        <div className="site-nav-links">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`site-nav-link ${active === href.slice(1) ? "is-active" : ""}`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="site-nav-actions">
          <a className="site-nav-signin" href={SIGNIN} target="_blank" rel="noreferrer">
            Sign in
          </a>
          <span className="site-nav-cta">
            <MagneticButton variant="primary" href={DEMO} external>
              Request a Demo <ArrowRight size={16} />
            </MagneticButton>
          </span>
        </div>

        <button
          ref={menuBtnRef}
          type="button"
          className="site-nav-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="site-nav-sheet"
          onClick={() => setOpen(true)}
        >
          <Menu size={20} />
        </button>
      </div>

      {open && (
        <div
          ref={sheetRef}
          id="site-nav-sheet"
          className="site-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="site-sheet-top">
            <Wordmark />
            <button
              type="button"
              className="site-nav-toggle"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
              <ArrowRight size={18} />
            </a>
          ))}
          <a href={SIGNIN} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            Sign in
            <ArrowRight size={18} />
          </a>
          <a href={DEMO} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            Request a Demo
            <ArrowRight size={18} />
          </a>
        </div>
      )}
    </nav>
  );
}
