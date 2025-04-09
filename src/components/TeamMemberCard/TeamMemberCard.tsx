import { FaceitTeamMember } from "@/types";
import styles from "./TeamMemberCard.module.scss";
import { useState } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { SkillLevel } from "../SkillLevel";
import { EloIcon } from "@/assets/icons";

export function TeamMemberCard({
  member,
  position,
  index,
}: {
  member: FaceitTeamMember;
  position: "left" | "right";
  index: number;
}) {
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(member.avatar);
  // avatar may be failed to load

  const handleAvatarError = () => {
    setAvatarUrl(
      "https://distribution.faceit-cdn.net/images/5f7073a9-398e-41ee-bb42-54693cf108f7.jpeg"
    );
  };

  const reversed = position === "right";

  return (
    <motion.div
      className={clsx(styles.container, reversed && styles.containerReversed)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.5,
        bounce: 0,
        ease: "easeIn",
        delay: index * 0.2 + 1,
      }}
    >
      <div
        className={clsx(styles.personal, reversed && styles.personalReversed)}
      >
        <img
          src={avatarUrl}
          className={styles.avatar}
          onError={handleAvatarError}
        ></img>
        <div className={styles.nickname}>{member.nickname}</div>
      </div>
      <div className={clsx(styles.skill, reversed && styles.skillReversed)}>
        <EloIcon className={styles.eloIcon} />
        <span>{member.elo}</span>
        <SkillLevel
          level={member.gameSkillLevel}
          rank={member?.regionalRank || 2000}
        />
      </div>
    </motion.div>
  );
}
