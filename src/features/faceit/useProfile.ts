import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";

function fetchProfile(token: string, nickname: string) {
  return faceitDataService.getProfile(token, nickname);
}

export function useProfile(token: string, nickname: string) {
  const profileQuery = useQuery({
    queryKey: ["faceit/profile", token, nickname],
    queryFn: () => fetchProfile(token, nickname),
    enabled: !!token && !!nickname,
    gcTime: 0,
    staleTime: 0,
  });

  return profileQuery;
}
