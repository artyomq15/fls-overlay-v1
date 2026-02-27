import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

function fetchMatchStats(token: string, id: string) {
  return faceitDataService.getMatchStats(token, id);
}

export function useMatchStats(token: string, id: string) {
  const query = useQuery({
    queryKey: ["faceit/matches/stats", token, id],
    queryFn: () => fetchMatchStats(token, id),
    enabled: !!token && !!id,
    gcTime: 0,
    staleTime: 0,
    retry: 3,
    retryDelay: 3000,
  });

  const data = query.data;
  const isFetching = query.isFetching;
  const refetch = query.refetch;

  useEffect(() => {
    if (!data && !isFetching) {
      refetch();
    }
  }, [data, isFetching, refetch]);

  return query;
}
