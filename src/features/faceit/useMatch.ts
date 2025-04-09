import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";

function fetchMatch(id: string) {
  return faceitDataService.getMatch(id);
}

export function useMatch(id: string) {
  return useQuery({
    queryKey: ["faceit/matches", id],
    queryFn: () => fetchMatch(id),
    enabled: !!id,
    gcTime: 0,
    staleTime: 0,
  });
}
