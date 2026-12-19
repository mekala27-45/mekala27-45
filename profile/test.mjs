import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import sharp from "sharp";
import { calendar } from "./snapshot.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const md = read("../README.md");
const labels = JSON.parse(read("cards/alt.json"));
const snapshot = JSON.parse(read("snapshot.json"));

test("calendar refuses missing days and mismatched totals", () => {
  const fake = (n) =>
    n +
    " contributions in the last year\n" +
    Array.from({ length: 365 }, (_, i) => {
      const date = new Date(Date.UTC(2025, 0, i + 1))
        .toISOString()
        .slice(0, 10);
      const id = "contribution-day-component-" + i + "-0";
      return `<td data-date="${date}" id="${id}" data-level="1"></td><tool-tip for="${id}">1 contribution on ${date}</tool-tip>`;
    }).join("");
  assert.equal(calendar(fake(365)).length, 365);
  assert.throws(() => calendar(fake(364)));
  assert.throws(() => calendar(fake(365).replace("2025-01-04", "2025-01-05")));
});

test("both themes render and all cards are referenced", async () => {
  assert.equal(Object.keys(labels).length, 16);
  for (const name of Object.keys(labels)) {
    for (const theme of ["light", "dark"]) {
      const path = `cards/${name}-${theme}.svg`;
      assert(md.includes("profile/" + path));
      const svg = read(path);
      assert.match(svg, /prefers-reduced-motion/);
      assert.doesNotMatch(
        svg.replace(/base64,[A-Za-z0-9+\/=]+/g, ""),
        /<script|<foreignObject|href=|undefined|NaN|url\(https?:/i,
      );
      await sharp(Buffer.from(svg)).resize(300).png().toBuffer();
    }
  }
});

test("language shares and activity correspond to the snapshot", () => {
  const parts = [...labels.languages.matchAll(/(\d+)%/g)];
  assert.equal(
    parts.reduce((s, m) => s + Number(m[1]), 0),
    100,
  );
  const total = snapshot.days.reduce((s, d) => s + d[1], 0);
  assert(
    labels.activity.startsWith(
      total.toLocaleString("en-US") + " contributions",
    ),
  );
  for (const [name, value] of Object.entries(snapshot.stats))
    assert(labels.stats.includes(name + " " + value));
});

test("preserve individual skills, project links and profile boundaries", () => {
  const table = md
    .split("| Area | Skills and tools |")[1]
    .split("</details>")[0];
  assert.equal(
    new Set([...table.matchAll(/`([^`]+)`/g)].map((m) => m[1])).size,
    98,
  );
  assert.equal(md.match(/<picture>/g).length, 16);
  for (const repo of Object.keys(snapshot.languages))
    assert(md.includes('href="https://github.com/mekala27-45/' + repo + '"'));
  assert.deepEqual(
    md.split("\n").filter((line) => /Walmart|Tech Mahindra/i.test(line)),
    ["Previously worked at Walmart and Tech Mahindra."],
  );
  assert.doesNotMatch(md, /r[eé]sum[eé]|\.pdf\b/i);
});
