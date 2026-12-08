// Copies the project folders from the (git-ignored) assets archive into public/work as
// web-sized JPEGs, and records each frame's size in lib/work-frames.json.
//   node scripts/import-work.mjs
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const ARCHIVE = path.join(ROOT, "assets/Nel");
const LONG_EDGE = 2000;

// slug -> folder in the archive. Keep in step with lib/work.ts.
const sources = {
  adam: "concept/adam",
  "bien-hoa-in-frame": "concept/Bien Hoa in frame",
  "bason-love": "couple/Bason Love",
  "tan-thu": "couple/Tân & Thư",
  funky: "Event/Funky",
  "the-local-bros-13": "Event/The Local Bros 13",
  "thb-linen-coco": "THBBRAND/PHOTO/Linen coco",
  "thb-home": "THBBRAND/PHOTO/HOME",
  "raglan-tay-do": "THBBRAND/PHOTO/Raglan tay đỏ",
};

// Frames the brief leaves out.
const skip = { "tan-thu": ["1263"] };

// IMG_2244.JPG -> "2244"; files without a number (att.…) become a1, a2, … in name order.
function frameIds(files) {
  let extra = 0;
  return files.map((file) => {
    const n = file.match(/_(\d+)\./)?.[1];
    return n ?? `a${++extra}`;
  });
}

const frames = {};
for (const [slug, folder] of Object.entries(sources)) {
  const dir = path.join(ARCHIVE, folder);
  const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  const ids = frameIds(files);
  const out = path.join(ROOT, "public/work", slug);
  await mkdir(out, { recursive: true });
  frames[slug] = {};
  for (const [i, file] of files.entries()) {
    if (skip[slug]?.includes(ids[i])) continue;
    const info = await sharp(path.join(dir, file))
      .rotate()
      .resize(LONG_EDGE, LONG_EDGE, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(out, `${ids[i]}.jpg`));
    frames[slug][ids[i]] = [info.width, info.height];
  }
  console.log(`${slug}: ${Object.keys(frames[slug]).length} frames`);
}

await writeFile(path.join(ROOT, "lib/work-frames.json"), JSON.stringify(frames, null, 1) + "\n");
