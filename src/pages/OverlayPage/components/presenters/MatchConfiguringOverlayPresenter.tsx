import { RefObject, useEffect } from "react";
import { OverlayBaseRef } from "../OvelayBase";
import {
  useMatch,
  useMatchDemocracy,
  usePlayersSummary,
} from "@/features/faceit";

export function MatchConfiguringOverlayPresenter({
  userId,
  matchId,
  overlayBaseRef,
}: {
  userId: string;
  matchId: string;
  overlayBaseRef: RefObject<OverlayBaseRef | null>;
}) {
  const matchQuery = useMatch(matchId);
  const matchDemocracyQuery = useMatchDemocracy(matchId);

  console.log(matchDemocracyQuery.data);

  const playersIds = [
    ...(matchQuery.data?.teams?.faction1?.roster?.map((m) => m.id) || []),
    ...(matchQuery.data?.teams?.faction2?.roster?.map((m) => m.id) || []),
  ];
  const playersSummaryQuery = usePlayersSummary(playersIds);

  useEffect(() => {
    console.log("MatchConfiguringOverlayPresenter CREATE");

    return () => {
      console.log("MatchConfiguringOverlayPresenter DELETE");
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
      // currentRef?.show(
      //   <MatchReadyOverlay
      //     userId={userId}
      //     match={matchQuery.data}
      //     playersSummary={playersSummaryQuery.data || {}}
      //   />
      // );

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
