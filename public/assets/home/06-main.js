function DU(){const w=document.documentElement.clientWidth;return w>=1200?w/1920:1}
/* The header's height. On desktop it follows the design unit but never goes under its 1920 size (94px), like the header itself in the stylesheet (team feedback doc, task 2: the menu bar was too small on laptop screens). */
function NAVH(){return 94*Math.max(1,DU())}
/* The screen height the page lays out with. On touch screens it is the small viewport (100svh: the screen with the
   browser's bars showing), which stays put while those bars slide in and out as the visitor scrolls. innerHeight
   changes with them (iPhone, Chrome and Safari), and every scroll position the page works out would jump with it: the
   hero's Kailo card flickered back and forth. Everywhere else it is innerHeight, as before. */
const VH=(()=>{const t=matchMedia("(hover:none) and (pointer:coarse)"),p=document.createElement("div");p.setAttribute("aria-hidden","true");p.style.cssText="position:fixed;left:0;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none";document.body.appendChild(p);let v=0;const m=()=>{v=t.matches?p.offsetHeight:0};m();addEventListener("resize",m);return()=>v||innerHeight})();


const ICON={"ti-microphone":'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
"ti-fingerprint":'<path d="M4.5 9a8 8 0 0 1 15 0M7 11a5 5 0 0 1 10 0v2a7 7 0 0 1-1.5 4.5M9.5 11a2.5 2.5 0 0 1 5 0v1.5a5 5 0 0 1-1.2 3.3M12 11v2a3 3 0 0 1-1 2.5"/>',
"ti-adjustments-horizontal":'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
"ti-mood-smile":'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9 15a4 4 0 0 0 6 0"/>',
"ti-home":'<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5"/>',
"ti-pig-money":'<ellipse cx="12" cy="13" rx="7" ry="5"/><path d="M16 9l2-3M8 17.5V20M16 17.5V20M9 9.5h4"/>',
"ti-check":'<path d="M5 12l5 5 9-10"/>',
"ti-device-mobile":'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
"ti-truck":'<path d="M3 7h11v8H3zM14 10h4l3 3v2h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
"ti-lock":'<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
"ti-file-text":'<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
"ti-id":'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.5 16a3 3 0 0 1 5 0M14 10h4M14 14h4"/>',
"ti-receipt":'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
"ti-shield-lock":'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><rect x="9.5" y="11" width="5" height="4" rx="1"/><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/>',
"ti-sparkles":'<path d="M12 4l1.5 4.5L18 10l-4.5 1.5L12 16l-1.5-4.5L6 10l4.5-1.5z"/>'};
document.querySelectorAll("i.ti").forEach(i=>{const k=[...i.classList].find(c=>c.startsWith("ti-"));if(ICON[k])i.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`});
const $=id=>document.getElementById(id),cl=(a,b,v)=>Math.max(a,Math.min(b,v)),seg=(p,a,b)=>cl(0,1,(p-a)/(b-a)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,sine=t=>-(Math.cos(Math.PI*t)-1)/2;
let P=0,mx=0,my=0,ang=0,last=performance.now();
const C=[["Bank","€4,200",4540,"bank"],["Exchange","0.42 ETH",1380,"exchange"],["Broker","$3,150",3150,"broker"],["Card","£640",810,"card"],["Wallet","0.018 BTC",1210,"wallet"],["Savings","€2,800",3025,"user"],["FX","$1,510",1510,"exchange"],["Crypto","1,200 USDC",1200,"wallet"]],N=C.length;
/* Total balance (team feedback doc, task 4, FB-009): always the sum of the eight cards, $16,825, written once. It used to
   count up from $0 as the cards merged into the logo, so with the cards still circling it read "$0". */
$("tv").textContent="$"+C.reduce((a,c)=>a+c[2],0).toLocaleString("en-US");
const st1=$("st1");
C.forEach(c=>{const d=document.createElement("div");d.className="app";d.innerHTML=`<div class="hd"><img class="ico" src="/assets/p1-${c[3]}.svg" alt=""><span class="tag" style="font-size:var(--t-micro)">${c[0]}</span></div><div class="amt">${c[1]}</div>`;st1.appendChild(d)});
const apps=[...st1.querySelectorAll(".app")],pcs=[...document.querySelectorAll(".pc")];
const vis=(id,on)=>$(id).classList.toggle("hid",!on);
function GR(w){const g=Math.max(20,w*.0396),gp=Math.max(12,w*.0104),c=(w-2*g-11*gp)/12;return{g,gp,c,x:i=>g+i*(c+gp),sp:n=>n*c+(n-1)*gp}}
/* phones: the agent window is as tall as the conversation showing in it, plus its padding */
function agentH(){const ag=document.getElementById("agent");if(!ag)return 0;let m=0;ag.querySelectorAll(".aihd,.khd,#msgs>*").forEach(c=>{if(c.offsetParent&&c.offsetHeight)m=Math.max(m,c.offsetTop+c.offsetHeight)});const ms=document.getElementById("msgs");if(ms){[...ms.children].forEach(c=>{if(c.offsetParent&&c.offsetHeight){let t=c.offsetTop,o=c.offsetParent;if(o!==ag)t+=ms.offsetTop;m=Math.max(m,t+c.offsetHeight)}})}const v=m+22;if(agentH.w!==innerWidth){agentH.w=innerWidth;agentH.mx=0}agentH.mx=Math.max(agentH.mx||0,v);return agentH.mx}
/* phones: as the speech bubble arrives, the header text scrolls up so the bubble sits higher with room above it */
function preLift(){const w=document.documentElement.clientWidth;if(w>=760)return 0;const x=Math.min(1,Math.max(0,((window.__PRE||0)-.45)/.4));const h1=document.getElementById("h1"),room=h1?Math.max(0,h1.offsetTop-104):0;return (x*x*(3-2*x))*Math.min(VH()*.2,room)}
window.__SPM=window.__SPM||function(){const w=innerWidth;if(__SPM.w!==w){__SPM.w=w;const d=document.createElement("div");d.style.cssText="position:absolute;visibility:hidden;height:var(--sp-m)";document.body.appendChild(d);__SPM.v=d.offsetHeight||24;d.remove()}return __SPM.v};function L(){const w=document.documentElement.clientWidth,H=VH(),mob=w<1101,pm=w<760,gr=GR(w);const ww=mob?Math.min(440,w-64):w<=1100?gr.sp(6)-2*gr.g:gr.sp(4),/* tablet: the card fills its 4-of-8-column frame */wh=mob?Math.min(H-150,Math.max(240,agentH())):Math.min(360*DU(),H*.4);/* phones: tall enough for every step *//* phones: the agent window gets most of the screen so every step shows */
 return {w,H,mob,pm,ww,wh,top:H*.56,topE:mob?Math.max(84,H-wh-((($("hp")||{}).offsetHeight||0)+18+51+48)-96)/* 120px under the button where the screen allows (the window may rise to 12px under the menu) *//* phones: the window sits higher, the text and button fit under it */:(NAVH()+H-wh)/2,fs:mob?50:(w*.0521),fs2:mob?24:(w*.032),h1:mob?Math.max(96,(H-4*50*1.06)*(pm?.36:.5))/* phones: the headline alone is centred */:(H-(2*(w*.0521)*1.06+42*DU()+Math.max(40*DU(),$("bub").offsetHeight)*1.3))/2,/* phones: the larger headline sits in the centre of the screen */D:H*.6,oy:mob?H*.6+(H*.5-34-H*.6)*ease(seg(typeof P!=="undefined"?P:0,190,222)):H*.56,/* phones: once merged, the mark and balance rise to the centre of the screen */Rx:mob?w*.62:Math.min(w*.36,460),Ry:mob?H*.24:H*.2,ty:mob?H*.1:Math.max(H*.1,NAVH()+12)/* under the header */,lg:pm?80:120*Math.min(1,w/1440),bigF:pm?44:(w*.0521),bigF2:pm?34:(w*.0287),cols:pm?1:(w<=1100&&H>w*.9)?2:3}}
const AG0=()=>document.documentElement.clientWidth<1101?30:40;/* the scroll point where the Kailo card has landed (sooner below 1101px, see scene1) */
function agentPA(P){const a=AG0(),END=88;return P<a?P:40+60*Math.min(1,(P-a)/(END-a))}/* once the Kailo card has landed, its conversation follows the scroll (client, 3 Dec 2026): message, dots, reply, rows, button, approved, the approved state from P about 86, before the hero starts to leave at 94; scrolling back plays it backwards */
/* the Kailo card's conversation for this scroll point: which messages show, the pointer, the click. On its own so
   frame() can run it without laying the whole hero out again (see heroSteady) */
function cardStep(){
 const Pa=window.__PA=agentPA(P);
 vis("m1",Pa>=42);vis("dots",Pa<50);vis("skel",Pa>=50);vis("m2",Pa>=56);
 vis("m3",Pa>=72&&Pa<97);vis("m4",Pa>=97);$("ok").style.transform=Pa>=93&&Pa<97?"scale(.94)":"";$("ok").classList.toggle("hi",Pa>=84&&Pa<97);
 const ptr=$("ptr"),cv=Pa>=78&&Pa<99;ptr.style.opacity=cv?1:0;
 if(cv&&!$("ok").closest(".hid")){const sr=st1.getBoundingClientRect(),a=$("ok").getBoundingClientRect(),g=ease(seg(Pa,80,91));const ax=a.left-sr.left+a.width*.55,ay=a.top-sr.top+a.height*.55,sx=ax+a.width*.45+40,sy=ay+a.height*2.2;ptr.style.left=(sx+(ax-sx)*g)+"px";ptr.style.top=(sy+(ay-sy)*g)+"px"}
 const ck=seg(Pa,93,97);$("clk").style.opacity=ck>0&&ck<1?(1-ck)*.9:0;$("clk").style.transform=`scale(${.4+ck*1.2})`;
}
/* Phones and tablets: from the point the Kailo card has landed (P 30) until the hero starts to leave (P 94) the
   pinned hero does not move; only the card's conversation plays. Laying the hero out again on every scroll frame
   there made the pinned part jitter by a few pixels on iPhones (the browser moves a pinned element itself while
   scrolling, and a new layout in the same frame puts it back where it was a moment ago). So once it has been laid
   out for this screen size, those frames run cardStep() alone. */
/* Touch screens: while the hero is pinned it is held with position:fixed (class pinfix, home-overrides.css 9), not
   position:sticky. On iPhones a sticky element shifts by a few pixels while the page scrolls (the browser places it
   a frame late); a fixed one, like the header, does not. Both sit at the top of the screen, so the switch cannot be
   seen. It goes back to sticky two screens before the hero's section ends, so the browser itself lets it go. */
const TOUCH=matchMedia("(hover:none) and (pointer:coarse)");
function pinHero(){const r=$("s1").getBoundingClientRect(),on=TOUCH.matches&&!window.__noPinfix&&(st1.classList.contains("pinfix")||getComputedStyle(st1).position==="sticky")&&r.top<=0&&r.bottom>=VH()*3;if(st1.classList.contains("pinfix")!==on)st1.classList.toggle("pinfix",on)}
function heroSteady(){if(window.__noSteady||document.documentElement.clientWidth>=1101||!(P>=30&&P<=94)){heroSteady.k="";return false}const k=document.documentElement.clientWidth+"|"+VH()+"|"+agentH();if(heroSteady.k===k)return true;heroSteady.set=k;return false}
/* sizes the orbit needs: half a card, the "Total balance" block and its text width, the title block. Measured once per
   window size (the title's font size is set by scene1, so this is first called after that). */
function orbM(o){const key=o.w+"|"+o.H;if(orbM.k!==key){const tw=e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect().width},t=$("total");orbM.k=key;orbM.v={aw:apps[0].offsetWidth/2,ah:apps[0].offsetHeight/2,tH:t.offsetHeight,tW:Math.max(tw(t.firstElementChild),tw($("tv"))),sH:$("s2").offsetHeight,/* the title's lines of text, each with its place in the block and half its width */sT:[...$("s2").children].filter(e=>e.offsetHeight).map(e=>({t:e.offsetTop,h:e.offsetHeight,w:tw(e)/2}))}}return orbM.v}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{orbM.k=""});/* measured again once the fonts are in: the text is a different size with them */
function scene1(){const o=L(),{w,H,ww,wh,D}=o,cx=w/2,cxw0=o.mob?0:(GR(w).x(6)+GR(w).sp(6)/2)-w/2;
 const _m=document.documentElement.clientWidth<1101,shrink=ease(seg(P,2,30)),mv=ease(_m?seg(P,10,30):seg(P,22,40)),swap=ease(_m?seg(P,10,30):seg(P,28,40)),hs=ease(seg(P,0,25)),upM=_m?ease(seg(P,3,30))*H*.95:0;/* phones: the bubble and window rise with the headline and land in the centre */
 {const hk=o.mob?0:sine(seg(P,6,26)),mix=(a,b)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*hk)).join(",")})`,rs=document.documentElement.style;$("st1").style.setProperty("--hink",mix([241,241,238],[0,0,0]));$("st1").style.setProperty("--hmute",mix([190,194,193],[0,0,0]));document.querySelector(".knav").classList.toggle("is-clear",P<30&&scrollY<($("s1").offsetTop+$("s1").offsetHeight));if(P<40)rs.setProperty("--navc",mix([241,241,238],[0,0,0]));else rs.removeProperty("--navc")}
 const cxw=cx+cxw0*ease(seg(P,2,30)),k=shrink;
 const sTop=o.top+(o.topE-o.top)*shrink;
 /* phones: the card hangs inside #clip, which is 100vh tall; on an iPhone 100vh is taller than the visible screen (H is 100svh), so its bottom offset is taken from the real box, not from H */const CH=o.mob?($("clip").offsetHeight||H):H;const t=k*sTop,b=k*(CH-sTop-wh),l=k*(cxw-ww/2),r=k*(w-cxw-ww/2),fw=o.mob?ww+28:GR(w).sp(6),pv=o.mob?14:H*.12,tF=k*(NAVH()+GR(w).g),bF=k*GR(w).g,lF=k*(cxw-fw/2),rF=k*(w-cxw-fw/2);
 const fp=14*shrink;if(o.mob){$("clip").style.clipPath="none";$("heroArt").style.transform="none"}else{$("clip").style.clipPath=`inset(${tF}px ${rF}px ${bF}px ${lF}px round ${k*20}px)`;$("heroArt").style.transform=`translate3d(${((lF-rF)/2).toFixed(1)}px,${((tF-bF)/2).toFixed(1)}px,0)`}/* phones: the dark ground stays full screen, no shrinking frame *//* keep the photo centred in the shrinking frame */
 Object.assign($("seed").style,{left:(cxw-ww/2)+"px",top:sTop+"px",width:ww+"px",height:wh+"px",opacity:1-swap});
 $("bub").style.setProperty("max-width",Math.max(120,(ww-40)/.95).toFixed(0)+"px","important");const bw=$("bub").offsetWidth,s0=o.mob?1.05:1.3,s1=.95,sc=s0+(s1-s0)*mv,x0=cxw-bw*s0/2,y0=o.mob?$("h2").offsetTop+$("h2").offsetHeight+40-preLift()-upM/* phones: under the main title */:Math.min(sTop+wh/2-20,$("h2").offsetTop+$("h2").offsetHeight+42*DU()),/* phones: the bubble starts under the buttons */x1=cxw+ww/2-20-bw*s1,y1=sTop+76*DU(),par=(1-shrink)*14;
 $("bub").style.transform=`translate(${x0+(x1-x0)*mv-mx*par}px,${y0+(y1-y0)*mv-my*par}px) scale(${sc})`;
 {const so=o.mob?(1-swap)*H*.8:0;Object.assign($("agent").style,{opacity:o.mob?(swap>0?1:0):swap,left:l+"px",right:r+"px",top:(t+so)+"px",bottom:(b-so)+"px",borderRadius:k*(o.mob?20:16)+"px"})}/* phones: the agent window slides up into place, no fade */
 cardStep();
 const KS=($("s1").offsetHeight-H-(window.__PREPX||0))/324,wOut=Math.max(0,P-94)*KS;$("clip").style.opacity=1;$("clip").style.zIndex="";$("clip").style.transform=`translateY(${-wOut}px)`;$("msgs").style.transform="none";$("bub").style.opacity=1;$("bub").style.marginTop=(-wOut)+"px";$("seed").style.transform=`translateY(${-wOut}px)`;
 const J=seg(P,184,229),ks=[];for(let i=0;i<N;i++)ks.push(sine(seg(J,i*.06,i*.06+.55)));
 const sm3=t=>t*t*(3-2*t),S=o.lg*(.55+1.05*sm3(seg(P,170,286)));
 const lgIn=seg(P,170,184),bk=t=>{const c1=1.7,c3=c1+1;return t<=0?0:1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};

 $("mark").style.opacity=1;
 const tvv=seg(P,168,180)*(1-seg(P,232,242));$("total").style.opacity=tvv;$("total").style.top=(o.oy+o.lg/2+18+(1-seg(P,168,180))*8+seg(P,232,242)*10)+"px";/* the total is there with the logo, while the cards still circle */
 const tt=ease(seg(P,144,158))*(1-seg(P,236,246));$("s2").style.opacity=1;$("s2").style.top=o.ty+"px";const eo=t=>1-Math.pow(1-t,3),ei=t=>t*t*t;{let tY=(1-sine(seg(P,120,172)))*(H-o.ty+60)-ei(seg(P,230,262))*H*.95;if(o.mob){const cb=Math.max($("cta").getBoundingClientRect().bottom,$("clip").getBoundingClientRect().bottom+(parseFloat($("clip").style.getPropertyValue("--skirt"))||0));if(cb>0)tY=Math.max(tY,cb+(w<760?96:2*Math.round(Math.max(120,w*.125)/2))-o.ty)}/* the section gap */$("s2").style.transform=`translateY(${tY}px)`}/* phones: the problem title keeps the 72px section gap under the hero */$("s2h").style.fontSize=(o.mob?34:(w*.0287))+"px";$("s2b").style.opacity=P>=226?1:0;$("s2p").style.opacity=P>=226?0:1;
 const bv=1,up=sine(seg(P,270,316)),bf=o.bigF-(o.bigF-o.bigF2)*up;
 const bt=$("bigt");if(bt.dataset.fs!=String(o.bigF)){bt.style.fontSize=o.bigF+"px";bt.dataset.fs=o.bigF;bt.style.transformOrigin="50% 0"}const bsc=bf/o.bigF,btH=bt.offsetHeight+12;$("big").style.opacity=1;const bnIns=Math.max(8,Math.min(14,w*.0073)),bnPad=o.pm?20:Math.max(20,w*.0396)-bnIns,bigTop0=H*.46,bigTop1=o.pm?NAVH()+bnIns+bnPad:Math.max(o.ty,NAVH()+bnIns+bnPad);const bigIn=(1-sine(seg(P,244,292)))*(H*.75+Math.max(0,$("st1").offsetHeight-H))/* waits below the real hero box (100vh), which on phones can be taller than H (100svh) */,bigY=bigTop0+(bigTop1-bigTop0)*up+bigIn;$("big").style.top="0px";$("big").style.transform=`translate3d(0,${bigY}px,0)`;bt.style.transform=`scale(${bsc})`;$("bigs").style.transform=`translate3d(0,${-(1-bsc)*btH}px,0)`;const bigVis=$("big").offsetHeight-(1-bsc)*btH,bigVisF=$("big").offsetHeight-(1-o.bigF2/o.bigF)*btH;
 const anchor=bigTop0+(bigTop1-bigTop0)*up+bigIn-S/2-30,lk=sine(seg(P,244,286)),ly=Math.min(o.oy+(bigTop0-S/2-30-o.oy)*lk,anchor);
 {const B=o.lg*1.6,sc=S/B*sm3(lgIn)*(1+ks.reduce((a,k)=>a+Math.sin(Math.PI*seg(k,.72,1))*.07,0)),op=lgIn>0?1-sine(seg(P,276,289)):0;{const ct=sm3(seg(P,170,286)),mx=(a,b)=>Math.round(a+(b-a)*ct);$("mark").style.color=o.pm?`rgb(${mx(186,11)},${mx(214,46)},${mx(216,48)})`:(()=>{const a=sm3(seg(P,170,226)),b=(()=>{const bn=$("oaBan");if(!bn)return sm3(seg(P,234,264));const t=bn.getBoundingClientRect().top,h=Math.max(1,B*sc);return sm3(Math.min(1,Math.max(0,(ly+h/2-t)/h)))})(),m=(x,y,z)=>Math.round(x+(y-x)*a+(z-y)*b);return `rgb(${m(186,11,255)},${m(214,46,255)},${m(216,48,255)})`})()/* light teal -> dark teal on the light section, then white exactly as the dark section passes over the logo */}/* logo: light teal #bad6d8 -> dark teal #0b2e30 as it forms */Object.assign($("morph").style,{opacity:op,width:B+"px",height:B+"px",left:"0px",top:"0px",transform:`translate3d(${cx-B/2}px,${ly-B/2}px,0) scale(${sc})`});window.__mk={B,sc,op,x:cx-B/2,y:ly-B/2}}
 const gGut=Math.max(20,w*.0396),gw=w-2*gGut,gGap=o.pm?24:Math.max(48,H*.065),gTopNow=bigY+bigVis+gGap;Object.assign($("grid").style,{left:gGut+"px",width:gw+"px",top:"0px",gridTemplateColumns:`repeat(${o.cols},minmax(0,1fr))`,height:o.cols>1?"auto":"auto"/* cards keep the Business card shape; the grid slides up into view at the end instead of squeezing *//* six cards fill a full screen below the nav */,gridAutoRows:o.cols>1?"minmax(min-content,1fr)":"auto",pointerEvents:up>.3?"auto":"none"});
 pcs.forEach(c=>{c.style.opacity=1;c.style.transform="none"});if(!o.pm){const gpx=parseFloat(getComputedStyle($("grid")).columnGap)||16,cw=(gw-(o.cols-1)*gpx)/o.cols,rows=Math.ceil(pcs.length/o.cols),rg=parseFloat(getComputedStyle($("grid")).rowGap)||gpx,ch=Math.round((Math.max(260,H-NAVH()-2*gGut)-(rows-1)*rg)/rows);$("grid").style.gridAutoRows=ch+"px";$("grid").style.height="auto";if(window.__pcH!==ch){window.__pcH=ch;document.documentElement.style.setProperty("--pc-h",ch+"px")}}/* the six cards fill a full screen below the menu; the Business cards take the same height */{const gH=$("grid").offsetHeight,need=o.pm?0:Math.max(0,gTopNow+gH+gGut-H),sh=need*sine(seg(P,300,324));window.__gSh=sh;$("grid").style.transform=`translate3d(0,${gTopNow-sh+(1-sine(seg(P,262,318)))*H*(o.cols>1?.95:.22)}px,0)`;if(sh){$("big").style.transform=`translate3d(0,${bigY-sh}px,0)`}$("big").style.opacity=1}/* the title and subtitle move up with the frame and cards, like the rest of the section (no fade) */
 {const bn=$("oaBan");if(bn){const ins=bnIns,navB=NAVH(),PH=Math.max(H,$("st1").offsetHeight)/* the hero box is 100vh tall: on a phone with its browser bars hidden that is taller than H (100svh), so the panel waits below the real box, not below H, or its top edge shows at the bottom of the hero */,rise=navB+ins+(1-sine(seg(P,230,264)))*(PH-navB-ins+40),top=(window.__gSh||0)>0?Math.min(rise,bigY-window.__gSh-bnPad):Math.max(navB+ins,Math.min(rise,bigY-bnPad)),bot=o.pm?gTopNow+(1-sine(seg(P,262,318)))*H*.22+$("grid").scrollHeight+bnPad+26/* phones: the frame ends under the cards and their dots */:Math.max(H-ins,gTopNow-(window.__gSh||0)+(1-sine(seg(P,262,318)))*H*(o.cols>1?.95:.22)+$("grid").scrollHeight+bnPad);Object.assign(bn.style,{left:ins+"px",right:ins+"px",top:"0px",height:Math.max(0,bot-top)+"px",transform:`translate3d(0,${top}px,0)`});/* until they start to rise, the dark panel and its heading are not drawn at all: parked below the hero they can show at its bottom edge on phones whose screen is taller than the hero box */bn.style.visibility=P<226?"hidden":"";$("big").style.visibility=P<240?"hidden":"";{const mk=window.__mk,om=$("oaMark");if(mk&&om){if(!om.firstChild)om.innerHTML=$("morph").innerHTML.replace('id="mark"',"");const yl=(top-(mk.y+mk.B/2))/Math.max(mk.sc,1e-4)+mk.B/2,cut=Math.max(0,Math.min(mk.B,mk.B-yl));$("morph").style.clipPath=`inset(0 0 ${cut}px 0)`;Object.assign(om.style,{width:mk.B+"px",height:mk.B+"px",opacity:mk.op,transform:`translate3d(${mk.x-ins}px,${mk.y-top}px,0) scale(${mk.sc})`})}}}}
 const q=sine(seg(P,138,176));
 const s2t=parseFloat((($("s2").style.transform||"").match(/translateY\(([-\d.]+)px/)||[0,0])[1])||0,s2y=o.mob?Math.max(0,s2t):0;/* phones: the orbit rides up with the title */
 /* No card over "Total balance" (team feedback doc, task 9, FB-018). The total sits under the logo, inside the orbit, and
    the cards that pass in front came down over it. Two things keep them off it:
    1. the front half of the orbit is as deep as it takes for a card to pass below the total with a gap (RyB); the back
       half stays under the title (RyT). On a tall screen neither changes anything;
    2. while the cards merge into the logo, the ones coming up from below fade out before they reach the total, so a
       card is never drawn on it (near: 1 in the clear, 0 at the box around the total). */
  const M=orbM(o),sF=o.mob?.82:1,gap=o.mob?12:18,tTop=o.oy+o.lg/2+18,zT=tTop-6,zB=tTop+M.tH+10,zy=(zT+zB)/2,zh=(zB-zT)/2,zw=M.tW/2+14,
   RyB=Math.max(o.Ry,zB-o.oy+M.ah*sF+gap),RyT=o.mob?o.Ry:Math.max(60,Math.min(o.Ry,o.oy-(o.ty+M.sH+12)-M.ah*.8));
 apps.forEach((d,i)=>{const a=ang+i*2*Math.PI/N,k=ks[i],rf=(1.9-.9*q)*(1-k),sn=Math.sin(a),x=cx+Math.cos(a)*o.Rx*rf,y=o.oy+s2y+sn*(sn>0?RyB:RyT)*(o.mob?Math.min(rf,1-k):rf),/* phones: chips fly in from the sides, never over the text */dep=(sn+1)/2;
  const s=sF*(.8+.2*dep)*(1-.65*k);/* phones: smaller chips so the orbit does not pile them up */let near=Math.min(1,Math.hypot(Math.max(0,Math.abs(x-cx)-(M.aw*s+zw)),Math.max(0,Math.abs(y-zy)-(M.ah*s+zh)))/(gap-2));/* the same for the title above: a card is not drawn over its text. On a low desktop screen the cards come in from further out than the room under the title */if(!o.mob)for(const b of M.sT)near=Math.min(near,Math.hypot(Math.max(0,Math.abs(x-cx)-(M.aw*s+b.w)),Math.max(0,Math.abs(y-(o.ty+s2t+b.t+b.h/2))-(M.ah*s+b.h/2)))/8);d.style.left="0px";d.style.top="0px";d.style.transform=`translate3d(${x}px,${y}px,0) scale(${s})`;d.style.opacity=q*(1-seg(k,.55,.95))*(.55+.45*dep)*near;d.style.filter=k>.02&&k<.98?`blur(${(Math.sin(Math.PI*k)*2.6).toFixed(2)}px)`:"";d.style.pointerEvents=d.style.opacity<.05?"none":"";d.style.zIndex=dep>.5?4:1});
 const lt=o.mob?0:shrink,fsB=o.mob?38:(w*.042),fs=o.mob?o.fs:o.fs+(fsB-o.fs)*lt,lh=fs*1.06,gut=Math.max(20,w*.0396);
 $("h1").style.fontSize=$("h2").style.fontSize=fs+"px";$("hp").style.textAlign=lt>.5?"left":"center";
 const n1=Math.max(1,Math.round($("h1").offsetHeight/fs)),n2=Math.max(1,Math.round($("h2").offsetHeight/fs)),hpH=$("hp").offsetHeight,blockH=o.mob?(n1+n2)*lh+16+hpH+18+51:n1*lh+$("h2").offsetHeight+__SPM()+hpH+__SPM()+51,fy=o.mob?H*.08:(H-blockH)/2,y=o.mob?o.h1:o.h1+(fy-o.h1)*lt,ex=seg(P,94,106);
 const px=el=>{const ew=el.offsetWidth;return((w-ew)/2+(gut-(w-ew)/2)*lt)+"px"};
 (o.mob?[["h1",y],["h2",y+n1*lh],["hp",y+(n1+n2)*lh+16],["cta",y+(n1+n2)*lh+16+hpH+18]]:[["h1",y],["h2",y+n1*lh],["hp",y+n1*lh+$("h2").offsetHeight+__SPM()],["cta",y+n1*lh+$("h2").offsetHeight+__SPM()+hpH+__SPM()]])/* desktop and tablet: title -> text = text -> button */.forEach(([id,top])=>{const e=$(id);e.style.left=px(e);e.style.top=top+"px";e.style.opacity=1;e.style.transform=`translateY(${-Math.max(0,P-94)*($("s1").offsetHeight-H-(window.__PREPX||0))/324}px)`});
 [["hp",o.mob?1:sine(seg(P,8,26))],["cta",o.mob?1:sine(seg(P,12,30))]].forEach(([id,r])=>{const e=$(id);if(id==="cta"){/* the button wipes in with a mask, not a clip: a clip also stops clicks on the hidden part, so the button could not be pressed until it was fully in (V1 fixes doc, N3) */const m=r>=1?"":`linear-gradient(to bottom,#000 ${(r*100).toFixed(2)}%,transparent ${(r*100).toFixed(2)}%)`;e.style.webkitMaskImage=m;e.style.maskImage=m;e.style.clipPath=""}else e.style.clipPath=r>=1?"none":r<=0?"inset(0 0 100% 0)":`inset(-20px -20px ${(1-r)*100}% -20px)`;e.style.visibility=r<=0?"hidden":"";e.style.transform+=` translateY(${(1-r)*28}px)`});
 if(o.mob)$("hp").style.opacity=1;/* phones: the line stays, it moves up with the title */if(o.mob){const up=ease(seg(P,3,30)),lift=(up*H*.95+preLift()).toFixed(1);["h1","h2","hp","cta"].forEach(id=>{$(id).style.transform+=` translateY(${-lift}px)`});$("cta").style.pointerEvents=up>.3?"none":""}if(o.mob){const cl=$("agent");if(cl){const ob=cl.offsetParent?cl.offsetParent.getBoundingClientRect():null,sb=parseFloat(cl.style.bottom),cb=(ob&&isFinite(sb))?ob.bottom-sb:cl.getBoundingClientRect().bottom;/* the target edge of the window (it eases into place) */const d=cb+24-$("hp").getBoundingClientRect().top;["hp","cta"].forEach(id=>{$(id).style.transform+=` translateY(${d}px)`})}}$("cta").style.pointerEvents=""/* phones: text and button under the UI animation */;{const k=$("clip");let s=0;if(o.mob)s=Math.max(0,Math.ceil($("cta").getBoundingClientRect().bottom+48-k.getBoundingClientRect().bottom));const v=s+"px";if(k.style.getPropertyValue("--skirt")!==v)k.style.setProperty("--skirt",v)}/* phones with a short screen (an iPhone with its browser bars showing): the text and button reach past the bottom of the dark panel, so the panel carries on under them, to 48px past the button as on a taller phone (home-overrides.css, 8) *//* phones: the headline moves up out of the way, no fade */
 const kk=o.mob?0:1-shrink;[["l1",10],["l2",22]].forEach(([id,d])=>$(id).style.transform=`translate(${-mx*d*kk}px,${-my*d*kk}px)`)}
const A=[{g:"◎",k:"USDC",pay:20000,d:2,rate:"1 USDC = €0.9214",fee:"€12.40"},{g:"Ξ",k:"ETH",pay:6.0742,d:4,rate:"1 ETH = €3,034.20",fee:"€14.80"},{g:"₿",k:"BTC",pay:0.30640,d:5,rate:"1 BTC = €60,150",fee:"€14.80"}];
let lastA=0;const fmt=(n,d)=>n.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
let aacQ=0;function scene2(Q){aacQ=Q;const l=ease(seg(Q,0,15));
 $("left").style.opacity=1;$("left").style.transform=`translateY(${(1-l)*24}px)`;$("panel").style.opacity=1;$("panel").style.transform="none";
 $("card").style.opacity=1;$("card").style.transform=""}
let aacT0=0,aacOn=false;
function aacTick(n){const c=$("card");if(!c)return;const r=c.getBoundingClientRect(),vis=r.bottom>0&&r.top<VH();if(!vis){aacOn=false;return}if(!aacOn){aacOn=true;aacT0=n}
 if(innerWidth<1101)aacQ=cl(0,100,(VH()*.85-r.top)/(VH()*.55)*100);/* phones: the section is not pinned, so the card follows its own way up the screen */
 const t=seg(aacQ,8,92)*5.2,out=0,r1=ease(seg(t,.5,.9))*(1-out),r2=ease(seg(t,3.2,3.6))*(1-out);
 [["aacR1",r1],["aacR2",r2]].forEach(([id,k])=>{const e=$(id);e.style.opacity=k;e.style.transform=`translateY(${((1-k)*10).toFixed(1)}px)`});
 const f1=ease(seg(t,1.1,2.1))*.62,f2=ease(seg(t,3.8,4.6)),f=(f1+(1-f1)*f2)*(1-out),fl=$("aacFill");fl.style.width=(f*100)+"%";
 const amber=t>=3.8&&t<7.2;fl.classList.toggle("ok",!amber&&t>=1.1);fl.classList.toggle("over",amber);fl.parentElement.classList.toggle("over",amber&&f2>.98);
 const s1=$("aacS1"),v1=t<1.6?"Requested":t<2.4?"Checked":"Done";if(s1.textContent!==v1){s1.textContent=v1;s1.classList.toggle("done",v1==="Done")}
 const s2=$("aacS2"),v2=t<4.6?"Requested":"Waiting for approval";if(s2.textContent!==v2){s2.textContent=v2;s2.classList.toggle("wait",v2!=="Requested")}}

const AIC=[{q:"What's my spend in the GBP account this month?",a:"£412 so far. Mostly travel, £180 of it.",s:1},
 {q:"Move 10% of my salary to USDC every month.",a:"Set. 10% to USDC every payday. Approve?",r:"Approved. The rule is live.",s:2},
 {q:"If my balance drops below €500, use the crypto wallet to top up my card.",a:"On it. I'll watch the balance and top up from the crypto wallet, within the limit.",r:"Done. Balance hit €470, so €150 moved from the crypto wallet to the card.",s:3}];
/* a live conversation: each step plays its own exchange. The user writes, Kailo types, Kailo answers; older messages move up */
const aiAv=document.querySelector("#aiWin .aihd .aiav").outerHTML.replace("aiav sm","aiav");
const aiItems=[];AIC.forEach((c,ci)=>{const add=(html,kind,step)=>{const d=document.createElement("div");d.innerHTML=html;const e=d.firstElementChild;e.classList.add("aimsg");$("aiFeed").appendChild(e);aiItems.push({e,kind,step,ci})};
 add(`<div class="aiub">${c.q}</div>`,"q",c.s);add(`<div class="aikr">${aiAv}<span class="aikb sm">${c.a}</span></div>`,"a",c.s);
 if(c.r){add(`<div class="aiact"><span class="aibtn">Approve</span></div>`,"b",ci===2?4:c.s);add(`<div class="aikr">${aiAv}<span class="aikb sm">${c.r}</span></div>`,"r",ci===2?5:c.s)}});
const aiTyp=document.createElement("div");aiTyp.className="aikr aimsg aityp";aiTyp.innerHTML=aiAv+`<span class="aikb sm"><i></i><i></i><i></i></span>`;$("aiFeed").appendChild(aiTyp);
let aiQ=0,aiStep=0,aiT=[];function scene3(Q){aiQ=Q;$("aiL").style.opacity=1;$("aiWin").style.opacity=1;$("aiWin").style.transform="none"}
function aiFit(){const pane=$("aiChat"),feed=$("aiFeed");let last=null;[...feed.children].forEach(e=>{if(e.classList.contains("in"))last=e});
 const pad=parseFloat(getComputedStyle(pane).paddingBottom)||0,y=last?pane.clientHeight-pad-(last.offsetTop+last.offsetHeight):0;feed.style.transform=`translate3d(0,${Math.min(0,y).toFixed(1)}px,0)`}
function aiShow(e,on,now){if(on===e.classList.contains("in"))return;if(now)e.classList.add("now");e.classList.toggle("in",on);if(now){void e.offsetWidth;e.classList.remove("now")}aiFit()}
function aiPlay(s){aiT.forEach(clearTimeout);aiT=[];$("aiChat").classList.add("now");
 aiShow(aiTyp,false,true);aiItems.forEach(it=>{aiShow(it.e,it.step<s,true);if(it.kind==="b")it.e.firstChild.classList.toggle("used",it.step<s)});
 void $("aiFeed").offsetWidth;$("aiChat").classList.remove("now");
 let t=250;const at=(ms,f)=>aiT.push(setTimeout(f,ms)),st=v=>$("aiSt").textContent=v;
 aiItems.filter(it=>it.step===s).forEach(it=>{
  if(it.kind==="q"){at(t,()=>{aiShow(it.e,true);st("listening")});t+=650}
  else if(it.kind==="b"){at(t,()=>{aiShow(it.e,true);st("waiting for you")});t+=900;at(t,()=>it.e.firstChild.classList.add("tap"));t+=220;at(t,()=>{it.e.firstChild.classList.remove("tap");it.e.firstChild.classList.add("used");if(aiItems.filter(x=>x.step===s).pop()===it)st("approved")});t+=350}
  else{at(t,()=>{aiShow(aiTyp,true);st("thinking")});t+=1100;at(t,()=>{aiShow(aiTyp,false,true);aiShow(it.e,true);st(it.kind==="r"?"done":"answered")});t+=700}});
 if(!aiItems.some(it=>it.step===s))st("answered")}
function aiTick(){const r=$("s4").getBoundingClientRect();if(r.top>VH()*.6||r.bottom<VH()*.4)return;
 const s=Math.min(5,1+Math.floor(seg(aiQ,4,96)*5));if(s===aiStep)return;aiStep=s;/* five steps: Asks, Tasks, Set limits, Approve (chat 3 waits for the tap), Execute (its result) (V1 fixes doc, 5.2) */
 for(let j=1;j<=5;j++)$("ai"+j).classList.toggle("on",j===s);aiPlay(s)}
addEventListener("resize",aiFit);
const GC=[{lon:103.8,lat:1.35},{lon:13.4,lat:52.5},{lon:-74,lat:40.7}],GD=Math.PI/180,gcv=$("gcv"),gx=gcv.getContext("2d");let gW=0,gH=0,gv={lon:0,lat:0,cx:0,cy:0,R:0};
const gsm=t=>t*t*(3-2*t),glerp=(a,b,t)=>a+(b-a)*t;
let gOFF=0;function gsize(){const d=Math.min(1.5,devicePixelRatio||1);gW=gcv.clientWidth;gH=$("st5").clientHeight;gcv.width=gW*d;gcv.height=gcv.clientHeight*d;gx.setTransform(d,0,0,d,0,0);gOFF=VH()*.6;gx.translate(0,gOFF)}
const gcss=n=>getComputedStyle(document.body).getPropertyValue(n).trim()||"#888";
const gvec=(lon,lat)=>[Math.cos(lat*GD)*Math.cos(lon*GD),Math.cos(lat*GD)*Math.sin(lon*GD),Math.sin(lat*GD)];
function gslerp(a,b,t){const d=Math.acos(cl(-1,1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),s=Math.sin(d);return[0,1,2].map(i=>a[i]*Math.sin((1-t)*d)/s+b[i]*Math.sin(t*d)/s)}
const gLL=v=>[Math.atan2(v[1],v[0])/GD,Math.asin(cl(-1,1,v[2]))/GD];
function gp(lon,lat){const l=(lon-gv.lon)*GD,p=lat*GD,p0=gv.lat*GD;return{x:gv.cx+gv.R*Math.cos(p)*Math.sin(l),y:gv.cy-gv.R*(Math.cos(p0)*Math.sin(p)-Math.sin(p0)*Math.cos(p)*Math.cos(l)),v:Math.sin(p0)*Math.sin(p)+Math.cos(p0)*Math.cos(p)*Math.cos(l)>0}}
function gpath(k,u){const n=k.length-1,f=Math.min(n-1e-9,u*n),i=Math.floor(f);return glerp(k[i],k[i+1],gsm(f-i))}
function gline(pts,col,w){gx.strokeStyle=col;gx.lineWidth=w;gx.beginPath();let on=false;for(const q of pts){const s=gp(q[0],q[1]);if(s.v){on?gx.lineTo(s.x,s.y):gx.moveTo(s.x,s.y);on=true}else on=false}gx.stroke()}
function groute(a,b,t){const A=gvec(a.lon,a.lat),B=gvec(b.lon,b.lat),pts=[];for(let i=0;i<=60*t;i++)pts.push(gLL(gslerp(A,B,i/60)));return pts}
function scene4(Q){if(!gW)gsize();const r=gcv.getBoundingClientRect();if(r.bottom<0||r.top>VH())return;
 const ink="#173e42",mute="rgba(23,62,66,.45)",faint="rgba(23,62,66,.13)",mob=gW<760,u=seg(Q,6,80),o=ease(seg(Q,82,99));
 {const sr=$("s5").getBoundingClientRect(),ent=cl(0,1,(VH()-sr.top)/VH());gv.lon=gpath([103.8,13.4,-74],u)+(1-sine(ent))*55}gv.lat=gpath([8,38,30],u);{const gd=window.__gDrag;if(gd){gv.lon+=gd.lon;gv.lat=Math.max(-70,Math.min(70,gv.lat+gd.lat))}}
 const gTxt=mob?$("gL").getBoundingClientRect().bottom-$("st5").getBoundingClientRect().top:$("gL").getBoundingClientRect().top-$("st5").getBoundingClientRect().top-30,gCL=mob?Math.max(20,gW*.0396):GR(gW).x(6),gCR=mob?GR(gW).x(6)-GR(gW).gp:gW-Math.max(20,gW*.0396),gAv=gH-gTxt-30;
 gv.cx=mob?gW*.5:(gCL+gCR)/2+gpath([-.03,.03,0],u)*gW;gv.cy=(mob?gpath([.66,.72,.78],u)*gH:gTxt+30+gAv*.5)+gsm(u)*gH*(mob?.08:.24);
 gv.R=mob?Math.min(gW,gH)*.34*(.9+.45*u):Math.min((gCR-gCL)/2,gAv*.62)*(1-.38*gsm(u));if(mob){const s5t=$("st5").getBoundingClientRect().top,gpt=$("gP").getBoundingClientRect().top-s5t,av=Math.max(160,gpt-gTxt);gv.R=Math.min(gv.R,av*.44);gv.cy=gTxt+av/2}/* phones: the globe sits centred in the space between the text and the cards, no gap above it */gv.R*=(1-.72*o);if(!mob){const H=VH(),s5r=$("s5").getBoundingClientRect(),d=-(s5r.top+scrollY-sys),pin=$("s5").offsetHeight-H,G=GR(gW),x0=gW/2,R0=Math.min((gCR-gCL)/2,gAv*.62),Y0=H*.5,cS=R0+H*.05,dd=Math.max(0,d);gv.cx=x0;gv.R=R0*(1-.38*cl(0,1,dd/(pin+H*.6)));gv.cy=d<0?cS+(Y0-cS)*sine(seg(d,-H,0)):Y0+dd*.05}
 gx.clearRect(0,-gOFF,gW,gcv.clientHeight);gx.globalAlpha=1;window.__gv=gv;window.__gOFF=gOFF;window.__gQ=Q;
 if(!window.__pglobe){const R=gv.R,cx=gv.cx,cy=gv.cy;if(!isFinite(R)||!isFinite(cx)||!isFinite(cy)||R<=0)return;const body=gx.createRadialGradient(cx-R*.38,cy-R*.42,R*.05,cx,cy,R*1.05);body.addColorStop(0,"#e4fdff");body.addColorStop(.3,"#bdeef4");body.addColorStop(.62,"#8fc0c7");body.addColorStop(1,"#587a80");gx.fillStyle=body;gx.beginPath();gx.arc(cx,cy,R,0,7);gx.fill();const sheen=gx.createRadialGradient(cx-R*.45,cy-R*.55,0,cx-R*.45,cy-R*.55,R*.75);sheen.addColorStop(0,"rgba(255,255,255,.55)");sheen.addColorStop(1,"rgba(255,255,255,0)");gx.fillStyle=sheen;gx.beginPath();gx.arc(cx,cy,R,0,7);gx.fill();const rim=gx.createLinearGradient(cx-R,cy-R,cx+R,cy+R);rim.addColorStop(0,"rgba(255,255,255,.95)");rim.addColorStop(.45,"rgba(255,255,255,.35)");rim.addColorStop(1,"rgba(255,255,255,.7)");gx.strokeStyle=rim;gx.lineWidth=1.4;gx.stroke()}
 if(!window.__pglobe){for(let lo=-180;lo<180;lo+=15){const pts=[];for(let la=-90;la<=90;la+=2)pts.push([lo,la]);gline(pts,faint,1)}
 for(let la=-75;la<=75;la+=15){const pts=[];for(let lo=-180;lo<=180;lo+=2)pts.push([lo,la]);gline(pts,faint,1)}}
 const r1=seg(u,.06,.5),r2=seg(u,.52,.96);{if(r1>0)gline(groute(GC[0],GC[1],r1),ink,2);if(r2>0)gline(groute(GC[1],GC[2],r2),ink,2)}/* trajectory between the points, also over the particle globe */
 const vis=[seg(Q,4,10),seg(u,.45,.5),seg(u,.92,.96)],tags=[seg(Q,8,14)*(1-seg(u,.18,.26)),seg(u,.46,.52)*(1-seg(u,.66,.72)),seg(u,.92,.97)];
 GC.forEach((c,i)=>{const s=gp(c.lon,c.lat);
  if(s.v&&vis[i]>0){const cd=ink;gx.fillStyle=cd;gx.beginPath();gx.arc(s.x,s.y,6,0,7);gx.fill();gx.globalAlpha=vis[i]*.3;gx.strokeStyle=cd;gx.beginPath();gx.arc(s.x,s.y,15,0,7);gx.stroke();gx.globalAlpha=1}
  const tg=$("gt"+i),show=tags[i]*(s.v?1:0)*(1-o);tg.style.left=s.x+"px";tg.style.top=s.y+"px";tg.style.opacity=show;tg.style.transform=`translate(-50%,${-115-(1-show)*10}%)`});
 gx.globalAlpha=1;
 const up=mob?gsm(seg(u,.3,.75)):0,L=$("gL");L.style.top=(mob?glerp(gH*.1,gH*.08,up):gH*.14)+"px";L.style.transform=mob?`translateY(${(-seg(u,.3,.6)*(L.offsetHeight+gH*.12)).toFixed(1)}px)`:`scale(${1-up*.2})`;L.style.opacity=1;
 $("gLead").style.opacity=$("gBtn").style.opacity=1;/* phones: the text moves up, it does not fade */$("gP").style.opacity=1;$("gBal").style.display="none"}
const TL={glass:[192,212,215,.45],teal:[83,129,136,1],bg:[244,242,240,1],s1:[232,231,227,1],s2:[255,255,255,1],ink:[0,0,0,1],mute:[0,0,0,1],faint:[0,0,0,1],line:[0,0,0,.12],line2:[0,0,0,.24]},
TD={glass:[244,242,240,.25],teal:[156,190,195,1],bg:[14,17,18,1],s1:[23,27,28,1],s2:[31,36,37,1],ink:[241,241,238,1],mute:[161,165,164,1],faint:[109,114,113,1],line:[255,255,255,.1],line2:[255,255,255,.22]},TB=[233,232,227,1],
TM={glass:[244,242,240,.25],teal:[176,206,210,1],bg:[74,80,82,1],s1:[84,90,92,1],s2:[96,103,105,1],ink:[244,244,242,1],mute:[208,211,210,1],faint:[167,172,171,1],line:[255,255,255,.14],line2:[255,255,255,.28]};
const toneEls=[...document.querySelectorAll("[data-tone]")],rootS=document.documentElement.style;
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rgba=c=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${c[3].toFixed(3)})`;
function toneAt(y){for(const el of toneEls){const r=el.getBoundingClientRect();if(r.top<=y&&r.bottom>y){const t=el.dataset.tone;return t==="dark"?[1,0,0]:t==="band"?[0,1,0]:t==="mid"?[0,0,1]:t==="hero"?[1-seg(P,116,119),0,0]:[0,0,0]}}return[0,0,0]}
function tone(){const H=VH();let d=0,b=0,m=0,n=0;for(let k=-1;k<=1.001;k+=.2){const[x,y,z]=toneAt(H*.5+k*H*.45);d+=x;b+=y;m+=z;n++}d/=n;b/=n;m/=n;
 const sm3=t=>t*t*(3-2*t),tot=sm3(Math.min(1,d+m)),wd=d+m?tot*d/(d+m):0,wm=d+m?tot*m/(d+m):0;
 for(const k in TL){let c=TL[k];if(k==="bg")c=mixc(c,TB,b);const out=c.map((v,i)=>v*(1-wd-wm)+TD[k][i]*wd+TM[k][i]*wm);rootS.setProperty("--"+k,rgba(out))}
 rootS.setProperty("--band","transparent")}
function secReveal(){const g=$("sg");if(!g)return;const r=g.getBoundingClientRect(),v=seg(VH()-r.top,0,r.height*.9);document.querySelectorAll(".su").forEach((e,i)=>e.classList.toggle("in",v>.12+i*.11));
 const pt=$("ptt"),pv=pt.parentElement.getBoundingClientRect(),pp=seg(VH()-pv.top,0,VH()+pv.height),vw=pv.width;pt.style.transform=`translateX(${vw*.35-(pt.scrollWidth*.5+vw*.2)*pp}px)`}
const WM={mTop:[[0,0,1,.07],[0,0,1,.06]],mSide:[[0,.07,.17,.93],[0,.9,1,.1]],
mHd:[[.19,.09,.79,.08],[.06,.075,.88,.05]],mPills:[[.19,.19,.79,.07],[.06,.135,.88,.05]],mBal:[[.19,.28,.79,.2],[.06,.195,.88,.16]],
mAct:[[.19,.51,.385,.46],[.06,.645,.88,.235]],mAccH:[[.595,.51,.385,.1],[.06,.375,.88,.04]],
mW0:[[.595,.62,.385,.1],[.06,.425,.88,.06]],mW1:[[.595,.73,.385,.1],[.06,.495,.88,.06]],mW2:[[.595,.84,.385,.1],[.06,.565,.88,.06]]};
for(let i=0;i<5;i++)WM["mN"+i]=[[.012,.2+i*.085,.146,.065],[.07+i*.18,.915,.13,.065]];
function scene8(Q){const r=$("s8").getBoundingClientRect();if(r.bottom<0||r.top>VH())return;
 const W=innerWidth,H=VH(),m=ease(seg(Q,25,75)),mob=W<1101;
 const dw=mob?W*.92:GR(document.documentElement.clientWidth).sp(4),dh=Math.min(dw*.64,H*.5),pw=Math.min(290*DU(),W*.72,H*.55/2),ph=pw*2;/* phone keeps one iPhone shape (1:2) at every screen size */
 const w=dw+(pw-dw)*m,h=dh+(ph-dh)*m,top=(NAVH()+H-h)/2;
 Object.assign($("dev").style,{width:w+"px",height:h+"px",marginLeft:(-w/2)+"px",top:top+"px",borderRadius:(Math.max(8,dw*.022)+(pw*.15-Math.max(8,dw*.022))*seg(m,.4,1))+"px",opacity:1});
 const pA=ease(seg(m,0,.5)),pB=ease(seg(m,.5,1)),L=(x,y,t)=>x.map((v,i)=>v+(y[i]-v)*t);
 for(const k in WM){const[a,b]=WM[k],e=$(k);let r;
  if(k==="mTop")r=L(a,b,m);
  else if(k==="mSide")r=m<.5?L(a,[-a[2],a[1],a[2],a[3]],pA):L([b[0],1,b[2],b[3]],b,pB);
  else if(k[1]==="N")r=m<.5?L(a,[a[0]-.22,a[1],a[2],a[3]],pA):L([b[0],1.02,b[2],b[3]],b,pB);
  else{const mid=[a[0],b[1],a[2],b[3]];r=m<.5?L(a,mid,pA):L(mid,b,pB)}
  e.style.left=r[0]*w+"px";e.style.top=r[1]*h+"px";e.style.width=r[2]*w+"px";e.style.height=r[3]*h+"px"}
 $("dev").style.fontSize=((1-m)*(w/640)+m*(w/300))*10+"px";$("dev").classList.toggle("mob",m>.5);{const dR=Math.max(8,dw*.022)+(pw*.15-Math.max(8,dw*.022))*seg(m,.4,1),bi=$("mBal").offsetLeft;$("dev").style.setProperty("--dr",dR+"px");$("dev").style.setProperty("--di",Math.max(6,dR-bi)+"px")}
 $("mDots").style.opacity=$("mUrl").style.opacity=1-seg(m,.2,.5);$("mNotch").style.opacity=seg(m,.5,.8);{const nw=w*.29,nh=w*.076;Object.assign($("mNotch").style,{width:nw+"px",height:nh+"px",margin:(-nh/2)+"px 0 0 "+(-nw/2)+"px",borderRadius:(nh/2)+"px"})}/* notch scales with the phone */
 $("mSide").classList.toggle("bar",m>.5);
 $("wmL").textContent=m<.5?"Web":"iOS and Android";$("wmT").style.opacity=1}
function navTone(){const n=document.querySelector(".knav");if(!n)return;const y=n.offsetHeight/2,W=innerWidth;let dark=false;
 for(const e of document.querySelectorAll(innerWidth<1101?"#clip,#oaBan,.bizframe,.o12-clip":"#oaBan,.bizframe,.o12-clip")){const r=e.getBoundingClientRect();if(r.height>0&&r.top<=y&&r.bottom>=y&&Math.min(r.right,W)-Math.max(r.left,0)>W*.5){dark=true;break}}
 n.classList.toggle("is-dark",dark)}
let sys=scrollY;function prog(el){const r=el.getBoundingClientRect();if(innerWidth<1101&&el.id==="s8"){const eh=el.firstElementChild.offsetHeight,H=VH(),v=parseFloat(getComputedStyle(el).getPropertyValue("--pinel"))||eh,T=Math.min(0,H-v);return cl(0,1,(T-r.top)/Math.max(1,r.height-eh))}if(innerWidth<1101&&/^s[38]$/.test(el.id)){return cl(0,1,(VH()*.85-r.top)/Math.max(1,r.height*.8))}if(innerWidth<1101&&el.id==="s4"&&$("aiPin")){const q=$("aiPin").getBoundingClientRect(),sh=$("aiPin").firstElementChild.offsetHeight,v=parseFloat(getComputedStyle(el).getPropertyValue("--pinel"))||sh,T=Math.min(0,VH()-v);return cl(0,1,(T-q.top)/Math.max(1,q.height-sh))}/* phones: these sections scroll normally */return cl(0,1,-(r.top+scrollY-sys)/(el.offsetHeight-VH()))}
const secs=[...document.querySelectorAll("[data-name]")];
/* phones: the header is transparent over the hero, so whatever scrolls up under it would show through the logo and the menu button. Each part of the hero that moves up is faded out along the header's bottom edge. Written only when the value changes. */function navMask(){const on=document.documentElement.clientWidth<1101,nv=on&&document.querySelector(".knav"),nb=nv?nv.getBoundingClientRect().bottom:0;["agent","bub","hp","cta"].forEach(id=>{const e=$(id);if(!e)return;let v="";if(nb>0&&e.offsetHeight){const r=e.getBoundingClientRect(),c=nb-r.top;if(c>0&&r.bottom>0){const k=(r.height/e.offsetHeight)||1,a=Math.round(c/k);v=`linear-gradient(to bottom,transparent ${a}px,#000 ${a+Math.round(14/k)}px)`}}if(e._nm!==v){e._nm=v;e.style.webkitMaskImage=v;e.style.maskImage=v}})}function frame(){pinHero();{const s1=$("s1"),H=VH(),pre=window.__PREPX=H*3,y=-(s1.getBoundingClientRect().top+scrollY-sys),len=Math.max(1,s1.offsetHeight-H-pre);window.__PRE=cl(0,1,y/pre);P=cl(0,324,(y-pre)/len*324)}if(heroSteady())cardStep();else{scene1();heroSteady.k=heroSteady.set||"";heroSteady.set=""}window.__preHook&&window.__preHook();navMask();if(innerWidth<1101){const a=$("agent");if(a&&+a.style.opacity>0&&Math.abs(a.offsetHeight-Math.min(VH()-150,Math.max(240,agentH())))>2)scene1()}/* phones: re-fit the agent window in the same frame a step appears */scene2(prog($("s3"))*100);scene3(prog($("s4"))*100);scene4((()=>{const r=$("s5").getBoundingClientRect();return cl(0,100,-(r.top+scrollY-sys)/(VH()*3)*100)})());scene8(prog($("s8"))*100);navTone();
 const sy=scrollY,max=document.documentElement.scrollHeight-VH();$("prog").style.height=(sy/max*100)+"vh";

 tone();secReveal();{const w=$("ofWord"),r=w.getBoundingClientRect();if(r.top<VH()*.95)w.classList.add("in")}
 let name="";const r1=$("s1").getBoundingClientRect();if(r1.bottom>VH()*.5){name=P>242?"/ 02 · one account":P>124?"/ 01 · the problem":""}
 else if($("s4").getBoundingClientRect().bottom>VH()*.5){name="/ 03 · kailo"}
 else if($("s3").getBoundingClientRect().top<VH()*.5&&$("s3").getBoundingClientRect().bottom>VH()*.5){name="/ 04 · agents"}
 else if($("s5").getBoundingClientRect().top<VH()*.5&&$("s5").getBoundingClientRect().bottom>VH()*.5){name="/ 05 · kai personal"}
 else{for(const s of secs){const r=s.getBoundingClientRect();if(r.top<VH()*.5&&r.bottom>VH()*.5){name=s.dataset.name==="footer"?"":s.dataset.name}}}
 if(innerWidth<760)name="";if($("navs"))$("navs")&&($("navs").textContent=name)}
addEventListener("scroll",()=>{if(!window.__len){sys=scrollY;try{frame()}catch(e){}}},{passive:true});addEventListener("resize",()=>{gsize();frame()});
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/VH()-.5;if(P<40){scene1();window.__preHook&&window.__preHook()}});
function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000);last=n;try{if(window.__len){__len.raf(n);if(sys!==scrollY){sys=scrollY;frame()}}else{const d=scrollY-sys;if(Math.abs(d)>.4){sys+=d*Math.min(1,dt*7);frame()}else if(sys!==scrollY){sys=scrollY;frame()}}}catch(e){console.warn(e)}try{/* no hero layout on every frame here any more: the Kailo card follows the scroll, not a clock (client, 3 Dec 2026), and frame() lays the hero out when the scroll moves */o9tick(dt);aiTick(n);aacTick(n);if(P>144&&P<239){ang+=dt*.3*(1-seg(P,160,205)*.6);scene1()}}catch(e){console.warn(e)}}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{threshold:.2});document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
let i=0;const txt="Kailo, check that my balance covers next month's rent.";const ty=()=>{$("bt").textContent=txt.slice(0,++i);frame();if(i<txt.length)setTimeout(ty,48);else setTimeout(()=>{$("car").style.display="none";$("bub").classList.remove("glow");frame()},700)};
document.querySelectorAll(".pt[data-link]").forEach(t=>{const k=t.dataset.link;t.addEventListener("pointerenter",()=>document.querySelector("."+k)?.classList.add("hl"));t.addEventListener("pointerleave",()=>document.querySelector("."+k)?.classList.remove("hl"))});
const ARR='<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M9.93 7.45V3.97C9.93 3.15 9.26 2.48 8.44 2.48H4.97" stroke="currentColor" stroke-width=".99"/><path d="M9.44 2.98L2.48 9.93" stroke="currentColor" stroke-width=".99"/></svg>',ARR2='<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M7.96 9.72L10.42 7.26C11 6.68 11 5.74 10.42 5.15L7.96 2.7" stroke="currentColor" stroke-width=".99"/><path d="M10.77 6.21H.94" stroke="currentColor" stroke-width=".99"/></svg>';
document.querySelectorAll(".btn1,.btn2,.btn3").forEach(b=>{/* a button that already has its label and arrow (the mobile menu button) is not wrapped again, or it shows two arrows */if(b.querySelector(":scope>.bl")){const i=b.querySelector(":scope>.bi");if(i)i.innerHTML=b.classList.contains("btn2")?ARR2:ARR}else b.innerHTML=`<span class="bl">${b.innerHTML}</span><span class="bi" aria-hidden="true">${b.classList.contains("btn2")?ARR2:ARR}</span>`;
 const set=e=>{const r=b.getBoundingClientRect();b.style.setProperty("--x",(e.clientX-r.left)+"px");b.style.setProperty("--y",(e.clientY-r.top)+"px")};b.addEventListener("pointerenter",set);b.addEventListener("pointerleave",set)});
/* the design-grid overlay and its "Show grid" button were a design-review tool; they are no longer in the page (SEO & GEO doc, task 9) */
{const setCW=()=>document.documentElement.style.setProperty("--cw",document.documentElement.clientWidth+"px");setCW();addEventListener("resize",setCW)}
function o9tick(){}

try{if(window.Lenis&&!matchMedia("(prefers-reduced-motion: reduce)").matches){window.__len=new Lenis({lerp:.1,wheelMultiplier:1,smoothWheel:true,syncTouch:false});/* the page follows the wheel more closely (team feedback doc, task 8, FB-016: "it takes time until things move"). It was .075 and .9: each turn of the wheel moved the page less and took about a third longer to arrive. These are the library's own defaults. */sys=scrollY}}catch(e){}
/* fail-safe: if smooth scroll can't move the page (e.g. inside a viewer frame), fall back to native scrolling.
   It judges only a turn of the wheel that had room to move the page, and only once the page has had frames in which to move (team feedback doc, task 8, FB-016). Before, it asked one thing: has the page moved 450 ms after a turn of the wheel? A turn upwards at the very top of the page, or downwards at the very bottom, cannot move it, so that was read as "cannot scroll" and the smooth scroll was switched off for the rest of the visit: from then on the scenes trailed behind the wheel. The same happened to a turn of the wheel made just before the page was busy for half a second. */
(function(){let pending=0,y0=0,dir=0,fr=0;const tick=()=>{if(pending){fr++;requestAnimationFrame(tick)}};
 const check=()=>{if(document.hidden){pending=0;return}if(fr<12){setTimeout(check,200);return}pending=0;const L=window.__len,max=document.documentElement.scrollHeight-VH(),room=dir>0?y0<max-2:y0>2;if(L&&max>50&&room&&!L.isStopped&&!L.isLocked&&Math.abs(scrollY-y0)<1){try{L.destroy()}catch(_){}window.__len=null;document.documentElement.classList.remove("lenis","lenis-smooth");sys=scrollY}};
 addEventListener("wheel",e=>{if(!window.__len||Math.abs(e.deltaY)<2||e.ctrlKey)return;if(!pending){pending=1;y0=scrollY;dir=Math.sign(e.deltaY);fr=0;requestAnimationFrame(tick);setTimeout(check,450)}},{passive:true})})();
frame();requestAnimationFrame(loop);
/* Hero intro: headline words rise in, then a glowing orb appears where the bubble sits, opens into the bubble and types */
(function(){const red=matchMedia("(prefers-reduced-motion: reduce)").matches,bub=$("bub");
 const split=el=>{if(!el||el.dataset.split)return;el.dataset.split=1;const nodes=[...el.childNodes];el.textContent="";const words=[];
  nodes.forEach(n=>{if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){el.appendChild(document.createTextNode(" "));return}
    const w=document.createElement("span");w.className="hw";const inner=document.createElement("span");inner.className="hwi";inner.textContent=t;w.appendChild(inner);el.appendChild(w);words.push(inner)})}
   else{const last=words[words.length-1];if(last)last.appendChild(n);else el.appendChild(n)}});return words};
 if(red){setTimeout(ty,300);return}
 const words=[...(split($("h1"))||[]),...(split($("h2"))||[])];[["h1",0],["h2",1]].forEach(([id,k])=>{const hw=$(id).querySelectorAll(":scope>.hw");if(hw[k]){const br=document.createElement("br");br.className="mbr";hw[k].after(br)}});
 words.forEach((w,k)=>{w.style.animationDelay=(.15+k*.08)+"s";w.classList.add("rise")});
 setTimeout(()=>words.forEach(w=>{w.classList.remove("rise");w.style.transform="none"}),3200);
 $("car").style.display="none";$("bt").textContent="";frame();   /* particle direction: the bubble appears and types on scroll */
})();


/* Unified section spacing: every gap between one section's last content and the next section's first content = G */
(function(){
 const secs=()=>[...document.querySelectorAll("section,footer.of")].filter(s=>!s.parentElement.closest("section")&&getComputedStyle(s).display!=="none");/* phones: original list, unchanged */
 const vis=e=>{for(let x=e;x&&x!==document.body;x=x.parentElement){const cs=getComputedStyle(x);if(+cs.opacity<.05||cs.visibility==="hidden"||cs.display==="none")return false}return true};
 function box(s){const W=innerWidth,H=VH();let t=1e9,b=-1e9;for(const e of s.querySelectorAll("*")){if(e.closest(".fanbg,.hero__card")&&!e.classList.contains("fanbg"))continue;if(!e.classList.contains("fanbg")&&e.children.length&&![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&!/^(CANVAS|IMG|SVG|svg)$/.test(e.tagName))continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2||(r.width>W*.95&&r.height>H*.85&&!e.classList.contains("fanbg"))||r.bottom<0||r.top>H||!vis(e))continue;t=Math.min(t,r.top);b=Math.max(b,r.bottom)}return[t+scrollY,b+scrollY]}
 function unify(){
  const list=secs(),y=scrollY,H=VH(),G=innerWidth<760?96/* phones: half the old 200px */:2*Math.round(Math.max(120,innerWidth*.125)/2)/* section gap: 12.5% of the width, even px (phones unchanged) */;
  list.forEach(s=>s.style.marginTop="");
  const CARD=".bizframe,.o12-clip",TOPS="h1,h2,.h2,.tblock,.lbl,p,li,.faq__item,video,img,.fanbg",ENDS="h2,.h2,h3,p,li,.btn1,.btn2,.btn3,#aiWin,#card,#dev,.bc,.sbadge,.faq__item,img,video,.fanbg";
  const shown=(e,op)=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;for(let x=e;x&&x!==document.body;x=x.parentElement){const cs=getComputedStyle(x);if(cs.display==="none"||cs.visibility==="hidden"||(op&&+cs.opacity<.05))return false}return true};
  const tick=()=>{sys=scrollY;dispatchEvent(new Event("scroll"));frame(performance.now());try{aiTick()}catch(e){}try{aacTick()}catch(e){}};
  const ext=(s,sel,op,top)=>{let v=top?1e9:-1e9;for(const e of s.querySelectorAll(sel)){if((e.closest(".fanbg,.hero__card,#bgfx")&&!e.classList.contains("fanbg"))||!shown(e,op))continue;let r=e.getBoundingClientRect(),t0=r.top,b0=r.bottom;for(let x=e.parentElement;x&&x!==s.parentElement;x=x.parentElement){if(getComputedStyle(x).overflow!=="visible"){const q=x.getBoundingClientRect();t0=Math.max(t0,q.top);b0=Math.min(b0,q.bottom)}}if(b0-t0<2||b0<-2||t0>VH()+2)continue;v=top?Math.min(v,t0):Math.max(v,b0)}return v+scrollY};/* media counts by the frame it is clipped to */
  /* a dark card counts by its edge; other sections by their first heading and last visible content */
  const mob=innerWidth<1101&&window.__ovBox;if(mob){if(!document.getElementById("measst")){const z=document.createElement("style");z.id="measst";z.textContent=".kmeasure *{transition:none!important}";document.head.appendChild(z)}document.documentElement.classList.add("kmeasure")}/* phones: measure settled positions, not mid-animation */
  const m=mob?list.map(s=>{let t=1e9,b=-1e9;for(let f=-1;f<=0.41;f+=.1){scrollTo(0,Math.max(0,s.offsetTop+H*f));tick();const a=__ovBox(s);if(a)t=Math.min(t,a.top+scrollY)}for(let f=-1;f<=0.41;f+=.1){scrollTo(0,Math.max(0,s.offsetTop+s.offsetHeight+H*f));tick();const a=__ovBox(s);if(a)b=Math.max(b,a.bottom+scrollY)}if(/^s[38]$/.test(s.id))b=Math.max(b,s.offsetTop+s.offsetHeight);/* their UI window ends at the section bottom */if(s.id==="s4"){const af=document.getElementById("aiAfter"),pin=document.getElementById("aiPin");if(af&&getComputedStyle(af).display!=="none"){const r=af.getBoundingClientRect();b=r.bottom+scrollY-(parseFloat(getComputedStyle(af).paddingBottom)||0)}else if(pin){const pb=pin.getBoundingClientRect().bottom+scrollY;scrollTo(0,Math.max(0,pb-VH()*.5));tick();const tl=document.getElementById("aiL"),aw=document.getElementById("aiWin");b=tl.getBoundingClientRect().bottom+(innerWidth>=760?40:72)+aw.offsetHeight*(parseFloat(aw.style.scale)||1)+scrollY}}/* the window sits 72px under the text, at full size *//* kailo ends with its note and button */return[t<1e9?t:NaN,b>-1e9?b:NaN]/* phones: the outermost edges across the stretch where sections meet */}):list.map(s=>{const c=s.matches("#business,.o12")&&s.querySelector(CARD);if(c){const r=c.getBoundingClientRect();return[r.top+scrollY,r.bottom+scrollY]}
   const st=[...s.querySelectorAll("*")].find(e=>getComputedStyle(e).position==="sticky");
   scrollTo(0,Math.max(0,s.offsetTop-H*.3));tick();let t=s.id==="s1"?0:ext(s,TOPS,false,true);if(s.matches("footer.of")){const ft=s.querySelector(".of-top");if(ft)t=ft.getBoundingClientRect().top+scrollY}/* footer: its top row is the edge */if(s.id==="s5"&&innerWidth<760)t-=VH()*.06;/* the globe dust rises a little above its heading */
   scrollTo(0,st?s.offsetTop+s.offsetHeight-H:Math.max(0,s.offsetTop+s.offsetHeight-H*.7));tick();let b=ext(s,ENDS,s.id==="s1",false);if(s.id==="s5"&&innerWidth<760&&window.__gv&&__gv.R>0){const c=document.getElementById("gcv").getBoundingClientRect(),gb=c.top+(window.__gOFF||0)+__gv.cy+__gv.R*.95;if(gb>0&&gb<VH()*1.2)b=Math.max(b,gb+scrollY)}/* the globe itself can be the lowest thing in its section */if(s.id==="s1"){const fb=document.getElementById("oaBan");if(fb){const r=fb.getBoundingClientRect();if(r.height>2)b=Math.max(b,r.bottom+scrollY)}}/* the dark frame is the visible bottom edge of the cards scene */if(s.matches(".security")){const si=s.querySelector(".p7-stage__inner");if(si){const r=si.getBoundingClientRect();if(r.height>2)b=r.bottom+scrollY}}/* security: its stage is the visible edge (the logo video has empty space around the logo) */if(s.id==="s5"&&innerWidth>=760){const gp=document.getElementById("gP");if(gp){const r=gp.getBoundingClientRect();if(r.height>2)b=r.bottom+scrollY}}/* personal: the balance cards are the bottom edge */if(s.id==="s4"&&innerWidth>=760){const rs=["aiPanel","aiL"].map(i=>document.getElementById(i)).filter(Boolean).map(e=>e.getBoundingClientRect()).filter(r=>r.height>2);if(rs.length)b=Math.max(...rs.map(r=>r.bottom))+scrollY}/* kailo: photo and text column are the bottom edge */
   if(innerWidth<760&&/^s[348]$/.test(s.id))b=s.offsetTop+s.offsetHeight-16;return[t,b]});
  for(let i=1;i<list.length;i++){const gap=m[i][0]-m[i-1][1];if(isFinite(gap)&&Math.abs(gap)<H*4)list[i].style.marginTop=(G-gap)+"px"}/* skip sections not yet faded in (nothing measurable) instead of pulling them up */   if(false){const g5=document.getElementById("s5");if(g5)g5.style.marginTop=(parseFloat(g5.style.marginTop||0)-H*.165)+"px"}/* phones: original *//* the globe draws low in its frame: tighten the gap above it */
  document.documentElement.classList.remove("kmeasure");scrollTo(0,y);sys=y;if(window.__len){__len.resize();__len.scrollTo(y,{immediate:true})}frame();
 }
 /* The pass moves the page about to take its measurements and then puts it back where it was, and that ends a scroll that is under way. It runs several times in the first seconds (after the fonts, and 1.2, 3 and 6 seconds in), just when a visitor starts to scroll: the page then stopped short, part of the scroll swallowed (team feedback doc, task 8, FB-016: "sometimes gets stuck"). It now waits until the page has been still for a moment; the rules for when it runs are the same. The pass also takes about a tenth of a second, during which nothing else can move, so it lets a moving mouse come to rest first as well (for 3 seconds at most). */
 let tm,moved=0,ptr=0,since=0,want=0,wt=0;["wheel","scroll","touchmove"].forEach(ev=>addEventListener(ev,()=>{moved=performance.now()},{passive:true}));addEventListener("pointermove",()=>{ptr=performance.now()},{passive:true});
 const moving=()=>performance.now()-moved<350||!!(window.__len&&__len.isScrolling==="smooth");/* "smooth": a wheel scroll still gliding to its target. (The library's other state, "native", is no use here: after this pass it stays set until the next scroll.) */
 const when=k=>{want=Math.max(want,k);if(wt)return;since=performance.now();const f=()=>{wt=0;const n=performance.now();if(moving()||(n-ptr<200&&n-since<3000)){wt=setTimeout(f,150);return}const k=want;want=0;if(k===2||(innerWidth>=760&&scrollY<VH()*2.5))unify()};f()};/* 2: always. 1: only on tablets and desktops near the top of the page, as before */
 const go=()=>{clearTimeout(tm);tm=setTimeout(()=>when(2),250)};
 (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{if(document.readyState==="complete")go();else addEventListener("load",go)});
 addEventListener("resize",go);
 [1200,3000,6000].forEach(ms=>setTimeout(()=>when(1),ms));
})();

document.querySelectorAll("[data-faq]").forEach(list=>{const items=[...list.querySelectorAll(".faq__item")];const set=(it,o)=>{it.classList.toggle("is-open",o);it.querySelector(".faq__q").setAttribute("aria-expanded",String(o))};items.forEach(it=>{it.querySelector(".faq__q").addEventListener("click",()=>{const w=!it.classList.contains("is-open");items.forEach(x=>set(x,false));set(it,w)});if(matchMedia("(hover: hover)").matches)it.addEventListener("pointerenter",()=>{if(it.classList.contains("is-open"))return;items.forEach(x=>set(x,false));set(it,true)})})});   // opens on hover (desktop); click still works

document.querySelectorAll(".resources").forEach(sec=>{const r=sec.querySelector(".p10-rail"),st=()=>{const p=r.querySelector(".post");return p?p.offsetWidth+20:400};sec.querySelector("[data-rp]").onclick=()=>r.scrollBy({left:-st()});sec.querySelector("[data-rn]").onclick=()=>r.scrollBy({left:st()});{let dn=false,sx=0,sl=0,moved=0;
 r.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"||e.button!==0)return;dn=true;moved=0;sx=e.clientX;sl=r.scrollLeft;r.style.scrollSnapType="none";r.style.scrollBehavior="auto";r.classList.add("dragging")});
 addEventListener("pointermove",e=>{if(!dn)return;const dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));r.scrollLeft=sl-dx});
 const up=()=>{if(!dn)return;dn=false;r.classList.remove("dragging");const s=st(),tg=Math.round(r.scrollLeft/s)*s;r.scrollTo({left:tg,behavior:"smooth"});setTimeout(()=>{r.style.scrollSnapType="";r.style.scrollBehavior=""},600);
  if(moved>6){const k=ev=>{ev.stopPropagation();ev.preventDefault()};r.addEventListener("click",k,{capture:true,once:true});setTimeout(()=>r.removeEventListener("click",k,{capture:true}),50)}};
 addEventListener("pointerup",up);r.addEventListener("dragstart",e=>e.preventDefault())}});

{const n=document.querySelector(".knav"),t=n&&n.querySelector(".knav__toggle");t&&t.addEventListener("click",()=>{const o=n.classList.toggle("is-open");t.setAttribute("aria-expanded",String(o))})}

{const sec=document.querySelector(".security");if(sec){const v=sec.querySelector(".p7-logo"),red=matchMedia("(prefers-reduced-motion: reduce)").matches;new IntersectionObserver(e=>{const on=e[0].isIntersecting;sec.classList.toggle("is-live",on);if(on)sec.classList.add("is-in");if(v&&!red){if(on)v.play().catch(()=>{});else v.pause()}},{threshold:.2}).observe(sec.querySelector(".p7-stage"))}}

// Hero card fan — cursor-reactive wave (hover only, cards are not clickable).
//
// How it works, following the Cardwall approach:
//  - FOCUS: the card under the cursor is found with document.elementFromPoint, because the
//    cards overlap heavily and only a thin strip of each one shows. That respects the real
//    stacking order, so the focus is always the card you can see under the pointer.
//  - FRACTIONAL FOCUS: focus = hit index + how far the cursor is across that card's visible
//    strip (from its left edge to the next card's left edge). The wave glides, no jumps.
//  - WAVE: each card's lift target is a Gaussian on INDEX distance from the focus,
//    exp(-(i - focus)^2 / SIGMA^2), so ±1 card = 78 %, ±2 = 37 %, ±3 = 11 %.
//  - SPRINGS: lift and two tilts run on semi-implicit Euler springs every frame.
//    Tilts scale with each card's current lift, so resting cards stay perfectly flat.
//  - GLOW: a specular band slides across the lifted card's face, opposite the cursor,
//    like a reflection.
// Off on touch screens and when the visitor prefers reduced motion.
(() => {
  const area = document.querySelector('.hero__card');
  const fan = document.querySelector('.hero__fan');
  if (!area || !fan) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  // ---- Tuning (Cardwall values, scaled to the size of the Kai cards) -------------------
  const REF_CARD_H = 333;     // Cardwall card height the original numbers were tuned for
  const LIFT_RATIO = 0.42;    // Cardwall lifts 140 px on a 333 px card
  const LIFT_SCALE = 0.6;     // Kai cards are much taller on screen; 1 = full Cardwall lift
  const INDEX_SIGMA = 2;      // Gaussian width in cards
  const SPRING_LIFT = 0.22, DAMPING_LIFT = 0.55;
  const SPRING_ROT = 0.18, DAMPING_ROT = 0.55;
  const TILT_MAX_X = 22;      // deg, forward/back lean toward the cursor
  const TILT_MAX_Z = 6;       // deg, sideways lean
  const PER_ROW = 18;

  // Card geometry in its own SVG units (viewBox -163 -405 341.31 731.77)
  const VB = { x: -163, y: -405, w: 341.31, h: 731.77 };
  const DIR = { x: Math.sin(115 * Math.PI / 180), y: -Math.cos(115 * Math.PI / 180) }; // 115deg band
  const BAND = VB.w * 0.4;    // half-length of the highlight band

  // Rest positions in Figma design px (two rows of 18, exactly as Group 61)
  const DX = (803.97 + 163) / 17, DY = (153.28 + 405) / 17;
  const ROWS = [{ x: -163, y: -405 }, { x: 853, y: 184 }];

  const cards = [...fan.querySelectorAll('.fan-card')].map((el, n) => ({
    el, n, row: Math.floor(n / PER_ROW), i: n % PER_ROW,
    // rest centre, design px (doesn't move when the card lifts)
    rx: ROWS[Math.floor(n / PER_ROW)].x + (n % PER_ROW) * DX + VB.w / 2,
    ry: ROWS[Math.floor(n / PER_ROW)].y + (n % PER_ROW) * DY + VB.h / 2,
    sheen: el.querySelector('.fan-sheen'),
    grad: el.querySelector('linearGradient'),
    lift: 0, vLift: 0, rotX: 0, vRotX: 0, rotZ: 0, vRotZ: 0, glow: 0,
  }));

  const cursor = { active: false, x: -9999, y: -9999, row: -1, hit: -1, stripStart: 0, stripEnd: 0 };
  let running = false, lastT = 0;

  const clamp = (lo, hi, v) => Math.max(lo, Math.min(hi, v));

  function pointerMove(e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const a = area.getBoundingClientRect();
    cursor.x = e.clientX - a.left;
    cursor.y = e.clientY - a.top;

    const hitEl = document.elementFromPoint(e.clientX, e.clientY);
    const cardEl = hitEl && hitEl.closest && hitEl.closest('.fan-card');
    if (cardEl && fan.contains(cardEl)) {
      const c = cards[Number(cardEl.dataset.i)];
      cursor.active = true;
      cursor.row = c.row;
      cursor.hit = c.i;
      const r = cardEl.getBoundingClientRect();
      const next = c.i < PER_ROW - 1 ? cards[c.n + 1].el : null;
      cursor.stripStart = r.left - a.left;
      cursor.stripEnd = next ? next.getBoundingClientRect().left - a.left : r.right - a.left;
    } else {
      cursor.active = false; cursor.hit = -1; cursor.row = -1;
    }
    start();
  }

  function pointerLeave() {
    cursor.active = false; cursor.hit = -1; cursor.row = -1;
    start();
  }

  function tick(now) {
    const dt = clamp(0, 2, (now - lastT) / 16.667);
    lastT = now;

    const areaRect = area.getBoundingClientRect();
    const fanRect = fan.getBoundingClientRect();
    const k = fanRect.width / 1892;                  // design px → screen px
    const cardH = VB.h * k;                          // card height on screen
    const s = cardH / REF_CARD_H;                    // size relative to a Cardwall card
    const LIFT_MAX = cardH * LIFT_RATIO * LIFT_SCALE;

    let focus = 0;
    if (cursor.active) {
      const w = cursor.stripEnd - cursor.stripStart;
      const t = w > 0 ? (cursor.x - cursor.stripStart) / w : 0;
      focus = cursor.hit + clamp(0, 1, t);
    }

    let moving = false;
    for (const c of cards) {
      const ox = fanRect.left - areaRect.left, oy = fanRect.top - areaRect.top;
      const cx = ox + c.rx * k, cy = oy + c.ry * k, cw = VB.w * k;
      const dx = cursor.x - cx, dy = cursor.y - cy;
      const on = cursor.active && cursor.row === c.row;

      const targetLift = on ? -LIFT_MAX * Math.exp(-((c.i - focus) ** 2) / (INDEX_SIGMA ** 2)) : 0;
      const liftRatio = Math.min(1, Math.abs(c.lift) / LIFT_MAX);
      const targetRotX = on ? clamp(-TILT_MAX_X, TILT_MAX_X, (dy / (400 * s)) * TILT_MAX_X) * liftRatio : 0;
      const targetRotZ = on ? clamp(-TILT_MAX_Z, TILT_MAX_Z, (-dx / (500 * s)) * TILT_MAX_Z) * liftRatio : 0;

      // semi-implicit Euler springs
      c.vLift += (targetLift - c.lift) * SPRING_LIFT * dt;
      c.vLift *= Math.pow(DAMPING_LIFT, dt);
      c.lift += c.vLift * dt;
      c.vRotX += (targetRotX - c.rotX) * SPRING_ROT * dt;
      c.vRotX *= Math.pow(DAMPING_ROT, dt);
      c.rotX += c.vRotX * dt;
      c.vRotZ += (targetRotZ - c.rotZ) * SPRING_ROT * dt;
      c.vRotZ *= Math.pow(DAMPING_ROT, dt);
      c.rotZ += c.vRotZ * dt;

      // glow follows lift, exponentially (not a spring)
      const targetGlow = Math.min(1, Math.abs(c.lift) / LIFT_MAX);
      c.glow += (targetGlow - c.glow) * 0.15 * dt;

      if (Math.abs(c.lift) > 0.05 || Math.abs(c.vLift) > 0.05 || c.glow > 0.002 ||
          Math.abs(c.rotX) > 0.01 || Math.abs(c.rotZ) > 0.01) moving = true;

      if (Math.abs(c.lift) < 0.05 && Math.abs(c.vLift) < 0.05 && c.glow < 0.002 && !on) {
        c.lift = c.vLift = c.rotX = c.vRotX = c.rotZ = c.vRotZ = c.glow = 0;
        c.el.style.transform = '';
        c.sheen.setAttribute('opacity', '0');
        continue;
      }

      // the maths above is in screen pixels; when the page is scaled (see <head>), convert to layout pixels
      const zoom = window.__kaiZoom || 1;
      const lift = c.lift / zoom, z = Math.abs(lift) * 0.6;
      c.el.style.transform =
        `translate3d(0, ${lift.toFixed(2)}px, ${z.toFixed(2)}px) ` +
        `rotateX(${c.rotX.toFixed(2)}deg) rotateZ(${c.rotZ.toFixed(2)}deg)`;

      // specular band: slides across the face opposite to the cursor, like a reflection
      const u = clamp(0, 1, (cursor.x - (cx - cw / 2)) / cw);
      const px = VB.x + (1 - u) * VB.w, py = VB.y + VB.h / 2;
      c.grad.setAttribute('x1', (px - DIR.x * BAND).toFixed(1));
      c.grad.setAttribute('y1', (py - DIR.y * BAND).toFixed(1));
      c.grad.setAttribute('x2', (px + DIR.x * BAND).toFixed(1));
      c.grad.setAttribute('y2', (py + DIR.y * BAND).toFixed(1));
      c.sheen.setAttribute('opacity', (c.glow * 0.85).toFixed(3));
    }

    if (moving || cursor.active) requestAnimationFrame(tick);
    else running = false;
  }

  function start() {
    if (running) return;
    running = true;
    lastT = performance.now();
    requestAnimationFrame(tick);
  }

  area.addEventListener('pointermove', pointerMove);
  area.addEventListener('pointerleave', pointerLeave);
})();


document.querySelectorAll(".h2,#s2h,#bigt,#h2,.o12-title").forEach(h=>{if(h.querySelector(".dot"))return;const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let last=null;while(w.nextNode())if(w.currentNode.textContent.trim())last=w.currentNode;if(last&&/\.\s*$/.test(last.textContent)){const t=last.textContent.replace(/\.\s*$/,"");const sp=document.createElement("span");sp.className="dot";sp.textContent=".";last.textContent=t;last.parentNode.insertBefore(sp,last.nextSibling)}});

(function(){const V='<video class="cubev" muted loop playsinline autoplay preload="auto" aria-hidden="true"></video>';
document.querySelectorAll(".fanbg").forEach(b=>b.insertAdjacentHTML("afterbegin",V));
const ha=document.getElementById("heroArt");if(ha)ha.insertAdjacentHTML("afterbegin",V);
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.play().catch(()=>{})}else v.pause()}),{threshold:0});
const USE_VIDEO=false;/* stills only until the cold clips exist */const M=[["#oaBan","","/assets/kai-cubes-h264.mp4"],["#panel","","/assets/media/t-step1.mp4"],["#aiPanel","","/assets/media/t-step2.mp4"],[".bizframe","","/assets/kai-cubes-h264.mp4"],["#devPanel","","/assets/media/u-hero.mp4"],["section.o12","","/assets/kai-cubes-h264.mp4"]];document.querySelectorAll("video.cubev").forEach(v=>{v.muted=true;const m=M.find(([q])=>v.parentElement.closest(q));if(m&&m[2]){if(m[1])v.poster="/assets/media/"+m[1]+".jpg"}else if(m){v.poster="/assets/media/"+m[1]+".jpg"}/* the clips start loading once the hero is on screen (V1 fixes doc, N1), and each one only when its section is getting near (__nearView, 04-video-url.js) */window.__afterHero(()=>{const src=m&&m[2]?m[2]:(m&&USE_VIDEO?"/assets/media/"+m[1]+".mp4":"");if(src)window.__nearView(v.parentElement.closest(m[0]),()=>{v.src=src});io.observe(v)})})})();

(function(){const el=document.querySelector("#bgfx .bgl");const SP=.6;
const pins=()=>[...document.querySelectorAll("section")].filter(x=>x.querySelector(":scope>.sticky"));
function bg(){const H=VH(),P=H*1.6,y=(typeof sys!=="undefined"?sys:scrollY);let held=0;for(const x of pins()){const st=x.offsetTop,len=Math.max(0,x.offsetHeight-H);held+=Math.max(0,Math.min(len,y-st))}const t=y-held;el.style.transform=`translate3d(0,${-((t*SP)%P)}px,0)`}
addEventListener("scroll",bg,{passive:true});addEventListener("resize",bg);(function tick(){bg();requestAnimationFrame(tick)})()})();

/* strong parallax: UI screens travel faster than the cube panels behind them; footage drifts slower; cards at staggered depths */
(function(){const H=()=>VH();const cl2=(a,b,v)=>Math.max(a,Math.min(b,v));
const q=id=>{const e=document.getElementById(id);if(!e)return 0;const r=e.getBoundingClientRect();return cl2(0,100,-r.top/(e.offsetHeight-H())*100)};
const ty=(el,v)=>{if(el){el._tv=v;el.style.translate=`${(el._cx||0).toFixed(1)}px ${((el._cy==null?v:Math.min(v,0))+(el._cy||0)).toFixed(1)}px`}};
const depth=(el,f)=>{if(!el)return;const prev=el._py||0,r=el.getBoundingClientRect(),c=r.top-prev+r.height/2-H()/2,v=cl2(-36,36,-c*f);el._py=v;ty(el,v)};
document.querySelectorAll(".bc").forEach(e=>e.style.translate="");const cards=[].concat([...document.querySelectorAll(".post")].map((e,i)=>[e,.035]),[...document.querySelectorAll(".o9-card")].map((e,i)=>[e,i%2?.04:.015]));document.querySelectorAll(".gpc").forEach(e=>e.style.translate="");
function par(){if(innerWidth<760)return;const h=H();
 // hero: Kailo window + its bubble ride above the cube panel while the chat plays
 const P0=(typeof P!=="undefined")?P:0,hk=cl2(0,1,(P0-28)/10)*(1-cl2(0,1,(P0-90)/8));if(innerWidth>=1101){ty($("agent"),0);ty($("bub"),0);}/* tablet: the hero window is placed by the phone layout */
 // payment, Kai AI, web/mobile: screen fast, panel slow
 const q3=q("s3"),q4=q("s4"),q8=q("s8");
 if(innerWidth>=1101){ty($("card"),0);
 ty($("aiWin"),0);
 ty($("dev"),0);}/* tablet: placed by the phone layout */
 // cube footage drifts slower than its frame
 document.querySelectorAll(".fanbg .cubev").forEach(v=>{const r=v.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const c=(r.top+r.height/2-h/2)/h;ty(v,cl2(-.11,.11,c*.14)*r.height)});
 cards.forEach(([e,f])=>depth(e,f))}
(function tick(){try{par()}catch(e){}requestAnimationFrame(tick)})();addEventListener("scroll",()=>{try{par()}catch(e){}},{passive:true})})();

(function(){const box=document.querySelector(".partners"),tr=box&&box.querySelector(".ptrack");if(!tr)return;
function run(){const lis=tr.children;if(lis.length<10)return;const set=lis[5].offsetLeft-lis[0].offsetLeft;const r=box.getBoundingClientRect();if(r.bottom<-200||r.top>VH()+200)return;const t=(typeof sys!=="undefined"?sys:scrollY)*.45+(innerWidth<760?performance.now()*.045:0);const x=-(t%set);/* phones: the row also drifts on its own (45px/s), so every partner passes while it is on screen */tr.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`}
(function tick(){try{run()}catch(e){}requestAnimationFrame(tick)})();addEventListener("scroll",run,{passive:true})})();

{const v=document.getElementById("p7v"),u=window.__vidURL&&window.__vidURL("vidTurn");if(v&&u){v.muted=true;/* after the hero is on screen (V1 fixes doc, N1) */window.__afterHero(()=>{v.src=u})}}

{const kick=()=>{document.querySelectorAll("video:not(.cardbg video)").forEach(v=>{v.muted=true;const p=v.play();if(p&&p.catch)p.catch(()=>{})})};["pointerdown","wheel","touchstart","keydown","scroll"].forEach(ev=>addEventListener(ev,kick,{once:true,passive:true}));setTimeout(kick,1200)}

{document.querySelectorAll(".pc,.gpc,.bc").forEach(c=>{const d=document.createElement("div");d.className="cardbg";d.setAttribute("aria-hidden","true");c.prepend(d);})}
