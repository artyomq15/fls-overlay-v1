import { RefObject, useEffect } from "react";
import { OverlayBaseRef } from "../OvelayBase";
import { useMatch } from "@/features/faceit";
import { MatchFinishedOverlay } from "../overlays";
import { useMatchStats } from "@/features/faceit/useMatchStats";

export function MatchFinishedOverlayPresenter({
  userId,
  matchId,
  overlayBaseRef,
}: {
  userId: string;
  matchId: string;
  overlayBaseRef: RefObject<OverlayBaseRef | null>;
}) {
  const matchQuery = useMatch(matchId);
  const matchStatsQuery = useMatchStats(matchId);

  useEffect(() => {
    console.log("MatchFinishedOverlayPresenter CREATE");

    return () => {
      console.log("MatchFinishedOverlayPresenter DELETE");
    };
  }, []);

  console.log(userId);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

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

      timeout = setTimeout(() => {
        overlayBaseRef.current?.hide();
      }, 15000);
    } else {
      overlayBaseRef.current?.hide();
    }

    return () => {
      if (timeout) {
        overlayBaseRef.current?.hide();
        clearTimeout(timeout);
      }
    };
  }, [
    overlayBaseRef,
    matchQuery.data,
    matchQuery.isFetching,
    matchStatsQuery.data,
    matchStatsQuery.isFetching,
  ]);

  return null;
}
