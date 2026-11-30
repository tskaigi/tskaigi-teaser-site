export const formatMonthDay = (date: string): string => {
  const { month, day } = Temporal.PlainDate.from(date);
  return `${month}/${day}`;
};
