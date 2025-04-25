export type FaceitProfile = {
  id: string;
  nickname: string;
  avatar: string;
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

export type FaceitEventType =
  | "match_object_created"
  | "match_status_ready"
  | "match_status_finished"
  | "match_status_configuring"
  | "match_status_cancelled"
  | "match_status_aborted";

export type FaceitEvent = {
  event: FaceitEventType;
  payload: {
    id: string;
  };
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

export type FaceitTeamParty = {
  partyId: string;
  users: Array<string>;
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
  calculateElo: boolean;
  voting: {
    location: FaceitVoting;
    map: FaceitVoting;
  };
  parties: Array<FaceitTeamParty>;
  teams: {
    faction1: {
      id: string;
      roster: Array<FaceitTeamMember>;
    };
    faction2: {
      id: string;
      roster: Array<FaceitTeamMember>;
    };
  };
};

export type FaceitPlayerSummaryGame = {
  game: "cs2";
  elo: number;
  skill_level: number;
};

export type FaceitPlayerSummary = {
  id: string;
  country: string;
  games: Array<FaceitPlayerSummaryGame>;
};

export type FaceitPlayerStats = {
  playerId: string;
  i6: string; //kills
  i8: string; //deaths
  i7: string; //assists
  c2: string; //kd
  c3: string; //kr
  c4: string; //hsPercent
  c10: string; //adr
};

export type FaceitTeamStats = {
  players: Array<FaceitPlayerStats>;
  teamId: string;
  c5: string; // rounds won
};

export type FaceitMatchStats = {
  matchId: string;
  i2: string; // winner team id
  teams: Array<FaceitTeamStats>;
};

export type FaceitQueue = {
  players: Array<{
    partyId: string;
    queueId: string;
    game: "cs2";
    region: string;
    entityId: string;
    entityType: string;
    players: number;
    userIds: string[];
    insertedAt: string;
    gsuper: boolean;
  }>;
  lastPlayed: {
    queueId: null;
    cooldown: null;
  };
};
