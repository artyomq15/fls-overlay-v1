import { FaceitTeamParty } from "@/types";

export const getPartyBorders = (parties: FaceitTeamParty[]) => {
  const partyBordersPool: string[] = [
    "#af3dff",
    "#55ffe1",
    "#d60f84",
    "#ffd400",
  ];
  const soloBorder = "rgb(80, 80, 80)";

  return parties.reduce<Record<string, string>>((acc, party) => {
    if (!acc[party.partyId]) {
      if (party.users.length <= 1) {
        acc[party.partyId] = soloBorder;
      } else {
        acc[party.partyId] = partyBordersPool.splice(0, 1)[0];
      }
    }

    return acc;
  }, {});
};
