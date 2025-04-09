import { FaceitEvent, FaceitMatchStats, FaceitProfile } from "@/types";

import { faceitInstance } from "./instance";

export class FaceitDataService {
  public async getProfile(nickname: string) {
    const apiCall = await faceitInstance.get<FaceitProfile>(`/users/search`, {
      params: {
        nickname,
      },
    });

    return apiCall.data;
  }

  public async getLastEvent(id: string) {
    const apiCall = await faceitInstance.get<FaceitEvent>(
      `/users/${id}/events/last`
    );

    return new Promise((res, rej) => {
      setTimeout(() => {
        res(apiCall.data);
      }, 5000);
    });

    // return apiCall.data;
  }

  public async getMatch(id: string) {
    // const apiCall = await faceitInstance.get<FaceitMatch>(`/matches/${id}`);

    return new Promise((res, rej) => {
      setTimeout(() => {
        const match = {
          code: "OPERATION-OK",
          env: "prod",
          message: "Operation performed correctly.",
          payload: {
            id: "1-8f0276aa-a18d-439b-a153-80b6a6400de1",
            type: "DEFAULT",
            game: "cs2",
            region: "EU",
            organizerId: "faceit",
            entity: {
              type: "matchmaking",
              id: "f4148ddd-bce8-41b8-9131-ee83afcdd6dd",
              name: "Europe 5v5 Queue",
            },
            entityCustom: {
              queueId: "66140674f2200d1bec86ffd8",
              parties: {
                "0c9f989a-4cd5-4835-ac25-fad70a0ff101": [
                  "8c1d4742-4b5f-4fa1-972b-fab002f0cbab",
                  "a7745007-b6bc-464f-bb74-865695575848",
                  "1967645d-7cd2-415a-801f-7debd3c7dacb",
                ],
                "68e1d270-7a32-4e9f-97fe-676d3a42372c": [
                  "b0bf2cc2-198a-4a78-988d-2e7ff7ee6815",
                  "e5e8e2a6-d716-4493-b949-e16965f41654",
                ],
                "e5b02e22-b922-450e-9dc1-3517742ead7f": [
                  "212a8f0d-a8e7-44aa-be54-e89b38158a75",
                ],
                "edf50fbe-d3b2-412f-a7c1-67810daa0673": [
                  "edf50fbe-d3b2-412f-a7c1-67810daa0673",
                ],
                "f16f23f2-2668-4371-9bb8-4321c4be3021": [
                  "28da77e2-bcfd-4458-a91d-e4d59a1f38be",
                ],
                "f447fd8c-c6c9-4e29-93d2-9d2bef564805": [
                  "9d01d553-f06e-47bd-b800-2786a43d9bd8",
                  "d5086f97-9189-4415-aad2-c435006ec74a",
                ],
              },
              matcherMatchId: "ba70a215-eaeb-45e6-a998-81eee8693924",
              partyQueueDurations: {
                "0c9f989a-4cd5-4835-ac25-fad70a0ff101": 156.619,
                "68e1d270-7a32-4e9f-97fe-676d3a42372c": 520.475,
                "e5b02e22-b922-450e-9dc1-3517742ead7f": 172.195,
                "edf50fbe-d3b2-412f-a7c1-67810daa0673": 242.763,
                "f16f23f2-2668-4371-9bb8-4321c4be3021": 19.314,
                "f447fd8c-c6c9-4e29-93d2-9d2bef564805": 305.706,
              },
              effectiveRanking: 3799.2,
            },
            allowOngoingJoin: false,
            anticheatMode: "STRICT",
            calculateElo: true,
            afkAction: "CANCEL",
            drawAction: "AUTOWIN",
            failAction: "CANCEL",
            fbiManagement: true,
            adminTool: false,
            checkIn: {
              time: 30,
              totalCheckedIn: 10,
              totalPlayers: 10,
              endTime: "2025-04-07T15:57:34Z",
              checkedIn: false,
            },
            state: "FINISHED",
            status: "FINISHED",
            states: ["CHECK_IN", "VOTING", "CONFIGURING"],
            spectators: [],
            matchCustom: {
              id: "ba9f77af-ad46-46b2-978f-d21ae77da98e",
              overview: {
                description: {
                  en: "Default game mode for all Organizer hubs/tournaments.",
                },
                game: "cs2",
                label: {
                  en: "5v5",
                },
                name: "5v5",
                region: "EU",
                round: {
                  label: {
                    en: "BO1",
                  },
                  id: "1d4aa292-13d7-41c9-95f8-a87a61d40baf",
                  type: "faceit",
                  to_play: 1,
                  to_win: 1,
                },
                detections: {
                  afk: true,
                  leavers: true,
                },
                spectators: true,
                elo_mode: "5v5",
                expire_seconds: 30,
                flexible_factions: false,
                grouping_stats: "5v5",
                max_players: 10,
                min_players: 10,
                team_size: 5,
                time_to_connect: 210,
                time_out_select_random: true,
                organizer_id: "faceit",
                elo_type: "5v5",
                match_configuration_type: {
                  value: "automatic",
                  label: {
                    en: " ",
                  },
                },
                match_finished_type: {
                  value: "automatic",
                  label: {
                    en: " ",
                  },
                },
                game_type: "2Factions",
              },
              tree: {
                game_config: {
                  data_type: "string",
                  flags: {},
                  id: "tree|game_config",
                  leaf_node: true,
                  values: {
                    value: "quickmatch_config",
                  },
                },
                location: {
                  data_type: "complex",
                  display: {
                    priority: 2,
                  },
                  flags: {},
                  id: "tree|location",
                  label: {
                    en: "Game Server Location",
                  },
                  leaf_node: true,
                  name: "location",
                  values: {
                    multi_select: {
                      memberships: [],
                      minimum: 4,
                    },
                    value: [
                      {
                        class_name: "Netherlands",
                        game_location_id: "Netherlands",
                        guid: "Netherlands",
                        image_lg:
                          "https://distribution.faceit-cdn.net/images/flags/v1/nl.jpg?width=428&height=212",
                        image_sm:
                          "https://distribution.faceit-cdn.net/images/flags/v1/nl.jpg?width=110&height=55",
                        name: "Netherlands",
                      },
                    ],
                    voting_steps: [
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "pick",
                    ],
                  },
                },
                map: {
                  data_type: "complex",
                  display: {
                    priority: 1,
                  },
                  flags: {
                    votable: true,
                  },
                  id: "tree|map",
                  label: {
                    en: "Map(s)",
                  },
                  leaf_node: true,
                  name: "map",
                  values: {
                    multi_select: {
                      memberships: ["unlimited", "csgo", "premium", "plus"],
                      minimum: 5,
                    },
                    value: [
                      {
                        class_name: "de_anubis",
                        game_map_id: "de_anubis",
                        guid: "de_anubis",
                        image_lg:
                          "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/31f01daf-e531-43cf-b949-c094ebc9b3ea_1695819235255.jpeg",
                        image_sm:
                          "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/847a46ed-fbcc-4347-a64a-bc2d6a24be89_1695819226252.jpeg",
                        name: "Anubis",
                      },
                      {
                        class_name: "de_mirage",
                        game_map_id: "de_mirage",
                        guid: "de_mirage",
                        image_lg:
                          "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/7fb7d725-e44d-4e3c-b557-e1d19b260ab8_1695819144685.jpeg",
                        image_sm:
                          "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/796b5b23-41e4-4387-a4a9-0d28c1c57456_1695819136505.jpeg",
                        name: "Mirage",
                      },
                    ],
                    voting_steps: [
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "drop",
                      "pick",
                    ],
                  },
                },
                server_config: {
                  children: {
                    autoKick: {
                      data_type: "boolean",
                      flags: {},
                      id: "tree|server_config|children|autoKick",
                      leaf_node: true,
                      values: {
                        value: true,
                      },
                    },
                    bots: {
                      data_type: "boolean",
                      flags: {},
                      id: "tree|server_config|children|bots",
                      leaf_node: true,
                      values: {
                        value: true,
                      },
                    },
                    botsDifficulty: {
                      data_type: "integer_min_max",
                      flags: {},
                      id: "tree|server_config|children|botsDifficulty",
                      leaf_node: true,
                      values: {
                        max_value: 3,
                        min_value: 0,
                        value: 3,
                      },
                    },
                    deadTalk: {
                      data_type: "boolean",
                      display: {
                        priority: 5,
                      },
                      flags: {},
                      id: "tree|server_config|children|deadTalk",
                      label: {
                        en: "Dead talk",
                      },
                      leaf_node: true,
                      name: "deadTalk",
                      values: {
                        value: true,
                      },
                    },
                    freezeTime: {
                      data_type: "integer",
                      flags: {},
                      id: "tree|server_config|children|freezeTime",
                      leaf_node: true,
                      values: {
                        value: 20,
                      },
                    },
                    friendlyFire: {
                      data_type: "boolean",
                      flags: {},
                      id: "tree|server_config|children|friendlyFire",
                      leaf_node: true,
                      values: {
                        value: false,
                      },
                    },
                    gameMode: {
                      data_type: "integer",
                      flags: {},
                      id: "tree|server_config|children|gameMode",
                      leaf_node: true,
                      values: {
                        value: 1,
                      },
                    },
                    gameType: {
                      data_type: "integer_min_max",
                      flags: {},
                      id: "tree|server_config|children|gameType",
                      leaf_node: true,
                      values: {
                        max_value: 6,
                        min_value: 0,
                        value: 0,
                      },
                    },
                    knifeRound: {
                      data_type: "boolean",
                      flags: {},
                      id: "tree|server_config|children|knifeRound",
                      leaf_node: true,
                      values: {
                        value: true,
                      },
                    },
                    maxRounds: {
                      data_type: "integer_min_max",
                      flags: {},
                      id: "tree|server_config|children|maxRounds",
                      leaf_node: true,
                      values: {
                        max_value: 60,
                        min_value: 2,
                        value: 24,
                      },
                    },
                    overtimeHalftimePausetimer: {
                      data_type: "boolean",
                      flags: {},
                      id: "tree|server_config|children|overtimeHalftimePausetimer",
                      leaf_node: true,
                      values: {
                        value: false,
                      },
                    },
                    overtimeMaxRounds: {
                      data_type: "integer_min_max",
                      flags: {},
                      id: "tree|server_config|children|overtimeMaxRounds",
                      leaf_node: true,
                      values: {
                        max_value: 30,
                        min_value: 2,
                        value: 6,
                      },
                    },
                    overtimeStartMoney: {
                      data_type: "integer",
                      flags: {},
                      id: "tree|server_config|children|overtimeStartMoney",
                      leaf_node: true,
                      values: {
                        value: 10000,
                      },
                    },
                    pause: {
                      data_type: "boolean",
                      flags: {},
                      id: "tree|server_config|children|pause",
                      leaf_node: true,
                      values: {
                        value: false,
                      },
                    },
                    pauseTime: {
                      data_type: "integer_min_max",
                      flags: {},
                      id: "tree|server_config|children|pauseTime",
                      leaf_node: true,
                      values: {
                        max_value: 300,
                        min_value: 1,
                        value: 180,
                      },
                    },
                    startMoney: {
                      data_type: "integer_min_max",
                      flags: {},
                      id: "tree|server_config|children|startMoney",
                      leaf_node: true,
                      values: {
                        max_value: 1600,
                        min_value: 800,
                        value: 800,
                      },
                    },
                    startOnReady: {
                      data_type: "boolean",
                      flags: {},
                      id: "tree|server_config|children|startOnReady",
                      leaf_node: true,
                      values: {
                        value: false,
                      },
                    },
                    timeToConnect: {
                      data_type: "integer_min_max",
                      flags: {},
                      id: "tree|server_config|children|timeToConnect",
                      leaf_node: true,
                      link: "overview|timeToConnect",
                      optional: true,
                      values: {
                        max_value: 900,
                        min_value: 150,
                        value: 195,
                      },
                    },
                    timeoutMax: {
                      data_type: "integer_min_max",
                      display: {
                        priority: 3,
                      },
                      flags: {},
                      id: "tree|server_config|children|timeoutMax",
                      label: {
                        en: "Timeouts allowed",
                      },
                      leaf_node: true,
                      name: "timeoutMax",
                      values: {
                        max_value: 6,
                        min_value: 0,
                        value: 4,
                      },
                    },
                    timeoutTime: {
                      data_type: "integer_min_max",
                      display: {
                        priority: 4,
                      },
                      flags: {},
                      id: "tree|server_config|children|timeoutTime",
                      label: {
                        en: "Timeout length (secs)",
                      },
                      leaf_node: true,
                      name: "timeoutTime",
                      values: {
                        max_value: 120,
                        min_value: 30,
                        value: 30,
                      },
                    },
                    tvDelay: {
                      data_type: "integer_min_max",
                      flags: {},
                      id: "tree|server_config|children|tvDelay",
                      leaf_node: true,
                      values: {
                        max_value: 120,
                        min_value: 5,
                        value: 120,
                      },
                    },
                    voteKick: {
                      data_type: "boolean",
                      flags: {},
                      id: "tree|server_config|children|voteKick",
                      leaf_node: true,
                      values: {
                        value: false,
                      },
                    },
                  },
                  id: "tree|server_config",
                },
                stream: {
                  data_type: "boolean",
                  flags: {},
                  id: "tree|stream",
                  leaf_node: true,
                  values: {
                    value: false,
                  },
                },
              },
            },
            voting: {
              voted_entity_types: ["location", "map"],
              location: {
                entities: [
                  {
                    class_name: "Netherlands",
                    game_location_id: "Netherlands",
                    guid: "Netherlands",
                    image_lg:
                      "https://distribution.faceit-cdn.net/images/flags/v1/nl.jpg?width=428&height=212",
                    image_sm:
                      "https://distribution.faceit-cdn.net/images/flags/v1/nl.jpg?width=110&height=55",
                    name: "Netherlands",
                  },
                ],
                pick: ["Netherlands"],
              },
              map: {
                entities: [
                  {
                    class_name: "de_anubis",
                    game_map_id: "de_anubis",
                    guid: "de_anubis",
                    image_lg:
                      "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/31f01daf-e531-43cf-b949-c094ebc9b3ea_1695819235255.jpeg",
                    image_sm:
                      "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/847a46ed-fbcc-4347-a64a-bc2d6a24be89_1695819226252.jpeg",
                    name: "Anubis",
                  },
                  {
                    class_name: "de_mirage",
                    game_map_id: "de_mirage",
                    guid: "de_mirage",
                    image_lg:
                      "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/7fb7d725-e44d-4e3c-b557-e1d19b260ab8_1695819144685.jpeg",
                    image_sm:
                      "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/796b5b23-41e4-4387-a4a9-0d28c1c57456_1695819136505.jpeg",
                    name: "Mirage",
                  },
                ],
                pick: ["de_anubis"],
              },
            },
            maps: [
              {
                class_name: "de_anubis",
                game_map_id: "de_anubis",
                guid: "de_anubis",
                image_lg:
                  "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/31f01daf-e531-43cf-b949-c094ebc9b3ea_1695819235255.jpeg",
                image_sm:
                  "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/847a46ed-fbcc-4347-a64a-bc2d6a24be89_1695819226252.jpeg",
                name: "Anubis",
              },
              {
                class_name: "de_mirage",
                game_map_id: "de_mirage",
                guid: "de_mirage",
                image_lg:
                  "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/7fb7d725-e44d-4e3c-b557-e1d19b260ab8_1695819144685.jpeg",
                image_sm:
                  "https://assets.faceit-cdn.net/third_party/games/ce652bd4-0abb-4c90-9936-1133965ca38b/assets/votables/796b5b23-41e4-4387-a4a9-0d28c1c57456_1695819136505.jpeg",
                name: "Mirage",
              },
            ],
            locations: [
              {
                class_name: "Netherlands",
                game_location_id: "Netherlands",
                guid: "Netherlands",
                image_lg:
                  "https://distribution.faceit-cdn.net/images/flags/v1/nl.jpg?width=428&height=212",
                image_sm:
                  "https://distribution.faceit-cdn.net/images/flags/v1/nl.jpg?width=110&height=55",
                name: "Netherlands",
              },
            ],
            summaryResults: {
              ascScore: false,
              disqualified: [],
              voteKicked: [],
              winner: "faction1",
              leavers: [],
              afk: [],
              factions: {
                faction1: {
                  score: 1,
                },
                faction2: {
                  score: 0,
                },
              },
            },
            results: [
              {
                ascScore: false,
                disqualified: [],
                voteKicked: [],
                winner: "faction1",
                leavers: [],
                afk: [],
                factions: {
                  faction1: {
                    score: 1,
                  },
                  faction2: {
                    score: 0,
                  },
                },
              },
            ],
            demoURLs: [
              "https://demos-europe-central.backblaze.faceit-cdn.net/cs2/1-8f0276aa-a18d-439b-a153-80b6a6400de1-1-1.dem.gz",
            ],
            startedAt: "2025-04-07T16:00:31Z",
            configuredAt: "2025-04-07T15:57:52Z",
            readyAt: "2025-04-07T15:57:52Z",
            finishedAt: "2025-04-07T16:32:47Z",
            timeToConnect: 210,
            version: 37,
            createdAt: "2025-04-07T15:57:04Z",
            lastModified: "2025-04-07T16:32:47Z",
            parties: [
              {
                partyId: "0c9f989a-4cd5-4835-ac25-fad70a0ff101",
                users: [
                  "1967645d-7cd2-415a-801f-7debd3c7dacb",
                  "8c1d4742-4b5f-4fa1-972b-fab002f0cbab",
                  "a7745007-b6bc-464f-bb74-865695575848",
                ],
              },
              {
                partyId: "68e1d270-7a32-4e9f-97fe-676d3a42372c",
                users: [
                  "b0bf2cc2-198a-4a78-988d-2e7ff7ee6815",
                  "e5e8e2a6-d716-4493-b949-e16965f41654",
                ],
              },
              {
                partyId: "e5b02e22-b922-450e-9dc1-3517742ead7f",
                users: ["212a8f0d-a8e7-44aa-be54-e89b38158a75"],
              },
              {
                partyId: "edf50fbe-d3b2-412f-a7c1-67810daa0673",
                users: ["edf50fbe-d3b2-412f-a7c1-67810daa0673"],
              },
              {
                partyId: "f16f23f2-2668-4371-9bb8-4321c4be3021",
                users: ["28da77e2-bcfd-4458-a91d-e4d59a1f38be"],
              },
              {
                partyId: "f447fd8c-c6c9-4e29-93d2-9d2bef564805",
                users: [
                  "9d01d553-f06e-47bd-b800-2786a43d9bd8",
                  "d5086f97-9189-4415-aad2-c435006ec74a",
                ],
              },
            ],
            rosterWithSubstitutes: false,
            tags: [
              "super",
              "de_anubis,de_mirage",
              "Netherlands",
              "region2",
              "premium",
              "match_500",
              "verified",
              "nonfullstack",
            ],
            voteKick: {
              requiredTags: ["super"],
            },
            teams: {
              faction1: {
                id: "b0bf2cc2-198a-4a78-988d-2e7ff7ee6815",
                name: "team_Magnojezzz",
                avatar:
                  "https://distribution.faceit-cdn.net/images/26431c48-7630-46b7-abde-e73f358a1479.jpeg",
                leader: "b0bf2cc2-198a-4a78-988d-2e7ff7ee6815",
                roster: [
                  {
                    id: "b0bf2cc2-198a-4a78-988d-2e7ff7ee6815",
                    nickname: "Magnojezzz",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/26431c48-7630-46b7-abde-e73f358a1479.jpeg",
                    gameId: "76561198372023214",
                    gameName: "beyond possible",
                    memberships: ["premium"],
                    elo: 4758,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "68e1d270-7a32-4e9f-97fe-676d3a42372c",
                    regionalRank: 2,
                    streaming: false,
                  },
                  {
                    id: "e5e8e2a6-d716-4493-b949-e16965f41654",
                    nickname: "donk666",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/5f7073a9-398e-41ee-bb42-54693cf108f7.jpeg",
                    gameId: "76561198386265483",
                    gameName: "pohuisto``",
                    memberships: ["premium", "esea"],
                    elo: 5192,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "68e1d270-7a32-4e9f-97fe-676d3a42372c",
                    regionalRank: 1,
                    streaming: false,
                  },
                  {
                    id: "edf50fbe-d3b2-412f-a7c1-67810daa0673",
                    nickname: "_Krisman_",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/98564706-fc72-45d8-819d-9ffb65b64ac0.jpeg",
                    gameId: "76561198809761795",
                    gameName: "_Krisman_",
                    memberships: ["premium"],
                    elo: 3089,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "edf50fbe-d3b2-412f-a7c1-67810daa0673",
                    streaming: false,
                  },
                  {
                    id: "9d01d553-f06e-47bd-b800-2786a43d9bd8",
                    nickname: "-xdxdxdxd",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/e842c19b-72a2-4984-bc87-a74e241f7f17.jpeg",
                    gameId: "76561199204830286",
                    gameName: "ya begu karo4 i volosi nazad",
                    memberships: ["premium", "esea"],
                    elo: 3413,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "f447fd8c-c6c9-4e29-93d2-9d2bef564805",
                    streaming: false,
                  },
                  {
                    id: "d5086f97-9189-4415-aad2-c435006ec74a",
                    nickname: "mon7oku",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/7c7a565d-d51f-4e93-9447-6f124caaeb10.jpeg",
                    gameId: "76561199162484502",
                    gameName: "m7k",
                    memberships: ["premium", "esea"],
                    elo: 2831,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "f447fd8c-c6c9-4e29-93d2-9d2bef564805",
                    streaming: false,
                  },
                ],
                stats: {
                  winProbability: 0.55,
                  skillLevel: {
                    average: 10,
                    range: {
                      min: 10,
                      max: 10,
                    },
                  },
                  rating: 3857,
                },
                substituted: false,
              },
              faction2: {
                id: "8c1d4742-4b5f-4fa1-972b-fab002f0cbab",
                name: "team_maty0",
                avatar:
                  "https://distribution.faceit-cdn.net/images/a95d25b9-2e09-471f-bea6-da7c58dfb464.jpeg",
                leader: "8c1d4742-4b5f-4fa1-972b-fab002f0cbab",
                roster: [
                  {
                    id: "8c1d4742-4b5f-4fa1-972b-fab002f0cbab",
                    nickname: "maty0",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/a95d25b9-2e09-471f-bea6-da7c58dfb464.jpeg",
                    gameId: "76561198087870175",
                    gameName: "maty",
                    memberships: ["plus"],
                    elo: 3433,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "0c9f989a-4cd5-4835-ac25-fad70a0ff101",
                    streaming: false,
                  },
                  {
                    id: "1967645d-7cd2-415a-801f-7debd3c7dacb",
                    nickname: "EL0DON0R",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/0b989b3e-3240-4a2c-a0f0-00a0e91a3377.jpeg",
                    gameId: "76561198196664701",
                    gameName: "social experiment",
                    memberships: ["plus"],
                    elo: 3991,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "0c9f989a-4cd5-4835-ac25-fad70a0ff101",
                    regionalRank: 287,
                    streaming: false,
                  },
                  {
                    id: "a7745007-b6bc-464f-bb74-865695575848",
                    nickname: "leen-",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/d54a68d1-db46-4dbb-979c-81ba15cf3426.jpeg",
                    gameId: "76561199026065461",
                    gameName: "DOSTABKA_ELO",
                    memberships: ["premium", "esea"],
                    elo: 3867,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "0c9f989a-4cd5-4835-ac25-fad70a0ff101",
                    regionalRank: 454,
                    streaming: false,
                  },
                  {
                    id: "212a8f0d-a8e7-44aa-be54-e89b38158a75",
                    nickname: "mtyys666",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/28f95a76-02fd-4f02-a4b0-492b753295d7.jpeg",
                    gameId: "76561199033606532",
                    gameName: "mtyys",
                    memberships: ["esea", "plus"],
                    elo: 3764,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "e5b02e22-b922-450e-9dc1-3517742ead7f",
                    regionalRank: 644,
                    streaming: false,
                  },
                  {
                    id: "28da77e2-bcfd-4458-a91d-e4d59a1f38be",
                    nickname: "nopzy",
                    avatar:
                      "https://distribution.faceit-cdn.net/images/17c66949-a5e3-4c6e-9ed8-859dc67f055f.jpeg",
                    gameId: "76561198401421642",
                    gameName: "nopzy",
                    memberships: ["plus"],
                    elo: 3654,
                    gameSkillLevel: 10,
                    acReq: true,
                    partyId: "f16f23f2-2668-4371-9bb8-4321c4be3021",
                    regionalRank: 920,
                    streaming: false,
                  },
                ],
                stats: {
                  winProbability: 0.45,
                  skillLevel: {
                    average: 10,
                    range: {
                      min: 10,
                      max: 10,
                    },
                  },
                  rating: 3742,
                },
                substituted: false,
              },
            },
            anticheatRequired: true,
            skillFeedback: "SKILL_LEVEL",
          },
          time: 1744197751745,
          version: "1.253.0",
        };

        res(match.payload);
      }, 3000);
    });

    // return apiCall.data;
  }

  public async getMatchStats(id: string) {
    const apiCall = await faceitInstance.get<FaceitMatchStats>(
      `/matches/${id}/stats`
    );

    return apiCall.data;
  }

  // get player details
  // https://www.faceit.com/api/user-summary/v2/list
  // POST
  // body: ids: [string]
}
