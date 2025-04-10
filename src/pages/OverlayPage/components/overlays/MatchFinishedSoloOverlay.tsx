import { useEffect } from "react";
import { motion, Transition, Variants } from "motion/react";
import { FaceitMatch, FaceitMatchStats, FaceitProfile } from "@/types";

import styles from "./MatchFinishedSoloOverlay.module.scss";
import { UserMatchStats } from "@/components";

const containerAnimationStates: Variants = {
  hidden: { y: 300, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};
const containerAnimationTransition: Transition = {
  duration: 1,
  bounce: 0,
  ease: "easeInOut",
};

export function MatchFinishedSoloOverlay({
  profile,
  match,
  matchStats,
}: {
  profile: FaceitProfile;
  match: FaceitMatch;
  matchStats: FaceitMatchStats;
}) {
  useEffect(() => {
    console.log("MatchFinishedSoloOverlay CREATE");

    return () => {
      console.log("MatchFinishedSoloOverlay DELETE");
    };
  }, []);

  return (
    <motion.div
      className={styles.container}
      variants={containerAnimationStates}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={containerAnimationTransition}
    >
      <UserMatchStats profile={profile} match={match} matchStats={matchStats} />
    </motion.div>
  );
}
