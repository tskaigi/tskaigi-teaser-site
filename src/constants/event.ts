export type IsoDate = `${number}-${number}-${number}`;

export const EVENT = {
  name: "TSKaigi 2027",
  dates: ["2027-05-21", "2027-05-22"],
  startAt: "2027-05-21T00:00:00+09:00",
  venue: {
    name: "有明セントラルタワーホール＆カンファレンス",
    address: {
      country: "JP",
      region: "東京都",
      locality: "江東区",
      street: "有明3-7-18 有明セントラルタワー3F・4F",
    },
  },
} as const satisfies {
  name: string;
  dates: readonly [IsoDate, ...IsoDate[]];
  startAt: string;
  venue: {
    name: string;
    address: {
      country: string;
      region: string;
      locality: string;
      street: string;
    };
  };
};

export type EventInfo = typeof EVENT;
