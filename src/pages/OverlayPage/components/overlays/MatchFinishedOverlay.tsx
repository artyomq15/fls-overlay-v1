import { FaceitMatch, FaceitMatchStats } from "@/types";
import { useEffect } from "react";

export function MatchFinishedOverlay({
  match,
  matchStats,
}: {
  match: FaceitMatch;
  matchStats: FaceitMatchStats;
}) {
  useEffect(() => {
    console.log("MatchFinishedOverlay CREATE");

    return () => {
      console.log("MatchFinishedOverlay DELETE");
    };
  }, []);

  return (
    <div>
      Match Finished lol {match.prop} {matchStats.prop}
    </div>
  );
}
