import assert from "node:assert/strict";
import { test } from "node:test";
import { buildPageMeta } from "./pageMeta.ts";

const site = new URL("https://tskaigi.github.io");

const topMeta = {
  title: "TSKaigi 2027",
  description:
    "TypeScriptをテーマとした技術カンファレンス「TSKaigi 2027」の開催情報をお届けします。",
  url: "https://tskaigi.github.io/",
  image: "https://tskaigi.github.io/ogp/top.png",
  imageAlt: "TSKaigi 2027 Coming Soon",
};

test("トップはサイト名だけをタイトルにする", () => {
  assert.deepEqual(
    buildPageMeta("top", { site, base: "/", pathname: "/" }),
    topMeta,
  );
});

test("サイドイベントは専用の説明と画像にし、タイトルにページ名を付ける", () => {
  assert.deepEqual(
    buildPageMeta("side-events", {
      site,
      base: "/",
      pathname: "/side-events/",
    }),
    {
      title: "サイドイベント一覧 | TSKaigi 2027",
      description: "TSKaigi 2027のサイドイベントをご紹介します。",
      url: "https://tskaigi.github.io/side-events/",
      image: "https://tskaigi.github.io/ogp/side-events.png",
      imageAlt: "TSKaigi 2027のサイドイベント一覧",
    },
  );
});

test("専用の画像が無いページはトップ用の画像を使う", () => {
  assert.deepEqual(
    buildPageMeta("not-found", { site, base: "/", pathname: "/404/" }),
    {
      ...topMeta,
      title: "ページが見つかりません | TSKaigi 2027",
      url: "https://tskaigi.github.io/404/",
    },
  );
});

test("サブパスで配信するときは画像のURLにbaseを付ける", () => {
  for (const base of ["/tskaigi-teaser-site", "/tskaigi-teaser-site/"]) {
    assert.deepEqual(
      buildPageMeta("top", { site, base, pathname: "/tskaigi-teaser-site/" }),
      {
        ...topMeta,
        url: "https://tskaigi.github.io/tskaigi-teaser-site/",
        image: "https://tskaigi.github.io/tskaigi-teaser-site/ogp/top.png",
      },
    );
  }
});
