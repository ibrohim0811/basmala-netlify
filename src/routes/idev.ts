import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/idev")({
  server: {
    handlers: {
      GET: async () => {
        return Response.json({ message: "made by Ibrokhim" });
      },
    },
  },
});