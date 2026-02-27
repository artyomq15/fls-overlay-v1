import { useProfile } from "@/features/faceit";
import { getRouteApi } from "@tanstack/react-router";
import { EventsContainer } from "./components";

const routeApi = getRouteApi("/overlay");

export function OverlayPage() {
  const { nickname, token } = routeApi.useSearch();

  const profileQuery = useProfile(token, nickname);

  if (!profileQuery.data) {
    return null;
  }

  return (
    <EventsContainer
      nickname={nickname}
      userId={profileQuery.data.id}
      token={token}
    />
  );
}
