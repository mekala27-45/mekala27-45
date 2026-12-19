// Run only on a local, tightly cropped square image. Keep the source out of git.
import sharp from "sharp";
import { writeFileSync } from "node:fs";
const pixels = await sharp(process.argv[2])
  .resize(40, 40)
  .greyscale()
  .raw()
  .toBuffer();
// Left and right silhouette limits for each row of this portrait.
const bounds = [
  [0, 0],
  [0, 0],
  [0, 0],
  [15, 24],
  [13, 27],
  [10, 28],
  [9, 28],
  [9, 30],
  [8, 30],
  [8, 31],
  [8, 31],
  [8, 32],
  [7, 32],
  [7, 32],
  [7, 32],
  [7, 32],
  [8, 32],
  [8, 32],
  [8, 32],
  [8, 32],
  [9, 32],
  [9, 32],
  [9, 32],
  [9, 32],
  [9, 32],
  [10, 32],
  [10, 33],
  [11, 33],
  [12, 33],
  [12, 33],
  [13, 32],
  [13, 32],
  [13, 31],
  [13, 31],
  [12, 30],
  [12, 30],
  [11, 30],
  [10, 31],
  [9, 33],
  [7, 35],
];
const rows = Array.from({ length: 40 }, (_, y) =>
  Array.from({ length: 40 }, (_, x) => {
    if (x < bounds[y][0] || x >= bounds[y][1]) return 0;
    const v = pixels[40 * y + x];
    return 1 + [31, 53, 84, 122, 162].filter((t) => v >= t).length;
  }).join(""),
);
writeFileSync(
  new URL("./portrait.json", import.meta.url),
  JSON.stringify(rows, null, 2) + "\n",
);
