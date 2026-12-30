
import * as THREE from 'three';

/* Kai header, particle direction: a dust landscape in the hero (interactive: cursor bounce, pan, edge-speed turn).
   Scrolling the header's first chapter (window.__PRE 0..1) lifts the dust into the Kai logotype inside an orb,
   merges it into one pulsating violet orb; as the page's own #bub appears (solid) and types, the dust settles back
   into the land behind it. The next scroll (the original header timeline, P) carries on into the UI card. */
const host = document.getElementById('heroArt'), cvs = document.getElementById('phero');
if (!host || !cvs) throw new Error('no particle hero');
let VW = Math.max(1, cvs.clientWidth), VH = Math.max(1, cvs.clientHeight);
/* Only this script lifts the loading screen (html.phero-ready, set with the hero's first frame). If the hero cannot
   start at all, the page must still be shown: a browser without WebGL, for one, was left on the loading screen
   for good. */
const showPage = () => { if (!window.__loaded) { window.__loaded = true; document.documentElement.classList.add('phero-ready'); } };
const BUB_SENTENCE = 'Kailo, move \u20ac200 to my savings account every time my salary lands.';   // the prompt the Kailo card answers
/* The page without its hero: the dark first screen keeps its headline, and the purple pill, which the dust would
   have opened, stays out of it and then carries its sentence into the Kailo card, as the page's own script expects. */
const noHero = () => {
  showPage();
  const bub = document.getElementById('bub'), bt = document.getElementById('bt'), car = document.getElementById('car');
  window.__preHook = () => { if (!bub) return; const Pn = typeof P !== 'undefined' && P === P ? P : 0;
    if ((window.__PRE || 0) < 1 && Pn <= 0) bub.style.opacity = 0;
    else { if (bt && bt.textContent !== BUB_SENTENCE) bt.textContent = BUB_SENTENCE; if (car) car.style.display = 'none'; } };
  (function tick() { try { window.__preHook(); } catch (e) {} requestAnimationFrame(tick); })();
};
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
catch (e) { noHero(); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(VW, VH, false);
renderer.setClearColor(0x000000, 0);
const PX = renderer.getPixelRatio();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(46, VW / VH, 0.1, 1200);
const world = new THREE.Group();              // everything that belongs to the land turns together
scene.add(world);


/* ---------- the land's numbers: worked out away from the page ----------
   The land is a river valley between mountain ranges, eroded by simulated rain; over it lie about 700,000
   grains, each placed on the real surface. Working that out takes a second or more, and it used to happen right
   here, in one go, before the hero could show: for that long the page could not move at all, not the cursor,
   not a scroll (team feedback doc, task 8, FB-016). The same code, number for number, now lives in
   phero-build.js and runs in a worker, started early by home/00-hero-build.js (window.__heroBuild); this file
   only waits for the answer, and meanwhile the page stays free. The shaders are compiled during that wait.
   If there is no worker (it could not start, or it failed), the same builder is loaded here and the work is
   done on the page, as before. */
const T_SIZE = 560, T_N = 512, R_FAR = 620, FAR_N = 256, FAR_SIZE = R_FAR * 2;   // the same numbers as in phero-build.js
const HB = window.__heroBuild || null, BUILD_SRC = cvs.dataset.build || '/assets/phero-build.js';
let builder = null;
const builderHere = async () => { if (!builder) { await import(BUILD_SRC); builder = self.__kaiHeroBuilder(HB ? HB.width : innerWidth); } return builder; };
const landP = (async () => {
  // the baked height map (scripts/terrain.mjs writes it; under 760 px the model is lighter, hence a file for phones)
  const bytes = HB ? await HB.heights : await (async () => {
    try { const r = await fetch(innerWidth < 760 ? '/assets/home/terrain-m.bin' : '/assets/home/terrain-d.bin');
      if (r.ok) { const b = await r.arrayBuffer(); if (b.byteLength === T_N * T_N * 4) return b; } } catch (e) {}
    return null; })();
  let m = null;
  if (HB) try { m = await HB.land; } catch (e) {}
  if (!m) m = (await builderHere()).land(bytes ? new Float32Array(bytes) : null);   // no worker: here on the page
  return { ...m, heights: m.heights || new Float32Array(bytes) };
})();
landP.catch(() => {});

const TERRAIN = `
uniform float uT;
uniform sampler2D uHeight;
uniform sampler2D uFar;
float heightAt(vec2 p){
  float w=clamp((length(p)-215.)/55.,0.,1.);
  return mix(texture2D(uHeight, p/${T_SIZE.toFixed(1)}+.5).r, texture2D(uFar, p/${FAR_SIZE.toFixed(1)}+.5).r, w);
}
`;

/* ---------- land: one fine mesh of the valley, drawn twice ----------
   pass 1 writes depth only, so nearer hills hide everything behind them (only front outlines show);
   pass 2 draws the particles: dots scattered evenly over the real surface area, so steep mountain faces
   are as densely grained as the valley floor. Each dot is anchored to the land and wobbles gently in place. */
const U = { uT: { value: 0 }, uRot: { value: 0 }, uPx: { value: PX }, uHeight: { value: null }, uFar: { value: null }, uHit: { value: new THREE.Vector3(0, -999, 0) }, uPush: { value: 0 }, uHitR: { value: 16 } };
const landGeo = new THREE.BufferGeometry();   // its rings and triangles come with the land (below)
landGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 400);

const LAND_VS = TERRAIN + `
  uniform float uRot;
  varying vec3 vP; varying vec3 vN; varying float vCrest; varying vec3 vW; varying vec3 vNW;
  void main(){
    vec2 p=position.xz;
    float h=heightAt(p), e=1.2;
    float hx=heightAt(p+vec2(e,0.)), hz=heightAt(p+vec2(0.,e)), hx2=heightAt(p-vec2(e,0.)), hz2=heightAt(p-vec2(0.,e));
    vN=normalize(vec3(hx2-hx, 2.*e, hz2-hz));
    vCrest=clamp((4.*h-hx-hx2-hz-hz2)/(e*e)*.5-.12,0.,1.);
    vP=vec3(p.x,h,p.y);
    vW=(modelMatrix*vec4(vP,1.)).xyz; vNW=mat3(modelMatrix)*vN;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(vP.x, vP.y-.35-length(vP.xz)*.004, vP.z, 1.);
  }`;

// pass 1: depth only
const depthMesh = new THREE.Mesh(landGeo, new THREE.ShaderMaterial({ uniforms: U, colorWrite: false, depthWrite: true, side: THREE.DoubleSide,
  vertexShader: LAND_VS, fragmentShader: `void main(){ gl_FragColor=vec4(0.); }` }));
depthMesh.renderOrder = 0;
world.add(depthMesh);

// pass 2: the particles. Real, individual grains: scattered evenly over the true surface area (steep faces
// get as many as flat ground), finer near the eye and sparser toward the horizon.
const KICKS = 14;
U.uKick = { value: Array.from({ length: KICKS }, () => new THREE.Vector4(0, -999, 0, -99)) };
const grains = new THREE.BufferGeometry();   // filled when the land arrives (below)
grains.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 900);
const dotMat = new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending,
  vertexShader: `
    uniform float uT, uRot, uPx, uForm, uMerge, uOrbA, uLogoA, uBub, uBubUI, uPillA, uPillB, uIntro, uTxtIn, uTxtOut, uTanY, uAsp; uniform vec4 uTxt; uniform vec3 uPillC, uOrbC, uCamR, uCamU, uCamF; uniform vec4 uKick[${KICKS}];
    attribute vec3 nrm; attribute float crest, rnd; attribute vec3 tgt, tgt2, pq; attribute float tk; attribute vec2 tscr;
    varying float vA; varying vec3 vCol;
    void main(){
      vec3 p=position;
      // bounce: every recent cursor touch kicks the grains near it; each grain hops and bounces back to rest
      // like a little ball, with its own height and rhythm
      float hop=0., glow=0.;
      for(int i=0;i<${KICKS};i++){
        vec4 k=uKick[i]; float dt=uT-k.w;
        if(dt<0.||dt>2.6) continue;
        float R=2.6+length(k.xz)*.03;
        float fall=exp(-dot(p.xz-k.xz,p.xz-k.xz)/(R*R));
        if(fall<.01) continue;
        float w=8.+rnd*5., ph=dt*w;
        float b=abs(sin(ph))*exp(-dt*(2.2+rnd*.8));
        float sel=step(.4,fract(rnd*7.31));                            // only some grains jump, so they read as loose dust
        hop+=fall*b*(.3+fract(rnd*13.7)*1.2)*R*.5*sel;
        glow+=fall*exp(-dt*2.);
      }
      p.y+=hop;
      // shimmer: every grain drifts in its own tiny sideways loop (no up/down), so the surface glitters
      float wr=.035+.0022*length(p.xz);
      p.xz+=vec2(sin(uT*(.5+rnd*.9)+rnd*40.), cos(uT*(.45+fract(rnd*5.3)*.8)+rnd*31.))*wr;
      // scroll: the dust lifts off the land, circulates around a vortex and gathers into the Kai logotype
      // inside an orb (stage 1), then everything merges into one single orb (stage 2)
      vec3 land0=(modelMatrix*vec4(p,1.)).xyz, landW=land0;
      // on load the dust gathers out of a scattered cloud into the land
      float ie=clamp((uIntro-fract(rnd*3.71)*.45)/.55,0.,1.); ie=ie*ie*(3.-2.*ie);
      vec3 scat=cameraPosition+vec3((pq.x-.5)*320.,(pq.y-.3)*90.,-30.-pq.z*260.);
      landW=mix(scat,land0,ie);
      // on load a share of the dust first forms the headline (exactly over the real text), then flows away into the land
      float isT=0.;   // particle headline switched off: every grain settles straight into the land
      float tIn=clamp((uTxtIn-fract(rnd*5.3)*.3)/.7,0.,1.); tIn=tIn*tIn*(3.-2.*tIn);
      float tOut=clamp((uTxtOut-(tscr.x*.5+.5)*.35-fract(rnd*2.9)*.05)/.6,0.,1.); tOut=tOut*tOut*(3.-2.*tOut);   // sweeps left to right
      vec3 tdir=normalize(uCamF+uCamR*tscr.x*uTanY*uAsp+uCamU*tscr.y*uTanY);
      vec3 textW=cameraPosition+tdir*40.;
      float tf=isT*tIn*(1.-tOut);
      if(isT>.5) landW=mix(mix(scat,textW,tIn),land0,tOut)+sin(tOut*3.14159)*vec3(sin(land0.z*.05+uT),.0,cos(land0.x*.05+uT))*3.;
      // shifting sands: grains never vanish; they flow in waves from one shape into the next along gentle curving paths
      float del=clamp(length(landW-uOrbC)/420.,0.,1.)*.4+fract(rnd*17.31)*.06;   // the nearest sand moves first, a wave sweeps outward
      float e=clamp((uForm-del)/.54,0.,1.); e=e*e*(3.-2.*e);
      float a1=tk>.5?uLogoA:uOrbA, c1=cos(a1), s1=sin(a1), c2=cos(uOrbA), s2=sin(uOrbA);
      vec3 g1=vec3(tgt.x*c1+tgt.z*s1, tgt.y, -tgt.x*s1+tgt.z*c1);
      vec3 g2=vec3(tgt2.x*c2+tgt2.z*s2, tgt2.y, -tgt2.x*s2+tgt2.z*c2);
      g2*=1.+.055*sin(uT*2.3);                                          // the single orb breathes
      float me=clamp((uMerge-(1.-clamp(g1.y/30.+.5,0.,1.))*.25-fract(rnd*9.17)*.05)/.7,0.,1.); me=me*me*(3.-2.*me);   // sweeps top to bottom
      vec3 tl=mix(g1,g2,me);
      float swm=sin(me*3.14159);
      tl+=swm*vec3(sin(tl.y*.35+uT*.7+rnd*2.),sin(tl.x*.3+uT*.6)*.35,cos(tl.y*.33+uT*.65))*1.6;
      vec3 w=mix(landW,uOrbC+tl,e);
      float sw=sin(e*3.14159);
      vec3 rel=w-uOrbC; float ang=sw*(.45+rnd*.25), ca=cos(ang), sa=sin(ang);
      rel=vec3(rel.x*ca+rel.z*sa, rel.y, -rel.x*sa+rel.z*ca);
      rel+=sw*vec3(sin(rel.z*.04+uT*.6+rnd*2.),sin(rel.x*.03+uT*.5)*.35,cos(rel.x*.04+uT*.55))*5.;
      w=uOrbC+rel;
      // stage 3: the orb stretches into a pill-shaped chat bubble made of particles, facing the viewer
      vec2 q; float pa=uPillA*.97, pb=uPillB*.92, sx=pa-pb;          // just inside the bubble, so the solid bubble covers the sand
      {                                                           // a dispersed fill (no outline): the sand settles into the bubble's shape
        q=vec2((pq.x*2.-1.)*pa,(pq.y*2.-1.)*pb);
        float ex=max(abs(q.x)-sx,0.);
        if(ex*ex+q.y*q.y>pb*pb){ vec2 cc=vec2(sign(q.x)*sx,0.); q=cc+normalize(q-cc)*pb*sqrt(fract(pq.y*7.3)); }
      }
      vec3 pl=uPillC+uCamR*q.x+uCamU*q.y+uCamF*(pq.z-.5)*pb*.15;   // exactly where the bubble sits
      float be=clamp((uBub-(q.x/max(pa,.001)*.5+.5)*.25-fract(rnd*5.71)*.05)/.7,0.,1.); be=be*be*(3.-2.*be);   // pours in from one end to the other
      // one movement: a share of the orb's sand pours into the bubble while the rest flows back into the land
      bool toBub=fract(rnd*13.37)<.18;
      vec3 bw=toBub?mix(w,pl,be):mix(w,landW,be); bw+=sin(be*3.14159)*vec3(sin(q.y*.5+uT*.8+rnd*6.),cos(q.x*.2+uT*.7+rnd*4.)*.8,sin(rnd*9.+uT*.5))*(toBub?pb*1.6:1.2);   // dispersed while forming
      w=bw;
      if(!toBub){ e*=1.-be; be=0.; }
      vec4 mv=viewMatrix*vec4(w,1.);
      gl_Position=projectionMatrix*mv;
      float d=-mv.z;
      gl_PointSize=uPx*clamp(24./d,1.2,2.6)*(.8+rnd*.45);
      float c=cos(uRot), s=sin(uRot);
      vec3 nw=vec3(nrm.x*c+nrm.z*s, nrm.y, -nrm.x*s+nrm.z*c);
      float lit=clamp(dot(nw,normalize(vec3(-.45,.55,.7))),0.,1.);
      vec3 wpos=(modelMatrix*vec4(p,1.)).xyz;
      float sil=pow(1.-abs(dot(normalize(mat3(modelMatrix)*nrm),normalize(cameraPosition-wpos))),4.);
      float far=smoothstep(110.,252.,length(p.xz)), far2=smoothstep(260.,620.,length(p.xz));
      vec3 deep=vec3(.16,.42,.46), aqua=vec3(.5,.86,.9), foam=vec3(.88,1.,1.);
      vec3 col=mix(deep,aqua,smoothstep(.1,.85,lit));
      col=mix(col,foam,clamp(max(crest,sil*.5),0.,1.));
      col=mix(col,vec3(.3,.56,.6),far*.6);
      // sparkle: now and then a single grain flares, like light catching dust
      float sp=0.;                                                     // no sparkle flashes (steady dust)
      // drifting light: broad soft bands of brighter and dimmer land, like cloud shadows passing over
      float sweep=.5+.5*sin(p.x*.022+uT*.22+sin(p.z*.013-uT*.09)*2.)*sin(p.z*.019-uT*.15+sin(p.x*.011)*1.6);
      col=mix(col,foam,sp*.8);
      vCol=mix(col,foam,clamp(glow,0.,1.)*.6);
      float tw=(.86+.14*fract(rnd*7.9))*(.62+.62*sweep);                // steady: no twinkle, only the slow drifting light
      vA=(.35+.8*pow(lit,1.2)+crest*.9+sil*.5)*tw*(1.-far*.5)*(1.-far2*.55)*smoothstep(1.,3.,d)*(1.+clamp(glow,0.,1.));
      gl_PointSize*=(1.+far2*.5)*(1.+sp*.9);
      // formed look: logo grains bright, the orb a fine shell glowing at its rim; then one orb
      if(tf>0.){ vA=mix(vA,.42,tf); vCol=mix(vCol,vec3(.9,1.,1.),tf); gl_PointSize=mix(gl_PointSize,uPx*1.7,tf); }
      if(e>0.){
        vec3 vd=normalize(cameraPosition-w);
        float rim1=pow(1.-abs(dot(normalize(g1),vd)),2.5), rim2=pow(1.-abs(dot(normalize(g2),vd)),2.2);
        float front1=smoothstep(-.15,.25,dot(normalize(g1),vd));            // the far side of the globe stays faint
        float A1=tk>.5?(.2+sp*2.):(.06+rim1*.22+sp*.8)*mix(.22,1.,front1); if(uAsp<.9) A1*=.6;   // phones: a softer globe so the headline in front stays clear
        float A2=.014+rim2*.38+sp*.6;
        vec3 C1=tk>.5?vec3(.42,.74,.76):mix(aqua,uAsp<.9?vec3(.36,.7,.74):foam,rim1);   // phones (tall screen): the globe stays teal, never white   // the Kai icon in a soft teal
        vec3 vDeep=vec3(.36,.22,.72), vMid=vec3(.6,.45,.98), vPale=vec3(.88,.82,1.);
        float pulse=.82+.18*sin(uT*2.3);
        vec3 C2=mix(mix(vDeep,vMid,fract(rnd*3.3)),vPale,rim2);   // shades of violet
        float A2v=A2*pulse;
        vec3 C3=pq.z>.55?mix(vMid,vPale,.6):mix(vDeep,vMid,fract(rnd*5.1));
        float A3=(pq.z>.55?.5:.09)+sp*.4;                                // grains stay (the solid bubble sits over them)
        vA=mix(vA,mix(mix(A1,A2v,me),A3,be)*tw/(.72+.28*.5),e);
        vCol=mix(vCol,mix(mix(C1,C2,me),C3,be),e);
        gl_PointSize=mix(gl_PointSize,uPx*clamp(30./d,1.,2.2)*(.8+rnd*.45)*(1.+sp*.9),e);
      }
    }`,
  fragmentShader: `
    varying float vA; varying vec3 vCol;
    void main(){ vec2 q=gl_PointCoord-.5; float d=dot(q,q); if(d>.25) discard; gl_FragColor=vec4(vCol,clamp(vA*1.35,0.,1.)*(1.-smoothstep(.12,.25,d))); }`
});
const dotMesh = new THREE.Points(grains, dotMat);
dotMesh.renderOrder = 1;
world.add(dotMesh);

/* ---------- scroll targets: the Kai logotype inside an orb, then one orb ---------- */
const ORB_R = 15;
/* (The headline was once drawn in dust too. That has been switched off for a long time (uTxtIn, uTxtOut and isT in
   the shader), so the grains' places in the text are no longer worked out or sent to the graphics card.) */
Object.assign(U, { uForm: { value: 0 }, uMerge: { value: 0 }, uOrbA: { value: 0 }, uLogoA: { value: 0 }, uOrbC: { value: new THREE.Vector3(0, 0, -60) }, uBub: { value: 0 }, uBubUI: { value: 0 }, uIntro: { value: 0 }, uTxtIn: { value: 0 }, uTxtOut: { value: 0 }, uTanY: { value: .42 }, uAsp: { value: 1.7 }, uTxt: { value: new THREE.Vector4(2, 2, 2, 2) }, uPillC: { value: new THREE.Vector3() }, uPillA: { value: 20 }, uPillB: { value: 3 }, uCamR: { value: new THREE.Vector3(1, 0, 0) }, uCamU: { value: new THREE.Vector3(0, 1, 0) }, uCamF: { value: new THREE.Vector3(0, 0, -1) } });
/* the Kai logotype, drawn once into a picture: the builder reads the icon's shape from it */
const logoP = (async () => {
  const svg = `<svg width="600" height="600" viewBox="-.5 11.5 28.2 28.3" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3138 12.0881H15.8727C16.0416 12.0881 16.126 12.1726 16.126 12.3414V21.417C16.126 21.5858 16.0416 21.666 15.8727 21.6576C14.2419 21.8737 12.6379 21.9014 11.0605 21.7408V12.3414C11.0605 12.1726 11.145 12.0881 11.3138 12.0881Z" fill="#ffffff"/><path d="M11.0606 18.5888L7.47258 15.1274L3.54688 18.9265C5.64453 20.5061 8.1491 21.4442 11.0606 21.7408L11.2294 21.7619V18.7577L11.0606 18.5888Z" fill="#ffffff"/><path d="M27.1855 23.401V27.9599C27.1855 28.1287 27.1011 28.2131 26.9323 28.2131H17.8567C17.6879 28.2131 17.6077 28.1287 17.6161 27.9599C17.4 26.3291 17.3723 24.725 17.5329 23.1477H26.9323C27.1011 23.1477 27.1855 23.2321 27.1855 23.401Z" fill="#ffffff"/><path d="M20.6851 23.1477L24.1465 19.5597L20.3474 15.634C18.7678 17.7316 17.8297 20.2362 17.5331 23.1477L17.512 23.3165H20.5163L20.6851 23.1477Z" fill="#ffffff"/><path d="M15.8727 39.2726H11.3138C11.145 39.2726 11.0605 39.1882 11.0605 39.0193V29.9437C11.0605 29.7749 11.145 29.6947 11.3138 29.7031C12.9446 29.487 14.5487 29.4593 16.126 29.62V39.0193C16.126 39.1882 16.0416 39.2726 15.8727 39.2726Z" fill="#ffffff"/><path d="M16.1259 32.7719L19.7139 36.2333L23.6396 32.4342C21.542 30.8547 19.0374 29.9166 16.1259 29.62L15.9571 29.5989V32.6031L16.1259 32.7719Z" fill="#ffffff"/><path d="M0.000976562 27.9598L0.000976562 23.4009C0.000976562 23.2321 0.0854004 23.1476 0.254248 23.1476H9.32982C9.49866 23.1476 9.57887 23.2321 9.57042 23.4009C9.78655 25.0317 9.81427 26.6358 9.65358 28.2131H0.254248C0.0854004 28.2131 0.000976562 28.1287 0.000976562 27.9598Z" fill="#ffffff"/><path d="M6.50142 28.2131L3.04004 31.8011L6.83911 35.7268C8.41868 33.6291 9.35677 31.1246 9.65338 28.2131L9.67449 28.0442H6.67027L6.50142 28.2131Z" fill="#ffffff"/><path fill-rule="evenodd" clip-rule="evenodd" d="M41.2312 39.1829C41.3012 39.1362 41.3789 39.0702 41.3983 39.0313C41.4217 38.9847 41.4372 37.0493 41.4372 33.5943V28.2273H41.6004C45.7938 28.2545 47.2084 28.34 48.0556 28.6198C49.2643 29.0201 49.7307 29.5214 50.7916 31.5501C51.0054 31.9582 51.2075 32.3429 51.2424 32.4051C51.2774 32.4673 51.4523 32.8171 51.635 33.1824C51.8137 33.5477 52.3656 34.6203 52.863 35.5725C53.3566 36.5246 53.9473 37.675 54.1727 38.1336C54.4292 38.6505 54.6391 39.0197 54.7246 39.109L54.8645 39.2567L56.4268 39.2839C57.2857 39.2995 58.506 39.2995 59.1395 39.2839C60.2821 39.2528 60.286 39.2528 60.387 39.1596C60.4842 39.0702 60.488 39.0469 60.4686 38.8253C60.4492 38.5688 60.3481 38.3551 59.0812 35.9222C58.234 34.2978 57.1419 32.168 56.7377 31.3558C56.353 30.5824 56.2636 30.4192 55.6573 29.3543C54.4992 27.3179 53.3177 26.1131 51.9226 25.5457C51.7982 25.4952 51.6971 25.4447 51.701 25.433C51.701 25.4214 51.872 25.3009 52.078 25.1649C52.7814 24.7102 53.7064 23.7969 54.3437 22.9341C54.849 22.2501 55.4164 21.2163 56.6639 18.7252C57.344 17.3572 58.0358 15.9931 58.1951 15.6938C58.3544 15.3946 58.7508 14.6096 59.0812 13.9489C59.7846 12.5343 59.804 12.4604 59.5631 12.2117L59.4154 12.0601H57.8959C57.0642 12.0601 55.9177 12.0718 55.3542 12.0873L54.3243 12.1106L54.1766 12.2467C54.095 12.3205 53.9784 12.4798 53.9201 12.6003C53.3177 13.7973 51.9575 16.4633 51.6583 17.0346C51.4523 17.431 50.9782 18.356 50.609 19.0905C49.342 21.6011 48.9262 22.2035 48.1373 22.6621C47.3211 23.1362 46.6255 23.2217 43.1783 23.2761L41.445 23.3033L41.4294 17.8857C41.4139 11.8619 41.4333 12.2389 41.1613 12.1378C41.0602 12.1029 40.454 12.0834 38.7362 12.0679L36.4394 12.0523L36.315 12.1573C36.0313 12.3982 36.0546 11.5588 36.043 20.8821C36.0391 25.4874 36.0469 31.4529 36.0663 34.1345C36.0974 39.3072 36.0896 39.1285 36.2684 39.214C36.4005 39.2723 37.3216 39.2956 39.1598 39.28C41.0369 39.2606 41.1069 39.2606 41.2312 39.1829Z" fill="#ffffff"/><path fill-rule="evenodd" clip-rule="evenodd" d="M81.0968 39.1595C82.5619 38.8137 83.312 38.1685 83.6773 36.9404C83.8755 36.2681 83.8755 36.307 83.8755 29.8362V23.7658L83.7745 23.2489C83.6462 22.5804 83.3237 21.6011 83.141 21.3096C83.1216 21.2785 83.0633 21.1697 83.0166 21.0686C82.7679 20.544 81.8002 19.4908 81.1667 19.0633C80.1952 18.4026 78.8155 17.979 77.3698 17.8857C76.6236 17.843 65.2949 17.7925 64.4671 17.8313L63.8492 17.8585L63.6899 18.0062L63.5305 18.1578V20.132C63.5305 21.2163 63.5422 22.149 63.5577 22.2073C63.5733 22.2617 63.651 22.3706 63.7287 22.4483L63.8725 22.5882L70.386 22.6037C76.8568 22.6154 76.9034 22.6154 77.2493 22.697C78.4152 22.9691 78.9748 23.6297 79.0565 24.819C79.0914 25.2892 79.107 26.2375 79.0875 26.2491C79.0798 26.253 76.577 26.2686 73.5184 26.2841C67.3391 26.3152 68.0076 26.288 66.6785 26.5756C65.909 26.7427 64.9141 27.1896 64.3816 27.6093C62.7649 28.8841 62.1353 30.6368 62.3024 33.3611C62.5123 36.6723 64.37 38.6388 67.8055 39.1829C68.575 39.3033 80.576 39.2839 81.0968 39.1595ZM69.088 34.4454C67.7589 34.3599 67.1293 33.6915 67.1254 32.3662C67.1254 31.3597 67.5024 30.7456 68.2719 30.5124C68.8781 30.3298 68.9364 30.3259 74.1713 30.3259H79.0992L79.0875 32.238C79.072 34.3599 79.0759 34.3288 78.8272 34.4143C78.6678 34.4649 69.8575 34.4959 69.088 34.4454Z" fill="#ffffff"/><path fill-rule="evenodd" clip-rule="evenodd" d="M93.3278 39.2684C93.6737 39.249 93.7126 39.2373 93.8214 39.1324L93.9419 39.0158V28.5771V18.1384L93.8019 18.0023L93.6659 17.8702L92.9975 17.8469C91.8082 17.8003 89.4881 17.808 89.3793 17.8547C89.3249 17.8819 89.2316 17.9713 89.1733 18.0568L89.0645 18.2122V28.5343C89.0645 39.5754 89.0567 39.0857 89.251 39.1946C89.4065 39.2839 92.3446 39.3345 93.3278 39.2684Z" fill="#ffffff"/><path fill-rule="evenodd" clip-rule="evenodd" d="M93.7783 15.5073C94.0076 15.2935 93.9998 15.4024 93.9998 12.8179C93.9998 10.218 94.0115 10.3462 93.7666 10.1169L93.6656 10.0198H91.5281H89.3906L89.239 10.1791C89.0408 10.3929 89.0369 10.4473 89.0525 13.0511C89.0641 15.3829 89.0641 15.3829 89.2934 15.5306C89.445 15.6317 89.4994 15.6317 91.6097 15.6122C93.6772 15.5928 93.6889 15.5889 93.7783 15.5073Z" fill="#ffffff"/></svg>`;
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  try { await img.decode(); } catch (e) { return null; }
  const W = 600, H = 600, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'); g.drawImage(img, 0, 0, W, H);
  const read = () => g.getImageData(0, 0, W, H).data;
  // the Earth's land, for the globe: the page carries the map (#landBits)
  const mask = (() => { try { return (document.getElementById('landBits') || {}).textContent || ''; } catch (e) { return ''; } })();
  return { read, mask, asked: HB ? HB.targets(read(), mask) : Promise.resolve(false) };   // the worker starts on it as soon as the land is done
})();

/* ---------- dust: fine specks hanging in the air, and soft out-of-focus grains close to the eye ---------- */
function specks(count, rMin, rMax, yMin, yMax, sizeFn, alpha) {
  const p = [], k = [];
  for (let i = 0; i < count; i++) {
    const r = rMin + Math.random() * (rMax - rMin), a = Math.random() * 6.283;
    p.push(Math.cos(a) * r, yMin + Math.random() * (yMax - yMin), Math.sin(a) * r); k.push(Math.random());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3));
  g.setAttribute('k', new THREE.BufferAttribute(new Float32Array(k), 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 400);
  return new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `
      uniform float uT, uPx; attribute float k; varying float vA; varying float vS;
      void main(){
        vec3 wp=position;
        vec4 mv=modelViewMatrix*vec4(wp,1.); gl_Position=projectionMatrix*mv;
        float d=-mv.z; ${sizeFn}
        vA=${alpha}*(.5+.5*sin(uT*.8+k*60.));
      }`,
    fragmentShader: `
      varying float vA; varying float vS;
      void main(){ vec2 q=gl_PointCoord-.5; float d=dot(q,q); if(d>.25) discard;
        gl_FragColor=vec4(.6,.9,.93,vA*(1.-smoothstep(vS,.25,d))); }`
  }));
}
world.add(specks(innerWidth < 760 ? 150 : 400, 8, 110, 0, 25, 'gl_PointSize=uPx*clamp(30./d,.8,2.2); vS=.0;', '.55*(1.-smoothstep(60.,110.,d))'));
world.add(specks(innerWidth < 760 ? 40 : 90, 2.5, 9, 0, 3.2, 'gl_PointSize=uPx*clamp(160./d,14.,70.); vS=.12;', '.07*smoothstep(1.,3.,d)'));
/* ---------- screen dust: fine specks always floating across the whole header, whatever shape the sand is in ---------- */
{ const N = innerWidth < 760 ? 4500 : 11000, p = new Float32Array(N * 3), k = new Float32Array(N);
  for (let i = 0; i < N; i++) { p[i * 3] = Math.random(); p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = Math.random(); k[i] = Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('k', new THREE.BufferAttribute(k, 1));
  const sd = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `
      uniform float uT, uPx; attribute float k; varying float vA;
      void main(){
        float z=position.z, sp=.004+.012*z;                       // nearer specks drift faster (a little depth)
        vec2 q=position.xy+vec2(uT*sp*(.6+.8*fract(k*7.3)), uT*sp*.35*(fract(k*3.1)-.5))
              +.012*vec2(sin(uT*.31+k*40.),cos(uT*.27+k*31.));     // slow wandering
        q=fract(q);
        gl_Position=vec4(q*2.-1.,0.,1.);
        gl_PointSize=uPx*(.5+.7*z*z);
        vA=(.12+.36*z)*(.55+.45*sin(uT*(.6+k)+k*60.));
      }`,
    fragmentShader: `
      varying float vA;
      void main(){ vec2 q=gl_PointCoord-.5; float d=dot(q,q); if(d>.25) discard; gl_FragColor=vec4(.62,.9,.93,vA*(1.-smoothstep(.02,.25,d))); }` }));
  sd.frustumCulled = false; sd.renderOrder = 5; scene.add(sd); }
/* ---------- circling dust: a cloud of specks orbiting behind and around the globe, then swirling behind the forming bubble ---------- */
{ const N = innerWidth < 760 ? 3500 : 9000, p = new Float32Array(N * 3), k = new Float32Array(N);
  for (let i = 0; i < N; i++) { p[i * 3] = Math.random(); p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = Math.random(); k[i] = Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('k', new THREE.BufferAttribute(k, 1));
  const od = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `
      uniform float uT, uPx, uForm, uMerge, uBub, uPillA, uPillB; uniform vec3 uOrbC, uPillC, uCamR, uCamU, uCamF;
      attribute float k; varying float vA; varying float vV;
      void main(){
        float R=15.;                                                   // ORB_R
        // orbit: each speck circles the globe on its own tilted ring, at its own radius and speed
        float rad=R*(1.04+.75*pow(position.x,2.2));                  // a halo hugging the globe, thinning outward
        float a=position.y*6.2832+uT*(.05+.22*fract(k*5.7))*(fract(k*9.1)<.5?1.:-1.)*(1.4-position.x*.6);
        float inc=(position.z-.5)*1.5, sv=fract(k*3.3)*6.2832;
        vec3 r1=vec3(cos(a),sin(a)*sin(inc),sin(a)*cos(inc))*rad;
        r1=vec3(r1.x*cos(sv)-r1.z*sin(sv),r1.y,r1.x*sin(sv)+r1.z*cos(sv));
        r1+=vec3(sin(uT*.4+k*40.),cos(uT*.35+k*31.),sin(uT*.3+k*17.))*R*.04;
        vec3 wg=uOrbC+uCamR*r1.x+uCamU*r1.y+uCamF*(abs(r1.z)+R*.15);   // always on the far side: behind the globe
        // bubble: the same specks swirl in a wide flat ellipse behind the bubble
        float ea=a*.8+k*3.;
        vec2 e2=vec2(cos(ea),sin(ea))*(uPillB*(1.6+4.*position.x));   // a round swirl (circle), not a tall oval
        e2+=vec2(sin(uT*.5+k*23.),cos(uT*.45+k*19.))*uPillB*.25;
        vec3 wb=uPillC+uCamR*e2.x+uCamU*e2.y-uCamF*(uPillB*(1.+2.*position.z));
        float bt=smoothstep(.15,.85,uBub);
        vec3 w=mix(wg,wb,bt);
        vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv;
        float d=-mv.z;
        gl_PointSize=uPx*clamp(30./d,1.15,2.4)*(.7+.6*fract(k*13.1));
        vV=bt;
        float vis=smoothstep(.05,.6,uForm);
        vA=vis*(.4+.7*(1.-position.x))*(.55+.45*sin(uT*(.7+k)+k*60.))*(1.-.35*bt);
      }`,
    fragmentShader: `
      varying float vA; varying float vV;
      void main(){ vec2 q=gl_PointCoord-.5; float d=dot(q,q); if(d>.25) discard;
        vec3 c=mix(vec3(.6,.92,.95),vec3(.78,.68,1.),vV);
        gl_FragColor=vec4(c,vA*(1.-smoothstep(.03,.25,d))); }` }));
  od.frustumCulled = false; od.renderOrder = 0; scene.add(od); }

/* ---------- the land arrives ----------
   Everything above is in place, and the graphics card compiles the shaders while the land is worked out. Where
   the browser can compile in the background (most can), that does not hold the page up either; where it cannot,
   they are compiled here and now, which is still before the hero is due. */
const compiled = (async () => { try { if (renderer.extensions.has('KHR_parallel_shader_compile')) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera); } catch (e) {} })();
const LAND = await landP.catch(e => { noHero(); throw e; });   // no land at all (neither the worker nor this page could build it): the page shows without the hero
const heights = LAND.heights, EYE = heights[(T_N >> 1) * T_N + (T_N >> 1)] + 15;
const hTex = new THREE.DataTexture(heights, T_N, T_N, THREE.RedFormat, THREE.FloatType);
hTex.magFilter = hTex.minFilter = THREE.LinearFilter; hTex.wrapS = hTex.wrapT = THREE.ClampToEdgeWrapping; hTex.needsUpdate = true;
// the same heights baked into a wide, coarser map, so the hidden ground matches the far ranges exactly
const farTex = new THREE.DataTexture(LAND.farH, FAR_N, FAR_N, THREE.RedFormat, THREE.FloatType);
farTex.magFilter = farTex.minFilter = THREE.LinearFilter; farTex.wrapS = farTex.wrapT = THREE.ClampToEdgeWrapping; farTex.needsUpdate = true;
U.uHeight.value = hTex; U.uFar.value = farTex; U.uOrbC.value.y = EYE - 3;
landGeo.setAttribute('position', new THREE.BufferAttribute(LAND.landPos, 3)); landGeo.setIndex(new THREE.BufferAttribute(LAND.landIdx, 1));
grains.setAttribute('position', new THREE.BufferAttribute(LAND.pos, 3));
grains.setAttribute('nrm', new THREE.BufferAttribute(LAND.nor, 3));
grains.setAttribute('crest', new THREE.BufferAttribute(LAND.cre, 1));
grains.setAttribute('rnd', new THREE.BufferAttribute(LAND.rn, 1));
grains.setAttribute('pq', new THREE.BufferAttribute(LAND.pq, 3));
const NG = LAND.pos.length / 3;
/* scroll targets: the Kai logotype inside an orb, then one orb. Until they arrive the grains have none (the
   shader reads zeros, as it did from the empty arrays that used to stand in). */
logoP.then(async lg => {
  if (!lg) return;
  let t = await lg.asked;
  if (t === false) t = (await builderHere()).targets(lg.read(), lg.mask, NG);   // no worker: worked out here, as before
  if (!t) return;
  grains.setAttribute('tgt', new THREE.BufferAttribute(t.tgt, 3));
  grains.setAttribute('tgt2', new THREE.BufferAttribute(t.tgt2, 3));
  grains.setAttribute('tk', new THREE.BufferAttribute(t.tk, 1));
}).catch(() => {});
await Promise.race([compiled, new Promise(r => setTimeout(r, 3000))]);   // never held up for long by a slow compile

/* ---------- first person: standing in the valley, slowly turning on the spot to take in the panorama ---------- */
let mx = 0, my = 0, tx = 0, ty = 0;
addEventListener('resize', () => { if (bub) delete bub.dataset.fullW; });
addEventListener('pointermove', e => { const r = cvs.getBoundingClientRect(); tx = Math.max(-.5, Math.min(.5, (e.clientX - r.left) / r.width - .5)); ty = (e.clientY - r.top) / r.height - .5; }, { passive: true });
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = new THREE.Clock();
let t = 0, spinA = 0, spinV = .09;
/* where the pointer touches the land: march the view ray across the baked heightmap (in the land's own frame) */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), inv = new THREE.Matrix4(), o = new THREE.Vector3(), dir = new THREE.Vector3();
const hitP = new THREE.Vector3();
let pointerIn = false, moved = false, kickI = 0, lastKick = null, lastKickT = -9;
addEventListener('pointermove', e => { const r = cvs.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); pointerIn = e.clientY >= r.top && e.clientY <= r.bottom; moved = true; }, { passive: true });
document.addEventListener('pointerleave', () => { pointerIn = false; });
const landH = (x, z) => { const fx = (x / T_SIZE + .5) * (T_N - 1), fz = (z / T_SIZE + .5) * (T_N - 1);
  if (fx < 0 || fz < 0 || fx >= T_N - 1 || fz >= T_N - 1) return -1e9;
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * T_N + i;
  return heights[k] * (1 - u) * (1 - v) + heights[k + 1] * u * (1 - v) + heights[k + T_N] * (1 - u) * v + heights[k + T_N + 1] * u * v; };
function pointerOnLand() {
  let hit = false;
  if (pointerIn) {
    ray.setFromCamera(ndc, camera);
    world.updateMatrixWorld(); inv.copy(world.matrixWorld).invert();
    o.copy(ray.ray.origin).applyMatrix4(inv); dir.copy(ray.ray.direction).transformDirection(inv);
    let t = 1, prev = 0;
    for (let s = 0; s < 400 && t < 600; s++) {
      const x = o.x + dir.x * t, y = o.y + dir.y * t, z = o.z + dir.z * t;
      if (y <= landH(x, z)) {                       // crossed the surface: refine between the last two steps
        let a = prev, b = t; for (let r = 0; r < 8; r++) { const m = (a + b) / 2; (o.y + dir.y * m <= landH(o.x + dir.x * m, o.z + dir.z * m)) ? b = m : a = m; }
        hitP.set(o.x + dir.x * b, o.y + dir.y * b, o.z + dir.z * b); hit = true; break;
      }
      prev = t; t += Math.max(.5, t * .02);
    }
  }
  // each time the pointer has travelled a little way across the land, it kicks the grains there
  if (hit && moved && (!lastKick || lastKick.distanceTo(hitP) > 1.6 + hitP.length() * .02) && U.uT.value - lastKickT > .05) {
    const now = U.uT.value;
    U.uKick.value[kickI].set(hitP.x, hitP.y, hitP.z, now); kickI = (kickI + 1) % KICKS;
    lastKick = (lastKick || new THREE.Vector3()).copy(hitP); lastKickT = now; moved = false;
  }
  if (!hit) lastKick = null;
}
/* the page's chat bubble (solid): appears where #bub sits after the violet orb, then types */
const $ = id => document.getElementById(id);
const bub = $('bub'), bt = $('bt'), car = $('car'), BUB_TEXT = BUB_SENTENCE;
/* four prompts type in and out in the pill, looping: 35 ms a letter, hold 2.5 s, delete 20 ms a letter, pause 0.4 s */
const PROMPTS = ['Kailo, check that my balance covers next month\u2019s rent.', BUB_TEXT, 'Why is my balance lower than last month?', 'Show me my portfolio\u2019s best and worst performers.'];
const PT = PROMPTS.map(p => { const ty = p.length * 35, hold = 2500, del = p.length * 20; return { p, ty, hold, del, all: ty + hold + del + 400 }; }), PT_ALL = PT.reduce((a, x) => a + x.all, 0);
const promptAt = ms => { if (RM) return { s: PROMPTS[0], caret: false }; let t = ms % PT_ALL, i = 0; while (t >= PT[i].all) { t -= PT[i].all; i++; } const x = PT[i];
  if (t < x.ty) return { s: x.p.slice(0, Math.floor(t / 35) + 1), caret: true };
  if (t < x.ty + x.hold) return { s: x.p, caret: true };
  if (t < x.ty + x.hold + x.del) return { s: x.p.slice(0, x.p.length - Math.floor((t - x.ty - x.hold) / 20) - 1), caret: true };
  return { s: '', caret: true }; };
let promptT0 = 0, openT0 = 0, promptTxt = null, lightIn = false;
const OPEN_MS = 650;   // how long the pill takes to open, once, from the small circle to its full width
// the pill's full size: as wide as its widest prompt and as tall as its tallest, at this width (measured once per width)
const pillSize = () => { const key = innerWidth + '|' + bub.style.maxWidth; if (bub.dataset.fk !== key) { const keepT = bt.textContent, keepW = bub.dataset.mw; bub.style.minHeight = ''; bub.style.removeProperty('min-width'); let mw = 0, mh = 0; PROMPTS.forEach(p => { bt.textContent = p; mw = Math.max(mw, bub.offsetWidth); mh = Math.max(mh, bub.offsetHeight); }); bt.textContent = keepT; if (keepW) bub.style.setProperty('min-width', keepW, 'important'); bub.dataset.pw = mw; bub.dataset.ph = mh; bub.dataset.fk = key; } return { w: +bub.dataset.pw, h: +bub.dataset.ph }; };
// shows the prompt for this moment of the loop; the loop's clock starts once the pill has opened and then keeps
// running on its own, whatever the scroll does (V1 fixes doc, N2)
const typePrompt = () => { const st = RM ? promptAt(0) : promptAt(performance.now() - promptT0);
  if (st.s !== promptTxt) { promptTxt = st.s; bt.textContent = st.s; if (typeof window.scene1 === 'function') try { window.scene1(); } catch (e) {} }   // keep the pill centred as it grows
  if (car) car.style.display = st.caret ? '' : 'none'; };
const ss = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const glow = document.createElement('div'); glow.className = 'pvglow'; host.appendChild(glow);
const hiBg = document.createElement('div'); hiBg.className = 'phibg'; host.insertBefore(hiBg, cvs);
const orbC = new THREE.Vector3(), tmp = new THREE.Vector3();
const atDepth = (sx, sy, D, out) => { tmp.set(sx * 2 - 1, -sy * 2 + 1, .5).unproject(camera).sub(camera.position).normalize(); return out.copy(camera.position).addScaledVector(tmp, D); };
// runs right after the page's own header frame each tick (so it has the last word on #bub and the headline)
const stepsFrame = Pn => {
  // the Terminal dashboard's four steps: each slides in, the swap fills and counts up, then all tick off once approved
  // the rule's three rows appear one by one, then all tick off once the rule is approved
  const rows = document.querySelectorAll('#agent .kst-r'); if (!rows.length) return;
  if (stepsFrame.p === Pn) return; stepsFrame.p = Pn;   // nothing to write while the card's progress is the same (a write on every frame makes a pinned hero jitter on iPhones)
  [[56, 59], [60, 63], [64, 67]].forEach(([a, b], i) => { if (!rows[i]) return; const v = Math.min(1, Math.max(0, (Pn - a) / (b - a))); rows[i].style.opacity = v; rows[i].style.transform = `translateY(${((1 - v) * 8).toFixed(1)}px)`; });
  rows.forEach(r => { const d = Pn >= 97; if (r.classList.contains('done') !== d) r.classList.toggle('done', d); if (r.classList.contains('busy')) r.classList.remove('busy'); });
};
// the page's scene1() sets the panel's edges again each time it runs, so this follows every call to it
const tallAgent = Pn => { const ag = $('agent'); if (ag && Pn > 0 && innerWidth >= 1101) { if (ag.dataset.pb !== ag.style.bottom) { const du = typeof DU === 'function' ? DU() : 1, b0 = parseFloat(ag.style.bottom) || 0; ag.style.bottom = (b0 - 110 * du) + 'px'; ag.dataset.pb = ag.style.bottom; } } };
window.__preHook = () => {
  const pre = window.__PRE || 0, Pn = typeof P !== 'undefined' && P === P ? P : 0, Pa = window.__PA ?? Pn;   // a P that is not a number yet (the page still setting up) counts as the top of the page
  { const ts = window.__txtShow ?? 0; ['h1', 'h2'].forEach((id, j) => { const el = $(id); if (!el) return; const e = Math.max(0, Math.min(1, ts * 1.15 - j * .15));
      el.style.opacity = e < 1 ? e.toFixed(3) : ''; el.style.filter = e < 1 ? `blur(${((1 - e) * 8).toFixed(2)}px)` : ''; el.style.translate = e < 1 ? `0 ${((1 - e) * 14).toFixed(1)}px` : ''; }); }
  stepsFrame(Pa);
  // the Kailo panel is taller here so the whole Terminal conversation fits (the centring keeps it in the middle of the frame)
  tallAgent(Pn);
  const cue = $('pcue'); if (cue) cue.style.opacity = (1 - ss(0, 4, Pn)).toFixed(3);   // scroll indicator stays through the whole particle chapter; fades as the page turns light
  if (!bub || !bt) return;
  if (pre < 1 && Pn <= 0) {
    // the violet orb becomes the bubble: a glowing violet circle at the bubble's spot stretches open into the pill
    const show = ss(.6, .63, pre) * (U.uBub.value > .97 ? 1 : 0);
    bub.style.opacity = show.toFixed(3); bub.style.clipPath = '';
    lightIn = false;
    // The orb pours into a small circle, which opens once to the pill's full size and then keeps it: only the
    // text types and erases inside (client, 3 Dec 2026). The pill closes again only when it hides (scrolled back up
    // to the orb); back from the light hero it is still open and the loop starts again from prompt 1.
    const now = performance.now(), size = pillSize();
    if (show === 0) { openT0 = 0; promptT0 = 0; } else if (!openT0) openT0 = now;
    if (openT0 && !promptT0) promptT0 = Math.max(now, openT0 + (RM ? 0 : OPEN_MS));
    const k = openT0 ? (RM ? 1 : ss(0, 1, (now - openT0) / OPEN_MS)) : 0;
    const minW = (size.h + (size.w - size.h) * k).toFixed(1) + 'px';
    bub.style.minHeight = size.h + 'px'; bub.classList.toggle('pfix', k > 0);   // pfix: keeps the open pill's shape between two prompts (CSS)
    // set as important: the page's CSS gives the pill a min-width with !important
    if (bub.dataset.mw !== minW) { bub.dataset.mw = minW; bub.style.setProperty('min-width', minW, 'important'); if (typeof window.scene1 === 'function') try { window.scene1(); } catch (e) {} }   // keep it centred while it opens
    if (promptT0 && now >= promptT0) typePrompt(); else if (promptTxt !== '') { promptTxt = ''; bt.textContent = ''; if (car) car.style.display = 'none'; }
  } else if (!lightIn) {
    // the light hero (the Kailo card): the pill becomes the question the card answers, the whole sentence, fixed
    // (the handover's rule, kept by the client on 3 Dec 2026); the page moves it into the card with the scroll
    lightIn = true; promptT0 = 0; promptTxt = null; bt.textContent = BUB_TEXT; if (car) car.style.display = 'none';
    bub.style.opacity = 1; bub.style.clipPath = ''; bub.style.removeProperty('min-width'); bub.dataset.mw = ''; bub.style.minHeight = ''; bub.classList.remove('pfix');
    if (typeof window.scene1 === 'function') try { window.scene1(); } catch (e) {}
    tallAgent(Pn);   // scene1 resets the Kailo panel's edges: set its extra height again
  }
};
function frame() {
  const dt = Math.min(clock.getDelta(), .05);
  t += dt * (RM ? .15 : 1);
  mx += (tx - mx) * Math.min(1, dt * 2.6); my += (ty - my) * .03;
  // look-around speed: a slow drift in the middle; toward the left or right edge the panorama turns
  // faster that way, easing in and out
  const edge = Math.min(1, Math.max(0, (Math.abs(mx) - .12) / .38)), eS = edge * edge * (3 - 2 * edge);
  const target = (RM ? .015 : .09) * (1 - eS) + Math.sign(mx) * eS * (RM ? .06 : .6);   // ~70 s per full turn at rest
  spinV += (target - spinV) * Math.min(1, dt * 2.2);
  spinA += spinV * dt * (RM ? .15 : 1);
  const rot = spinA;
  world.rotation.y = rot;
  U.uRot.value = rot; U.uT.value = t;
  const pre = window.__PRE || 0, Pn = typeof P !== 'undefined' ? P : 0;
  let gScreen = null;
  {
    // the violet orb pours into the speech bubble's shape; the solid bubble absorbs it; then the dust drifts back to the land
    // the bubble and the landscape form in the same moment; on the next scroll everything settles into the land behind the card
    // (how fast the dust follows the scroll: it used to trail it by about half a second on top of the page's own smooth scrolling, which read as the page being stuck; team feedback doc, task 8, FB-016)
    const back = ss(3, 30, Pn), k3 = Math.min(1, dt * 5);
    U.uForm.value += (ss(.02, .34, pre) * (1 - back) - U.uForm.value) * Math.min(1, dt * 4);   // land -> globe with the icon
    U.uMerge.value += (ss(.36, .58, pre) * (1 - back) - U.uMerge.value) * k3; // -> the violet orb, only passed through on the way
    U.uBub.value += (ss(.36, .58, pre) * (1 - back) - U.uBub.value) * k3;   // same moment as the merge: globe -> bubble in one single transition    // -> bubble + landscape together
    U.uBubUI.value = 0;
    if (window.__loaded && !window.__t0) window.__t0 = t;
    const tl = window.__t0 ? t - window.__t0 : -1;
    U.uTxtIn.value = 0; U.uTxtOut.value = 1;            // no particle headline: the real text simply fades in
    U.uIntro.value = ss(0, 3, tl);
    window.__txtShow = ss(.5, 2.1, tl);
    U.uTanY.value = Math.tan(camera.fov * Math.PI / 360); U.uAsp.value = camera.aspect;
    hiBg.style.opacity = (ss(.02, .3, pre) * (1 - ss(3, 30, Pn))).toFixed(3);
    U.uOrbA.value = t * .35; U.uLogoA.value = t * .7;   // the icon turns on its own axis, like the security turntable
    // the ground that hides the far side of the mountains sinks away gradually with the transition (no sudden see-through)
    depthMesh.visible = U.uForm.value < .99; depthMesh.position.y = -ss(0, .75, U.uForm.value) * 90;
    gScreen = { orb: U.uMerge.value * (1 - U.uBub.value), bubOn: ss(.5, .6, pre) * (1 - ss(2, 12, Pn)) };
  }
  const bob = 0;                              // no vertical motion
  camera.position.set(mx * 16, EYE, 0);                                  // pan: the camera glides sideways with the cursor                  // on a gentle rise above the valley floor
  camera.lookAt(mx * 110, EYE - 5, -160);                               // ...and looks toward that side
  camera.updateMatrixWorld();
  {
    // the globe sits underneath the headline (the text stays visible), centred where the bubble will appear
    // the globe with the turning icon forms big in the centre of the screen; as it becomes the smaller violet orb
    // it glides down to its place under the headline
    const r = cvs.getBoundingClientRect(), m = U.uMerge.value;
    const rSmall = Math.min(r.height * .17, r.width * .2), rBig = Math.min(r.height * .34, r.width * (r.width < 760 ? .42 : .3)), rPx = rBig + (rSmall - rBig) * m;
    const D = ORB_R / (rPx / r.height * 2 * Math.tan(camera.fov * Math.PI / 360)), wpp = 2 * D * Math.tan(camera.fov * Math.PI / 360) / r.height;
    const h2 = $('h2'), hb = h2 ? h2.getBoundingClientRect().bottom - r.top : r.height * .45;
    const bb0 = bub ? bub.getBoundingClientRect() : null;
    const lowX = bb0 ? bb0.left + bb0.width / 2 - r.left : r.width / 2;
    const lowY = Math.min(r.height - rSmall * 1.05, Math.max(hb + rSmall * 1.15, bb0 ? bb0.top + bb0.height / 2 - r.top : 0));
    const cy0 = (() => { if (r.width >= 760) return r.height / 2; const a = $('h1'), b2 = $('h2'); if (!a || !b2) return r.height / 2; const A = a.getBoundingClientRect(), B = b2.getBoundingClientRect(); return (A.top + B.bottom) / 2 - r.top; })();   // the globe forms behind the headline (phones: centred on the headline, which sits a little higher)
    const ocx = r.width / 2 + (lowX - r.width / 2) * m, ocy = cy0 + (lowY - cy0) * m;
    // as the orb pours into the bubble, the shape centres on the bubble and takes its exact size
    const bcx = bb0 ? bb0.left + bb0.width / 2 - r.left : ocx, bcy = bb0 ? bb0.top + bb0.height / 2 - r.top : ocy, ub = U.uBub.value;
    { const a = $('h1'), b2 = $('h2');
      if (a && b2) { const A = a.getBoundingClientRect(), B = b2.getBoundingClientRect();
        const x0 = Math.min(A.left, B.left) - r.left, x1 = Math.max(A.right, B.right) - r.left, y0 = Math.min(A.top, B.top) - r.top, y1 = Math.max(A.bottom, B.bottom) - r.top;
        U.uTxt.value.set(x0 / r.width * 2 - 1, 1 - y1 / r.height * 2, x1 / r.width * 2 - 1, 1 - y0 / r.height * 2); } }
    U.uOrbC.value.copy(atDepth(ocx / r.width, ocy / r.height, D, orbC));
    atDepth(bcx / r.width, bcy / r.height, D, U.uPillC.value);
    if (bb0) { U.uPillA.value = bb0.width * .5 * wpp; U.uPillB.value = bb0.height * .5 * wpp; }
    // violet glow: blooms with the violet orb and pulses; then it sits behind the bubble
    const b = bub ? bub.getBoundingClientRect() : null, orbPx = ORB_R * .8 / wpp, pulse = 1 + .07 * Math.sin(t * 2.3);
    const bo = gScreen.bubOn, ox = ocx, oy = ocy;
    const bx = b ? b.left + b.width / 2 - r.left : ox, by = b ? b.top + b.height / 2 - r.top : oy;
    // the glow is moved and sized with a transform only (no left/top/width/height): a size change on every frame
    // forces a layout of the pinned hero on every frame, which makes its content shake on iPhones while scrolling
    { const gs = (orbPx * 3.2 * (1 - bo) + (b ? b.height : 60) * 4 * bo) * pulse;
      if (!glow._t) { glow._t = 1; Object.assign(glow.style, { left: '0', top: '0', width: '400px', height: '400px', marginLeft: '-200px', marginTop: '-200px' }); }
      glow.style.transform = `translate3d(${(ox + (bx - ox) * bo).toFixed(2)}px,${(oy + (by - oy) * bo).toFixed(2)}px,0) scale(${(gs / 400).toFixed(4)})`;
      glow.style.opacity = (Math.max(gScreen.orb, bo) * (.75 + .25 * Math.sin(t * 2.3))).toFixed(3); }
  }
  if (window.__preHook) window.__preHook();
  if (Pn < 2) pointerOnLand();
  camera.updateMatrixWorld(); camera.matrixWorld.extractBasis(U.uCamR.value, U.uCamU.value, U.uCamF.value); U.uCamF.value.negate();
  const hr = host.getBoundingClientRect();
  if (hr.bottom > 0 && hr.top < innerHeight && !document.hidden) renderer.render(scene, camera);
  showPage();
  requestAnimationFrame(frame);
}
frame();
new ResizeObserver(() => {
  VW = Math.max(1, cvs.clientWidth); VH = Math.max(1, cvs.clientHeight);
  camera.aspect = VW / VH; camera.updateProjectionMatrix(); renderer.setSize(VW, VH, false);
}).observe(cvs);
