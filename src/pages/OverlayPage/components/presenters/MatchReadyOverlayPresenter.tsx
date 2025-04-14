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
    ...(matchQuery.data?.teams?.faction1?.roster?.map((m) => m.id) || []),
    ...(matchQuery.data?.teams?.faction2?.roster?.map((m) => m.id) || []),
  ];
  const playersSummaryQuery = usePlayersSummary(playersIds);

  useEffect(() => {
    console.log("MatchReadyOverlayPresenter CREATE");

    return () => {
      console.log("MatchReadyOverlayPresenter DELETE");
    };
  }, []);

  useEffect(() => {
    const currentRef = overlayBaseRef.current;

    let timeout: NodeJS.Timeout;

    if (
      matchQuery.data &&
      !matchQuery.isFetching &&
      !playersSummaryQuery.isFetching
    ) {
      currentRef?.show(
        <MatchReadyOverlay
          userId={userId}
          match={matchQuery.data}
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
    playersSummaryQuery.data,
    playersSummaryQuery.isFetching,
  ]);

  return null;
}
