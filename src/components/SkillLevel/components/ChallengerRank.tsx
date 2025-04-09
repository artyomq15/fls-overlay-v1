import { SkillLevelChallenger } from "@/assets/skill-level";
import clsx from "clsx";

import styles from "./ChallengerRank.module.scss";

const getChallengerColor = (rank: number): string => {
  switch (rank) {
    case 1:
      return "#FFD336";
    case 2:
      return "#DEF5FF";
    case 3:
      return "#FF7236";
    default:
      return "#E80128";
  }
};

export function ChallengerRank({ rank }: { rank: number }) {
  const color = getChallengerColor(rank);

  return (
    <div
      className={clsx(styles.container)}
      style={{
        backgroundColor: color,
      }}
    >
      <div className={clsx(styles.rank)}>
        <span>#</span>
        <span>{rank}</span>
      </div>
      <SkillLevelChallenger className={clsx(styles.icon)} fill={color} />
    </div>
  );
}
