import clsx from "clsx";
import { motion, Variants } from "motion/react";

import styles from "./MapPicked.module.scss";
import { Transition } from "motion";

const mapAnimationStates: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};
const locationAnimationStates: Variants = {
  hidden: { y: -50, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};
const labelAnimationTransition: Transition = {
  duration: 1,
  bounce: 0,
  ease: "easeInOut",
  delay: 0.5,
};

export function MapPicked({
  mapName,
  mapImage,
  locationName,
  locationImage,
}: {
  mapName: string;
  mapImage: string;
  locationName: string;
  locationImage: string;
}) {
  return (
    <div className={styles.container}>
      <motion.div
        className={clsx(styles.card, styles.mapName)}
        variants={mapAnimationStates}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={labelAnimationTransition}
      >
        {mapName}
      </motion.div>

      <img src={mapImage} className={styles.mapImage}></img>

      <motion.div
        className={clsx(styles.card, styles.location)}
        variants={locationAnimationStates}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={labelAnimationTransition}
      >
        <span>{locationName}</span>
        <img src={locationImage} className={styles.locationImage}></img>
      </motion.div>
    </div>
  );
}
