/** Lightweight server liveness endpoint for Coolify. No secrets, order details, or credentials are exposed.
 * A 200 here proves the TanStack/Nitro request handler is reachable, NOT that Clover is configured.
 */
import { createFileRoute } from "@tanstack/react-router";

declare const __PPP_BUILD_COMMIT__: string | null;

export const Route = createFileRoute("/healthz")({
  server: {
    handlers: {
      GET: async () =>
        Response.json(
          { status: "ok", service: "pppmtl", commit: __PPP_BUILD_COMMIT__ },
          {
            headers: {
              "Cache-Control": "no-store",
              "X-Robots-Tag": "noindex, nofollow",
            },
          },
        ),
    },
  },
});
