import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

function fetchUserQueue(token: string, id: string) {
  return faceitDataService.getUserQueue(token, id);
}

export function useUserQueue(
  token: string,
  id: string,
  enabled: boolean = true
) {
  const query = useQuery({
    queryKey: ["faceit/user/queue", token, id],
    queryFn: () => fetchUserQueue(token, id),
    enabled: enabled && !!token && !!id,
    gcTime: 0,
    staleTime: 0,
    retry: 0,
  });

  const refetch = query.refetch;

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (enabled && !!token && !!id) {
      timeout = setInterval(() => {
        refetch();
      }, 3000);
    }

    return () => {
      clearInterval(timeout);
    };
  }, [enabled, token, id, refetch]);

  return query;
}
