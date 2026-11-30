import type { IsoDate } from "../constants/event";

export const formatMonthDay = (date: IsoDate): string => {
  const { month, day } = Temporal.PlainDate.from(date);
  return `${month}/${day}`;
};
