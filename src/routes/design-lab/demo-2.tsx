import { createFileRoute } from "@tanstack/react-router";
import { Demo2Motion } from "../../components/design-lab/Demo2Motion";

export const Route = createFileRoute("/design-lab/demo-2")({
  head: () => ({
    meta: [
      { title: "QueueFlow Design Lab — Motion Culture" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Demo2Motion,
});
