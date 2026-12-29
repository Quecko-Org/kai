/* UI screens: pin each window to the outer bottom corner of its photo panel (desktop) */
(()=>{const $=id=>document.getElementById(id);
const S=[["card","panel","l"],["aiWin","aiPanel","r"],["dev","devPanel","r"]];
const set=(el,x,y)=>{el._cx=x;el._cy=y;el.style.translate=`${x.toFixed(1)}px ${(Math.min(el._tv||0,0)+y).toFixed(1)}px`};/* parallax may lift a pinned screen, never push it past the photo */
/* phones: the photo panel sits under the section text and fills the rest of the screen; the window is centred on it, scaled to fit */const TXT={card:"left",aiWin:"aiL",dev:"wmT"};function mob(e,p,a){/* phones: photo first, then the section text, then the UI window (no photo behind it) */const t=$(TXT[a]),box=e.offsetParent;if(!t||!box)return;const B=box.getBoundingClientRect(),g=Math.max(20,box.clientWidth*.0396),pw=box.clientWidth-2*g,pl=g,G=72,imgH=Math.round(pw*.66);
 t.style.setProperty("padding-top",(G+imgH+72)+"px","important");
 [["display","block"],["left",pl+"px"],["right","auto"],["bottom","auto"],["top",G+"px"],["width",pw+"px"],["height",imgH+"px"],["border-radius","20px"]].forEach(([k,v])=>p.style.setProperty(k,v,"important"));p._mob=1;
 if(a!=="dev")e.style.setProperty("width",Math.min(520,innerWidth-64)+"px","important");/* phones: same width for every window */const tb=t.getBoundingClientRect().bottom-B.top,top0=tb+(innerWidth>=760?40:72),ew=e.offsetWidth,eh=e.offsetHeight;if(!ew||!eh)return;let s=a==="dev"?pw/ew:1,wh=eh*s,dy=0;
 if(a==="dev"){const W=innerWidth,Hh=innerHeight,dw=W*.92,dh=Math.min(dw*.64,Hh*.5),pp=Math.min(290*DU(),W*.72,Hh*.55/2),hm=Math.max(dh,pp*2);s=Math.max(.55,Math.min(pw/dw,(Hh-84-16)/hm));if(W>=760){const pr=document.createElement("div");pr.style.cssText="position:absolute;visibility:hidden;width:calc(6*var(--col) + 5*var(--gp))";document.body.appendChild(pr);const c6=pr.offsetWidth;pr.remove();if(c6>0)s=Math.min(s,c6/dw)}/* tablet: 6 columns at most */wh=hm*s;dy=(hm-eh)*s/2}/* the web window shrinks into the phone at one scale */
 box.style.setProperty("min-height",(top0+wh)+"px","important");/* the next section's own 72px gap follows */
 const sec=box.closest("section");if(sec)sec.style.setProperty("--pinel",(top0+wh+(innerWidth>=760?72:16))+"px");/* pinned sections hold once the window is fully on screen */
 const m=new DOMMatrix(getComputedStyle(e).transform),ox=m.m41,oy=m.m42;e.style.transformOrigin="0 0";e.style.scale=s.toFixed(3);
 const tx=pl+(pw-ew*s)/2,ty=top0+(a==="dev"?0:dy);e.style.translate=(tx-e.offsetLeft-ox).toFixed(1)+"px "+(ty-e.offsetTop-oy).toFixed(1)+"px"}function tick(){const w=document.documentElement.clientWidth,on=w>=1101;
 S.forEach(([a,b,side])=>{const e=$(a),p=$(b);if(!e||!p)return;if(!on){mob(e,p,a);return}{const tt=$(TXT[a]);if(tt)tt.style.removeProperty("padding-top")}if(p._mob){["display","left","right","top","height","width","bottom","border-radius"].forEach(k=>p.style.removeProperty(k));p._mob=0;e.style.scale="";e.style.transformOrigin="";const tt=$(TXT[a]);if(tt){tt.style.translate="";tt._off=0}}
  const m=e.style.transform?null:new DOMMatrix(getComputedStyle(e).transform),ox=m?m.m41:0,oy=m?m.m42:0;/* CSS centring transforms count, scripted entrances do not */
  const pad=p.offsetWidth*.055,dx=side=="r"?(p.offsetLeft+p.offsetWidth-pad)-(e.offsetLeft+ox+e.offsetWidth):(p.offsetLeft+pad)-(e.offsetLeft+ox),dy=(p.offsetTop+p.offsetHeight-pad)-(e.offsetTop+oy+e.offsetHeight);set(e,dx,dy)});
 const ag=$("agent"),bub=$("bub");if(ag){if(!on){set(ag,0,0);bub&&set(bub,0,0)}else{
  const H=innerHeight,g=Math.max(20,w*.0396),gp=Math.max(12,w*.0104),c=(w-2*g-11*gp)/12,L=g+6*(c+gp),W=6*c+5*gp,B=H-g,pad=W*.055;
  const T=94*(typeof DU==="function"?DU():1)+g,dx=(L+W/2)-(ag.offsetLeft+ag.offsetWidth/2),dy=((T+B)/2)-(ag.offsetTop+ag.offsetHeight/2);set(ag,dx,dy);/* first section: the Kailo screen sits in the middle of the square frame */
  if(bub){const P0=typeof P!=="undefined"?P:0,mv=Math.min(1,Math.max(0,(P0-22)/18));set(bub,dx*mv,dy*mv)}}}
 requestAnimationFrame(tick)}
requestAnimationFrame(tick);
/* after the hero is on screen (V1 fixes doc, N1) */window.__afterHero(()=>["#panel","#devPanel"].forEach(q=>{const host=document.querySelector(q);if(!host)return;const v0=host.querySelector("video.cubev");if(!v0)return;/* and only when the section is getting near (__nearView, 04-video-url.js) */window.__nearView(host,()=>{const v=document.createElement("video");v.className="cubeo";v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.src="/assets/kai-cubes-h264.mp4";v0.after(v);v.play().catch(()=>{})})}))})();
