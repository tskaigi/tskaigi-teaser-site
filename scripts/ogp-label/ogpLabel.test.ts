import assert from "node:assert/strict";
import { test } from "node:test";
import {
  annotateArgs,
  escapeText,
  measureArgs,
  overflowError,
  selectCommand,
  validate,
} from "./ogpLabel.ts";

const options = {
  input: "in.png",
  output: "out.png",
  text: "2028",
  layout: "top",
  font: "Outfit-SemiBold.ttf",
};

test("正しい指定はエラーにしない", () => {
  assert.deepEqual(validate(options), []);
});

test("必須の指定が欠けているとエラーにする", () => {
  for (const key of Object.keys(options)) {
    assert.deepEqual(validate({ ...options, [key]: undefined }), [
      `--${key} を指定してください`,
    ]);
  }
});

test("空白だけの文字列はエラーにする", () => {
  assert.deepEqual(validate({ ...options, text: "  " }), [
    "--text を指定してください",
  ]);
});

test("未知のレイアウトはエラーにする", () => {
  assert.deepEqual(validate({ ...options, layout: "footer" }), [
    "--layout には top か side-events を指定してください",
  ]);
});

const annotateArgsAt = (position: string) => [
  "in.png",
  "-font",
  "Outfit-SemiBold.ttf",
  "-pointsize",
  "112",
  "-fill",
  "#1457db",
  "-annotate",
  position,
  "2028",
  "out.png",
];

test("トップ用はベースラインy=299に描く", () => {
  assert.deepEqual(
    annotateArgs({ ...options, layout: "top" }),
    annotateArgsAt("+659+299"),
  );
});

test("サイドイベント用はベースラインy=287に描く", () => {
  assert.deepEqual(
    annotateArgs({ ...options, layout: "side-events" }),
    annotateArgsAt("+659+287"),
  );
});

test("幅を測る引数は描画と同じフォントとサイズを使う", () => {
  assert.deepEqual(measureArgs({ text: "sendai", font: "Outfit.ttf" }), [
    "-font",
    "Outfit.ttf",
    "-pointsize",
    "112",
    "label:sendai",
    "-format",
    "%w",
    "info:",
  ]);
});

test("ImageMagickが解釈する文字を無効化する", () => {
  assert.equal(escapeText("100%"), "100%%");
  assert.equal(escapeText("@file"), "\\@file");
  assert.equal(escapeText("a\\b"), "a\\\\b");
});

test("余白を残して収まる幅は通す", () => {
  assert.equal(overflowError(255), undefined);
  assert.equal(overflowError(501), undefined);
});

test("画像からはみ出す幅はエラーにする", () => {
  assert.match(overflowError(502) ?? "", /502px/);
});

test("magickがあれば優先し、無ければconvertを使う", () => {
  assert.equal(selectCommand(["convert", "magick"]), "magick");
  assert.equal(selectCommand(["convert"]), "convert");
  assert.equal(selectCommand([]), undefined);
});
