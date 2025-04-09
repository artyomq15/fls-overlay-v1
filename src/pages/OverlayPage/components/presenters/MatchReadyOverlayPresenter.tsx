import { RefObject, useEffect } from "react";
import { OverlayBaseRef } from "../OvelayBase";
import { useMatch } from "@/features/faceit";
import { MatchReadyOverlay } from "../overlays";

export function MatchReadyOverlayPresenter({
  matchId,
  overlayBaseRef,
}: {
  matchId: string;
  overlayBaseRef: RefObject<OverlayBaseRef | null>;
}) {
  const matchQuery = useMatch(matchId);

  useEffect(() => {
    console.log("MatchReadyOverlayPresenter CREATE");

    return () => {
      console.log("MatchReadyOverlayPresenter DELETE");
    };
  }, []);

  useEffect(() => {
    if (matchQuery.data && !matchQuery.isFetching) {
      overlayBaseRef.current?.show(
        <MatchReadyOverlay match={matchQuery.data} />
      );
    } else {
      overlayBaseRef.current?.hide();
    }
  }, [overlayBaseRef, matchQuery.data, matchQuery.isFetching]);

  return null;
}
