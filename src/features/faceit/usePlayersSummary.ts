import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";

function fetchPlayersSummary(token: string, ids: string[]) {
  return faceitDataService.getPlayersSummary(token, ids);
}

export function usePlayersSummary(token: string, ids: string[]) {
  return useQuery({
    queryKey: ["faceit/players-summary", token, ids],
    queryFn: () => fetchPlayersSummary(token, ids),
    enabled: !!token && !!ids && ids.length !== 0,
    gcTime: 0,
    staleTime: 0,
    retry: 0,
  });
}
