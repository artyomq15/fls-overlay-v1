import { useLastEvent } from "@/features/faceit";
import { useQueryClient } from "@tanstack/react-query";
import { ReactNode, useEffect, useRef, useState } from "react";
import { OverlayBase, OverlayBaseRef } from "./OvelayBase";
import {
  MatchFinishedOverlayPresenter,
  MatchReadyOverlayPresenter,
} from "./presenters";

const EVENT_POLL_INTERVAL = 10000;

export function EventsContainer({ id }: { id: string }) {
  const overlayBaseRef = useRef<OverlayBaseRef>(null);

  const queryClient = useQueryClient();
  const lastEventQuery = useLastEvent(id);

  const [presenter, setPresenter] = useState<ReactNode>(null);

  useEffect(() => {
    const timeout = setInterval(() => {
      queryClient.invalidateQueries({
        queryKey: ["faceit/events"],
      });
    }, EVENT_POLL_INTERVAL);

    return () => {
      clearInterval(timeout);
    };
  }, [queryClient]);

  useEffect(() => {
    if (overlayBaseRef.current) {
      setPresenter(
        lastEventQuery.isFetching ? (
          <MatchReadyOverlayPresenter
            id="1-8d5e6565-417c-4a3f-8981-2afffc42efb2"
            overlayBaseRef={overlayBaseRef}
          />
        ) : (
          <MatchFinishedOverlayPresenter
            id="1-8d5e6565-417c-4a3f-8981-2afffc42efb2"
            overlayBaseRef={overlayBaseRef}
          />
        )
      );
    }
  }, [lastEventQuery.isFetching]);

  return (
    <>
      <OverlayBase ref={overlayBaseRef} />
      {presenter}
    </>
  );
}
