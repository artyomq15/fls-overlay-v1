import { FaceitPlayerSummary, FaceitTeamMember } from "@/types";

import { TeamMemberCard } from "../TeamMemberCard";

import styles from "./TeamMemberGroup.module.scss";
import clsx from "clsx";

export function TeamMemberGroup({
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
      {members.map((m, index) => {
        return (
          <TeamMemberCard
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
  );
}
