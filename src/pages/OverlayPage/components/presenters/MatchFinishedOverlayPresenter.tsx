import { RefObject, useEffect } from "react";
import { OverlayBaseRef } from "../OvelayBase";
import { useMatch, usePlayersSummary } from "@/features/faceit";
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

  const playersIds = [
    ...(matchQuery.data?.teams?.faction1?.roster?.map((m) => m.id) || []),
    ...(matchQuery.data?.teams?.faction2?.roster?.map((m) => m.id) || []),
  ];
  const playersSummaryQuery = usePlayersSummary(playersIds);

  useEffect(() => {
    console.log("MatchFinishedOverlayPresenter CREATE");

    return () => {
      console.log("MatchFinishedOverlayPresenter DELETE");
    };
  }, []);

  console.log(userId);

  useEffect(() => {
    const currentRef = overlayBaseRef.current;

    let timeout: NodeJS.Timeout;

    if (
      matchQuery.data &&
      !matchQuery.isFetching &&
      matchStatsQuery.data &&
      !matchStatsQuery.isFetching &&
      !playersSummaryQuery.isFetching
    ) {
      currentRef?.show(
        <MatchFinishedOverlay
          userId={userId}
          match={matchQuery.data}
          matchStats={matchStatsQuery.data}
          playersSummary={playersSummaryQuery.data || {}}
        />
      );

      timeout = setTimeout(() => {
        currentRef?.hide();
      }, 15000);
    } else {
      currentRef?.hide();
    }

    return () => {
      if (timeout) {
        currentRef?.hide();
        clearTimeout(timeout);
      }
    };
  }, [
    overlayBaseRef,
    userId,
    matchQuery.data,
    matchQuery.isFetching,
    matchStatsQuery.data,
    matchStatsQuery.isFetching,
    playersSummaryQuery.data,
    playersSummaryQuery.isFetching,
  ]);

  return null;
}
