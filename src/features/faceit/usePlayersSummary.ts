import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";

function fetchPlayersSummary(ids: string[]) {
  return faceitDataService.getPlayersSummary(ids);
}

export function usePlayersSummary(ids: string[]) {
  return useQuery({
    queryKey: ["faceit/players-summary", ids],
    queryFn: () => fetchPlayersSummary(ids),
    enabled: !!ids && ids.length !== 0,
    gcTime: 0,
    staleTime: 0,
    retry: 0,
  });
}
