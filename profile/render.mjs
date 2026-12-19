import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import * as si from "simple-icons";
import subset from "subset-font";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const json = (name) => JSON.parse(readFileSync(name + ".json"));
const cfg = json("config"),
  portrait = json("portrait");
const { stats, languages, days } = json("snapshot");
const font = readFileSync(
  "node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2",
);
mkdirSync("cards", { recursive: true });
const count = (n) => n.toLocaleString("en-US");
const day = (s) =>
  new Date(s).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
const stamp = days.at(-1)[0];
const total = days.reduce((s, d) => s + d[1], 0);
let current = 0,
  best = 0,
  end = 0;
days.forEach(([, n], i) => {
  current = n ? current + 1 : 0;
  if (current > best) {
    best = current;
    end = i;
  }
});
const bytes = {};
assert.deepEqual(
  Object.keys(languages),
  cfg.projects.map((p) => p[0]),
);
for (const repo of Object.values(languages))
  for (const [lang, n] of Object.entries(repo))
    bytes[lang] = (bytes[lang] || 0) + n;
const sorted = Object.entries(bytes).sort((a, b) => b[1] - a[1]);
const sum = (a) => a.reduce((s, [, v]) => s + v, 0);
const langs = sorted
  .slice(0, 4)
  .concat([["Other", sum(sorted.slice(4))]])
  .map(([name, v]) => {
    const pct = (v * 100) / sum(sorted);
    return { name, pct: Math.floor(pct), rem: pct % 1 };
  });
// Largest remainders keep the grid at exactly 100 cells.
const extra = 100 - langs.reduce((s, l) => s + l.pct, 0);
[...langs]
  .sort((a, b) => b.rem - a.rem)
  .slice(0, extra)
  .forEach((l) => l.pct++);
const langColors = {
  HTML: "#e34c26",
  Python: "#3b98b7",
  TypeScript: "#2351a1",
  "Jupyter Notebook": "#e69342",
  CSS: "#9b73d0",
  JavaScript: "#e1b31f",
  Other: "#998c91",
};
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const box = (x, y, w, h, c, r = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const motion = (s, t = 0, k = "rise") =>
  `<g class="${k}" style="animation-delay:${t.toFixed(3)}s">${s}</g>`;
const css = `

text{font-family:JB,monospace;font-weight:500}
@media (prefers-reduced-motion:no-preference){
  .rise,.flip,.fall,.ink,.noise,.draw,.sweep{transform-box:fill-box;transform-origin:center;animation:rise 12s ease-in-out infinite both}
  .fall{animation-name:fall}.flip{animation-name:flip}.ink{animation-name:ink}.noise{animation-name:noise}.draw{animation-name:draw;transform-origin:top}.sweep{animation-name:sweep}
  @keyframes rise{0%,100%{opacity:0;transform:translateY(7px)}4%,79%{opacity:1;transform:none}85%{opacity:0}}
  @keyframes flip{0%,100%{opacity:0;transform:scaleX(0)}5%,78%{opacity:1;transform:none}85%{opacity:0;transform:scaleX(0)}}
  @keyframes fall{0%,100%{opacity:0;transform:translateY(-58px)}4%,78%{opacity:1;transform:none}84%{opacity:0}}
  @keyframes ink{0%,100%{opacity:0;transform:scale(.28)}3%,76%{opacity:1;transform:none}83%{opacity:0;transform:scale(.28)}}
  @keyframes noise{0%,100%{opacity:.75}9%,80%{opacity:0}}
  @keyframes draw{0%,100%{transform:scaleY(0)}13%,80%{transform:none}86%{transform:scaleY(0)}}
  @keyframes sweep{0%,18%,100%{opacity:0;transform:translateX(-290px)}21%,31%{opacity:.48}36%{opacity:0;transform:translateX(830px)}}
}`;
const alt = {};
for (const dark of [false, true]) {
  const mode = dark ? "dark" : "light";
  const [bg, border, fg, muted, tile] = dark
    ? ["#140A0B", "#2E1A1C", "#FBF3EC", "#BBA29E", "#201113"]
    : ["#FBF3EC", "#EAD3CC", "#1E0B0C", "#745450", "#F6E7E1"];
  const shade = dark
    ? ["#24100F", "#5A0D12", "#9A1218", "#E1141A", "#FF5A5E"]
    : ["#F1E2DD", "#F7C6BF", "#F08A80", "#E1141A", "#9A0B10"];
  const face = dark
    ? [
        "#24100f",
        "#590e12",
        "#791015",
        "#981118",
        "#d51b25",
        "#ff4b51",
        "#ffa79e",
      ]
    : [
        "#f1e2dd",
        "#51090c",
        "#8b0a10",
        "#bf141c",
        "#e94542",
        "#f69688",
        "#ffd2c6",
      ];
  const accent = shade[4];
  const txt = (x, y, size, s, c = fg, anchor = "start") =>
    `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${c}">${esc(s)}</text>`;
  const heading = (label, cmd = "") =>
    box(36, 31, 13, 13, shade[3], 2) +
    txt(60, 45, 21, label) +
    txt(80 + label.length * 13, 45, 17, cmd, muted);
  const card = async (id, w, h, label, content) => {
    alt[id] = label;
    const chars = [
      ...new Set(
        content
          .replace(/<[^>]+>/g, "")
          .replaceAll("&gt;", ">")
          .replaceAll("&amp;", "&"),
      ),
    ]
      .sort()
      .join("");
    const data = await subset(font, chars, { targetFormat: "woff2" });
    const style =
      `@font-face{font-family:JB;src:url(data:font/woff2;base64,${data.toString("base64")}) format("woff2");font-weight:500}` +
      css;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${esc(label)}</title><style>${style}</style><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="18" fill="${bg}" stroke="${border}" stroke-width="2"/>${content}</svg>\n`;
    writeFileSync(`cards/${id}-${mode}.svg`, svg);
  };
  const glyphs = {
    A: [14, 17, 17, 31, 17, 17, 17],
    J: [31, 2, 2, 2, 2, 18, 12],
    Y: [17, 17, 10, 4, 4, 4, 4],
  };
  // Batch the portrait by wave and shade to avoid 1,600 independent animations.
  const parts = new Map();
  portrait.forEach((row, y) =>
    [...row].forEach((tone, x) => {
      const key = Math.floor((x + y) / 3) * 10 + Number(tone);
      parts.set(
        key,
        (parts.get(key) || "") + `M${42 + 9 * x} ${32 + 9 * y}h5v5h-5Z`,
      );
    }),
  );
  const pixelFace = [...parts]
    .map(([key, d]) =>
      motion(
        `<path d="${d}" fill="${face[key % 10]}" stroke="${face[key % 10]}" stroke-width="2.5" stroke-linejoin="round"/>`,
        Math.floor(key / 10) * 0.039,
        "ink",
      ),
    )
    .join("");
  const letters = cfg.name.split(" ")[0].toUpperCase();
  assert.equal(letters.length, 4);
  let grid = "",
    lit = "",
    random = "",
    mask = "";
  for (let x = 0; x < 27; x++) {
    let column = "",
      spark = "";
    for (let y = 0; y < 9; y++) {
      const cell = (c) => box(476 + x * 28, 31 + y * 28, 24, 24, c, 3);
      const pos = x - 2,
        bits = glyphs[letters[Math.floor(pos / 6)]]?.[y - 1];
      grid += cell(shade[0]);
      if ((x * 29 + y * 83 + x * y * 41 + y * y * 18) % 31 < 11)
        spark += cell(shade[1 + ((x * 3 + y) % 3)]);
      if (pos >= 0 && pos % 6 < 5 && bits & (16 >> pos % 6)) {
        column += cell(shade[3]);
        mask += cell("white");
      }
    }
    random +=
      '<g opacity="0" class="noise" style="animation-delay:' +
      (x * 0.035).toFixed(3) +
      's">' +
      spark +
      "</g>";
    if (column) lit += motion(column, 0.25 + x * 0.052, "ink");
  }
  const shine = `<defs><clipPath id="pixels">${mask}</clipPath><linearGradient id="beam"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#pixels)"><g class="sweep" opacity="0">${box(475, 28, 200, 258, "url(#beam)")}</g></g>`;
  await card(
    "hero",
    1280,
    420,
    `${cfg.name} | ${cfg.role} | ${cfg.location}`,
    pixelFace +
      grid +
      random +
      lit +
      shine +
      txt(476, 331, 24, cfg.role) +
      box(477, 361, 12, 12, shade[3], 2) +
      txt(502, 374, 20, cfg.location, muted),
  );
  const log = cfg.log
    .map(([hash, repo, msg, date], i) => {
      const y = 98 + i * 45,
        first = i === 0;
      return motion(
        box(48, y - 14, 16, 16, first ? bg : shade[3], 2) +
          (first
            ? `<rect x="49" y="${y - 13}" width="14" height="14" rx="2" stroke="${accent}" stroke-width="3" fill="none"/>`
            : "") +
          txt(87, y, 18, hash, muted) +
          txt(183, y, 18, first ? "(HEAD -> main)" : repo, accent) +
          txt(375, y, 19, msg) +
          txt(1238, y, 17, date, muted, "end"),
        0.17 + i * 0.22,
      );
    })
    .join("");
  await card(
    "about",
    1280,
    370,
    "About Ajay Mekala. Recent public work across six repositories.",
    heading("about", "git log --graph   /   2026 UTC") +
      motion(box(54, 94, 4, 223, shade[3]), 0, "draw") +
      log,
  );
  const logo = (name, x, y, size, color) => {
    const icon = si["si" + name];
    assert(icon, name);
    return `<path fill="${color || "#" + icon.hex}" transform="translate(${x} ${y}) scale(${size / 24})" d="${icon.path}"/>`;
  };
  const colors = dark
    ? {
        Python: "#529ad0",
        Rust: fg,
        Nextdotjs: fg,
        Apachekafka: fg,
        Dotnet: "#a888ff",
        Postgresql: "#669ed0",
        Pandas: "#a699f7",
        Fastapi: "#00bba9",
      }
    : {};
  const tiles = cfg.stack
    .map(([label, icon], i) => {
      const x = 35 + (i % 8) * 153,
        y = 75 + Math.floor(i / 8) * 145;
      return motion(
        box(x, y, 139, 132, tile, 11) +
          logo(icon, x + 47, y + 24, 45, colors[icon]) +
          txt(x + 69.5, y + 105, 17, label, fg, "middle"),
        i * 0.096,
        "flip",
      );
    })
    .join("");
  await card(
    "stack",
    1280,
    383,
    cfg.stack.map((x) => x[0]).join(", "),
    heading("stack", "ls ~/stack | wc -l   16") + tiles,
  );
  const max = Math.max(...Object.values(stats));
  const towers = Object.entries(stats)
    .map(([name, n], i) => {
      const h = Math.round((11 * Math.log1p(n)) / Math.log1p(max)),
        cx = 84 + i * 115;
      return (
        seq(h, (j) =>
          motion(
            seq(4, (k) =>
              box(
                cx - 36 + k * 19,
                304 - j * 18,
                16,
                15,
                shade[Math.min(4, 2 + Math.floor((3 * j) / h))],
                2,
              ),
            ),
            i * 0.1 + j * 0.085,
            "fall",
          ),
        ) +
        motion(
          txt(cx, 320 - h * 18 - 14, 22, count(n), fg, "middle"),
          0.2 + h * 0.09,
        ) +
        txt(cx, 353, 18, name, muted, "middle")
      );
    })
    .join("");
  await card(
    "stats",
    630,
    397,
    "Public GitHub totals on " +
      stamp +
      ". " +
      Object.entries(stats)
        .map(([k, v]) => k + " " + v)
        .join(", "),
    heading("stats", "public  /  " + stamp) + towers,
  );
  const squares = langs
    .flatMap(({ name, pct }) => Array(pct).fill(name))
    .map((name, i) =>
      motion(
        box(
          37 + (i % 10) * 27,
          85 + Math.floor(i / 10) * 27,
          23,
          23,
          langColors[name] || muted,
        ),
        i * 0.016,
        "ink",
      ),
    )
    .join("");
  const legend = langs
    .map(({ name, pct }, i) => {
      const label = name === "Jupyter Notebook" ? "Jupyter" : name;
      return (
        box(340, 119 + i * 46, 15, 15, langColors[name] || muted) +
        txt(369, 133 + i * 46, 18, label) +
        txt(591, 133 + i * 46, 19, pct + "%", fg, "end")
      );
    })
    .join("");
  await card(
    "languages",
    630,
    397,
    "Code bytes across four featured repositories. " +
      langs.map((l) => l.name + " " + l.pct + "%").join(", "),
    heading("languages", "bytes / 4 featured repos") + squares + legend,
  );
  const start = end - best + 1;
  const range = (last, n) =>
    n
      ? day(days[last - n + 1][0]) + " - " + day(days[last][0])
      : "No active run";
  const offset = new Date(days[0][0]).getUTCDay();
  const pitch = Math.min(22.8, 1207 / Math.ceil((days.length + offset) / 7));
  let months = "",
    lastMonth = -80;
  const plot = days
    .map(([date, n, level], i) => {
      const x = +(36 + Math.floor((i + offset) / 7) * pitch).toFixed(1),
        y = 112 + ((i + offset) % 7) * 23;
      if (date.endsWith("-01") && x - lastMonth > 60 && x < 1187) {
        months += txt(x, 93, 16, day(date).slice(0, 3), muted);
        lastMonth = x;
      }
      const block = (c) => box(x, y, 19, 19, c);
      const highlight = i >= start && i <= end;
      return (
        block(shade[0]) +
        motion(block(shade[level]), i * 0.0025, "ink") +
        (highlight
          ? motion(
              `<rect x="${x}" y="${y}" width="19" height="19" rx="3" fill="${shade[3]}" stroke="${accent}" stroke-width="2"/>`,
              1 + ((i - start) * 1.35) / best,
              "ink",
            )
          : "")
      );
    })
    .join("");
  const totals = [
    [count(total), "contributions", days[0][0] + " / " + stamp],
    [current + " days", "current streak", range(days.length - 1, current)],
    [best + " days", "longest streak", range(end, best)],
  ];
  const streak = totals
    .map(([value, caption, when], i) => {
      const x = 36 + i * 408;
      return (
        txt(x, 335, 32, value, i === 2 ? accent : fg) +
        txt(x, 373, 20, caption) +
        txt(x, 406, 17, when, muted)
      );
    })
    .join("");
  await card(
    "activity",
    1280,
    443,
    totals.map((a) => a.join(" ")).join(". "),
    heading("streak", "public contributions  /  longest run in red") +
      months +
      plot +
      streak,
  );
  await card(
    "projects",
    1280,
    78,
    "Selected projects",
    heading("projects", "ls ~/projects"),
  );
  for (const [name, description, lang, tags] of cfg.projects) {
    const lines = [""];
    for (const word of description.split(" ")) {
      if (lines.at(-1).length + word.length > 46) lines.push("");
      lines[lines.length - 1] = (lines.at(-1) + " " + word).trim();
    }
    assert(lines.length <= 2);
    const desc = lines.map((l, i) => txt(34, 106 + i * 31, 19, l)).join("");
    let left = 150;
    const badges = tags
      .map((s, i) => {
        const w = s.length * 10 + 23;
        const piece = motion(
          box(left, 173, w, 36, tile, 7) + txt(left + 11, 197, 16, s, muted),
          0.25 + i * 0.15,
          "flip",
        );
        left += w + 10;
        return piece;
      })
      .join("");
    assert(left <= 621);
    await card(
      name,
      630,
      242,
      name + ". " + description + " " + [lang, ...tags].join(", "),
      motion(box(35, 36, 17, 17, shade[3], 2) + txt(68, 54, 26, name)) +
        `<path d="M564 57l24-24m-19 0h19v19" fill="none" stroke="${accent}" stroke-width="3"/>` +
        desc +
        `<circle cx="44" cy="191" r="8" fill="${langColors[lang]}"/>` +
        txt(62, 197, 18, lang) +
        badges,
    );
  }
  const linkIcons = [
    `<g stroke="${accent}" stroke-width="2.5" fill="none"><circle cx="16" cy="16" r="14"/><ellipse cx="16" cy="16" rx="6" ry="14"/><path d="M2 16h28"/></g>`,
    logo("Github", 0, 0, 32, fg),
    box(0, 0, 32, 32, "#126abd", 4) + txt(16, 25, 24, "in", "white", "middle"),
    logo("Gmail", 0, 0, 32, shade[3]),
  ];
  for (const [i, [label]] of cfg.links.entries()) {
    const x = (294 - 48 - 13.2 * label.length) / 2;
    await card(
      label.toLowerCase(),
      294,
      92,
      label,
      motion(
        `<g transform="translate(${x} 30)">${linkIcons[i]}</g>` +
          txt(x + 48, 54, 22, label),
        i * 0.1,
        "flip",
      ),
    );
  }
  const bar = seq(
    55,
    (i) =>
      box(37 + i * 22, 83, 18, 18, shade[0]) +
      motion(
        box(37 + i * 22, 83, 18, 18, shade[i < 52 ? 3 : 4]),
        i * 0.03,
        "ink",
      ),
  );
  await card(
    "footer",
    1280,
    145,
    "git push origin main. Everything up-to-date.",
    txt(36, 51, 21, "$ git push origin main") +
      motion(txt(1240, 51, 20, "Everything up-to-date", accent, "end"), 1.82) +
      bar,
  );
}
console.log({
  stamp,
  total,
  best,
  current,
  languages: langs.map((l) => [l.name, l.pct]),
  cards: Object.keys(alt).length * 2,
});
writeFileSync("cards/alt.json", JSON.stringify(alt, null, 2) + "\n");

// Keep the hand-written sections outside the generated blocks.
function picture(id, width = 100, href) {
  const path = `./profile/cards/${id}`;
  const html = `<picture><source media="(prefers-color-scheme: dark)" srcset="${path}-dark.svg"><img src="${path}-light.svg" width="${width}%" alt="${esc(alt[id])}"></picture>`;
  return href ? `<a href="${esc(href)}">${html}</a>` : html;
}

const projects = cfg.projects.map(([name]) =>
  picture(name, 49, `https://github.com/${cfg.login}/${name}`),
);
const profile = [
  picture("hero", 100, cfg.links[0][1]),
  picture("about", 100, "https://mekala27-45.github.io/writing"),
  picture("stack", 100, "#skills"),
  picture("stats", 49) + " " + picture("languages", 49),
  picture(
    "activity",
    100,
    `https://github.com/${cfg.login}#year-list-container`,
  ),
  picture(
    "projects",
    100,
    `https://github.com/${cfg.login}/${cfg.login}/blob/main/PROJECTS.md`,
  ),
  projects.slice(0, 2).join(" "),
  projects.slice(2).join(" "),
  '<p align="center">' +
    cfg.links
      .map(([name, url]) => picture(name.toLowerCase(), 23, url))
      .join(" ") +
    "</p>",
].join("\n\n");
let readme = readFileSync("../README.md", "utf8");
for (const [key, content] of [
  ["cards", profile],
  ["footer", picture("footer")],
]) {
  const a = `<!-- profile-${key} -->`,
    b = `<!-- /profile-${key} -->`;
  assert(readme.includes(a) && readme.includes(b));
  readme =
    readme.slice(0, readme.indexOf(a)) +
    a +
    "\n" +
    content +
    "\n" +
    readme.slice(readme.indexOf(b));
}
writeFileSync("../README.md", readme);
