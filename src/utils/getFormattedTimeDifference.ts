import dayjs from "dayjs";

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;

export function getFormattedTimeDifference(
  timeFrom: dayjs.Dayjs,
  timeTo: dayjs.Dayjs
) {
  const diff = timeTo.diff(timeFrom, "millisecond");

  const minutes = Math.floor((diff % HOUR) / MINUTE);
  const seconds = Math.floor((diff % MINUTE) / SECOND);

  return `${formatWithLeadingZero(minutes)}:${formatWithLeadingZero(seconds)}`;
}

function formatWithLeadingZero(value: number) {
  return value > 9 ? String(value) : `0${value}`;
}
