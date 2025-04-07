import {
  FaceitEvent,
  FaceitMatch,
  FaceitMatchStats,
  FaceitProfile,
} from "@/types";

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
      }, 3000);
    });

    // return apiCall.data;
  }

  public async getMatch(id: string) {
    const apiCall = await faceitInstance.get<FaceitMatch>(`/matches/${id}`);

    return apiCall.data;
  }

  public async getMatchStats(id: string) {
    const apiCall = await faceitInstance.get<FaceitMatchStats>(
      `/matches/${id}/stats`
    );

    return apiCall.data;
  }
}
