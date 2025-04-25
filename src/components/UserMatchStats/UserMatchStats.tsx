import {
  FaceitMatch,
  FaceitMatchStats,
  FaceitProfile,
  FaceitTeamMember,
} from "@/types";

import styles from "./UserMatchStats.module.scss";
import { SkillLevel } from "../SkillLevel";
import clsx from "clsx";
import { EloIcon } from "@/assets/icons";
import { motion, Transition, Variants } from "motion/react";
import SlotCounter from "react-slot-counter";
import { useEffect, useState } from "react";

const elementAnimationStates: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};
const getElementAnimationTransition: (order: number) => Transition = (
  order: number
) => ({
  duration: 0.7,
  bounce: 0,
  ease: "easeInOut",
  delay: order * 0.1 + 1,
});

const getUserTeamAndStats = (stats: FaceitMatchStats, userId: string) => {
  for (let i = 0; i < stats.teams.length; i++) {
    for (let j = 0; j < stats.teams[i].players.length; j++) {
      if (stats.teams[i].players[j].playerId === userId) {
        return {
          team: stats.teams[i],
          stats: stats.teams[i].players[j],
        };
      }
    }
  }

  return {
    team: null,
    stats: null,
  };
};

const getUserMatchStartData = (
  match: FaceitMatch,
  teamId: string,
  userId: string
) => {
  let team: Array<FaceitTeamMember> = [];

  if (match.teams.faction1.id === teamId) {
    team = match.teams.faction1.roster;
  } else if (match.teams.faction2.id === teamId) {
    team = match.teams.faction2.roster;
  }

  return team.find((member) => member.id === userId) || null;
};

export function UserMatchStats({
  profile,
  match,
  matchStats,
}: {
  profile: FaceitProfile;
  match: FaceitMatch;
  matchStats: FaceitMatchStats;
}) {
  const { team, stats } = getUserTeamAndStats(matchStats, profile.id);

  const [newElo, setNewElo] = useState<number | undefined>(undefined);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setNewElo(profile.games.cs2.faceit_elo);
    }, 3000);

    return () => {
      clearTimeout(timeout);
    };
  }, [profile.games.cs2.faceit_elo]);

  if (!team || !stats) {
    return null;
  }

  const userMatchStartData = getUserMatchStartData(
    match,
    team.teamId,
    profile.id
  );

  if (!userMatchStartData) {
    return null;
  }

  const win = team.teamId === matchStats.i2;
  const diff = profile.games.cs2.faceit_elo - userMatchStartData.elo;

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.personal}
        variants={elementAnimationStates}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={getElementAnimationTransition(0)}
      >
        <img src={profile.avatar} className={styles.avatar} />

        <div className={styles.other}>
          <SkillLevel
            level={profile.games.cs2.skill_level}
            rank={profile.ranking.region}
          />
          <div className={styles.nickname}>{profile.nickname}</div>
        </div>
      </motion.div>

      <motion.div
        className={clsx(
          styles.result,
          win ? styles.resultWin : styles.resultLoss
        )}
        variants={elementAnimationStates}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={getElementAnimationTransition(1)}
      >
        {win ? "WIN" : "LOSS"}
      </motion.div>

      <motion.div
        className={styles.elo}
        variants={elementAnimationStates}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={getElementAnimationTransition(2)}
      >
        <div className={styles.main}>
          <EloIcon className={styles.icon} />
          <SlotCounter
            value={newElo || userMatchStartData.elo}
            sequentialAnimationMode
            useMonospaceWidth
            containerClassName={styles.current}
            duration={2}
          />
        </div>
        {diff !== 0 && (
          <div
            className={clsx(
              styles.diff,
              diff > 0
                ? styles.diffPlus
                : diff < 0
                  ? styles.diffMinus
                  : undefined
            )}
          >
            {diff > 0 ? "+" : ""}
            {diff}
          </div>
        )}
      </motion.div>

      <motion.div
        className={styles.stats}
        variants={elementAnimationStates}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={getElementAnimationTransition(3)}
      >
        <div className={styles.prop}>
          <div className={styles.value}>
            {stats.i6}/{stats.i8}/{stats.i7}
          </div>
          <div className={styles.label}>K/D/A</div>
        </div>

        <div className={styles.prop}>
          <div className={styles.value}>{stats.c2}</div>
          <div className={styles.label}>K/D Ratio</div>
        </div>

        <div className={styles.prop}>
          <div className={styles.value}>{stats.c3}</div>
          <div className={styles.label}>K/R Ratio</div>
        </div>

        <div className={styles.prop}>
          <div className={styles.value}>{stats.c4}</div>
          <div className={styles.label}>HS %</div>
        </div>

        <div className={styles.prop}>
          <div className={styles.value}>{stats.c10}</div>
          <div className={styles.label}>ADR</div>
        </div>
      </motion.div>
    </div>
  );
}
