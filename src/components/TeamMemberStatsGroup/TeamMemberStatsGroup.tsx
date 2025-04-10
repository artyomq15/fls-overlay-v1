import {
  FaceitPlayerSummary,
  FaceitTeamMember,
  FaceitTeamStats,
} from "@/types";
import { motion } from "motion/react";

import { TeamMemberStatsCard } from "../TeamMemberStatsCard";

import styles from "./TeamMemberStatsGroup.module.scss";
import clsx from "clsx";

export function TeamMemberStatsGroup({
  userId,
  // teamId,
  members,
  win,
  teamStats,
  playersSummary,
  partyBorders,
  position,
}: {
  userId: string;
  teamId: string;
  members: FaceitTeamMember[];
  win: boolean;
  teamStats?: FaceitTeamStats;
  playersSummary: Record<string, FaceitPlayerSummary>;
  partyBorders: Record<string, string>;
  position: "left" | "right";
}) {
  if (!teamStats) {
    return null;
  }

  const reversed = position === "right";

  return (
    <div
      className={clsx(styles.container, reversed && styles.containerReversed)}
    >
      <div className={clsx(styles.content, reversed && styles.contentReversed)}>
        {members.map((m, index) => {
          const playerStats = teamStats.players.find(
            (p) => p.playerId === m.id
          );

          return (
            <TeamMemberStatsCard
              key={m.id}
              index={index}
              member={m}
              playerSummary={playersSummary[m.id]}
              playerStats={playerStats}
              partyColor={partyBorders[m.partyId]}
              active={m.id === userId}
              position={position}
              currentUserId={userId}
            />
          );
        })}
      </div>

      <motion.div
        className={clsx(
          styles.score,
          reversed && styles.scoreReversed,
          win && styles.scoreWin
        )}
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        transition={{
          duration: 0.5,
          bounce: 0,
          delay: 2,
        }}
      >
        {teamStats.c5}
      </motion.div>
    </div>
  );
}
