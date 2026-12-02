/* phones: dots under the product card slider, following the card in view */
(function(){var g=document.getElementById("grid"),b=document.getElementById("oaBan");if(!g||!b)return;var d=document.createElement("div");d.id="gDots";b.appendChild(d);
var cs=[].slice.call(g.querySelectorAll(".pc"));cs.forEach(function(){d.appendChild(document.createElement("i"))});var dots=[].slice.call(d.children);
function upd(){var w=cs[0]?cs[0].offsetWidth+12:1,k=Math.round(g.scrollLeft/w);dots.forEach(function(x,i){x.classList.toggle("on",i===Math.max(0,Math.min(cs.length-1,k)))})}
g.addEventListener("scroll",upd,{passive:true});upd()})();
