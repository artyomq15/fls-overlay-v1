import { OverlayPage } from "@/pages";
import { createLazyRoute } from "@tanstack/react-router";

export const Route = createLazyRoute("/overlay")({
  component: OverlayPage,
});
