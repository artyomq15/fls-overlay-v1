import {
  FaceitPlayerStats,
  FaceitPlayerSummary,
  FaceitTeamMember,
} from "@/types";
import styles from "./TeamMemberStatsCard.module.scss";
import { useState } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { SkillLevel } from "../SkillLevel";
import { EloIcon } from "@/assets/icons";
import { COLOR } from "@/constants";

export function TeamMemberStatsCard({
  member,
  playerSummary,
  playerStats,
  partyColor = COLOR.CARD_BORDER,
  active,
  position,
  index,
  currentUserId,
}: {
  member: FaceitTeamMember;
  playerSummary?: FaceitPlayerSummary;
  playerStats?: FaceitPlayerStats;
  partyColor?: string;
  active: boolean;
  position: "left" | "right";
  index: number;
  currentUserId: string;
}) {
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(
    member.avatar || "/avatar_fallback.jpg"
  );

  const handleAvatarError = () => {
    setAvatarUrl("/avatar_fallback.jpg");
  };

  const reversed = position === "right";

  const summaryGame = playerSummary?.games.find((g) => g.game === "cs2");

  if (!summaryGame) {
    return null;
  }

  const diff = summaryGame.elo - member.elo;
  const eloToShow = summaryGame.elo;
  const levelToShow = summaryGame.skill_level;

  return (
    <div className={clsx(styles.wrapper, reversed && styles.wrapperReversed)}>
      <motion.div
        className={clsx(styles.container, reversed && styles.containerReversed)}
        style={{
          border: `3px solid transparent`,
          borderLeftWidth: reversed
            ? undefined
            : partyColor === COLOR.CARD_BORDER
              ? undefined
              : "5px",
          borderRightWidth: reversed
            ? partyColor === COLOR.CARD_BORDER
              ? undefined
              : "5px"
            : undefined,
          background: `
          linear-gradient(var(--widget-background), var(--widget-background) 0) padding-box,
          linear-gradient(to ${reversed ? "left" : "right"}, ${partyColor}, 30%, ${COLOR.CARD_BORDER}) border-box`,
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
        <div
          className={clsx(styles.content, reversed && styles.contentReversed)}
        >
          <div
            className={clsx(
              styles.personal,
              reversed && styles.personalReversed
            )}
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
            <span>{eloToShow}</span>
            <SkillLevel
              level={levelToShow}
              rank={member?.regionalRank || 2000}
            />
          </div>
        </div>

        {!!playerStats && (
          <>
            <div className={clsx(styles.separator)} />

            <div
              className={clsx(styles.stats, reversed && styles.statsReversed)}
            >
              <div className={styles.prop}>
                <div className={styles.value}>
                  {playerStats.i6}/{playerStats.i8}/{playerStats.i7}
                </div>
                <div className={styles.label}>K/D/A</div>
              </div>

              <div className={styles.prop}>
                <div className={styles.value}>{playerStats.c2}</div>
                <div className={styles.label}>K/D Ratio</div>
              </div>

              <div className={styles.prop}>
                <div className={styles.value}>{playerStats.c3}</div>
                <div className={styles.label}>K/R Ratio</div>
              </div>

              <div className={styles.prop}>
                <div className={styles.value}>{playerStats.c4}</div>
                <div className={styles.label}>HS %</div>
              </div>

              <div className={styles.prop}>
                <div className={styles.value}>{playerStats.c10}</div>
                <div className={styles.label}>ADR</div>
              </div>
            </div>
          </>
        )}
      </motion.div>
      {member.id === currentUserId && (
        <motion.div
          className={clsx(
            styles.diff,
            reversed && styles.diffReversed,
            diff > 0 ? styles.diffPlus : diff < 0 ? styles.diffMinus : undefined
          )}
          initial={{ opacity: 0, x: 40 * (reversed ? -1 : 1) }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 * (reversed ? -1 : 1) }}
          transition={{
            duration: 0.5,
            bounce: 0,
            ease: "easeInOut",
            delay: index * 0.1 + 2.5,
          }}
        >
          {diff > 0 ? "+" : ""}
          {diff}
        </motion.div>
      )}
    </div>
  );
}
