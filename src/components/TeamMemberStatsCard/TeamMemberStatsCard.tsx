import { FaceitPlayerSummary, FaceitTeamMember } from "@/types";
import styles from "./TeamMemberStatsCard.module.scss";
import { useState } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { SkillLevel } from "../SkillLevel";
import { EloIcon } from "@/assets/icons";

export function TeamMemberStatsCard({
  member,
  playerSummary,
  partyColor,
  active,
  position,
  index,
}: {
  member: FaceitTeamMember;
  playerSummary?: FaceitPlayerSummary;
  partyColor: string;
  active: boolean;
  position: "left" | "right";
  index: number;
}) {
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(
    member.avatar || "/avatar_fallback.jpg"
  );

  const handleAvatarError = () => {
    setAvatarUrl("/avatar_fallback.jpg");
  };

  const reversed = position === "right";

  return (
    <motion.div
      className={clsx(styles.container, reversed && styles.containerReversed)}
      style={{
        border: `3px solid transparent`,
        borderLeftWidth: reversed
          ? undefined
          : partyColor === "rgb(80, 80, 80)"
            ? undefined
            : "5px",
        borderRightWidth: reversed
          ? partyColor === "rgb(80, 80, 80)"
            ? undefined
            : "5px"
          : undefined,
        background: `
          linear-gradient(var(--widget-background), var(--widget-background) 0) padding-box,
          linear-gradient(to ${reversed ? "left" : "right"}, ${partyColor}, 30%, rgb(80, 80, 80)) border-box`,
      }}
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
      <div className={clsx(styles.content, reversed && styles.contentReversed)}>
        <div
          className={clsx(styles.personal, reversed && styles.personalReversed)}
        >
          <div className={styles.avatarContainer}>
            <img
              src={avatarUrl}
              className={styles.avatar}
              onError={handleAvatarError}
            />
            <img
              src={`https://flagcdn.com/h24/${playerSummary?.country || ""}.png`}
              className={styles.country}
            />
          </div>
          <div
            className={clsx(styles.nickname, active && styles.nicknameActive)}
          >
            {member.nickname}
          </div>
        </div>
        <div className={clsx(styles.skill, reversed && styles.skillReversed)}>
          <EloIcon className={styles.eloIcon} />
          <span>{member.elo}</span>
          <SkillLevel
            level={member.gameSkillLevel}
            rank={member?.regionalRank || 2000}
          />
        </div>
      </div>

      <div className={clsx(styles.separator)} />
    </motion.div>
  );
}
