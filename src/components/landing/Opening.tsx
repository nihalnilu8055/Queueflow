import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Menu, Play, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import poster from "@/assets/queueflow-product-opening.webp";
import mobilePoster from "@/assets/queueflow-phone-mobile.webp";

const contact = "https://wa.me/918089007774";
const links = [
  ["Product", "#product"],
  ["How it works", "#how"],
  ["Features", "#features"],
  ["Industries", "#industries"],
  ["FAQ", "#faq"],
] as const;

export function Opening() {
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".opening-line > span", {
          yPercent: 110,
          duration: 1.15,
          stagger: 0.12,
          ease: "power4.out",
        });
        gsap.from(".opening-copy", { y: 16, opacity: 0, delay: 0.4, duration: 0.7, stagger: 0.1 });
        gsap.from(".opening-visual", {
          rotation: -3,
          scale: 1.06,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out",
        });
      }, root);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab") {
        const focusables = root.current?.querySelectorAll<HTMLElement>(
          '#opening-menu a, button[aria-controls="opening-menu"]',
        );
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="top" ref={root} className="opening">
      <header className={`opening-nav ${scrolled ? "opening-nav-solid" : ""}`}>
        <div className="opening-nav-inner">
          <a href="#top" className="opening-wordmark" aria-label="QueueFlow home">
            QueueFlow<span className="opening-maker">BY TECHLOGICA</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="opening-nav-link">
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <a href="https://q-flow.app/auth" className="opening-nav-link">
              Sign in
            </a>
            <Button asChild className="opening-nav-cta">
              <a href={contact} target="_blank" rel="noopener noreferrer">
                Request a Demo <ArrowRight />
              </a>
            </Button>
          </div>
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Menu"}
            aria-expanded={open}
            aria-controls="opening-menu"
            onClick={() => setOpen(!open)}
            className="opening-menu-toggle lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="opening-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="opening-menu"
            >
              {links.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setOpen(false)}>
                  {label}
                  <ArrowRight size={18} />
                </a>
              ))}
              <a href="https://q-flow.app/auth">
                Sign in <ArrowRight size={18} />
              </a>
              <a href={contact} target="_blank" rel="noopener noreferrer">
                Request a Demo <ArrowRight size={18} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <picture>
        <source media="(max-width: 1023px)" srcSet={mobilePoster} />
        <img
          className="opening-visual"
          src={poster}
          width={1672}
          height={940}
          fetchPriority="high"
          alt="Illustrative QueueFlow smartphone showing a digital queue token and a turn notification"
        />
      </picture>
      <div className="opening-content">
        <p className="opening-copy opening-kicker">
          <span /> THE VIRTUAL QUEUE, REIMAGINED
        </p>
        <h1>
          <span className="opening-line">
            <span>Waiting,</span>
          </span>
          <span className="opening-line">
            <span className="opening-accent">Reimagined.</span>
          </span>
        </h1>
        <p className="opening-copy opening-description">
          Smarter queues. Seamless appointments.
          <br className="hidden sm:block" /> Better customer experiences.
        </p>
        <div className="opening-copy opening-actions">
          <Button asChild className="opening-primary">
            <a href="#product">
              Explore QueueFlow <ArrowDown />
            </a>
          </Button>
          <Button asChild variant="outline" className="opening-secondary">
            <a href={contact} target="_blank" rel="noopener noreferrer">
              Request a Demo <ArrowRight />
            </a>
          </Button>
        </div>
        <a className="opening-copy opening-live" href="https://q-flow.app/auth?demo=1">
          <Play size={13} /> Try the live demo <ArrowRight size={14} />
        </a>
      </div>
      <div className="opening-bottom">
        <p>NO APP. NO HARDWARE. JUST FLOW.</p>
        <a href="#product">
          Meet QueueFlow <ArrowDown size={15} />
        </a>
        <span>01 / THE CUSTOMER EXPERIENCE</span>
      </div>
    </section>
  );
}
