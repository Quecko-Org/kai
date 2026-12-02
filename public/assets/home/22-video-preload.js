/* videos start before they reach the screen: anything within 1.5 screens loads fully and plays, so it is already
   running when it scrolls in (iPhones otherwise wait for metadata, then for the play call); the first touch starts any
   video the phone held back */
(function () {
  if (window.__vidWarm) return; window.__vidWarm = 1;
  var auto = function (v) { return v.autoplay || v.hasAttribute("autoplay") || v.loop; };
  var go = function (v) { v.muted = true; v.playsInline = true; if (v.preload !== "auto") v.preload = "auto"; if (v.paused) { var p = v.play(); p && p.catch && p.catch(function () {}); } };
  var seen = new WeakSet(), io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting && auto(e.target)) go(e.target); });
  }, { rootMargin: "150% 0px 150% 0px" }) : null;
  var scan = function () { document.querySelectorAll("video").forEach(function (v) { if (seen.has(v)) return; seen.add(v); v.setAttribute("playsinline", ""); v.setAttribute("muted", ""); v.muted = true; io ? io.observe(v) : auto(v) && go(v); }); };
  scan(); new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  var kick = function () { document.querySelectorAll("video").forEach(function (v) { var r = v.getBoundingClientRect(); if (auto(v) && r.bottom > -innerHeight && r.top < innerHeight * 2) go(v); }); };
  ["touchstart", "pointerdown", "scroll"].forEach(function (ev) { addEventListener(ev, kick, { passive: true, once: ev !== "scroll" }); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) kick(); });
})();
