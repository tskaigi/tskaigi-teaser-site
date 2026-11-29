export const SITE_NAME = "TSKaigi 2027";

export const OGP_IMAGE_SIZE = { width: 1200, height: 630 } as const;

const SITE_DESCRIPTION =
  "TypeScriptをテーマとした技術カンファレンス「TSKaigi 2027」の開催情報をお届けします。";

const OGP_IMAGES = {
  top: { path: "/ogp/top.png", alt: "TSKaigi 2027 Coming Soon" },
  "side-events": {
    path: "/ogp/side-events.png",
    alt: "TSKaigi 2027のサイドイベント一覧",
  },
} as const satisfies Record<string, { path: string; alt: string }>;

const PAGES = {
  top: { name: null, description: SITE_DESCRIPTION, ogpImage: "top" },
  "side-events": {
    name: "サイドイベント一覧",
    description: "TSKaigi 2027のサイドイベントをご紹介します。",
    ogpImage: "side-events",
  },
  "not-found": {
    name: "ページが見つかりません",
    description: SITE_DESCRIPTION,
    ogpImage: "top",
  },
} as const satisfies Record<
  string,
  {
    name: string | null;
    description: string;
    ogpImage: keyof typeof OGP_IMAGES;
  }
>;

export type Page = keyof typeof PAGES;

export type PageMeta = {
  title: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
};

export const buildPageMeta = (
  page: Page,
  { site, base, pathname }: { site: URL; base: string; pathname: string },
): PageMeta => {
  const { name, description, ogpImage } = PAGES[page];
  const { path, alt } = OGP_IMAGES[ogpImage];
  return {
    title: name === null ? SITE_NAME : `${name} | ${SITE_NAME}`,
    description,
    url: new URL(pathname, site).href,
    image: new URL(`${base.replace(/\/$/, "")}${path}`, site).href,
    imageAlt: alt,
  };
};
