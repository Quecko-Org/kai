// Copies the browser files the homepage loads from three.js and Lenis out of
// node_modules into public/assets/vendor, so the site serves them itself
// instead of fetching them from cdn.jsdelivr.net as the handover did.
//
// The copies are committed. Run `npm run vendor` only after changing the
// version of three or lenis in package.json; the folder names carry the
// version, so a new version gets a new URL and no stale cached copy is served.
// Then update the paths in src/components/home/scripts.ts to match.
import { copyFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const version = (pkg) =>
  JSON.parse(readFileSync(join(root, "node_modules", pkg, "package.json"), "utf8")).version;

const three = "three-" + version("three");
const lenis = "lenis-" + version("lenis");

// [source inside node_modules, destination inside public/assets/vendor]
const FILES = [
  ["three/LICENSE", three + "/LICENSE"],
  ["three/build/three.module.js", three + "/three.module.js"],
  // The handover imports these two addons. RectAreaLightUniformsLib imports
  // RectAreaLightTexturesLib from its own folder, so that one comes too.
  ["three/examples/jsm/lights/RectAreaLightUniformsLib.js", three + "/addons/lights/RectAreaLightUniformsLib.js"],
  ["three/examples/jsm/lights/RectAreaLightTexturesLib.js", three + "/addons/lights/RectAreaLightTexturesLib.js"],
  ["three/examples/jsm/geometries/RoundedBoxGeometry.js", three + "/addons/geometries/RoundedBoxGeometry.js"],
  ["lenis/LICENSE", lenis + "/LICENSE"],
  ["lenis/dist/lenis.min.js", lenis + "/lenis.min.js"],
];

const out = join(root, "public", "assets", "vendor");
rmSync(out, { recursive: true, force: true });
for (const [from, to] of FILES) {
  const dest = join(out, to);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(root, "node_modules", from), dest);
  console.log("public/assets/vendor/" + to);
}
