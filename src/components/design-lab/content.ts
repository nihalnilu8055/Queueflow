/**
 * Shared, product-accurate QueueFlow content for all five design-lab demos.
 * Every demo draws its copy from here so the messaging stays consistent and
 * truthful — only features the real product supports, no invented stats,
 * testimonials or integrations. Real links point at the live product.
 */

export const LINKS = {
  product: "https://q-flow.app/",
  demo: "https://q-flow.app/auth?demo=1",
  signin: "https://q-flow.app/auth",
  whatsapp: "https://wa.me/918089007774",
} as const;

export const BRAND_HEX = {
  primary: "#079DDB",
  cyan: "#53D9F5",
  electric: "#247BFF",
  navy: "#071B32",
  navy2: "#0d2a47",
  ink: "#10243A",
  bg: "#F6F9FC",
} as const;

export interface Capability {
  key: string;
  title: string;
  blurb: string;
}

/** The nine real product pillars the brief lists. */
export const CAPABILITIES: Capability[] = [
  {
    key: "qr",
    title: "QR queue joining",
    blurb: "Scan a branch QR and join from the phone browser — nothing to install.",
  },
  {
    key: "ticket",
    title: "Digital queue tickets",
    blurb: "A live token replaces the paper slip, carried on the customer's phone.",
  },
  {
    key: "track",
    title: "Real-time tracking",
    blurb: "Position and estimated wait update live as the queue moves.",
  },
  {
    key: "appointments",
    title: "Appointments",
    blurb: "Book ahead, pick a slot, reschedule, and pay a single deposit.",
  },
  {
    key: "branches",
    title: "Branch management",
    blurb: "Every location from one account with isolation and per-branch settings.",
  },
  {
    key: "counters",
    title: "Counter management",
    blurb: "Staff call the next token in the browser — no special hardware.",
  },
  {
    key: "notify",
    title: "Notifications",
    blurb: "Called back over WhatsApp, SMS, email and browser alerts.",
  },
  {
    key: "lobby",
    title: "Lobby displays",
    blurb: "A live token board that runs on any screen with a browser.",
  },
  {
    key: "analytics",
    title: "Analytics",
    blurb: "See how queues move across services, counters and branches.",
  },
] as const;

export interface DemoMeta {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  direction: string;
  accent: string; // css color
  features: string[];
}

export const DEMOS: DemoMeta[] = [
  {
    id: 1,
    slug: "demo-1",
    name: "Future Dimension",
    tagline: "An experimental digital studio piece",
    description:
      "A cinematic 3D stage: a chrome-and-glass smartphone, a floating digital ticket, drifting particles and scroll-driven camera moves.",
    direction: "Experimental · Futuristic · Immersive 3D",
    accent: "#53D9F5",
    features: [
      "Cinematic 3D smartphone + floating ticket",
      "Glass / liquid-chrome materials",
      "Scroll-controlled camera + transforms",
      "WebGL particle field",
      "Animated kinetic headline",
    ],
  },
  {
    id: 2,
    slug: "demo-2",
    name: "Motion Culture",
    tagline: "An award-style creative agency layout",
    description:
      "Editorial, type-first storytelling: oversized kinetic headlines, character reveals, a horizontal scroll act and animated image masks.",
    direction: "Editorial · Kinetic typography · Asymmetric",
    accent: "#247BFF",
    features: [
      "Oversized kinetic typography",
      "Character-by-character reveals",
      "Horizontal scroll storytelling",
      "Animated clip-path image masks",
      "Asymmetric editorial grid",
    ],
  },
  {
    id: 3,
    slug: "demo-3",
    name: "Digital Intelligence",
    tagline: "A next-generation premium SaaS surface",
    description:
      "A floating 3D product: an accurate QueueFlow dashboard and phone, glass panels, interactive counters and scroll-controlled transforms.",
    direction: "Premium SaaS · Glass · Light + dark",
    accent: "#079DDB",
    features: [
      "Floating 3D dashboard + phone mockup",
      "Accurate QueueFlow UI (honest data)",
      "Interactive counter / token board",
      "Glass panels, light↔dark contrast",
      "Scroll-controlled product transforms",
    ],
  },
  {
    id: 4,
    slug: "demo-4",
    name: "QueueFlow Universe",
    tagline: "An explorable 3D ecosystem",
    description:
      "A low-poly branch world you orbit through: reception, service counters, a digital waiting area and a lobby screen linked by animated flow lines.",
    direction: "Immersive 3D environment · Exploration",
    accent: "#53D9F5",
    features: [
      "Explorable low-poly branch scene",
      "Reception, counters, waiting area, lobby",
      "Floating queue numbers",
      "Animated connection lines",
      "Camera waypoints between stations",
    ],
  },
  {
    id: 5,
    slug: "demo-5",
    name: "Creative Fusion",
    tagline: "Product design meets creative development",
    description:
      "A hybrid finale: cinematic 3D token, kinetic type, scroll storytelling, floating interfaces and layered image reveals in one composition.",
    direction: "Hybrid · Cinematic · Scroll story",
    accent: "#247BFF",
    features: [
      "Cinematic 3D ticket centerpiece",
      "Kinetic type + scroll storytelling",
      "Floating product interface cards",
      "Layered clip-path image reveals",
      "Unique composed section layouts",
    ],
  },
];

export const demoBySlug = (slug: string) => DEMOS.find((d) => d.slug === slug);
