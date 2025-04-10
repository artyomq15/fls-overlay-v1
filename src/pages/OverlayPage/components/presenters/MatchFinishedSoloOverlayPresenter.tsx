import { RefObject, useEffect } from "react";
import { OverlayBaseRef } from "../OvelayBase";
import { useMatch, useProfile } from "@/features/faceit";
import { MatchFinishedSoloOverlay } from "../overlays";
import { useMatchStats } from "@/features/faceit/useMatchStats";

export function MatchFinishedSoloOverlayPresenter({
  nickname,
  userId,
  matchId,
  overlayBaseRef,
}: {
  nickname: string;
  userId: string;
  matchId: string;
  overlayBaseRef: RefObject<OverlayBaseRef | null>;
}) {
  const profileQuery = useProfile(nickname);
  const matchQuery = useMatch(matchId);
  const matchStatsQuery = useMatchStats(matchId);

  useEffect(() => {
    console.log("MatchFinishedSoloOverlayPresenter CREATE");

    return () => {
      console.log("MatchFinishedSoloOverlayPresenter DELETE");
    };
  }, []);

  useEffect(() => {
    const currentRef = overlayBaseRef.current;

    let timeout: NodeJS.Timeout;

    if (
      profileQuery.data &&
      !profileQuery.isFetching &&
      matchQuery.data &&
      !matchQuery.isFetching &&
      matchStatsQuery.data &&
      !matchStatsQuery.isFetching
    ) {
      currentRef?.show(
        <MatchFinishedSoloOverlay
          profile={profileQuery.data}
          match={matchQuery.data}
          matchStats={matchStatsQuery.data}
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
    profileQuery.data,
    profileQuery.isFetching,
    matchQuery.data,
    matchQuery.isFetching,
    matchStatsQuery.data,
    matchStatsQuery.isFetching,
  ]);

  return null;
}
