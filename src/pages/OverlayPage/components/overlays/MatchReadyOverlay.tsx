import { FaceitMatch } from "@/types";
import { useEffect } from "react";

export function MatchReadyOverlay({ match }: { match: FaceitMatch }) {
  useEffect(() => {
    console.log("MatchReadyOverlay CREATE");

    return () => {
      console.log("MatchReadyOverlay DELETE");
    };
  }, []);
  return <div>Match Ready lol {match.prop}</div>;
}
