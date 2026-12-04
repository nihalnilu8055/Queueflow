import { createFileRoute } from "@tanstack/react-router";
import { HomePreviewMotion } from "../../components/design-lab/HomePreviewMotion";

export const Route = createFileRoute("/design-lab/home-preview")({
  head: () => ({
    meta: [
      { title: "QueueFlow — Home preview (Motion Culture)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: HomePreviewMotion,
});
