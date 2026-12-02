/* main menu: items rise in one after another, and a soft highlight glides from item to item */
(function () {
  document.querySelectorAll(".knav__dd ul").forEach(function (ul) {
    Array.prototype.forEach.call(ul.children, function (li, i) { li.style.setProperty("--i", i); });
    var hl = document.createElement("span"); hl.className = "dd-hl"; hl.setAttribute("aria-hidden", "true"); ul.insertBefore(hl, ul.firstChild);
    var shown = false;
    var go = function (a) {
      if (!a || !ul.contains(a)) return;
      var r = a.getBoundingClientRect(), u = ul.getBoundingClientRect(), x = r.left - u.left - ul.clientLeft, y = r.top - u.top - ul.clientTop;
      hl.classList.toggle("no-move", !shown);   /* first item: appear in place, then glide */
      hl.style.transform = "translate(" + x + "px," + y + "px)"; hl.style.width = r.width + "px"; hl.style.height = r.height + "px";
      hl.style.opacity = 1; shown = true;
    };
    ul.addEventListener("pointerover", function (e) { go(e.target.closest && e.target.closest("a, .nc")); });
    ul.addEventListener("focusin", function (e) { go(e.target.closest && e.target.closest("a")); });
    var hide = function () { hl.style.opacity = 0; shown = false; };
    ul.addEventListener("pointerleave", hide);
    ul.addEventListener("focusout", function (e) { if (!ul.contains(e.relatedTarget)) hide(); });
  });
})();
