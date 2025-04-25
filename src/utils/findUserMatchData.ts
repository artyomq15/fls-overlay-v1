import { FaceitMatch, FaceitTeamMember } from "@/types";

export function findUserMatchData(match: FaceitMatch, userId: string) {
  const eqFn = (member: FaceitTeamMember) => member.id === userId;

  const data = match.teams.faction1.roster.find(eqFn);

  if (data) {
    return data;
  }

  return match.teams.faction2.roster.find(eqFn);
}
