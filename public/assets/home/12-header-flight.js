/* header: the Terminal flight from the top-down road to the globe, scrubbed by scroll; a globe loop takes over at the end */
(()=>{const v=document.querySelector("#heroArt video.cubev");if(!v||document.getElementById("phero"))return;const S=9.65,P1=26;/* sequence 4 onward: cloud dive → top-down → map → globe */v.loop=false;v.removeAttribute("loop");v.autoplay=false;v.removeAttribute("autoplay");
const src=v.getAttribute("src")||v.src;if(src&&!src.startsWith("blob:"))fetch(src).then(r=>r.blob()).then(b=>{v.src=URL.createObjectURL(b);v.load()}).catch(()=>{});
const cl0=document.createElement("video");cl0.className="cubev cloudloop";cl0.muted=true;cl0.loop=true;cl0.playsInline=true;cl0.autoplay=true;cl0.preload="auto";cl0.src="/assets/media/cloud-loop.mp4";v.after(cl0);cl0.play().catch(()=>{});/* idle clouds drifting on the opening frame */
const g=document.createElement("video");g.className="cubev globeloop";g.muted=true;g.loop=true;g.playsInline=true;g.preload="auto";g.src="/assets/media/globe-loop-2.mp4";v.after(g);
const ind=document.createElement("div");ind.className="scrollcue";ind.innerHTML="<i></i>";document.getElementById("st1").appendChild(ind);
let cur=S;const cl=x=>Math.max(0,Math.min(1,x));let mxx=.5,myy=.5;addEventListener("pointermove",e=>{mxx=e.clientX/innerWidth;myy=e.clientY/innerHeight},{passive:true});
(function tick(){const p=typeof P!=="undefined"?P:0,k=cl(p/P1);
 if(!v.paused)v.pause();
 if(v.duration){const end=v.duration-0.06,now=performance.now(),dt=Math.min(.05,(now-(v._lt||now))/1000);v._lt=now;const dp=p-(v._lp??p);v._lp=p;let lead=v._lead||0;
  if(dp<-1e-5)lead=Math.max(0,lead-dt*3);else if(dp>1e-5)lead=Math.max(0,lead-dt*.35);else if(p>.05&&k<1)lead+=(.9-lead)*Math.min(1,dt*.45);else lead=Math.max(0,lead-dt);v._lead=lead;
  const tg=Math.min(end,S+(end-S)*k+(k<1?lead:0));cur+=(tg-cur)*.07;if(Math.abs(tg-cur)<.005)cur=tg;if(!v.seeking&&Math.abs(v.currentTime-cur)>.02)try{v.currentTime=cur}catch(e){}}
 {const ts=performance.now()/1000,dx=Math.sin(ts*.21)*.9+(mxx-.5)*1.2,dy=Math.cos(ts*.17)*.6+(myy-.5)*.8,ds=1.06+Math.sin(ts*.13)*.02,dr=`translate(${dx.toFixed(3)}%,${dy.toFixed(3)}%) scale(${ds.toFixed(4)})`;v.style.transform=dr;g.style.transform=dr;cl0.style.transform=dr}/* same camera sway as the Terminal header */
 {const d=cl(p/5),e=d*d*(3-2*d);cl0.style.opacity=(1-e).toFixed(3);cl0.style.filter=`blur(${(e*14).toFixed(1)}px) brightness(${(1+e*.35).toFixed(3)})`;cl0.style.scale=(1+e*.18).toFixed(3);if(e<1&&cl0.paused)cl0.play().catch(()=>{});if(e>=1&&!cl0.paused)cl0.pause()}/* clouds part as you start to scroll */
 const go=cl((p-(P1-3))/3);g.style.opacity=go;if(go>0&&g.paused)g.play().catch(()=>{});if(go===0&&!g.paused)g.pause();
 const b=document.getElementById("bub");if(b){const r=b.getBoundingClientRect();ind.style.transform=`translate3d(${(r.left+r.width/2).toFixed(1)}px,${(r.bottom+26).toFixed(1)}px,0)`}ind.style.opacity=1-cl(p/6);
 requestAnimationFrame(tick)})();})();
