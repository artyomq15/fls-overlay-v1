import { RefObject, useEffect } from "react";

import { MatchConfiguringOverlay } from "../overlays";
import { OverlayBaseRef } from "../OvelayBase";

export function MatchConfiguringOverlayPresenter({
  overlayBaseRef,
}: {
  overlayBaseRef: RefObject<OverlayBaseRef | null>;
}) {
  useEffect(() => {
    const currentRef = overlayBaseRef.current;

    currentRef?.show(<MatchConfiguringOverlay />, false);

    const timeout: NodeJS.Timeout = setTimeout(() => {
      currentRef?.hide();
    }, 30000);

    return () => {
      currentRef?.hide();
      clearTimeout(timeout);
    };
  }, [overlayBaseRef]);

  return null;
}
