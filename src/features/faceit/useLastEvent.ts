import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";

function fetchLastEvent(id: string) {
  return faceitDataService.getLastEvent(id);
}

export function useLastEvent(id: string) {
  return useQuery({
    queryKey: ["faceit/events", id],
    queryFn: () => fetchLastEvent(id),
    enabled: !!id,
    gcTime: 0,
    staleTime: 0,
  });
}
