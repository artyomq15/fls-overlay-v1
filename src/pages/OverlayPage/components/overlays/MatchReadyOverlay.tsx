import { FaceitMatch } from "@/types";
import { useEffect } from "react";
import { motion } from "motion/react";

import styles from "./MatchReadyOverlay.module.scss";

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
      <div>Anubis</div>
      <div>{match.prop}</div>
    </motion.div>
  );
}
