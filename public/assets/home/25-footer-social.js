/* footer social buttons: the hover fill starts where the pointer enters, as on the other buttons */
document.querySelectorAll(".of-soc__a").forEach(function(b){function set(e){var r=b.getBoundingClientRect();b.style.setProperty("--x",(e.clientX-r.left)+"px");b.style.setProperty("--y",(e.clientY-r.top)+"px")}b.addEventListener("pointerenter",set);b.addEventListener("pointerleave",set)});

/* in-page anchors: #platform (building blocks, inside the pinned header scene), #kailo, #business */
(function(){function go(id){var y=null,s1=document.getElementById("s1");
 if(id==="platform"&&s1){var H=innerHeight,pre=H*3,len=Math.max(1,s1.offsetHeight-H-pre);y=s1.offsetTop+pre+len*(322/324)}
 else{var el=id==="kailo"?document.getElementById("s4"):document.getElementById(id);if(el)y=el.getBoundingClientRect().top+scrollY}
 if(y===null)return false;var n=document.querySelector(".knav.is-open");if(n){n.classList.remove("is-open");var t=n.querySelector(".knav__toggle");t&&t.setAttribute("aria-expanded","false")}
 /* no scrolling through the page: fade out, jump straight to the section, fade back in */
 var f=document.getElementById("kjump");if(!f){f=document.createElement("div");f.id="kjump";f.setAttribute("aria-hidden","true");f.style.cssText="position:fixed;inset:0;z-index:9000;pointer-events:none;opacity:0;transition:opacity .28s ease";document.body.appendChild(f)}
 f.style.background="#0b1c20";f.style.display="";clearTimeout(f._t);void f.offsetWidth;
 setTimeout(function(){f.style.opacity="1";setTimeout(function(){if(window.__len&&window.__len.scrollTo)window.__len.scrollTo(y,{immediate:true,force:true});scrollTo(0,y);if(typeof sys!=="undefined")try{sys=scrollY;frame()}catch(e){}
  dispatchEvent(new Event("scroll"));setTimeout(function(){if(Math.abs(scrollY-y)>2)scrollTo(0,y);f.style.transition="opacity .45s ease";f.style.opacity="0";f._t=setTimeout(function(){f.style.display="none";f.style.transition="opacity .28s ease"},560)},90)},300)},n?60:0);return true}
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute("href").slice(1);if(["platform","kailo","business","faq"].indexOf(id)<0)return;if(go(id))e.preventDefault()});
 if(/^#(platform|kailo|business|faq)$/.test(location.hash))addEventListener("load",function(){setTimeout(function(){go(location.hash.slice(1))},400)})})();

/* the header logo is a real link to "/" (SEO & GEO doc, task 8). On the homepage a plain click on it goes back to the top of the page without loading the page again, as the old "#" link did; a click with a modifier key or the middle button opens it like any link */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.knav__logo");if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(window.__len&&window.__len.scrollTo)window.__len.scrollTo(0,{immediate:true,force:true});scrollTo(0,0);if(typeof sys!=="undefined")try{sys=scrollY;frame()}catch(_){}});
