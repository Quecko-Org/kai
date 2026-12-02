/* phones: each card icon's drawing (not its box) sits the same distance from the card's top and left edge */
(function(){var mq=matchMedia("(max-width:759px)");function fit(){[].forEach.call(document.querySelectorAll(".bz>.bc .p6i"),function(s){if(!mq.matches){s.style.translate="";return}
 try{var b=s.getBBox(),vb=s.viewBox.baseVal,k=s.getBoundingClientRect().width/(vb&&vb.width||60)||0,sw=parseFloat(getComputedStyle(s).strokeWidth)||2.5;if(!k)return;
 s.style.translate=(-(b.x-sw/2)*k).toFixed(1)+"px "+(-(b.y-sw/2)*k).toFixed(1)+"px"}catch(e){}})}
addEventListener("load",fit);addEventListener("resize",fit);mq.addEventListener&&mq.addEventListener("change",fit);setTimeout(fit,600)})();
