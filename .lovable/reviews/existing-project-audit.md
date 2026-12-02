# QueueFlow — Audit and staged visual transformation

## Approval boundary
**Stage 1 is complete; the redesign is not implemented.** Only planning documents were added. Website code, dependencies, Git connection, deployment settings and published site remain unchanged. Work continues in this same project after your approval; no new pages or backend services are proposed.

## 1. Existing-project audit

### Project, pages and source
- One content route, `/`, delegates to `src/components/landing/Landing.tsx` (582 lines). All 14 existing homepage elements are present: navigation, hero, product overview, comparison, how it works, features, dashboard, branches, appointments/payments, notifications/display, industries, FAQ, demo CTA and footer.
- Inspected the complete homepage, shared-control inventory, design system, animation hooks, routes, framework/error-handling files, configuration, tests and asset inventory.
- Stack: React 19, TypeScript, TanStack Start/Router, Vite, Tailwind v4, Radix/shadcn, Lucide and Vitest. **GSAP, Three.js, React Three Fiber and Framer Motion are not installed.** Preserve working framework versions and bootstrap.
- Published homepage visually matches the checkout. GitHub reports the supplied public `nihalnilu8055/Queueflow` repository is **empty**: size 0; tree request returns “Git Repository is empty.” No remote source can be compared. This does not establish the editor’s Git-sync status, which cannot be verified here. Continue from this checkout without reconnecting or replacing anything.

### Design, assets and animation
- Sora headings, Inter body, JetBrains Mono labels; semantic blue/cyan/navy tokens.
- Repeated centered headings, gradient text, pill controls, heavily rounded containers, glow shadows, blurred blobs and glass surfaces explain the template-like appearance.
- Hero phone, QR, ticket and notifications are HTML/CSS perspective transforms—not real WebGL. Rendered homepage has **zero images and zero canvases**.
- Logo is a recreated “Q” placeholder. No original logo, PDF, genuine screenshots, textures or GLB models were found in the checkout/upload location inspected.
- Dashboard is explicitly illustrative, with blank statistics and a nonfunctional “Call next” button. Lobby display is another drawn concept; QR artwork is decorative rather than a generated join code.
- Motion consists of global IntersectionObserver fade/translate reveals, CSS float/pulse loops, pointer tilt, scroll-driven React state, a sticky icon stepper and dashboard perspective tilt. No GSAP pins, camera timelines, chart drawing or changing anchored smartphone exists.
- Observers/listeners have cleanup, but several scroll handlers update React state every event. Reduced-motion rules stop only some effects; pointer/scroll transforms, smooth scrolling and some pulses remain.

### Preserve versus repair
| Existing content/behavior | Treatment |
|---|---|
| Product/how/features/industries/FAQ anchors | Preserve targets; account for fixed header. |
| Mobile menu | Preserve open/close and close-on-selection; improve focus and expanded state. |
| Traditional/QueueFlow switch | Keep manual switching alongside the scroll transformation. |
| Customers / Staff & lobby / Back office tabs | Preserve all role content and switching; use accessible tabs. |
| Six FAQ answers | Keep answers and expansion behavior; use accessible accordion controls. |
| Sign-in, live demo and trial links | Preserve verified external destinations. |
| Eight industries and useful product details | Reorganize without deleting verified information. |
| Routing/error handling and existing test | Keep infrastructure and extend relevant checks. |

Existing gaps must not be mistaken for working functionality: “Book a demo” opens the live demo, not a booking service. Footer company/legal **and product** links all point to the top. No local account, dashboard, booking, payment or data service exists.

### Browser and test findings
- Checked desktop 1440×1000, tablet 768×1024 and phone 390×844; no page runtime exceptions. Desktop comparison, tabs and FAQ worked; mobile menu selection worked.
- Reproduced horizontal overflow: **390px viewport → 421px document**, **768px viewport → 806px document**. Fixed-size branch positioning is an offender; transformed artwork also needs containment.
- Phone composition is completely below the first mobile viewport and begins near the bottom on tablet. Hero is too tall to show the product promptly.
- Header retains light text over light sections and can lose contrast. Menu/FAQ controls lack expanded-state attributes; custom tabs lack standard tab semantics.
- Leaf homepage title/description exist, but page-specific Open Graph title/description/type and Twitter card metadata need completing.
- Existing route test: **1 passed**. Observability logs were unavailable; browser checks provided runtime evidence. Lighthouse and real-device performance were **not measured**.

**Reusable:** route shell, shared Button/Accordion/Tabs/Sheet controls, semantic-token infrastructure, Lucide icons, verified copy and interaction intent. Replace repetitive layouts, fake logo and blanket fade treatment—not the working foundations.

