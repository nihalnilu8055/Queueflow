import { createFileRoute } from "@tanstack/react-router";
import { SiteHome } from "../components/site/SiteHome";

/** Prefer VITE_SITE_URL in each environment; fall back to the known Vercel host. */
function resolveSiteUrl() {
  const raw = (import.meta.env["VITE_SITE_URL"] as string | undefined)?.trim();
  if (raw && /^https?:\/\//i.test(raw)) return raw.replace(/\/+$/, "");
  return "https://queueflow-techlogica.vercel.app";
}

const SITE_URL = resolveSiteUrl();
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const TITLE = "QueueFlow — Let customers wait anywhere";
const DESC =
  "QueueFlow is the virtual queue for clinics, shops and offices. Customers scan a QR and join from their phone — no app, no hardware. QR joining, live tokens, appointments, payments and multi-branch control.";

/**
 * Production homepage. Renders the light cinematic redesign (src/components/site → SiteHome).
 * The previous dark "Motion Culture" homepage is preserved at /design-lab/home-preview.
 */
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      // Open Graph
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/" },
      { property: "og:site_name", content: "QueueFlow" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "QueueFlow — let customers wait anywhere" },
      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
  }),
  component: SiteHome,
});
