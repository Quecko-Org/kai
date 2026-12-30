/* The hero's land is worked out in a worker, and it starts here, with the page's first script, rather than when
   the hero's own script (phero.js, the last to load) gets its turn.

   Laying out the hero's 700,000 grains takes a second or more. It used to run on the page itself, in one go:
   for that long nothing could move, not the cursor, not a scroll (team feedback doc, task 8, FB-016). Now
   phero-build.js does the same work, number for number, in a worker, and this page stays free. Starting early
   also means the land is usually ready by the time phero.js asks for it, so the hero shows sooner.

   What phero.js finds in window.__heroBuild:
     heights  a promise of the baked height map's bytes (an ArrayBuffer), or of null if it could not be had
     land     a promise of the worker's answer (the land's arrays); it is rejected if there is no worker,
              and phero.js then does the work itself, as before
     targets  (picture, map) -> a promise of where each grain goes for the Kai icon and the globe; of null if the
              picture is empty; of false if the worker cannot do it (phero.js then does it itself) */
(function () {
  var cvs = document.getElementById("phero");
  if (!cvs) return;
  // The loading screen is lifted by the hero's first frame. If there is still no hero 12 s from now (its script
  // could not be loaded, say), the page is shown without it rather than left behind the loading screen.
  setTimeout(function () { document.documentElement.classList.add("phero-ready"); }, 12000);
  var width = innerWidth, BYTES = 512 * 512 * 4;
  // the page has been downloading this file since it began (a preload in the page); under 760 px the model is lighter
  var heights = fetch(width < 760 ? "/assets/home/terrain-m.bin" : "/assets/home/terrain-d.bin")
    .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
    .then(function (b) { return b && b.byteLength === BYTES ? b : null; })
    .catch(function () { return null; });
  var landOk, landFail, onTargets = null, w = null;
  var land = new Promise(function (ok, fail) { landOk = ok; landFail = fail; });
  land.catch(function () {});   // phero.js deals with a failure; this only keeps it out of the console meanwhile
  var hb = window.__heroBuild = { width: width, heights: heights, land: land, targets: function () { return Promise.resolve(false); } };
  var stop = function () { if (w) { try { w.terminate(); } catch (e) {} w = null; } };
  var failed = function () { landFail(new Error("hero worker")); if (onTargets) { onTargets(false); onTargets = null; } stop(); };
  var src = cvs.getAttribute("data-build");
  if (!src || !window.Worker) { failed(); return; }
  try { w = new Worker(src); } catch (e) { failed(); return; }
  w.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); failed(); };
  w.onmessage = function (e) {
    var m = e.data || {};
    if (m.type === "land") landOk(m);
    else if (m.type === "targets") { if (onTargets) { onTargets(m.none ? null : m); onTargets = null; } stop(); }   // its work is done
    else if (m.type === "error") failed();
  };
  // the worker gets its own copy of the bytes; the page keeps the original for the hero
  heights.then(function (b) { if (!w) return; var c = b ? b.slice(0) : null; w.postMessage({ type: "land", width: width, heights: c }, c ? [c] : []); });
  hb.targets = function (px, mask) {
    return new Promise(function (ok) {
      if (!w) { ok(false); return; }
      onTargets = ok;
      try { w.postMessage({ type: "logo", px: px.buffer, mask: mask }, [px.buffer]); } catch (e) { onTargets = null; ok(false); }
    });
  };
})();
