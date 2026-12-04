import { createFileRoute } from "@tanstack/react-router";
import { MotionLanding } from "../components/landing/MotionLanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QueueFlow — Let customers wait anywhere" },
      {
        name: "description",
        content:
          "Virtual queue management by Techlogica: QR join, live tokens, appointments, payments and multi-branch control.",
      },
      { property: "og:title", content: "QueueFlow — Waiting, Reimagined" },
      {
        property: "og:description",
        content:
          "Smarter queues. Seamless appointments. Better customer experiences with QueueFlow by Techlogica.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MotionLanding,
});
