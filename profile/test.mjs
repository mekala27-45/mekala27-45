import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { calendar, collect, refresh } from "./snapshot.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const md = read("../README.md");
const labels = JSON.parse(read("cards/alt.json"));
const snapshot = JSON.parse(read("snapshot.json"));

const fakeCalendar = (n) =>
  n +
  " contributions in the last year\n" +
  Array.from({ length: 365 }, (_, i) => {
    const date = new Date(Date.UTC(2025, 0, i + 1))
      .toISOString()
      .slice(0, 10);
    const id = "contribution-day-component-" + i + "-0";
    return `<td data-date="${date}" id="${id}" data-level="1"></td><tool-tip for="${id}">1 contribution on ${date}</tool-tip>`;
  }).join("");

test("calendar refuses missing days and mismatched totals", () => {
  assert.equal(calendar(fakeCalendar(365)).length, 365);
  assert.throws(() => calendar(fakeCalendar(364)));
  assert.throws(() =>
    calendar(fakeCalendar(365).replace("2025-01-04", "2025-01-05")),
  );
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

function sources() {
  const { login, projects } = JSON.parse(read("config.json"));
  const repos1 = projects.map(([name]) => ({
    name,
    owner: { login },
    private: false,
    fork: false,
    stargazers_count: 1,
  }));
  const search = { incomplete_results: false, total_count: 0 };
  return {
    repos1,
    commits: search,
    prs: search,
    issues: search,
    ...Object.fromEntries(projects.map(([name]) => [name, { Python: 100 }])),
  };
}

const reader = (data) => (key) =>
  key === "calendar" ? fakeCalendar(365) : JSON.stringify(data[key]);

test("a complete public search can return zero", async () => {
  const data = sources();
  const { stats } = await collect(reader(data));
  assert.equal(stats.Commits, 0);
  assert.equal(stats.Stars, data.repos1.length);
});

test("search counts require an explicit complete result and a valid count", async () => {
  for (const prs of [
    { total_count: 5 },
    { incomplete_results: true, total_count: 5 },
    { incomplete_results: false, total_count: -1 },
  ]) {
    await assert.rejects(collect(reader({ ...sources(), prs })), /PRs/);
  }
});

test("duplicate repositories cannot silently reduce the count", async () => {
  const data = sources();
  const first = data.repos1[0];
  while (data.repos1.length < 100)
    data.repos1.push({ ...first, name: "repo-" + data.repos1.length });
  data.repos2 = [first];
  await assert.rejects(collect(reader(data)), /Duplicate repository/);
});

test("invalid star counts cannot corrupt the total", async () => {
  const data = sources();
  delete data.repos1[0].stargazers_count;
  await assert.rejects(collect(reader(data)), /star count/);
});

test("a featured project must contribute valid language bytes", async () => {
  const data = sources();
  for (const languages of [{}, { Python: -1 }, { Python: "100" }, [100]]) {
    data[data.repos1[0].name] = languages;
    await assert.rejects(collect(reader(data)), /language bytes/);
  }
});

test("an older calendar leaves the saved snapshot intact", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "profile-cards-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const target = join(dir, "snapshot.json");
  const previous = JSON.stringify({ days: [["2026-01-01", 2, 1]] });
  writeFileSync(target, previous);
  await assert.rejects(refresh(reader(sources()), target), /predates/);
  assert.equal(readFileSync(target, "utf8"), previous);
});
