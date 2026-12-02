"use client";

import { useEffect } from "react";

// The handover's statement-section particles (assets/site/particles.js): a
// field of specks that starts as one shape and becomes another as the section
// scrolls through (data-shape="from>to"). The script finds every .pglobe on
// the page once, when it runs, and draws into it, so it is loaded after this
// element is on the page, once per page. It imports "three", which the page
// resolves with the import map (IMPORT_MAP, rendered next to this component).

const SRC = "/assets/site/particles.js";
let loaded = false;

export default function ParticleScene({ shape }: { shape: string }) {
  useEffect(() => {
    if (loaded) return;
    loaded = true;
    const el = document.createElement("script");
    el.type = "module";
    el.src = SRC;
    el.addEventListener("error", () => console.error("Kai: failed to load " + SRC), { once: true });
    document.body.appendChild(el);
  }, []);

  return <div className="pglobe" data-shape={shape} aria-hidden="true" />;
}
