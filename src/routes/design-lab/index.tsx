import { createFileRoute } from "@tanstack/react-router";
import { DesignLabHome } from "../../components/design-lab/DesignLabHome";

export const Route = createFileRoute("/design-lab/")({
  head: () => ({
    meta: [
      { title: "QueueFlow — Design Lab" },
      {
        name: "description",
        content: "Five interactive design experiments for QueueFlow by Techlogica.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DesignLabHome,
});
