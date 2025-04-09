import { faceitDataService } from "@/data-services";
import { FaceitMatch } from "@/types";
import { useQuery } from "@tanstack/react-query";

function fetchMatch(id: string): Promise<FaceitMatch> {
  return faceitDataService.getMatch(id) as Promise<FaceitMatch>;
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
