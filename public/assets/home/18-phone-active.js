/* phones: the card in view is the active one (desktop hover look + its 3D scene) — the centred slider card, or the
   Kai Business card nearest the middle of the screen */
(function(){var mq=matchMedia("(max-width:759px)"),cur=null;
function fire(el,t){try{el.dispatchEvent(new PointerEvent(t,{bubbles:false}))}catch(e){el.dispatchEvent(new Event(t))}}
function set(el){if(el===cur)return;if(cur){cur.classList.remove("is-active");fire(cur,"pointerleave")}cur=el;if(el){el.classList.add("is-active");void el.offsetHeight;fire(el,"pointerenter")}}
function pick(){if(!mq.matches){set(null);return}var H=innerHeight,best=null,bd=1e9,g=document.getElementById("grid");
 if(g){var gr=g.getBoundingClientRect();if(gr.top<H*.8&&gr.bottom>H*.2&&getComputedStyle(g).pointerEvents!=="none"){var cx=gr.left+gr.width/2;[].forEach.call(g.querySelectorAll(".pc"),function(c){var r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-cx);if(d<bd){bd=d;best=c}})}}
 if(!best){var bzz=document.querySelector(".bz");if(bzz){var zr=bzz.getBoundingClientRect();if(zr.bottom>H*.15&&zr.top<H*.85){var zx=zr.left+zr.width/2;[].forEach.call(bzz.querySelectorAll(".bc"),function(c){var r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-zx);if(d<bd){bd=d;best=c}})}}}/* phones: the Business card centred in its slider */
 set(best)}
var raf=0;function q(){if(!raf)raf=requestAnimationFrame(function(){raf=0;pick()})}
addEventListener("scroll",q,{passive:true});addEventListener("resize",q);var g=document.getElementById("grid");if(g)g.addEventListener("scroll",q,{passive:true});var bzs=document.querySelector(".bz");if(bzs)bzs.addEventListener("scroll",q,{passive:true});setInterval(pick,700)})();
