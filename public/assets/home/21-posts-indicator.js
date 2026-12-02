/* phones: scroll indicator under the latest posts */
(function(){document.querySelectorAll(".resources .p10-rail").forEach(function(r){var ps=r.querySelectorAll(".post");if(!ps.length)return;var d=document.createElement("div");d.className="p10Dots";d.setAttribute("aria-hidden","true");
[].forEach.call(ps,function(){d.appendChild(document.createElement("i"))});r.after(d);
function upd(){var w=ps.length>1?ps[1].offsetLeft-ps[0].offsetLeft:ps[0].offsetWidth,k=Math.max(0,Math.min(ps.length-1,Math.round(r.scrollLeft/w)));if(r.scrollLeft+r.clientWidth>=r.scrollWidth-4)k=ps.length-1;[].forEach.call(d.children,function(x,i){x.classList.toggle("on",i===k)})}
r.addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd()})})();
