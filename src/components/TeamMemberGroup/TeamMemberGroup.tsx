import { FaceitTeamMember } from "@/types";

import { TeamMemberCard } from "../TeamMemberCard";

import styles from "./TeamMemberGroup.module.scss";
import clsx from "clsx";

export function TeamMemberGroup({
  members,
  position,
}: {
  members: FaceitTeamMember[];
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
            position={position}
          />
        );
      })}
    </div>
  );
}
