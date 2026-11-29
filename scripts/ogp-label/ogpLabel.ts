const IMAGE_WIDTH = 1200;
const RIGHT_MARGIN = 40;
const TEXT_X = 659;
const FONT_SIZE = 112;
const COLOR = "#1457db";
const BASELINES: Record<string, number> = { top: 299, "side-events": 287 };
const COMMANDS = ["magick", "convert"] as const;

const REQUIRED = ["input", "output", "text", "layout", "font"] as const;

type OptionName = (typeof REQUIRED)[number];
export type RawOptions = Partial<Record<OptionName, string>>;
export type Options = Record<OptionName, string>;

export const USAGE =
  "使い方: node scripts/ogp-label/index.ts --input <png> --output <png> --text <文字列> --layout <top|side-events> --font <ttf>";

export const validate = (options: RawOptions): string[] => {
  const errors = REQUIRED.filter((name) => !options[name]?.trim()).map(
    (name) => `--${name} を指定してください`,
  );
  if (options.layout?.trim() && !(options.layout in BASELINES)) {
    errors.push(
      `--layout には ${Object.keys(BASELINES).join(" か ")} を指定してください`,
    );
  }
  return errors;
};

// ImageMagickは%を書式指定、先頭の@をファイルの読み込みとして解釈する。
export const escapeText = (text: string): string => {
  const escaped = text.replaceAll("\\", "\\\\").replaceAll("%", "%%");
  return escaped.startsWith("@") ? `\\${escaped}` : escaped;
};

export const annotateArgs = (options: Options): string[] => [
  options.input,
  "-font",
  options.font,
  "-pointsize",
  String(FONT_SIZE),
  "-fill",
  COLOR,
  "-annotate",
  `+${TEXT_X}+${BASELINES[options.layout]}`,
  escapeText(options.text),
  options.output,
];

export const measureArgs = ({
  text,
  font,
}: Pick<Options, "text" | "font">): string[] => [
  "-font",
  font,
  "-pointsize",
  String(FONT_SIZE),
  `label:${escapeText(text)}`,
  "-format",
  "%w",
  "info:",
];

export const overflowError = (width: number): string | undefined => {
  const maxWidth = IMAGE_WIDTH - TEXT_X - RIGHT_MARGIN;
  return width > maxWidth
    ? `文字列の幅が${width}pxで、入れられる幅${maxWidth}pxを超えています`
    : undefined;
};

export const selectCommand = (available: string[]): string | undefined =>
  COMMANDS.find((command) => available.includes(command));

export const COMMAND_CANDIDATES: readonly string[] = COMMANDS;
