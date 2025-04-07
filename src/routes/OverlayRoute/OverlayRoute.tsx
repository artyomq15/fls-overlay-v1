import { createRoute } from "@tanstack/react-router";

import { rootRoute } from "../root";

export const overlayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/overlay",
  validateSearch: (
    search: Record<string, unknown>
  ): {
    nickname: string;
  } => {
    return {
      nickname: (search.nickname as string) || "",
    };
  },
}).lazy(() => import("./OverlayRoute.lazy").then((d) => d.Route));
