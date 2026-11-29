import { execFileSync, spawnSync } from "node:child_process";
import { parseArgs } from "node:util";
import {
  annotateArgs,
  COMMAND_CANDIDATES,
  measureArgs,
  overflowError,
  selectCommand,
  USAGE,
  validate,
  type Options,
} from "./ogpLabel.ts";

const fail = (messages: string[]): never => {
  console.error(messages.join("\n"));
  process.exit(1);
};

const { values } = parseArgs({
  options: {
    input: { type: "string" },
    output: { type: "string" },
    text: { type: "string" },
    layout: { type: "string" },
    font: { type: "string" },
  },
});

const errors = validate(values);
if (errors.length > 0) {
  fail([...errors, USAGE]);
}
const options = values as Options;

const command =
  selectCommand(
    COMMAND_CANDIDATES.filter(
      (candidate) => spawnSync(candidate, ["-version"]).error === undefined,
    ),
  ) ?? fail(["ImageMagick（magickまたはconvert）が見つかりません"]);

const width = Number(
  execFileSync(command, measureArgs(options), { encoding: "utf8" }),
);
const overflow = overflowError(width);
if (overflow) {
  fail([overflow]);
}

execFileSync(command, annotateArgs(options), { stdio: "inherit" });
console.log(options.output);
