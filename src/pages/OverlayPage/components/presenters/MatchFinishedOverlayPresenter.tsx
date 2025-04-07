import { RefObject, useEffect } from "react";
import { OverlayBaseRef } from "../OvelayBase";
import { useMatch } from "@/features/faceit";
import { MatchFinishedOverlay } from "../overlays";
import { useMatchStats } from "@/features/faceit/useMatchStats";

export function MatchFinishedOverlayPresenter({
  id,
  overlayBaseRef,
}: {
  id: string;
  overlayBaseRef: RefObject<OverlayBaseRef | null>;
}) {
  const matchQuery = useMatch(id);
  const matchStatsQuery = useMatchStats(id);

  useEffect(() => {
    console.log("MatchFinishedOverlayPresenter CREATE");

    return () => {
      console.log("MatchFinishedOverlayPresenter DELETE");
    };
  }, []);

  useEffect(() => {
    if (
      matchQuery.data &&
      !matchQuery.isFetching &&
      matchStatsQuery.data &&
      !matchStatsQuery.isFetching
    ) {
      overlayBaseRef.current?.show(
        <MatchFinishedOverlay
          match={matchQuery.data}
          matchStats={matchStatsQuery.data}
        />
      );
    } else {
      overlayBaseRef.current?.hide();
    }
  }, [
    overlayBaseRef,
    matchQuery.data,
    matchQuery.isFetching,
    matchStatsQuery.data,
    matchStatsQuery.isFetching,
  ]);

  return null;
}
