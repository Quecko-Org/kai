// Bakes the homepage hero's terrain into public/assets/home/terrain-d.bin
// (screens 760 px and wider) and terrain-m.bin (narrower screens), so the page
// downloads the height map instead of computing it (V1 fixes doc, N1).
//
// It runs the code between the "terrain:build-start" and "terrain:build-end"
// markers in public/assets/phero-build.js, so the files hold exactly the numbers the
// page would compute (Float32, little-endian, 512 x 512). The files are
// committed. Run `npm run terrain` after changing that code, and only then.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "public/assets/phero-build.js"), "utf8");
const start = src.indexOf("// terrain:build-start");
const end = src.indexOf("// terrain:build-end");
if (start < 0 || end < start) throw new Error("terrain markers not found in public/assets/phero-build.js");
const code = src.slice(start, end);

// The model reads innerWidth for one thing only: fewer droplets under 760 px.
for (const [file, innerWidth] of [["terrain-d.bin", 1440], ["terrain-m.bin", 390]]) {
  const heights = new Function("innerWidth", code + "\nreturn buildHeights();")(innerWidth);
  if (!(heights instanceof Float32Array) || heights.length !== 512 * 512) throw new Error("unexpected terrain shape");
  const out = join(root, "public/assets/home", file);
  writeFileSync(out, Buffer.from(heights.buffer, heights.byteOffset, heights.byteLength));
  console.log(file + ": " + heights.byteLength + " bytes");
}
