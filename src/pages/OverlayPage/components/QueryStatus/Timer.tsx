import { getFormattedTimeDifference } from "@/utils";
import dayjs from "dayjs";
import { useEffect, useState } from "react";

export function Timer({ from }: { from: string }) {
  const [time, setTime] = useState<string | undefined>(undefined);

  useEffect(() => {
    setTime(getFormattedTimeDifference(dayjs(from), dayjs()));

    let timeout: NodeJS.Timeout;

    if (from) {
      timeout = setInterval(() => {
        setTime(getFormattedTimeDifference(dayjs(from), dayjs()));
      }, 1000);
    }

    return () => {
      clearInterval(timeout);
    };
  }, [from]);

  return time;
}
