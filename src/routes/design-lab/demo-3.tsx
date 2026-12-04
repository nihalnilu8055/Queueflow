import { createFileRoute } from "@tanstack/react-router";
import { Demo3Intelligence } from "../../components/design-lab/Demo3Intelligence";

export const Route = createFileRoute("/design-lab/demo-3")({
  head: () => ({
    meta: [
      { title: "QueueFlow Design Lab — Digital Intelligence" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Demo3Intelligence,
});
