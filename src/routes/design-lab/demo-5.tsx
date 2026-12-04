import { createFileRoute } from "@tanstack/react-router";
import { Demo5Fusion } from "../../components/design-lab/Demo5Fusion";

export const Route = createFileRoute("/design-lab/demo-5")({
  head: () => ({
    meta: [
      { title: "QueueFlow Design Lab — Creative Fusion" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Demo5Fusion,
});
