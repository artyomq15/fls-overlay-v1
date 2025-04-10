import { useEffect } from "react";
import { motion, Transition, Variants } from "motion/react";
import {
  FaceitMatch,
  FaceitMatchStats,
  FaceitPlayerSummary,
  FaceitTeamParty,
} from "@/types";

import styles from "./MatchFinishedOverlay.module.scss";
import { MapPicked, TeamMemberStatsGroup } from "@/components";

const containerAnimationStates: Variants = {
  hidden: { y: 300, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};
const containerAnimationTransition: Transition = {
  duration: 1,
  bounce: 0,
  ease: "easeInOut",
};

const buildPartyBorders = (parties: FaceitTeamParty[]) => {
  const partyBordersPool: string[] = [
    "#af3dff",
    "#55ffe1",
    "#d60f84",
    "#ffd400",
  ];
  const soloBorder = "rgb(80, 80, 80)";

  return parties.reduce<Record<string, string>>((acc, party) => {
    if (!acc[party.partyId]) {
      if (party.users.length <= 1) {
        acc[party.partyId] = soloBorder;
      } else {
        acc[party.partyId] = partyBordersPool.splice(0, 1)[0];
      }
    }

    return acc;
  }, {});
};

export function MatchFinishedOverlay({
  userId,
  match,
  matchStats,
  playersSummary,
}: {
  userId: string;
  match: FaceitMatch;
  matchStats: FaceitMatchStats;
  playersSummary: Record<string, FaceitPlayerSummary>;
}) {
  useEffect(() => {
    console.log("MatchFinishedOverlay CREATE");

    return () => {
      console.log("MatchFinishedOverlay DELETE");
    };
  }, []);

  const mapPickId = match.voting.map.pick[0];
  const locationPickId = match.voting.location.pick[0];

  const map = match.voting.map.entities.find((e) => e.guid === mapPickId);
  const location = match.voting.location.entities.find(
    (e) => e.guid === locationPickId
  );

  const partyBorders = buildPartyBorders(match.parties);

  return (
    <motion.div
      className={styles.container}
      variants={containerAnimationStates}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={containerAnimationTransition}
    >
      <TeamMemberStatsGroup
        userId={userId}
        teamId={match.teams.faction1.id}
        members={match.teams.faction1.roster}
        win={match.teams.faction1.id === matchStats.i2}
        teamStats={matchStats.teams.find(
          (t) => t.teamId === match.teams.faction1.id
        )}
        playersSummary={playersSummary}
        partyBorders={partyBorders}
        position="left"
      />

      <MapPicked
        mapName={map?.name || mapPickId}
        mapImage={map?.image_lg || ""}
        locationName={location?.name || locationPickId}
        locationImage={location?.image_sm || ""}
      />

      <TeamMemberStatsGroup
        userId={userId}
        teamId={match.teams.faction2.id}
        members={match.teams.faction2.roster}
        win={match.teams.faction2.id === matchStats.i2}
        teamStats={matchStats.teams.find(
          (t) => t.teamId === match.teams.faction2.id
        )}
        playersSummary={playersSummary}
        partyBorders={partyBorders}
        position="right"
      />
    </motion.div>
  );
}
