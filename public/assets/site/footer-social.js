/* footer social buttons: the hover fill starts where the pointer enters, as on the other buttons
   (the homepage's 25-footer-social.js, first part; the rest of that file is the homepage's in-page anchors) */
document.querySelectorAll(".of-soc__a").forEach(function(b){function set(e){var r=b.getBoundingClientRect();b.style.setProperty("--x",(e.clientX-r.left)+"px");b.style.setProperty("--y",(e.clientY-r.top)+"px")}b.addEventListener("pointerenter",set);b.addEventListener("pointerleave",set)});
