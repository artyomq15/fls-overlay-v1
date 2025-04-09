import { FaceitMatch } from "@/types";
import { useEffect } from "react";
import { motion } from "motion/react";

import styles from "./MatchReadyOverlay.module.scss";
import { MapPicked, TeamMemberGroup } from "@/components";

export function MatchReadyOverlay({ match }: { match: FaceitMatch }) {
  useEffect(() => {
    console.log("MatchReadyOverlay CREATE");

    return () => {
      console.log("MatchReadyOverlay DELETE");
    };
  }, []);
  return (
    <motion.div
      className={styles.container}
      initial={{ y: 1080 }}
      animate={{ y: 0 }}
      exit={{ y: 1080 }}
      transition={{ duration: 1, bounce: 0, ease: "easeIn" }}
    >
      <TeamMemberGroup members={match.teams.faction1.roster} position="left" />

      <MapPicked
        mapName={match.voting.map.pick}
        mapImage={match.voting.map.entities[0].image_lg}
        locationName={match.voting.location.pick}
        locationImage={match.voting.location.entities[0].image_sm}
      />

      <TeamMemberGroup members={match.teams.faction2.roster} position="right" />
    </motion.div>
  );
}
