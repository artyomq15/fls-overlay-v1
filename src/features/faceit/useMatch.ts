import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

function fetchMatch(id: string) {
  return faceitDataService.getMatch(id);
}

export function useMatch(id: string) {
  const query = useQuery({
    queryKey: ["faceit/matches", id],
    queryFn: () => fetchMatch(id),
    enabled: !!id,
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
