import { faceitDataService } from "@/data-services";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

function fetchUserQueue(id: string, token: string) {
  return faceitDataService.getUserQueue(id, token);
}

export function useUserQueue(
  id: string,
  token: string,
  enabled: boolean = true
) {
  const query = useQuery({
    queryKey: ["faceit/user/queue", id, token],
    queryFn: () => fetchUserQueue(id, token),
    enabled: enabled && !!id && !!token,
    gcTime: 0,
    staleTime: 0,
    retry: 0,
  });

  const refetch = query.refetch;

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (enabled && !!id && !!token) {
      timeout = setInterval(() => {
        refetch();
      }, 3000);
    }

    return () => {
      clearInterval(timeout);
    };
  }, [enabled, id, token, refetch]);

  return query;
}
