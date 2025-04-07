import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";

function fetchMatchStats(id: string) {
  return faceitDataService.getMatchStats(id);
}

export function useMatchStats(id: string) {
  return useQuery({
    queryKey: ["faceit/matches/stats", id],
    queryFn: () => fetchMatchStats(id),
    enabled: !!id,
    gcTime: 0,
    staleTime: 0,
  });
}
