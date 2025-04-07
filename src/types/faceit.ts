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

export type FaceitMatch = {
  prop: "value";
};

export type FaceitMatchStats = {
  prop: "value";
};
