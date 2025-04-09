import { RefObject, useEffect } from "react";
import { OverlayBaseRef } from "../OvelayBase";
import { useMatch, usePlayersSummary } from "@/features/faceit";
import { MatchReadyOverlay } from "../overlays";

export function MatchReadyOverlayPresenter({
  userId,
  matchId,
  overlayBaseRef,
}: {
  userId: string;
  matchId: string;
  overlayBaseRef: RefObject<OverlayBaseRef | null>;
}) {
  const matchQuery = useMatch(matchId);

  const playersIds = [
    ...(matchQuery.data?.teams.faction1.roster.map((m) => m.id) || []),
    ...(matchQuery.data?.teams.faction2.roster.map((m) => m.id) || []),
  ];
  const playersSummaryQuery = usePlayersSummary(playersIds);

  useEffect(() => {
    console.log("MatchReadyOverlayPresenter CREATE");

    return () => {
      console.log("MatchReadyOverlayPresenter DELETE");
    };
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (
      matchQuery.data &&
      !matchQuery.isFetching &&
      !playersSummaryQuery.isFetching
    ) {
      overlayBaseRef.current?.show(
        <MatchReadyOverlay
          userId={userId}
          match={matchQuery.data}
          playersSummary={playersSummaryQuery.data || {}}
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
    userId,
    matchQuery.data,
    matchQuery.isFetching,
    playersSummaryQuery.data,
    playersSummaryQuery.isFetching,
  ]);

  return null;
}
