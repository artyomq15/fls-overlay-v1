import { useLastEvent } from "@/features/faceit";
import { useQueryClient } from "@tanstack/react-query";
import { ReactNode, useEffect, useRef, useState } from "react";
import { OverlayBase, OverlayBaseRef } from "./OvelayBase";
import {
  MatchFinishedSoloOverlayPresenter,
  MatchReadyOverlayPresenter,
} from "./presenters";
import { FaceitEvent } from "@/types";
// import { MatchConfiguringOverlayPresenter } from "./presenters/MatchConfiguringOverlayPresenter";

const EVENT_POLL_INTERVAL = 10000;

export function EventsContainer({
  nickname,
  userId,
}: {
  nickname: string;
  userId: string;
}) {
  const overlayBaseRef = useRef<OverlayBaseRef>(null);

  const queryClient = useQueryClient();
  const lastEventQuery = useLastEvent(userId);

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
    const getPresenter = (data: FaceitEvent | undefined) => {
      if (!data) {
        return null;
      }

      switch (data.event) {
        case "match_status_ready":
          return (
            <MatchReadyOverlayPresenter
              userId={userId}
              matchId={data.payload.id}
              overlayBaseRef={overlayBaseRef}
            />
          );
        case "match_status_finished":
          return (
            <MatchFinishedSoloOverlayPresenter
              nickname={nickname}
              userId={userId}
              matchId={data.payload.id}
              overlayBaseRef={overlayBaseRef}
            />
            // <MatchFinishedOverlayPresenter
            //   userId={userId}
            //   matchId={data.payload.id}
            //   overlayBaseRef={overlayBaseRef}
            // />
          );
        // case "match_object_created":
        // case "match_status_configuring":
        //   return (
        //     <MatchConfiguringOverlayPresenter
        //       userId={userId}
        //       matchId={data.payload.id}
        //       overlayBaseRef={overlayBaseRef}
        //     />
        //   );
        default:
          return null;
      }
    };

    setPresenter(getPresenter(lastEventQuery.data));
  }, [nickname, userId, lastEventQuery.data]);

  return (
    <>
      <OverlayBase ref={overlayBaseRef} />
      {presenter}
    </>
  );
}
