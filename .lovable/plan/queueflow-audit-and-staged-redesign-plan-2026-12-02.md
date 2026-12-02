# QueueFlow — Audit and staged redesign plan

## 1. Audit findings
- One homepage with all 14 elements; preserve its content, anchors, menu, role tabs, comparison toggle, six FAQs, external sign-in/demo/trial links and framework/error handling.
- Current “3D” is CSS-only; no images/canvases or original logo/PDF/screenshots/GLBs. Dashboard is illustrative; Call next is inert. Footer links point to the top; Book a demo opens the live demo.
- Repetitive cards, glass, gradients and fades; partial reduced-motion support and contrast/accessibility gaps.
- Tested desktop/tablet/phone: no runtime exceptions; interactions worked; routing test passed. Overflow: 390→421px, 768→806px. Product phone sits below the first mobile viewport.
- Supplied public GitHub reports an empty repository; sync status cannot be verified. Keep this checkout and connection unchanged.
- No website changes; implementation awaits approval. Detailed audit: `.lovable/reviews/existing-project-audit.md`.

## 2. Proposed design system: “Precision in motion”
A product-led editorial experience: generous white space, sharply composed typography, realistic hardware and deliberate dark cinematic chapters. Each scene explains a genuine customer or operator action. No random stock photos, floating decoration, ubiquitous gradients or glass walls.

- **Palette:** primary `#079DDB`, navy `#071B32`, electric blue `#247BFF`, cyan `#53D9F5`, white `#FFFFFF`, light surface `#F6F9FC`. Store semantic OKLCH tokens; use contrast-safe darker variants for text/actions. Cyan is an accent, not small text on white.
- **Type proposal:** Manrope headings, Source Sans 3 body; restrained monospace token identifiers. Discrete responsive sizes, normal letter spacing, readable line lengths.
- **Composition:** full-width bands and unframed layouts. Mostly 4–8px corners; larger curvature only for actual hardware/browser frames. Original logo remains unchanged.
- **Light/material:** matte navy, neutral fill, controlled blue rim lighting and soft contact shadows. No blurred background orbs.
- **Controls:** solid primary blue, restrained outline secondary, visible keyboard focus, minimum 44px touch targets; contrast-aware navigation across light/dark sections.

## 3. Complete homepage structure
| Chapter | New presentation |
|---|---|
| Navigation | Original logo, existing section links, sign-in and Request a Demo; polished mobile menu. |
| Hero | Full-width cinematic smartphone composition with unboxed typography. QueueFlow remains a prominent brand signal above **“Waiting, Reimagined.”** Supporting line: **“Smarter queues. Seamless appointments. Better customer experiences.”** **Explore QueueFlow** scrolls to the journey; **Request a Demo** uses a verified contact path. Keep live demo separately available. Phone and a hint of the next chapter appear in the first phone/desktop viewport. |
| Product overview + customer journey | White editorial introduction into an anchored phone: entry → QR scan → token issued → position changes → wait updates → notification → counter arrival. |
| Traditional → digital | Continuous paper-ticket/physical-line/manual-counter transformation into QR joining, digital ticket, tracking and notification. No ordinary comparison cards; retain manual toggle. |
| Features | Preserve three role tabs; replace uniform grids with varied product compositions, detail transitions and staggered text. |
| Genuine dashboard | Authentic screenshot in a restrained browser frame; perspective settles into a readable view. Highlight real widgets/charts/counters without implying a fabricated live application. |
| Branches and counters | Light technical-diagram chapter: one account, isolated branches, services, counters and role-based access. Selection highlights a diagram, not a fake production dashboard. |
| Appointments and deposits | Booking timeline covering services, scheduling, reminders and deposits; retain cancellation/rescheduling and gateway details. Use genuine captures or clearly explanatory demonstrations. |
| Notifications and lobby | Dark display-focused composition with ordered WhatsApp/SMS/push alerts and readable lobby visual; preserve email and audio calling. |
| Analytics, reviews, languages | Editorial trio showing verified reports, post-service review prompts and 28-language/RTL support. No invented outcome statistics. |
| Industries | Typographic index retaining all eight sector examples; selected details instead of identical cards. |
| FAQ | Open ruled layout with all six existing answers and accessible expansion. |
| Demo CTA | Full-width closing brand statement; Request a Demo, live demo and existing trial access. No new form/service connection. |
| Footer | Original branding, correct section anchors and verified company/legal destinations; no invented pages. |

**Content verification:** q-flow.app currently confirms all 13 requested features: QR joining, live tracking, multi-branch, multi-counter, appointments, deposits, WhatsApp, SMS, browser push, lobby displays, analytics, review prompts and multilingual support. Keep existing email, audio, staff/service selection, receipts where enabled and gateway information. Do not add pricing, testimonials, certifications or numerical outcome claims. Public `/app` presents sign-in; no real signed-in dashboard was accessed.

## 4. Purposeful motion and 3D
- **Hero:** masked headline reveal; phone rotates into a stable readable pose; scan line creates the token; notifications enter progressively. Subtle desktop pointer parallax; no indefinite entrance replay.
- **Journey:** one desktop pin of roughly two to three viewport lengths, seven ordered states, progress indicator and clean reverse scrolling. Shorter tablet sequence; phone uses compact stages in normal document flow, not a lengthy pin.
- **Comparison:** paper becomes digital and the physical queue disperses into waiting-anywhere positions. Horizontal movement, if useful, stays local to desktop; never hijack phone scrolling.
- **Dashboard:** perspective settles before reading. Animate genuine screenshot crops/overlays; chart draws, counts and changing states require real supplied values or sequential captures. Never repaint a still image as fictitious live UI.
- **Features:** directional transitions, selected detail zooms and staggered text; fades reserved for secondary content.
- **Reduced motion / no WebGL:** authentic static poster, all content visible, manual journey/comparison selection; no pins, parallax or automatic loops.

## 5. Technical approach after approval
- Keep existing TanStack/React/TypeScript/Tailwind stack. Keep `Landing.tsx` as composer; extract focused section, content and motion modules within the existing landing area.
- Add GSAP/ScrollTrigger for scroll orchestration; Three.js + R3F 9 + Drei 10 for 3D; Framer Motion selectively for menu/control/state transitions. One-page site needs no artificial page transitions.
- Keep headings/links/content server-rendered. Lazy-load only the 3D scene behind a client-only boundary with an equal-sized poster fallback; do not disable SSR for the whole page.
- One scoped progress source drives refs, not per-frame React state. GSAP context/matchMedia cleanup, resize refresh, texture/model disposal and hidden-tab/offscreen pause.
- Use supplied or license-verified CC0 lightweight phone GLB; validate assets before referencing them. Prioritize original logo/genuine captures; no unresolved files or third-party runtime texture dependencies.
- Project-hosted media, WebP/AVIF images, compressed geometry/textures, local environment lighting, capped pixel ratio and limited shadows. Reuse a scene rather than mounting canvases everywhere.
- Initial scene budget under 100 draw calls/100k triangles, then measure and adjust. 3D Games & Experiences guidance informed sourcing, fallbacks and verification planning—not game functionality.

## 6. Staged implementation and acceptance
1. **Audit — complete:** findings and preservation inventory above.
2. **Direction review — now:** approve design system, composition and structure; supply original assets. No implementation before approval.
3. **Hero/navigation:** build opening only; review desktop/phone composition before expanding.
4. **Scroll storytelling:** customer journey and comparison, with manual/reduced-motion alternatives.
5. **3D/product showcases:** validated model, authentic dashboard captures and purpose-led lighting.
6. **Remaining sections:** redesign retained content and correct placeholder destinations using verified links.
7. **Responsive:** verify 360/390/768/1024/1440px, no overflow, touch targets and manageable scroll length.
8. **Optimize/test:** menu/anchors/tabs/FAQ/external destinations, scroll reversal/resize, keyboard access, no-WebGL fallback, reduced motion and runtime errors; run relevant tests and final Lighthouse measurements.
9. **Final visual review:** desktop/mobile captures, measured scores and remaining limitations. Publish only with separate explicit approval.

**Targets, not guarantees:** mobile Lighthouse 90+, desktop 95+, accessibility/SEO 95+, LCP <2.5s, CLS <0.1. Use mobile/static fallbacks if WebGL prevents these. GPU smoothness and touch feel need real-device review beyond sandbox checks.

## Inputs and limitations
- Original logo and product PDF/dashboard screenshots were requested; never recreate missing originals.
- Animated genuine dashboard states need sequential screenshots or screen recordings; a single still cannot verify live widgets.
- Request a Demo needs a genuine destination. Existing q-flow.app WhatsApp contact is a reasonable default; no invented calendar/form.
- Supplied public GitHub is empty, so remote comparison remains unavailable; no connection change is needed to redesign this existing project.
