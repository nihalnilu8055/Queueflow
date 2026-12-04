import { createFileRoute } from "@tanstack/react-router";
import { Demo1Future } from "../../components/design-lab/Demo1Future";

export const Route = createFileRoute("/design-lab/demo-1")({
  head: () => ({
    meta: [
      { title: "QueueFlow Design Lab — Future Dimension" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Demo1Future,
});
