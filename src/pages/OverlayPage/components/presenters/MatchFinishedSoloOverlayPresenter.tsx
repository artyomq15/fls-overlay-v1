import { RefObject, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useMatch, useProfile } from "@/features/faceit";
import { useMatchStats } from "@/features/faceit/useMatchStats";
import { findUserMatchData } from "@/utils";

import { MatchFinishedSoloOverlay } from "../overlays";
import { OverlayBaseRef } from "../OvelayBase";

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
  const queryClient = useQueryClient();

  const profileQuery = useProfile(nickname);
  const matchQuery = useMatch(matchId);
  const matchStatsQuery = useMatchStats(matchId);

  useEffect(() => {
    const currentRef = overlayBaseRef.current;

    let timeout: NodeJS.Timeout;
    let profileInvalidateTimeout: NodeJS.Timeout;

    if (
      profileQuery.data &&
      !profileQuery.isFetching &&
      matchQuery.data &&
      !matchQuery.isFetching &&
      matchStatsQuery.data &&
      !matchStatsQuery.isFetching
    ) {
      if (
        matchQuery.data.calculateElo &&
        profileQuery.data.games.cs2.faceit_elo ===
          findUserMatchData(matchQuery.data, userId)?.elo
      ) {
        profileInvalidateTimeout = setTimeout(() => {
          queryClient.invalidateQueries({
            queryKey: ["faceit/profile"],
          });
        }, 2000);
      } else {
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
      }
    } else {
      currentRef?.hide();
    }

    return () => {
      if (timeout) {
        currentRef?.hide();
        clearTimeout(timeout);
      }

      if (profileInvalidateTimeout) {
        clearTimeout(profileInvalidateTimeout);
      }
    };
  }, [
    overlayBaseRef,
    queryClient,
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
