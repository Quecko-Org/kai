"use client";

import { useEffect } from "react";

// Runs the handover's own scripts: the homepage's set (components/home/
// scripts.ts) and kai.js on the inner pages (components/site/scripts.ts).
//
// In the handover these are plain <script> tags. They cannot be imported as
// modules, because they share one global scope, and they cannot be rendered
// as plain tags either, because they would then run against the
// server-rendered DOM before React has hydrated it and their listeners and
// measurements would be thrown away. So they are appended here, after mount,
// strictly one at a time, in the order given.

export type PageScript = {
  src: string;
  /** Loaded as type="module"; everything else is a classic script. */
  module?: boolean;
};

// One set per page. Every page is a full page load (the site uses plain links,
// not client-side navigation), so this resets with each page.
let started = false;

function load(entry: PageScript) {
  return new Promise<void>((resolve) => {
    const el = document.createElement("script");
    if (entry.module) el.type = "module";
    el.src = entry.src;
    el.async = false;
    // A script that fails must not stall the rest of the page.
    el.addEventListener("load", () => resolve(), { once: true });
    el.addEventListener(
      "error",
      () => {
        console.error("Kai: failed to load " + entry.src);
        resolve();
      },
      { once: true },
    );
    document.body.appendChild(el);
  });
}

// In the handover these scripts run while the page is still parsing (or, for
// kai.js, deferred until just after), so a window "load" listener they register
// always fires later. Here they run after hydration, when "load" has usually
// happened already, and such a listener would never fire. Two depend on it:
// the homepage's 25-footer-social scrolls to the section in the URL
// (/#business and so on) from a load listener, and kai.js re-measures the
// header tone from one. While the scripts are loading, a load listener
// registered after the event has fired is called on the next tick, exactly
// once, as it would have been in the handover.
function installLateLoadShim() {
  const original = window.addEventListener;
  window.addEventListener = function (
    this: Window,
    type: string,
    listener: EventListenerOrEventListenerObject | null,
    options?: boolean | AddEventListenerOptions,
  ) {
    if (type === "load" && listener && document.readyState === "complete") {
      setTimeout(() => {
        const event = new Event("load");
        if (typeof listener === "function") listener.call(window, event);
        else listener.handleEvent(event);
      }, 0);
      return;
    }
    return original.call(
      this,
      type,
      listener as EventListenerOrEventListenerObject,
      options,
    );
  } as typeof window.addEventListener;
  return () => {
    window.addEventListener = original;
  };
}

export default function PageScripts({ scripts }: { scripts: PageScript[] }) {
  useEffect(() => {
    // Guards against React's development double-mount, which would otherwise
    // run every one of these twice and double up their event listeners.
    if (started) return;
    started = true;
    const restore = installLateLoadShim();
    void (async () => {
      try {
        for (const entry of scripts) await load(entry);
      } finally {
        restore();
      }
    })();
    // The list is fixed for the life of the page.
  }, []);

  return null;
}
