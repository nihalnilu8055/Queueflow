import { createFileRoute } from "@tanstack/react-router";
import { Foundation } from "../../components/site/Foundation";

export const Route = createFileRoute("/design-lab/foundation")({
  head: () => ({
    meta: [
      { title: "QueueFlow Redesign — Foundation (M2)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Foundation,
});
