import { createRouter } from "@tanstack/react-router";

import { rootRoute } from "./root";
import { overlayRoute } from "./OverlayRoute";

const routeTree = rootRoute.addChildren([overlayRoute]);
const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export { router };
