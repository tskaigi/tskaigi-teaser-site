import assert from "node:assert/strict";
import { test } from "node:test";
import { buildEventJsonLd, serializeJsonLd } from "./eventJsonLd.ts";

const event = {
  name: "TSKaigi 2027",
  dates: ["2027-05-21", "2027-05-22"],
  venue: {
    name: "有明セントラルタワーホール＆カンファレンス",
    address: {
      country: "JP",
      region: "東京都",
      locality: "江東区",
      street: "有明3-7-18 有明セントラルタワー3F・4F",
    },
  },
} as const;

const meta = {
  description: "説明文",
  url: "https://tskaigi.github.io/",
  image: "https://tskaigi.github.io/ogp/top.png",
};

test("開催日と会場からschema.orgのEventを作る", () => {
  assert.deepEqual(buildEventJsonLd(event, meta), {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "TSKaigi 2027",
    description: "説明文",
    url: "https://tskaigi.github.io/",
    image: ["https://tskaigi.github.io/ogp/top.png"],
    startDate: "2027-05-21",
    endDate: "2027-05-22",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "有明セントラルタワーホール＆カンファレンス",
      address: {
        "@type": "PostalAddress",
        addressCountry: "JP",
        addressRegion: "東京都",
        addressLocality: "江東区",
        streetAddress: "有明3-7-18 有明セントラルタワー3F・4F",
      },
    },
  });
});

test("scriptタグを閉じられないよう<をエスケープする", () => {
  const serialized = serializeJsonLd({ name: "</script><script>alert(1)" });
  assert.equal(serialized, '{"name":"\\u003c/script>\\u003cscript>alert(1)"}');
  assert.deepEqual(JSON.parse(serialized), {
    name: "</script><script>alert(1)",
  });
});
