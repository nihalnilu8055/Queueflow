import { createFileRoute } from "@tanstack/react-router";
import { Demo4Universe } from "../../components/design-lab/Demo4Universe";

export const Route = createFileRoute("/design-lab/demo-4")({
  head: () => ({
    meta: [{ title: "QueueFlow Design Lab — QueueFlow Universe" }],
  }),
  component: Demo4Universe,
});
