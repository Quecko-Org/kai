/* phones: dots under the Business card slider, following the card in view */
(function(){var g=document.querySelector(".bz");if(!g)return;var d=document.createElement("div");d.id="bzDots";g.after(d);
var cs=[].slice.call(g.querySelectorAll(".bc"));cs.forEach(function(){d.appendChild(document.createElement("i"))});var dots=[].slice.call(d.children);
function upd(){var w=cs[0]?cs[0].offsetWidth+12:1,k=Math.round(g.scrollLeft/w);dots.forEach(function(x,i){x.classList.toggle("on",i===Math.max(0,Math.min(cs.length-1,k)))})}
g.addEventListener("scroll",upd,{passive:true});upd();setInterval(upd,500)})();
