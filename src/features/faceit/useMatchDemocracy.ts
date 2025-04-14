import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

function fetchMatchDemocracy(id: string) {
  return faceitDataService.getMatchDemocracy(id);
}

export function useMatchDemocracy(id: string) {
  const query = useQuery({
    queryKey: ["faceit/matches/democracy", id],
    queryFn: () => fetchMatchDemocracy(id),
    enabled: !!id,
    gcTime: 0,
    staleTime: 0,
    retry: 0,
  });

  const refetch = query.refetch;

  useEffect(() => {
    const timeout = setInterval(() => {
      refetch();
    }, 2000);

    return () => {
      clearInterval(timeout);
    };
  }, [refetch]);

  return query;
}
