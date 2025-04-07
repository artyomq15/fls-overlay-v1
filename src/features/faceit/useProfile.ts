import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";

function fetchProfile(nickname: string) {
  return faceitDataService.getProfile(nickname);
}

export function useProfile(nickname: string) {
  return useQuery({
    queryKey: ["faceit/profile", nickname],
    queryFn: () => fetchProfile(nickname),
    enabled: !!nickname,
    gcTime: 0,
    staleTime: 0,
  });
}
