/**
 * Product-accurate content for the new light homepage. Sourced from the real
 * QueueFlow capabilities (see design-lab/content.ts) — no invented features,
 * stats, testimonials or integrations. INR pricing is added in M7.
 */

export const SITE_LINKS = {
  signin: "https://q-flow.app/auth",
  demo: "https://wa.me/918089007774",
  product: "https://q-flow.app/",
} as const;

export interface Step {
  tag: string;
  title: string;
  body: string;
}

/** How it works — the three honest moments of a visit. */
export const STEPS: Step[] = [
  {
    tag: "QR joining",
    title: "Scan to join",
    body: "A QR on the counter, or embedded on any website. The customer joins from their own phone browser — nothing to install.",
  },
  {
    tag: "Digital tickets",
    title: "Hold a live token",
    body: "The paper slip becomes a digital token on the phone. Position and estimated wait stay current as the queue moves.",
  },
  {
    tag: "Counters · lobby",
    title: "Get called",
    body: "Staff call the next token in the browser; the lobby board announces it on any screen, over WhatsApp, SMS, email and browser alerts.",
  },
];

export interface Contrast {
  traditional: string;
  queueflow: string;
}

/** Traditional queue vs QueueFlow — qualitative, no fabricated numbers. */
export const CONTRASTS: Contrast[] = [
  {
    traditional: "Stand in line, or guard a paper token in a crowded room.",
    queueflow: "Scan once, then wait anywhere — the token lives on the phone.",
  },
  {
    traditional: "No idea how long is left until a name is finally called out.",
    queueflow: "Live position and estimated wait, updated as the queue moves.",
  },
  {
    traditional: "A dedicated kiosk, ticket printer and queue hardware to buy and maintain.",
    queueflow: "Runs in the browser — counters, lobby screen and joining, no special hardware.",
  },
  {
    traditional: "Each branch is its own island with its own setup.",
    queueflow: "Every location from one account, with isolation and per-branch settings.",
  },
];

export interface Role {
  n: string;
  tag: string;
  title: string;
  body: string;
  points: string[];
}

/** Built for every role — customers, staff and the back office. */
export const ROLES: Role[] = [
  {
    n: "01",
    tag: "Customers",
    title: "Scan & join, no app",
    body: "Scan a branch QR and join from the phone browser. The same link embeds on any website.",
    points: [
      "Live token tracking",
      "Appointments & a single deposit",
      "Cancel & reschedule anytime",
    ],
  },
  {
    n: "02",
    tag: "Staff & lobby",
    title: "One-tap call next",
    body: "Staff call the next token with a single tap at the counter — no special hardware, just a browser.",
    points: [
      "Live lobby token board on any screen",
      "Audio token calling",
      "Thank-you & review prompt after serving",
    ],
  },
  {
    n: "03",
    tag: "Back office",
    title: "Every branch, one account",
    body: "Run every location from one account with data isolation, role-based access and per-branch settings.",
    points: [
      "Role-based access for staff & managers",
      "Per-branch services, counters & rules",
      "WhatsApp, SMS & email templates",
    ],
  },
];

/* ---------------- M7 ---------------- */

/** Industries QueueFlow is built for — real use cases, no invented logos. */
export const INDUSTRIES: { title: string; body: string }[] = [
  { title: "Clinics & healthcare", body: "Doctor → lab → pharmacy in one visit." },
  { title: "Banks & finance", body: "Route by service type and priority." },
  { title: "Government & public", body: "Appointments, walk-ins and 28 languages." },
  { title: "Salons & spas", body: "Book a stylist, lock the slot with a deposit." },
  { title: "Retail & shops", body: "Service desks, click-and-collect, returns." },
  { title: "Telecom & service centres", body: "Transfer between agents without re-queuing." },
  { title: "Pharmacies", body: "Orderly prescription pickup." },
  { title: "Embassies & visa centres", body: "Booked slots, receipts where required." },
];

/** Platform guarantees — honest capabilities, not security certifications. */
export const PLATFORM: { title: string; body: string }[] = [
  {
    title: "Per-branch data isolation",
    body: "Every location runs from one account with its data kept separate.",
  },
  {
    title: "Role-based access",
    body: "Scoped permissions for staff and managers, set per branch.",
  },
  {
    title: "Your gateway or ours",
    body: "Take deposits with the built-in payments, or connect your own provider.",
  },
  {
    title: "28 languages, incl. RTL Arabic",
    body: "The customer interface runs in 28 languages, right-to-left included.",
  },
];

export interface Faq {
  q: string;
  a: string;
}

/** Frequently asked questions — answered from real product behaviour. */
export const FAQS: Faq[] = [
  {
    q: "Do customers need to install an app?",
    a: "No. Customers scan a branch QR code and join from their phone browser. The join link can also be embedded on any website.",
  },
  {
    q: "Do we need special hardware?",
    a: "No. Staff run counters in the browser, and the lobby display runs on any screen with a browser.",
  },
  {
    q: "How are customers notified?",
    a: "Through browser alerts, SMS, WhatsApp and email, with editable templates. Tokens can also be announced aloud on the lobby display.",
  },
  {
    q: "Can we manage several branches?",
    a: "Yes. Every location runs from one account with data isolation, role-based access and per-branch settings.",
  },
  {
    q: "Which languages are supported?",
    a: "The interface is available in 28 languages, including right-to-left Arabic.",
  },
  {
    q: "Can we use our own payment gateway?",
    a: "Yes. Use the built-in payments, or connect your existing provider.",
  },
];

export interface PricingTier {
  name: string;
  tagline: string;
  /** Monthly price in INR (number only; rendered with ₹ and thousands separator). */
  price: number;
  featured?: boolean;
  /** Plan-specific call to action. */
  cta: { label: string; href: string };
  /** Per-tier inclusions (exact, owner-supplied — do not alter). */
  features: string[];
}

/**
 * Pricing — India monthly pricing, exactly as supplied by the owner. Prices,
 * plan names, limits and features must NOT be changed. CTA routes are the real
 * live-product routes verified on q-flow.app (/auth for the trial, WhatsApp for
 * sales) — no invented URLs or plan params. The live product currently prices in
 * USD; this section is INR-only by instruction (no USD/INR mixing).
 */
export const PRICING_NOTE =
  "15-day free trial · No credit card required · Monthly billing · Cancel anytime";

export const PRICING: PricingTier[] = [
  {
    name: "Basic",
    tagline: "For a single location getting started",
    price: 999,
    cta: { label: "Start Free Trial", href: SITE_LINKS.signin },
    features: [
      "1 branch",
      "5 counters",
      "1 service",
      "QR code & web-based queue management",
      "Live lobby display",
      "7-day history",
    ],
  },
  {
    name: "Pro",
    tagline: "For growing multi-counter teams",
    price: 2499,
    featured: true,
    cta: { label: "Start Free Trial", href: SITE_LINKS.signin },
    features: [
      "5 branches",
      "20 counters per branch",
      "Unlimited services",
      "SMS & WhatsApp notifications",
      "Own payment gateway",
      "Advanced analytics",
      "90-day history",
    ],
  },
  {
    name: "Premium",
    tagline: "For multi-branch operations",
    price: 6999,
    cta: { label: "Contact Sales", href: SITE_LINKS.demo },
    features: [
      "Unlimited branches",
      "Unlimited counters",
      "Appointments & customer journeys",
      "Online deposits (1% / 5% fees)",
      "Priority support",
      "365-day history",
    ],
  },
];

export interface ComparisonRow {
  label: string;
  /** Cell value per tier: a string, or true/false for a tick/dash. */
  basic: string | boolean;
  pro: string | boolean;
  premium: string | boolean;
}

/**
 * Feature comparison — values taken verbatim from the owner-supplied tiers.
 * Where a plan's availability is not stated for a feature, it is shown as not
 * included (—) rather than invented.
 */
export const COMPARISON: ComparisonRow[] = [
  { label: "Branches", basic: "1", pro: "5", premium: "Unlimited" },
  { label: "Counters", basic: "5", pro: "20 / branch", premium: "Unlimited" },
  { label: "Services", basic: "1", pro: "Unlimited", premium: "Unlimited" },
  { label: "QR & web queue", basic: true, pro: true, premium: true },
  { label: "Live lobby display", basic: true, pro: true, premium: true },
  { label: "SMS & WhatsApp notifications", basic: false, pro: true, premium: true },
  { label: "Own payment gateway", basic: false, pro: true, premium: true },
  { label: "Advanced analytics", basic: false, pro: true, premium: true },
  { label: "Appointments & journeys", basic: false, pro: false, premium: true },
  { label: "Online deposits", basic: false, pro: false, premium: "1% / 5% fees" },
  { label: "History retention", basic: "7 days", pro: "90 days", premium: "365 days" },
  { label: "Support", basic: "Standard", pro: "Standard", premium: "Priority" },
];
