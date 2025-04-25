import { useLastEvent, useUserQueue } from "@/features/faceit";
import { AnimatePresence, motion, Variants } from "motion/react";

import styles from "./QueryStatus.module.scss";
import { Transition } from "motion";
import { Timer } from "./Timer";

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

export function QueryStatus({
  userId,
  token,
}: {
  userId: string;
  token: string;
}) {
  const lastEventQuery = useLastEvent(userId);

  const queueDisabled =
    lastEventQuery.data?.event === "match_object_created" ||
    lastEventQuery.data?.event === "match_status_ready" ||
    lastEventQuery.data?.event === "match_status_configuring";

  const userQueueQuery = useUserQueue(userId, token, !queueDisabled);

  const dateFrom = userQueueQuery.data?.players?.[0]?.insertedAt;

  return (
    <AnimatePresence>
      {queueDisabled ||
      !userQueueQuery.data ||
      userQueueQuery.data.players.length === 0 ||
      !dateFrom ? null : (
        <motion.div
          className={styles.container}
          variants={elementAnimationStates}
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={elementAnimationTransition}
        >
          <div className={styles.content}>
            <span className={styles.label}>FINDING MATCH</span>
            <span className={styles.counter}>
              <Timer from={dateFrom} />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
