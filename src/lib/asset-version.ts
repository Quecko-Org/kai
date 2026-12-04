import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { PageScript } from "@/components/PageScripts";

// The handover's scripts live in public/ under fixed names, so a browser that
// has one cached can go on running the old copy after a deploy (the host
// serves them with stale-while-revalidate: the first visit after a release
// still gets the previous file). Each address therefore carries a short hash
// of the file's contents: a changed file has a new address and is always
// fetched fresh, an unchanged one stays cached. Server-side only.

const cache = new Map<string, string>();

export function versioned(src: string): string {
  // Vendor files already have their version in the path.
  if (src.includes("/vendor/")) return src;
  let out = cache.get(src);
  if (!out) {
    try {
      const file = readFileSync(path.join(process.cwd(), "public", src));
      out = `${src}?v=${createHash("sha1").update(file).digest("hex").slice(0, 10)}`;
    } catch {
      out = src;
    }
    cache.set(src, out);
  }
  return out;
}

export const versionedScripts = (scripts: PageScript[]): PageScript[] =>
  scripts.map((s) => ({ ...s, src: versioned(s.src) }));
