import assert from "node:assert/strict";
import { test } from "node:test";
import { formatMonthDay } from "./eventDate.ts";

test("YYYY-MM-DD形式の日付を月/日にする", () => {
  assert.equal(formatMonthDay("2027-05-21"), "5/21");
  assert.equal(formatMonthDay("2027-12-01"), "12/1");
});

test("存在しない日付はエラーにする", () => {
  assert.throws(() => formatMonthDay("2027-02-30"), RangeError);
});
