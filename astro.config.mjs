// @ts-check
import { defineConfig, fontProviders, envField } from "astro/config";

import react from "@astrojs/react";

// GitHub Pages のプロジェクトサイトはサブパスで配信される．
// CI では本番 / PR プレビューごとに BASE_PATH を渡す（ローカルでは "/"）．
// tskaigi.github.ioはtskaigi.orgへリダイレクトされるため、canonicalやOGPのURLは実際に配信されるtskaigi.orgにする。
const site = process.env.SITE_URL ?? "https://tskaigi.org";
const base = process.env.BASE_PATH ?? "/";

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Outfit",
      cssVariable: "--font-outfit",
      weights: [300, 400, 600, 700],
      styles: ["normal"],
      subsets: ["latin"],
      display: "swap",
    },
    {
      provider: fontProviders.google(),
      name: "Noto Sans JP",
      cssVariable: "--font-noto-sans-jp",
      weights: [300, 600],
      styles: ["normal"],
      display: "swap",
    },
  ],
  site,
  base,
  output: "static",
  integrations: [react()],
  env: {
    schema: {
      // PR プレビューを検索エンジンに載せないためのフラグ（preview.yml で true にする）
      NOINDEX: envField.boolean({
        context: "server",
        access: "public",
        default: false,
      }),
    },
  },
});
