// Read only anonymous public data. Never publish API responses or account tokens.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const { login, projects } = JSON.parse(
  readFileSync(new URL("./config.json", import.meta.url)),
);

export function calendar(html) {
  const counts = new Map(
    [
      ...html.matchAll(
        /for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on /g,
      ),
    ].map(([, id, n]) => [id, n === "No" ? 0 : Number(n.replaceAll(",", ""))]),
  );
  const days = [
    ...html.matchAll(
      /data-date="([\d-]+)"\s+id="(contribution-day-component-[\d-]+)"\s+data-level="([0-4])"/g,
    ),
  ]
    .map(([, date, id, level]) => [date, counts.get(id), +level])
    .sort();
  assert(days.length >= 365 && days.length <= 371);
  for (const [i, [date, n, level]] of days.entries()) {
    assert(Number.isInteger(n) && (n === 0) === (level === 0));
    if (i)
      assert.equal(Date.parse(date) - Date.parse(days[i - 1][0]), 86400000);
  }
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  assert.equal(
    days.reduce((sum, d) => sum + d[1], 0),
    Number(total[1].replaceAll(",", "")),
  );
  return days;
}

export async function collect(read) {
  const days = calendar(
    await read(
      "calendar",
      "https://github.com/users/" + login + "/contributions",
    ),
  );
  const api = async (key, path) =>
    JSON.parse(await read(key, "https://api.github.com/" + path));
  const stats = {};
  for (const [key, type] of [
    ["Commits", "commits"],
    ["PRs", "issues"],
    ["Issues", "issues"],
  ]) {
    const filter =
      key === "PRs" ? "+is:pr" : key === "Issues" ? "+is:issue" : "";
    const r = await api(
      key.toLowerCase(),
      "search/" +
        type +
        "?q=author:" +
        login +
        filter +
        "+is:public&per_page=1",
    );
    assert(
      r.incomplete_results === false &&
        Number.isSafeInteger(r.total_count) &&
        r.total_count >= 0,
      "Incomplete or invalid search result for " + key,
    );
    stats[key] = r.total_count;
  }
  const repos = new Map();
  for (let page = 1; page <= 10; page++) {
    const batch = await api(
      "repos" + page,
      "users/" +
        login +
        "/repos?per_page=100&type=owner&sort=pushed&page=" +
        page,
    );
    for (const r of batch) {
      if (r.fork || r.private || r.owner.login !== login) continue;
      assert(!repos.has(r.name), "Duplicate repository " + r.name);
      assert(
        Number.isSafeInteger(r.stargazers_count) && r.stargazers_count >= 0,
        "Invalid star count for " + r.name,
      );
      repos.set(r.name, r);
    }
    if (batch.length < 100) break;
    assert(page < 10, "Unexpected repository count");
  }
  stats.Stars = [...repos.values()].reduce((s, r) => s + r.stargazers_count, 0);
  stats.Repos = repos.size;
  const languages = {};
  for (const [name] of projects) {
    assert(repos.has(name));
    const bytes = await api(
      name,
      "repos/" + login + "/" + name + "/languages",
    );
    assert(
      bytes &&
        typeof bytes === "object" &&
        !Array.isArray(bytes) &&
        Object.keys(bytes).length > 0 &&
        Object.values(bytes).every((n) => Number.isSafeInteger(n) && n > 0),
      "Missing or invalid language bytes for " + name,
    );
    languages[name] = bytes;
  }
  return { stats, languages, days };
}

export async function refresh(
  read,
  target = new URL("./snapshot.json", import.meta.url),
) {
  const prior = JSON.parse(readFileSync(target, "utf8"));
  const data = await collect(read);
  assert(
    data.days.at(-1)[0] >= prior.days.at(-1)[0],
    "Calendar predates the saved snapshot",
  );
  writeFileSync(target, JSON.stringify(data) + "\n");
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await refresh(async (_, url) => {
    const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw Error("Stopped at HTTP " + r.status);
    return r.text();
  });
}
