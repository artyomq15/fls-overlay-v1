import { FaceitPlayerSummary, FaceitTeamMember } from "@/types";

import { TeamMemberStatsCard } from "../TeamMemberStatsCard";

import styles from "./TeamMemberStatsGroup.module.scss";
import clsx from "clsx";

export function TeamMemberStatsGroup({
  userId,
  members,
  playersSummary,
  partyBorders,
  position,
}: {
  userId: string;
  members: FaceitTeamMember[];
  playersSummary: Record<string, FaceitPlayerSummary>;
  partyBorders: Record<string, string>;
  position: "left" | "right";
}) {
  return (
    <div
      className={clsx(
        styles.container,
        position === "right" && styles.containerReversed
      )}
    >
      <div
        className={clsx(
          styles.content,
          position === "right" && styles.contentReversed
        )}
      >
        {members.map((m, index) => {
          return (
            <TeamMemberStatsCard
              key={m.id}
              index={index}
              member={m}
              playerSummary={playersSummary[m.id]}
              partyColor={partyBorders[m.partyId]}
              active={m.id === userId}
              position={position}
            />
          );
        })}
      </div>

      <div>11</div>
    </div>
  );
}
