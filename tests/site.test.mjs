import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");

test("contains the complete Pink City journey", () => {
  for (const copy of [
    "PINK CITY", "MEET THE CHAOS CLUB", "KACHORI", "CONQUER", "THALI BOSS",
    "ESCAPE JAIPUR", "QUEST COMPLETE", "VIEW TRIP WRAPPED",
  ]) assert.match(page, new RegExp(copy));
});

test("all game actions are wired to local state", () => {
  assert.match(page, /const \[score, setScore\]/);
  assert.match(page, /localStorage\.setItem/);
  assert.match(page, /onClick=/);
  assert.match(page, /navigator\.clipboard\.writeText/);
  assert.match(page, /setWrapped\(true\)/);
});

test("supports responsive and reduced-motion experiences", () => {
  assert.match(css, /@media\(max-width:600px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(layout, /jaipur\.shivam2003\.com/);
});
