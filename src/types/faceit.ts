export type FaceitProfile = {
  id: string;
  nickname: string;
  country: string; // "nl"...
  games: {
    cs2: {
      region: string; // "EU"...
      game_player_id: string;
      skill_level: number;
      faceit_elo: number;
      game_player_name: string;
    };
  };
  settings: { language: "en" };
  friends_ids: string[];
  faceit_url: string;
  verified: boolean;
  activated_at: string;
  ranking: {
    region: number;
    country: number;
  };
  // other props
};

export type FaceitEventType = "";

export type FaceitEvent = {
  event: FaceitEventType;
};

export type FaceitVoting = {
  entities: Array<{
    guid: string;
    image_lg: string;
    image_sm: string;
    name: string;
  }>;
  pick: string;
};

export type FaceitTeamMember = {
  id: string;
  nickname: string;
  avatar: string;
  elo: number;
  gameSkillLevel: number;
  partyId: string;
  regionalRank?: number;
};

export type FaceitMatch = {
  id: string;
  voting: {
    location: FaceitVoting;
    map: FaceitVoting;
  };
  parties: Array<{
    partyId: string;
    users: Array<string>;
  }>;
  teams: {
    faction1: {
      roster: Array<FaceitTeamMember>;
    };
    faction2: {
      roster: Array<FaceitTeamMember>;
    };
  };
};

export type FaceitMatchStats = {
  prop: "value";
};
