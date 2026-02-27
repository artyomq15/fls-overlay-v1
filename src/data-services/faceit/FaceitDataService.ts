import {
  FaceitEvent,
  FaceitMatch,
  FaceitMatchStats,
  FaceitPlayerSummary,
  FaceitProfile,
  FaceitQueue,
} from "@/types";

import { faceitInstance } from "./instance";

export class FaceitDataService {
  public async getLastEvent(id: string) {
    const apiCall = await faceitInstance.get<FaceitEvent>(
      `/users/${id}/events/last`
    );

    return apiCall.data;
  }

  public async getProfile(token: string, nickname: string) {
    const apiCall = await faceitInstance.get<FaceitProfile>(`/users/search`, {
      params: {
        nickname,
        token,
      },
    });

    return apiCall.data;
  }

  public async getUserQueue(token: string, id: string) {
    const apiCall = await faceitInstance.get<FaceitQueue>(
      `/users/${id}/queue`,
      {
        params: {
          token,
        },
      }
    );

    return apiCall.data;
  }

  public async getMatch(token: string, id: string) {
    const apiCall = await faceitInstance.get<FaceitMatch>(`/matches/${id}`, {
      params: {
        token,
      },
    });

    if (
      apiCall.data?.teams?.faction1 &&
      apiCall.data?.teams?.faction2 &&
      apiCall.data?.voting?.location &&
      apiCall.data?.voting?.map
    ) {
      return apiCall.data;
    }

    throw new Error("no teams in match");
  }

  public async getMatchStats(token: string, id: string) {
    const apiCall = await faceitInstance.get<FaceitMatchStats>(
      `/matches/${id}/stats`,
      {
        params: {
          token,
        },
      }
    );

    return apiCall.data;
  }

  public async getMatchDemocracy(token: string, id: string) {
    const apiCall = await faceitInstance.get<FaceitMatchStats>(
      `/matches/${id}/democracy`,
      {
        params: {
          token,
        },
      }
    );

    return apiCall.data;
  }

  public async getPlayersSummary(token: string, ids: Array<string>) {
    const apiCall = await faceitInstance.post<
      Record<string, FaceitPlayerSummary>
    >(
      `/users/summary`,
      {
        ids,
      },
      {
        params: {
          token,
        },
      }
    );

    return apiCall.data;
  }
}
