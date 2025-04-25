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
  public async getProfile(nickname: string) {
    const apiCall = await faceitInstance.get<FaceitProfile>(
      // `http://localhost:4000/api/users/search`,
      `/users/search`,
      {
        params: {
          nickname,
        },
      }
    );

    return apiCall.data;
  }

  public async getLastEvent(id: string) {
    const apiCall = await faceitInstance.get<FaceitEvent>(
      // `http://localhost:4000/api/users/${id}/events/last`
      `/users/${id}/events/last`
    );

    return apiCall.data;
  }

  public async getUserQueue(id: string, token: string) {
    const apiCall = await faceitInstance.get<FaceitQueue>(
      // `http://localhost:4000/api/users/${id}/queue?token=${token}`
      `/users/${id}/queue?token=${token}`
    );

    return apiCall.data;
  }

  public async getMatch(id: string) {
    const apiCall = await faceitInstance.get<FaceitMatch>(`/matches/${id}`);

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

  public async getMatchStats(id: string) {
    const apiCall = await faceitInstance.get<FaceitMatchStats>(
      `/matches/${id}/stats`
    );

    return apiCall.data;
  }

  public async getMatchDemocracy(id: string) {
    const apiCall = await faceitInstance.get<FaceitMatchStats>(
      // `http://localhost:4000/api/matches/${id}/democracy`
      `/matches/${id}/democracy`
    );

    return apiCall.data;
  }

  public async getPlayersSummary(ids: Array<string>) {
    const apiCall = await faceitInstance.post<
      Record<string, FaceitPlayerSummary>
    >(`/users/summary`, {
      ids,
    });

    return apiCall.data;
  }
}
