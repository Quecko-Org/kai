/* Returns the URL for a video the page plays.

   In the client handover the clip was 503 KB of base64 inside a
   <script type="text/plain">, decoded here into a blob URL. It is now a real
   file, so this just hands back its path: same clip, but the browser can
   cache it, range-request it, and start playing before it has all of it.
   The function keeps its old name and signature, so callers are unchanged. */
/* Runs fn once the hero is on screen (phero.js puts phero-ready on <html> with its first frame). The page's
   video clips wait for this, so they do not compete with the hero for the network while it loads (V1 fixes doc,
   N1). If the hero never gets there (no WebGL, say), they start after 8 s all the same. */
window.__afterHero = function (fn) {
  var de = document.documentElement, done = false, mo = null, t = 0;
  var run = function () { if (done) return; done = true; if (mo) mo.disconnect(); clearTimeout(t); fn(); };
  if (de.classList.contains("phero-ready")) { run(); return; }
  mo = new MutationObserver(function () { if (de.classList.contains("phero-ready")) run(); });
  mo.observe(de, { attributes: true, attributeFilter: ["class"] });
  t = setTimeout(run, 8000);
};

/* Runs fn once el comes within two and a half screens of what is on screen (or straight away in a browser that
   cannot tell). The clips of the sections further down wait for this (team feedback doc, task 1; SEO & GEO doc,
   task 13). They all used to start downloading together the moment the hero was up: about 13 MB of video, the same
   2 MB clip several times over, whether or not the visitor ever scrolled that far. Each now loads as the visitor
   gets near it, and is playing well before it is seen. */
window.__nearView = function (el, fn) {
  if (!el || !("IntersectionObserver" in window)) { fn(); return; }
  var io = new IntersectionObserver(function (es) {
    for (var i = 0; i < es.length; i++) if (es[i].isIntersecting) { io.disconnect(); fn(); return; }
  }, { rootMargin: "250% 0px 250% 0px" });
  io.observe(el);
};

window.__vidURL = function (id) {
  var FILES = { vidTurn: "/assets/home/turn.mp4" };
  return FILES[id] || null;
};
