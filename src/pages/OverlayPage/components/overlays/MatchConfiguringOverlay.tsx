import { motion, Transition, Variants } from "motion/react";

import styles from "./MatchConfiguringOverlay.module.scss";

const elementAnimationStates: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};
const elementAnimationTransition: Transition = {
  duration: 0.7,
  bounce: 0,
  ease: "easeInOut",
  delay: 1,
};

export function MatchConfiguringOverlay() {
  return (
    <motion.div
      className={styles.container}
      variants={elementAnimationStates}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={elementAnimationTransition}
    >
      <div className={styles.content}>
        <span className={styles.label}>MATCH CONFIGURING</span>
        <span className={styles.loader}></span>
      </div>
    </motion.div>
  );
}
