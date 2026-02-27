import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

function fetchMatchDemocracy(token: string, id: string) {
  return faceitDataService.getMatchDemocracy(token, id);
}

export function useMatchDemocracy(token: string, id: string) {
  const query = useQuery({
    queryKey: ["faceit/matches/democracy", token, id],
    queryFn: () => fetchMatchDemocracy(token, id),
    enabled: !!token && !!id,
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
