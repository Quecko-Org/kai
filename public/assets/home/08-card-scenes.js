/* Card hovers: the four animated frosted-coin scenes from kai-web-v2/icons-3d.html (deposit, twist, flow, growth),
   with its saved shading. One renderer; its canvas moves into the hovered card, behind the text. */
import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
RectAreaLightUniformsLib.init();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
RectAreaLightUniformsLib.init();

// reflection studio: a dark room with a few bright softbox strips, so metal shows strong light/dark bands (contrast)
const pmrem = new THREE.PMREMGenerator(renderer);
let envRT = null;
function buildEnv(P) {
  const room = new THREE.Scene(); room.background = new THREE.Color(P.envDark);
  const strip = (w, h, x, y, z, color, power, look = [0, 1, 0]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(...look); room.add(m); };
  strip(14, P.stripTopSize, 0, 5, -5, P.stripColor, P.stripTop);      // long strip high behind: bright line along the top edges
  strip(P.stripLeftSize, 7, -6, 2, 1, P.stripColor, P.stripLeft);    // tall strip left: bright band down the coin sides
  strip(0.6, 6, 6, 2, -1, P.stripColor, P.stripRight);               // thinner strip right
  strip(12, 2, 0, -1.5, 4, P.bounceColor, P.bounce);                 // teal bounce from the floor in front
  const old = envRT; envRT = pmrem.fromScene(room, P.envBlur);
  stages.forEach(st => st.scene.environment = envRT.texture);
  if (old) old.dispose();
}
const stages = [];

// ---------- the coin: one model, frosted glass ----------
const R = 0.62, T = 0.25, B = 0.03;      // thick coin, crisp edge (like the reference)
function coinProfile() {
  const h = T / 2, p = [];
  const arc = (cx, cy, a0, a1, n) => { for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; p.push(new THREE.Vector2(cx + Math.cos(a) * B, cy + Math.sin(a) * B)); } };
  p.push(new THREE.Vector2(0, -h), new THREE.Vector2(R - B, -h));
  arc(R - B, -h + B, -Math.PI / 2, 0, 8);
  arc(R - B, h - B, 0, Math.PI / 2, 8);
  p.push(new THREE.Vector2(0, h));
  return p;
}
const coinGeo = new THREE.LatheGeometry(coinProfile(), 128);

// sandblasted grain: bump + roughness variation, so the coins read frosted rather than clear
const noiseTex = (lo, hi) => { const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const img = g.createImageData(W, H);
  for (let k = 0; k < img.data.length; k += 4) { const n = lo + Math.random() * (hi - lo); img.data[k] = img.data[k + 1] = img.data[k + 2] = n; img.data[k + 3] = 255; }
  g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; return t; };
const frostRough = noiseTex(215, 255), frostBump = noiseTex(108, 148);
const coinMat = new THREE.MeshPhysicalMaterial({
  color: 0x9fcfcc,                                     // teal tint, not grey
  metalness: 0.75,                                     // metallic sheen; metal reflections take the teal colour
  transmission: 1, thickness: 0.55, ior: 1.85,          // high refraction: crystal rather than acrylic
  roughness: 0.42, roughnessMap: frostRough,
  attenuationColor: new THREE.Color(0x14555a), attenuationDistance: 0.9,   // deeper core = more contrast against the lit edges
  clearcoat: 0.25, clearcoatRoughness: 0.1,              // thin bright line on the rounded edge
  envMapIntensity: 1.0,                                // satin: no sharp reflections
  bumpMap: frostBump, bumpScale: 0.8,
  emissive: 0x135257, emissiveIntensity: 0.12,
  specularColor: new THREE.Color(0x9fdcd6),            // reflections take the teal too
});

// backdrop: opaque curved cyclorama with the teal glow rising from the floor (the glass glows from it)
// background: drawn on the curved backdrop (floor bending up into the wall); redrawn live from the panel
const cycCanvas = document.createElement('canvas'); cycCanvas.width = cycCanvas.height = 1024;
const cycTex = new THREE.CanvasTexture(cycCanvas); cycTex.colorSpace = THREE.SRGBColorSpace;
const rgba = (hex, a) => { const n = parseInt(String(hex).replace('#', ''), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; };   // straight from the hex (no colour-space conversion)
function drawBackground(B) {
  const W = 1024, H = 1024, g = cycCanvas.getContext('2d');
  g.fillStyle = B.bgBase; g.fillRect(0, 0, W, H);
  const glow = (x, y, rx, ry, stops) => { g.save(); g.translate(W * x, H * y); g.scale(1, ry / rx);
    const r = g.createRadialGradient(0, 0, 0, 0, 0, W * rx); stops.forEach(([o, col]) => r.addColorStop(Math.max(0, Math.min(1, o)), col));
    g.fillStyle = r; g.fillRect(-W * 4, -H * 8, W * 8, H * 16); g.restore(); };
  const k = 0, m = B.bgGlowSoftness;   // card hovers: plain backdrop, no white glow under the animation
  glow(B.bgGlowX, B.bgGlowY, B.bgGlowWidth, B.bgGlowHeight,
    [[0, rgba(B.bgGlowColor, .95 * k)], [m, rgba(B.bgGlowMid, .5 * k)], [m + (1 - m) * .58, rgba(B.bgBase, .2 * k)], [1, rgba(B.bgBase, 0)]]);
  if (false && B.bgHighlight > 0) glow(B.bgGlowX, B.bgHighlightY, B.bgHighlightWidth, B.bgHighlightHeight,
    [[0, rgba(B.bgHighlightColor, B.bgHighlight)], [1, rgba(B.bgHighlightColor, 0)]]);
  cycTex.needsUpdate = true;
  document.documentElement.style.setProperty('--cell-bg', B.bgBase);
}
const cycGeo = (() => {
  const W = 26, front = 6, flat = 8, rad = 2.5, up = 10, segs = 60, cols = 2;
  const L = flat + Math.PI * rad / 2 + up, pos = [], uv = [], idx = [];
  for (let j = 0; j <= segs; j++) {
    const d = j / segs * L; let y, z;
    if (d < flat) { y = 0; z = front - d; }
    else if (d < flat + Math.PI * rad / 2) { const a = (d - flat) / rad; y = rad - Math.cos(a) * rad; z = front - flat - Math.sin(a) * rad; }
    else { y = rad + (d - flat - Math.PI * rad / 2); z = front - flat - rad; }
    for (let i = 0; i <= cols; i++) { pos.push(-W / 2 + W * i / cols, y, z); uv.push(i / cols, d / L); }
  }
  for (let j = 0; j < segs; j++) for (let i = 0; i < cols; i++) { const a = j * (cols + 1) + i, b = a + cols + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); return geo; })();

function makeStage() {
  const scene = new THREE.Scene();
  scene.environment = envRT ? envRT.texture : null; scene.environmentIntensity = 1.0;
  scene.add(new THREE.Mesh(cycGeo, new THREE.MeshBasicMaterial({ map: cycTex, side: THREE.DoubleSide })));
  const hemi = new THREE.HemisphereLight(0x164046, 0x2f7a7a, 0.6); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xbfe6e2, 0.75);
  key.position.set(-0.8, 7, -4.5);                       // from behind and above
  key.castShadow = false;                                // (was off by accident until now; switch on in the panel)
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 10; key.shadow.bias = -0.0005;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 16 });
  scene.add(key);
  const under = new THREE.RectAreaLight(0x6cc2bb, 5, 8, 1.6); under.position.set(0, 0.02, 1.4); under.lookAt(0, 3, 1.4); scene.add(under);
  const fill = new THREE.RectAreaLight(0x9fd4d0, 0.5, 6, 4); fill.position.set(0.6, 2.4, 6); fill.lookAt(0, 1.2, 0); scene.add(fill);   // soft front fill: even, milky glow like the reference
  const rim = new THREE.RectAreaLight(0xc8f0ec, 22, 9, 1.6); rim.position.set(0, 1.5, -3.6); rim.lookAt(0, 1.2, 0);   // behind, at coin height: lights the edges, not the tops
  scene.add(rim); rim.intensity = 0;                     // (was never added by accident until now; raise in the panel)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.ShadowMaterial({ color: 0x000507, opacity: 0.32 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.002; floor.receiveShadow = true; scene.add(floor);
  const camera = new THREE.PerspectiveCamera(24, 16 / 9, 0.1, 40);
  camera.position.set(0, 1.75, 5.6); camera.lookAt(0, 0.95, 0);
  const st = { scene, camera, lights: { hemi, key, under, fill, rim }, floor };
  stages.push(st);
  return st;
}
function coin(scene) { const m = new THREE.Mesh(coinGeo, coinMat); m.castShadow = m.receiveShadow = true; scene.add(m); return m; }

// ---------- motion: like the reference - floating coins wobble the way a tossed coin settles ----------
// A coin's tilt keeps its size but the direction it leans slowly circles round (precession), the lean
// itself swells and eases, and it bobs a little. Stacked coins sit still with tiny misalignments.
const GAP = 0.003, STEP = T + GAP;                   // coins rest on each other (touching)
const yAxis = new THREE.Vector3(0, 1, 0), axis = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
const M = { wobble: 1, lift: 1, speed: 1 };              // motion multipliers (panel)
function wobble(c, t, { tilt, rate, seed = 0, swell = 0.25 }) {
  tilt *= M.wobble;
  const dir = t * rate + seed;                                         // lean direction circles round
  const lean = tilt * (1 - swell + swell * Math.sin(t * Math.abs(rate) * 0.63 + seed * 1.7));
  axis.set(Math.cos(dir), 0, Math.sin(dir));
  qa.setFromAxisAngle(axis, lean); qb.setFromAxisAngle(yAxis, t * 0.12 + seed);
  c.quaternion.copy(qa).multiply(qb);
  return dir;
}
const easeInOut = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) - 0.5; };   // stable tiny offsets
function settled(c, i, x = 0) {                                        // a coin resting in a stack: almost aligned
  c.position.x = x + rnd(i, 1) * 0.03; c.position.z = rnd(i, 2) * 0.03;
  c.rotation.set(rnd(i, 3) * 0.012, rnd(i, 4) * 3, rnd(i, 5) * 0.012);
}
// upward motion: a lift travels up through a stack - the gap under each coin opens and closes in turn,
// pushing every coin above it up, so the whole stack ripples upward and settles, again and again
function lift(i, t, { amp = 0.14, period = 3.2, lag = 0.22, width = 0.42 } = {}) {
  let y = 0;
  for (let k = 1; k <= i; k++) {
    const p = (((t - k * lag) / period) % 1 + 1) % 1;
    if (p < width) { const s = Math.sin(p / width * Math.PI); y += amp * M.lift * s * s; }
  }
  return y;
}
// contact: coins are solid. Going up a stack, a coin's lowest point (from its tilt and size) must stay above
// the highest point of the coin below it; if not, it gets pushed up - so a rising or tipping coin shoves
// the ones above it instead of passing through them.
// Exact disc-on-disc contact: sample the rim of the upper coin's underside against the lower coin's top face,
// and the rim of the lower coin's top against the upper coin's underside; lift the upper coin by the deepest overlap.
const nU = new THREE.Vector3(), nL = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), pt = new THREE.Vector3(), ctr = new THREE.Vector3();
const RIM = 32;
function face(c, sign, n, out) { n.set(0, 1, 0).applyQuaternion(c.quaternion); return out.copy(c.position).addScaledVector(n, sign * T / 2); }
function planeY(o, n, x, z) { return o.y - (n.x * (x - o.x) + n.z * (z - o.z)) / n.y; }
function penetration(lo, up) {
  const oL = face(lo, +1, nL, new THREE.Vector3()), oU = face(up, -1, nU, new THREE.Vector3());
  const rL = R * lo.scale.x, rU = R * up.scale.x;
  let worst = -Infinity;
  const ring = (o, n, r, fn) => {                                     // points round a face rim
    e1.set(1, 0, 0).addScaledVector(n, -n.x).normalize(); e2.crossVectors(n, e1);
    for (let k = 0; k < RIM; k++) { const a = k / RIM * Math.PI * 2; pt.copy(o).addScaledVector(e1, Math.cos(a) * r).addScaledVector(e2, Math.sin(a) * r); fn(pt); }
    fn(pt.copy(o));
  };
  // upper coin's underside rim vs lower coin's top face
  ring(oU, nU, rU, p => { if (Math.hypot(p.x - oL.x, p.z - oL.z) <= rL) worst = Math.max(worst, planeY(oL, nL, p.x, p.z) - p.y); });
  // lower coin's top rim vs upper coin's underside
  ring(oL, nL, rL, p => { if (Math.hypot(p.x - oU.x, p.z - oU.z) <= rU) worst = Math.max(worst, p.y - planeY(oU, nU, p.x, p.z)); });
  return worst;
}
function solid(stack, minGap = 0.003) {
  for (let k = 1; k < stack.length; k++) {
    const pen = penetration(stack[k - 1], stack[k]);
    if (pen > -minGap) stack[k].position.y += pen + minGap;
  }
}
const frameCam = (s, d, y, look) => { s.d = d; s.cy = y; s.look = look; };
function drift(s, t) {                       // slow push-in and a few degrees of orbit
  const a = Math.sin(t * 0.16) * 0.1, d = s.d * (1 - 0.035 * (0.5 - 0.5 * Math.cos(t * 0.21)));
  s.camera.position.set(Math.sin(a) * d, s.cy, Math.cos(a) * d);
  s.camera.lookAt(0, s.look, 0);
}

// 1 · Deposit: a short stack, three coins hanging above it, each wobbling like a tossed coin
function deposit() {
  const s = makeStage(), coins = [];
  for (let i = 0; i < 6; i++) coins.push(coin(s.scene));
  frameCam(s, 7.6, 1.85, 1.45);
  const top = T / 2 + 2 * STEP;
  const fl = [{ dy: 0.3, tilt: 0.05, rate: 0.5, seed: 0.4 }, { dy: 0.85, tilt: 0.13, rate: -0.42, seed: 2.1 }, { dy: 1.42, tilt: 0.22, rate: 0.36, seed: 4.0 }];
  s.update = t => {
    drift(s, t);
    coins.forEach((c, i) => {
      const up = lift(i, t, { amp: 0.15 });
      if (i < 3) { settled(c, i); c.position.y = T / 2 + i * STEP + up; return; }
      const f = fl[i - 3];
      wobble(c, t, { ...f, tilt: f.tilt * 1.35 + up * 0.5 });
      c.position.set(Math.sin(t * 0.37 + f.seed) * 0.03, top + f.dy + up + Math.sin(t * 0.8 + f.seed) * 0.05, Math.cos(t * 0.31 + f.seed) * 0.02);
    });
    solid(coins);
  };
  return s;
}

// 2 · Twist: a leaning spiral - every coin tips the opposite way to the one below and wobbles on its own
function twist() {
  const s = makeStage(), n = 7, coins = [];
  for (let i = 0; i < n; i++) coins.push(coin(s.scene));
  frameCam(s, 8.6, 2.05, 1.75);
  s.update = t => {
    drift(s, t);
    coins.forEach((c, i) => {
      if (i === 0) { settled(c, 0); c.position.y = T / 2; return; }
      const up = lift(i, t, { amp: 0.12, period: 3.6 });
      // neighbours lean in step, each turned ~145 degrees from the one below, so the spiral zigzags and never collides
      const dir = wobble(c, t, { tilt: 0.2 + i * 0.01, rate: 0.24, seed: i * 2.55, swell: 0.15 });
      const off = 0.13 + i * 0.012;                                     // a coin leaning one way rests shifted the other way
      c.position.set(-Math.sin(dir) * off, T / 2 + i * T * 0.9 + up + Math.sin(t * 0.7 + i) * 0.015, Math.cos(dir) * off * 0.6);
    });
    solid(coins);
  };
  return s;
}

// 3 · Flow: a column of coins that swells wider through the middle and narrows again, while the whole column
// slowly turns round its vertical axis. Every coin sits a little off-centre, so the turn is visible.
function flow() {
  const s = makeStage(), n = 9, coins = [];
  for (let i = 0; i < n; i++) coins.push(coin(s.scene));
  frameCam(s, 7.8, 1.85, 1.45);
  const hour = [1.5, 1.2, 0.85, 0.7, 0.62, 0.7, 0.88, 1.1, 1.3];       // narrow middle (rest)
  const wide = [1.0, 1.15, 1.32, 1.46, 1.52, 1.46, 1.32, 1.15, 1.0];    // wide middle (swollen)
  const off = coins.map((_, i) => ({ r: 0.06 + ((i * 37) % 5) * 0.022, a: i * 2.1 + rnd(i, 9) * 1.5 }));   // fixed, uneven offsets
  s.update = t => {
    drift(s, t);
    const swell = 0.5 - 0.5 * Math.cos(t * 0.55);                       // 0 = hourglass, 1 = wide middle
    const turn = t * 0.35;                                              // whole column turns round its axis
    coins.forEach((c, i) => {
      const sc = hour[i] + (wide[i] - hour[i]) * easeInOut(swell);
      c.scale.set(sc, 1, sc);
      const ang = off[i].a + turn;
      c.position.set(Math.cos(ang) * off[i].r, T / 2 + i * STEP + lift(i, t, { amp: 0.06, period: 4.2, lag: 0.18 }), Math.sin(ang) * off[i].r);
      // a slight lean away from the axis, turning with the column, plus a little tossed wobble
      wobble(c, t, { tilt: 0.03 + off[i].r * 0.35, rate: 0.35, seed: ang - t * 0.35 + i, swell: 0.3 });
    });
    solid(coins);
  };
  return s;
}

// 4 · Growth: three stacks of 3, 5 and 8; the top coin of each floats just above and wobbles slightly
function growth() {
  const s = makeStage(), H = [3, 5, 8], X = [-1.45, 0, 1.45], cols = [];
  H.forEach(h => { const cs = []; for (let i = 0; i < h; i++) cs.push(coin(s.scene)); cols.push(cs); });
  frameCam(s, 8.4, 1.7, 1.3);
  s.update = t => {
    drift(s, t);
    cols.forEach((cs, j) => cs.forEach((c, i) => {
      c.scale.set(0.9, 1, 0.9);
      const y = T / 2 + i * STEP + lift(i, t - j * 0.7, { amp: 0.11, period: 3.6, lag: 0.16 });
      if (i < cs.length - 1) { settled(c, j * 10 + i, X[j]); c.position.y = y; return; }
      wobble(c, t, { tilt: 0.08, rate: 0.4 - j * 0.12, seed: j * 1.9 });
      c.position.set(X[j] + Math.sin(t * 0.33 + j) * 0.02, y + 0.08 + Math.sin(t * 0.85 + j * 1.3) * 0.04, 0);
    }));
    cols.forEach(cs => solid(cs));
  };
  return s;
}

const DEFAULTS = {                                   // the look tamara set in the panel (13 Nov)
  color: "#426761",
  metalness: 0.86,
  roughness: 0.39,
  transmission: 1,
  ior: 2.333,
  thickness: 1.35,
  attenuationColor: "#7d7d7d",
  attenuationDistance: 1.13,
  clearcoat: 1,
  clearcoatRoughness: 0.38,
  specularColor: "#7ed6dd",
  specularIntensity: 0.6,
  envMapIntensity: 0.95,
  emissive: "#000000",
  emissiveIntensity: 0.59,
  bumpScale: 0.74,
  iridescence: 0.68,
  sheen: 0.27,
  sheenColor: "#232523",
  envDark: "#011c23",
  stripColor: "#000000",
  stripTop: 11.7,
  stripTopSize: 2.85,
  stripLeft: 12.8,
  stripLeftSize: 3.4,
  stripRight: 11.2,
  bounceColor: "#226c91",
  bounce: 1.6,
  envBlur: 0.02,
  bgBase: "#0b2e30",   // card hovers: dark teal (was blue #031c26)
  bgGlowColor: "#ffffff",
  bgGlowMid: "#344346",
  bgGlowStrength: 0.91,
  bgGlowSoftness: 0.63,
  bgGlowX: 0.5,
  bgGlowY: 0.6,
  bgGlowWidth: 0.42,
  bgGlowHeight: 0.22,
  bgHighlight: 0,
  bgHighlightColor: "#3b4e4e",
  bgHighlightY: 0.41,
  bgHighlightWidth: 0.19,
  bgHighlightHeight: 0.055,
  rim: 10,
  rimColor: "#90a9bb",
  key: 0.75,
  keyColor: "#5f8c86",
  fill: 0.5,
  under: 5,
  underColor: "#ababab",
  hemi: 0.6,
  hemiSky: "#53939d",
  hemiGround: "#2f5050",
  shadows: false,
  shadowOpacity: 0.32,
  exposure: 1.67,
  grain: 0.045,
  vignette: 0.39,
  wobble: 1.24,
  lift: 1.68,
  speed: 1.46,
};
const P = { ...DEFAULTS };
function apply() {
  const m = coinMat;
  m.color.set(P.color); m.metalness = P.metalness; m.roughness = P.roughness; m.transmission = P.transmission;
  const frosted = P.bumpScale > 0; if (!!m.roughnessMap !== frosted || !!m.bumpMap !== frosted) { m.roughnessMap = frosted ? frostRough : null; m.bumpMap = frosted ? frostBump : null; m.needsUpdate = true; }
  m.ior = P.ior; m.thickness = P.thickness; m.attenuationColor.set(P.attenuationColor); m.attenuationDistance = P.attenuationDistance;
  m.clearcoat = P.clearcoat; m.clearcoatRoughness = P.clearcoatRoughness; m.specularColor.set(P.specularColor);
  m.specularIntensity = P.specularIntensity; m.envMapIntensity = P.envMapIntensity; m.emissive.set(P.emissive);
  m.emissiveIntensity = P.emissiveIntensity; m.bumpScale = P.bumpScale; m.iridescence = P.iridescence;
  m.sheen = P.sheen; m.sheenColor.set(P.sheenColor);
  for (const st of stages) {
    const L = st.lights;
    L.rim.intensity = P.rim; L.rim.color.set(P.rimColor); L.key.intensity = P.key; L.key.color.set(P.keyColor);
    L.fill.intensity = P.fill; L.under.intensity = P.under; L.under.color.set(P.underColor);
    L.hemi.intensity = P.hemi; L.hemi.color.set(P.hemiSky); L.hemi.groundColor.set(P.hemiGround);
    L.key.castShadow = P.shadows || !!st.cardShadows; st.floor.material.opacity = st.cardShadows ? 0.45 : P.shadowOpacity;   // the glass cards scene keeps its shadows
  }
  drawBackground(P);
  renderer.toneMappingExposure = P.exposure;
  M.wobble = P.wobble; M.lift = P.lift; M.speed = P.speed;
}

/* Set 2 scenes from kai-web-v2/icons-3d-set2.html: coin orbit, bank cards, bars, rising bars */
// ---------- Set 2: same coin, shading, light and calm motion as the coin icons ----------
const glassMesh = (geo, scene) => { const m = new THREE.Mesh(geo, coinMat); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };

// 1 · Orbit: seven coins in a loose ring around a larger centre coin; the ring turns slowly, each coin tumbles a little
function orbit() {
  const s = makeStage();
  frameCam(s, 10.2, 3.0, 2.75);
  const centre = coin(s.scene); centre.scale.set(1.25, 1, 1.25);
  const N = 7, ring = [];
  for (let i = 0; i < N; i++) { const c = coin(s.scene); c.scale.set(0.82, 1, 0.82); ring.push({ c, a: i / N * Math.PI * 2 + rnd(i, 1) * 0.35, r: 1.75 + rnd(i, 2) * 0.25, seed: i * 1.7 }); }
  const OY = 2.75;                                                                   // ring centre height: the lowest coin stays well above the floor
  const tiltRing = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 1.15);   // ring stands up toward the camera
  const v = new THREE.Vector3();
  s.update = t => {
    drift(s, t);
    const spin = t * 0.12;
    centre.position.set(0, OY + Math.sin(t * 0.6) * 0.04, 0);
    wobble(centre, t, { tilt: 0.85, rate: 0.18, seed: 0.3, swell: 0.08 });             // big coin shown mostly face-on, slow turn
    ring.forEach(o => {
      const a = o.a + spin;
      v.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r).applyQuaternion(tiltRing);
      o.c.position.set(v.x, OY + v.y + Math.sin(t * 0.8 + o.seed) * 0.04, v.z);
      wobble(o.c, t, { tilt: 0.7 + rnd(o.seed, 3) * 0.5, rate: 0.35 + rnd(o.seed, 4) * 0.2, seed: o.seed, swell: 0.2 });
    });
  };
  return s;
}

// 2 · Cards: four thin glass cards fanned from one corner; the fan slowly opens and closes
function cards() {
  const s = makeStage();
  s.cardShadows = true;
  s.lights.key.shadow.mapSize.set(2048, 2048); s.lights.key.shadow.normalBias = 0.02; s.lights.key.shadow.radius = 6;
  frameCam(s, 8.0, 1.9, 1.7);
  // bank card (ISO ID-1): 85.60 x 53.98 mm, corner radius 3.18 mm, scaled to 2.6 wide; thin with a fine edge bevel
  const CW = 2.6, CH = CW * 53.98 / 85.6, CR = CW * 3.18 / 85.6, CT = 0.03, BV = 0.007;
  const outline = new THREE.Shape(), hw = CW / 2 - BV, hh = CH / 2 - BV, r = CR - BV;
  outline.moveTo(-hw + r, -hh); outline.lineTo(hw - r, -hh); outline.quadraticCurveTo(hw, -hh, hw, -hh + r);
  outline.lineTo(hw, hh - r); outline.quadraticCurveTo(hw, hh, hw - r, hh); outline.lineTo(-hw + r, hh);
  outline.quadraticCurveTo(-hw, hh, -hw, hh - r); outline.lineTo(-hw, -hh + r); outline.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  const geo = new THREE.ExtrudeGeometry(outline, { depth: CT - 2 * BV, bevelEnabled: true, bevelThickness: BV, bevelSize: BV, bevelSegments: 3, curveSegments: 10 });
  geo.translate(0, 0, -(CT - 2 * BV) / 2); geo.computeVertexNormals();
  const pivot = new THREE.Group(); pivot.position.set(-1.25, 0.55, 0.4); s.scene.add(pivot);
  const cs = [];
  const jit = [0, 1, 2, 3].map(i => i === 0 ? [0, 0, 0] : [rnd(i, 21) * 0.36, rnd(i, 22) * 0.24, rnd(i, 23) * 0.16]);   // x, y shift and turn per card
  for (let i = 0; i < 4; i++) { const holder = new THREE.Group(); pivot.add(holder); const m = glassMesh(geo, s.scene); s.scene.remove(m); holder.add(m); m.position.set(CW / 2, CH / 2, 0); cs.push(holder); }
  s.update = t => {
    drift(s, t);
    const open = 0.5 + 0.5 * Math.sin(t * 0.5);                                       // fan breathes open and closed
    pivot.rotation.set(-1.05 + Math.sin(t * 0.3) * 0.04, 0.0, 0.32 + Math.sin(t * 0.21) * 0.05);   // cards lie tipped back, so layers stack upward
    pivot.position.y = 0.55 + Math.sin(t * 0.6) * 0.04;
    cs.forEach((h, i) => {                                                             // cards separate in height: each lifts above the one below
      // each card slightly off the one below: its own small shift and turn (stays in its own layer, so no contact)
      const j = jit[i], drift = Math.sin(t * 0.35 + i * 1.7);
      h.rotation.z = 0.035 * i + j[2] + drift * 0.012;
      h.position.x = j[0] + drift * 0.02; h.position.y = j[1];
      h.position.z = i * (0.1 + open * 0.38);    // layers lift apart along their thickness (= upward), then close again                                                      // parallel planes 0.11 apart: they never touch
    });
  };
  return s;
}

// bar helper: square glass bars that grow from the floor
function barSet(s, heights) {
  const unit = new RoundedBoxGeometry(1, 1, 1, 4, 0.03);
  return heights.map((h, j) => { const m = glassMesh(unit, s.scene); m.scale.set(0.95, h, 0.95); m.position.set((j - 1) * 1.35, h / 2, 0); return { m, h }; });
}

// 3 · Bars: three rising glass bars; their heights breathe gently in sequence
function bars() {
  const s = makeStage();
  frameCam(s, 8.2, 1.9, 1.05);
  const B = barSet(s, [0.7, 1.25, 2.0]);
  s.update = t => {
    drift(s, t);
    // slow camera pan from left to right across the bars, easing back (about 12 s each way)
    const pan = Math.sin(t * 0.26 - Math.PI / 2);                                   // starts on the left
    s.camera.position.x += pan * 1.4;
    s.camera.lookAt(pan * 0.45, s.look, 0);
    B.forEach((b, j) => { const h = b.h * (1 + Math.sin(t * 0.7 - j * 0.9) * 0.06); b.m.scale.y = h; b.m.position.y = h / 2; });
  };
  s.scene.rotation.y = -0.35;
  return s;
}

// 4 · Rise: the same bars grow up from the floor one after another, hold, then settle back down
function rise() {
  const s = makeStage();
  frameCam(s, 8.2, 1.9, 1.05);
  const B = barSet(s, [0.7, 1.25, 2.0]);
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  s.update = t => {
    drift(s, t);
    const P = 7, l = t % P;
    B.forEach((b, j) => {
      const up = ease((l - 0.3 - j * 0.45) / 1.4), down = ease((l - 5.4 - (2 - j) * 0.2) / 1.2);
      const h = Math.max(0.04, b.h * (0.12 + 0.88 * up * (1 - down * 0.88)));
      b.m.scale.y = h; b.m.position.y = h / 2;
    });
  };
  s.scene.rotation.y = -0.2;
  return s;
}

buildEnv(P);
/* Set 4 for the six main product cards (#grid): tamara's flat icons in 3D, from kai-web-v2/icons-3d-set4.html,
   with her set 4 shading (kai-web-v2/styles/icons-set4-style.json). Kept in its own scope with its own material,
   so the other card scenes keep their look. */
const P4 = {"color":"#253c38","metalness":0.9,"roughness":0.4,"transmission":1,"ior":2.333,"thickness":3,"attenuationColor":"#7d7d7d","attenuationDistance":3.66,"clearcoat":0,"clearcoatRoughness":1,"specularColor":"#7ed6dd","specularIntensity":0.87,"envMapIntensity":1.38,"emissive":"#000000","emissiveIntensity":0,"bumpScale":1.25,"iridescence":0.59,"sheen":0.54,"sheenColor":"#232523","envDark":"#011c23","stripColor":"#000000","stripTop":11.7,"stripTopSize":2.85,"stripLeft":12.8,"stripLeftSize":3.4,"stripRight":11.2,"bounceColor":"#226c91","bounce":1.6,"envBlur":0.02,"bgBase":"#031c26","bgGlowColor":"#ffffff","bgGlowMid":"#25383c","bgGlowStrength":0.59,"bgGlowSoftness":0.68,"bgGlowX":0.455,"bgGlowY":0.58,"bgGlowWidth":1.23,"bgGlowHeight":0.21,"bgHighlight":0,"bgHighlightColor":"#3b4e4e","bgHighlightY":0.17,"bgHighlightWidth":0.21,"bgHighlightHeight":0.04,"rim":10,"rimColor":"#90a9bb","key":0.75,"keyColor":"#5f8c86","fill":0.5,"under":5,"underColor":"#ababab","hemi":0.6,"hemiSky":"#53939d","hemiGround":"#2f5050","shadows":false,"shadowOpacity":0.5,"exposure":1.67,"grain":0.045,"vignette":0.39,"wobble":1.24,"lift":1.68,"speed":1.46,"seeThrough":false,"opacity":1};
const set4 = ((outerCoin) => {
const coinMat = outerCoin.clone();
// ---------- Set 4: tamara's six flat icons, the exact shapes extruded into 3D, in the coin-icon material ----------
// Light parts use the coin material; the dark teal parts (arrows, stripes, back cards, wicks) use a darker copy of it.
// Shapes are traced from the reference image in pixels and scaled by K; each icon faces the camera, turned a little.
// Each icon has its own subject-linked animation (see README).
const glassMesh = (geo, parent, mat = coinMat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
const darkMat = coinMat.clone(), lightMat = coinMat.clone();
function syncDark() {
  // light parts: the coin material with a deeper inside, so faces glow pale like the coin faces in the coin icons
  lightMat.copy(coinMat); lightMat.attenuationDistance = coinMat.attenuationDistance; lightMat.needsUpdate = true;
  // dark teal parts: the coin material as it is, a shade darker
  darkMat.copy(coinMat); darkMat.color.copy(coinMat.color).multiplyScalar(0.7); darkMat.needsUpdate = true;
}
const K = 0.0085;                                    // reference pixels -> scene units
const DEPTH = 0.25, BV = 0.03;                        // coin thickness, soft edge
const ICON_CAM = [7.8, 1.85, 1.3];

// a flat shape extruded to a solid, centred on z
function solid2d(shape, depth = DEPTH, bevel = BV) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: Math.max(0.001, depth - 2 * bevel), bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 4, curveSegments: 32 });
  g.translate(0, 0, -(depth - 2 * bevel) / 2); g.computeVertexNormals(); return g;
}
// rounded rectangle centred at (cx, cy); corners can be turned off (tl, tr, br, bl)
function rrect(cx, cy, w, h, r, [tl, tr, br, bl] = [1, 1, 1, 1]) {
  const s = new THREE.Shape(), x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
  s.moveTo(x0 + (bl ? r : 0), y0);
  s.lineTo(x1 - (br ? r : 0), y0); if (br) s.quadraticCurveTo(x1, y0, x1, y0 + r);
  s.lineTo(x1, y1 - (tr ? r : 0)); if (tr) s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + (tl ? r : 0), y1); if (tl) s.quadraticCurveTo(x0, y1, x0, y1 - r);
  s.lineTo(x0, y0 + (bl ? r : 0)); if (bl) s.quadraticCurveTo(x0, y0, x0 + r, y0);
  return s;
}
// a chevron arrow (one piece): tip at (tx, ty), pointing right (dir 1) or left (dir -1);
// t = stroke width, a = how far each arm reaches back from the tip, L = total length from the tip
function arrowShape(tx, ty, dir, t, a, L) {
  const q = t / (2 * Math.SQRT2), c = t / Math.SQRT2;
  const pts = [[-a - q, a - q], [-a + q, a + q], [c, 0], [-a + q, -a - q], [-a - q, -a + q], [-c - t / 2, -t / 2], [-L, -t / 2], [-L, t / 2], [-c - t / 2, t / 2]];
  const p = pts.map(([x, y]) => new THREE.Vector2(tx + dir * x, ty + y));
  if (dir < 0) p.reverse();                           // mirrored: keep the winding the same
  return new THREE.Shape(p);
}
// reference pixel -> scene point, relative to an icon centre (px, py)
const P2 = (cx, cy) => (x, y) => [(x - cx) * K, -(y - cy) * K];
function iconStage(turn = -0.32) {
  const s = makeStage(); s.cardShadows = true;
  s.lights.key.shadow.mapSize.set(2048, 2048); s.lights.key.shadow.normalBias = 0.02; s.lights.key.shadow.radius = 6;
  frameCam(s, ...ICON_CAM);
  const g = new THREE.Group(); g.position.y = 1.3; g.rotation.set(0.12, turn, 0); s.scene.add(g);
  s.update = t => drift(s, t);
  return [s, g];
}

// The five flat icons, straight from tamara's PDFs (Group 157-161): every piece keeps its exact outline.
// Light pieces = coin material, dark teal pieces = the darker copy. Pieces painted later in the PDF sit a little
// in front of earlier ones, so a dark arrow drawn over the card stands just proud of its face.
const PDF = {"exchange":[{"d":0,"p":[["M",6.2089,78.0],["C",6.2089,84.0751,11.1337,89.0,17.2089,89.0],["L",117.2089,89.0],["C",123.284,89.0,128.2089,84.0751,128.2089,78.0],["L",128.2089,11.0],["C",128.2089,4.9249,123.284,0.0,117.2089,0.0],["L",17.2089,0.0],["C",11.1337,0.0,6.2089,4.9249,6.2089,11.0],["L",6.2089,78.0],["Z"]]},{"d":1,"a":1,"p":[["M",19.183318222140393,45.1699],["L",32.0341,58.2676],["L",22.1903,67.9258],["L",4.6044,50.001],["C",-1.5348,43.7436,-1.5348,33.7231,4.6044,27.4658],["L",22.1903,9.542],["L",32.0341,19.2002],["L",20.084993207355584,31.3789],["L",78.5958,31.3789],["L",78.5958,45.1699],["Z"]]},{"d":1,"a":1,"p":[["M",100.33277473973153,69.9922],["L",88.3836,82.1709],["L",98.2274,91.8291],["L",115.8133,73.9053],["C",121.9526,67.648,121.9525,57.6274,115.8133,51.3701],["L",98.2274,33.4453],["L",88.3836,43.1035],["L",101.23445485220768,56.2012],["L",41.8219,56.2012],["L",41.8219,69.9922],["Z"]]}],"wallet":[{"d":0,"p":[["M",53.6503,85.9051],["C",49.9949,78.1644,40.7566,74.8525,33.0159,78.5079],["C",25.2751,82.1633,21.9633,91.4016,25.6186,99.1423],["C",29.274,106.8831,38.5123,110.1949,46.2531,106.5396],["C",53.9938,102.8842,57.3057,93.6459,53.6503,85.9051],["Z"]]},{"d":1,"p":[["M",15.382,81.3159],["L",109.4226,73.368],["L",105.0932,22.1423],["L",11.0526,30.0902],["L",15.382,81.3159],["Z"]]},{"d":0,"p":[["M",1.5789,71.0527],["L",60.3947,71.0527],["L",119.2105,71.0527],["L",119.2105,11.8422],["C",119.2105,5.302,113.9086,0.0001,107.3684,0.0001],["L",13.421,0.0001],["C",6.8808,0.0001,1.5789,5.302,1.5789,11.8422],["L",1.5789,71.0527],["Z"]]},{"d":1,"p":[["M",0.0,52.1582],["L",119.0,52.1582],["L",119.0,38.1582],["L",0.0,38.1582],["L",0.0,52.1582],["Z"]]},{"d":0,"p":[["M",83.0423,107.1699],["C",79.5566,99.7883,70.7469,96.6302,63.3654,100.1159],["C",55.9839,103.6016,52.8257,112.4113,56.3114,119.7928],["C",59.7972,127.1743,68.6068,130.3325,75.9883,126.8467],["C",83.3698,123.361,86.528,114.5514,83.0423,107.1699],["Z"]]}],"pie":[{"d":0,"p":[["M",124.0001,62.0],["C",124.0001,48.2955,119.4594,34.9771,111.0879,24.1267],["C",102.7163,13.2763,90.9857,5.5053,77.7296,2.0285],["C",64.4734,-1.4484,50.4388,-0.4352,37.8195,4.9097],["C",25.2003,10.2546,14.7075,19.6299,7.9813,31.5703],["C",1.255,43.5106,-1.3255,57.3431,0.643,70.9055],["C",2.6114,84.4679,9.018,96.9959,18.8613,106.5314],["C",28.7045,116.0668,41.4297,122.0722,55.0478,123.609],["C",68.6659,125.1457,82.4094,122.1271,94.1301,115.0251],["L",62.0001,62.0],["L",124.0001,62.0],["Z"]]},{"d":0,"p":[["M",105.8407,105.8406],["C",111.3847,100.2966,115.8269,93.7512,118.9317,86.5517],["L",62.0001,62.0],["L",105.8407,105.8406],["Z"]]}],"cards":[{"d":0,"p":[["M",5.6158,93.3961],["L",100.895,129.2362],["C",103.9966,130.4029,107.4566,128.8344,108.6233,125.7328],["L",128.5988,72.629],["C",129.7654,69.5275,128.1969,66.0674,125.0954,64.9008],["L",29.8161,29.0607],["C",26.7146,27.894,23.2545,29.4625,22.0878,32.564],["L",2.1124,85.6678],["C",0.9457,88.7694,2.5142,92.2294,5.6158,93.3961],["Z"]]},{"d":1,"p":[["M",6.5764,80.8416],["L",104.2461,109.5344],["C",107.4255,110.4684,110.76,108.6482,111.694,105.4689],["L",127.686,51.0327],["C",128.62,47.8534,126.7998,44.5189,123.6204,43.5848],["L",25.9507,14.892],["C",22.7713,13.958,19.4368,15.7782,18.5028,18.9576],["L",2.5108,73.3937],["C",1.5768,76.573,3.397,79.9076,6.5764,80.8416],["Z"]]},{"d":0,"p":[["M",7.7933,68.2157],["L",106.7254,92.1967],["C",109.9458,92.9773,113.1893,90.9994,113.97,87.779],["L",127.3357,32.6393],["C",128.1164,29.4188,126.1385,26.1753,122.9181,25.3947],["L",23.9859,1.4137],["C",20.7655,0.6331,17.522,2.6109,16.7413,5.8314],["L",3.3756,60.9711],["C",2.5949,64.1915,4.5728,67.4351,7.7933,68.2157],["Z"]]}],"arrows":[{"d":1,"a":1,"p":[["M",19.183318222140393,80.6279],["L",32.0341,93.7256],["L",22.1903,103.3838],["L",4.6044,85.459],["C",-1.5348,79.2017,-1.5348,69.1811,4.6044,62.9238],["L",22.1903,45.0],["L",32.0341,54.6582],["L",20.08499320735558,66.8369],["L",78.5959,66.8369],["L",78.5959,80.6279],["Z"]]},{"d":1,"a":1,"p":[["M",63.71997473973153,36.5469],["L",51.7708,48.7256],["L",61.6146,58.3838],["L",79.2005,40.46],["C",85.3398,34.2027,85.3397,24.1821,79.2005,17.9248],["L",61.6146,0.0],["L",51.7708,9.6582],["L",64.62165485220768,22.7559],["L",5.209,22.7559],["L",5.209,36.5469],["Z"]]}]};
function pdfShape(path) {
  const s = new THREE.Shape();
  for (const [op, ...a] of path) {
    if (op === 'M') s.moveTo(a[0], a[1]);
    else if (op === 'L') s.lineTo(a[0], a[1]);
    else if (op === 'C') s.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]);
    else if (op === 'V') { const c = s.currentPoint; s.bezierCurveTo(c.x, c.y, a[0], a[1], a[2], a[3]); }
  }
  return s;
}
function pdfIcon(name, { turn = -0.32, size = 2.5, step = 0.035, depth = DEPTH, steps = null } = {}) {
  const [s, g] = iconStage(turn);
  const pieces = PDF[name];
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  pieces.forEach(pc => pc.p.forEach(([op, ...a]) => { for (let i = 0; i < a.length; i += 2) { x0 = Math.min(x0, a[i]); x1 = Math.max(x1, a[i]); y0 = Math.min(y0, a[i + 1]); y1 = Math.max(y1, a[i + 1]); } }));
  const k = size / Math.max(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  s.parts = pieces.map((pc, i) => {
    const path = pc.p.map(([op, ...a]) => [op, ...a.map((v, j) => j % 2 ? (v - cy) * k : (v - cx) * k)]);
    // arrows are one solid block each (stem and head merged into one outline, same thickness throughout);
    // on the card they stand in front of its face, clear of it, instead of sinking into it
    const onCard = pc.a && pieces.some(q => !q.d), AS = 1.15;   // card arrows: as thick as the arrows-only icon
    const geo = solid2d(pdfShape(path), depth, Math.min(BV, depth / 3));
    const m = glassMesh(geo, g, pc.d ? darkMat : lightMat);
    m.position.z = pc.a ? (onCard ? depth + 0.03 : 0) : (steps ? steps[i] : i * step);
    if (onCard) { geo.computeBoundingBox(); const c = geo.boundingBox.getCenter(new THREE.Vector3()); geo.translate(-c.x, -c.y, 0);
      m.position.x = c.x; m.position.y = c.y; m.scale.set(AS, AS, 1); }
    m.userData.base = m.position.clone();
    return m;
  });
  s.g = g; s.turn = turn; s.k = k; s.pc = [cx, cy];
  return s;
}

// ---------- motion: each icon acts out what it stands for. Everything floats a little while the camera drifts.
// Pieces only move where nothing else is (or apart first, then across), so nothing ever passes through anything.
const ease = x => 0.5 - 0.5 * Math.cos(x);                     // 0..1..0, smooth
const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };   // 0 -> 1 between a and b
function floatIcon(s, t, k = 1) {
  drift(s, t);
  s.g.position.y = (s.y0 ?? 1.3) + Math.sin(t * 0.6) * 0.05 * k;
  s.g.rotation.y = s.turn + Math.sin(t * 0.25) * 0.08;
  s.g.rotation.x = 0.12 + Math.sin(t * 0.31) * 0.03;
}
const at = (m, dx = 0, dy = 0, dz = 0) => m.position.set(m.userData.base.x + dx, m.userData.base.y + dy, m.userData.base.z + dz);

// which way an arrow points: the end where the shape is tallest (the head) - +1 right, -1 left
function pointDir(m) {
  const p = m.geometry.attributes.position; let x0 = Infinity, x1 = -Infinity;
  for (let i = 0; i < p.count; i++) { x0 = Math.min(x0, p.getX(i)); x1 = Math.max(x1, p.getX(i)); }
  const w = (x1 - x0) * 0.15; let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i);
    if (x < x0 + w) { a0 = Math.min(a0, y); a1 = Math.max(a1, y); } if (x > x1 - w) { b0 = Math.min(b0, y); b1 = Math.max(b1, y); } }
  return (b1 - b0) > (a1 - a0) ? 1 : -1;
}

// 1 · Exchange: the card stays put; the two arrows slide left and right, each the way it points, and back
function exchange() {
  const s = pdfIcon('exchange');
  const [, ...arr] = s.parts, dirs = arr.map(pointDir);
  s.update = t => { floatIcon(s, t);
    const slide = 0.28 * ease(t * 1.1);                            // apart (never into each other) and back
    arr.forEach((a, i) => at(a, dirs[i] * slide)); };
  return s;
}

// 2 · Wallet: the note behind (money) slides straight up out of the wallet, the coins rise out of it and flip, then all go back in
function wallet() {
  const s = pdfIcon('wallet', { steps: [0, -0.28, 0, 0.035, 0] });   // both coins in front of the flap; the flap opens backwards
  const [c1, flap, , , c2] = s.parts;
  [c1, c2].forEach(c => {                                         // flip each coin round its own centre
    c.geometry.computeBoundingBox(); const m = c.geometry.boundingBox.getCenter(new THREE.Vector3());
    c.geometry.translate(-m.x, -m.y, 0); c.position.x += m.x; c.position.y += m.y; c.userData.base = c.position.clone(); });
  // hinge the flap at its bottom edge (hidden behind the body), so it tips back, away from everything
  flap.geometry.computeBoundingBox(); const fb = flap.geometry.boundingBox.min.y;
  const hinge = new THREE.Group(); hinge.position.set(0, fb, flap.position.z); s.g.add(hinge);
  flap.geometry.translate(0, -fb, 0); flap.position.set(0, 0, 0); hinge.add(flap);
  // the upper coin goes out first and comes back last, and rises further, so the two only ever move apart
  // a real pocket: front and back panels with a slot between them, open at the top in the middle. The coins wait in the
  // slot (hidden by the front panel) and rise out through the opening - they never pass through solid wallet
  { const body = s.parts[2], stripe = s.parts[3];
    body.geometry.computeBoundingBox(); const bb = body.geometry.boundingBox;
    stripe.geometry.computeBoundingBox(); const sb = stripe.geometry.boundingBox;
    const kk = s.k, [qx, qy] = s.pc, L = (x, y) => [(x - qx) * kk, (y - qy) * kk];
    const X0 = bb.min.x, X1 = bb.max.x, Y0 = bb.min.y, Y1 = bb.max.y, R = 0.2, TW = 0.06, G = 0.22;   // slim like a wallet; the slot still holds the note and the coins side by side
    const px0 = X0 + TW, px1 = X1 - TW, pb = Y0 + TW;              // side and bottom walls as thick as the front and back panels
    const full = rrect((X0 + X1) / 2, (Y0 + Y1) / 2, X1 - X0, Y1 - Y0, R, [0, 0, 1, 1]);
    const U = new THREE.Shape();                                   // the rim between the panels: everything but the slot
    U.moveTo(X0, Y1); U.lineTo(X0, Y0 + R); U.quadraticCurveTo(X0, Y0, X0 + R, Y0); U.lineTo(X1 - R, Y0); U.quadraticCurveTo(X1, Y0, X1, Y0 + R);
    U.lineTo(X1, Y1); U.lineTo(px1, Y1); U.lineTo(px1, pb); U.lineTo(px0, pb); U.lineTo(px0, Y1); U.lineTo(X0, Y1);
    s.g.remove(body); s.g.remove(stripe);
    const panel = solid2d(full, TW, 0.02);
    glassMesh(panel, s.g, lightMat).position.z = -(G / 2 + TW / 2);
    glassMesh(panel, s.g, lightMat).position.z = G / 2 + TW / 2;
    glassMesh(solid2d(U, G + 0.04, 0.005), s.g, lightMat);          // tucks a hair into both panels: one closed wallet
    const band = glassMesh(solid2d(rrect((sb.min.x + sb.max.x) / 2, (sb.min.y + sb.max.y) / 2, sb.max.x - sb.min.x, sb.max.y - sb.min.y, 0.01), 0.05, 0.01), s.g, darkMat);
    band.position.z = G / 2 + TW + 0.03;                            // the stripe sits on the front face
    hinge.position.z = -0.075; flap.scale.z = 0.16;                  // the note (money) is a thin sheet in the back of the slot; it rises out of the opening
  }
  // the coins live inside the wallet: each starts hidden in the body (a touch thinner than it, so no faces sit flush),
  // rises out through the top while the flap is open, flips once it is clear, and sinks back in. The upper coin leads
  // and ends further out, and the two start apart inside, so they never touch each other
  const k = s.k, [pcx, pcy] = s.pc, P2L = (x, y) => [(x - pcx) * k, (y - pcy) * k];
  const coins = [[c1, P2L(35, 40), 0.1, [1.05, 2.1]], [c2, P2L(80, 40), 0.15, [0.9, 2.5]]].map(([c, inside, up, toss]) => {
    c.scale.z = 0.44; const b = c.userData.base, cz = 0.035;        // coins in the front of the slot, clear of the note and both walls
    return { c, from: new THREE.Vector3(inside[0], inside[1], cz), to: new THREE.Vector3(b.x, b.y + up, cz), toss };
  });
  s.y0 = 1.15;                                                   // a little lower in its frame: room for the coins to rise
  s.update = t => { floatIcon(s, t); const P = 7, l = t % P;
    const lb = l % 3.5;                                          // the wallet tosses the coins twice per cycle
    // a simple push: the wallet rises a little, quickly, as it sends the coins up, then eases back down - no shake
    const push = 0.05 * (sm(0.6, 1.1, lb) - sm(1.1, 2.0, lb));      // gentle: a small lift and an easy settle
    s.g.position.y += push;
    // the note rises with each push and settles back after the coins
    const nUp = sm(0.6, 1.3, lb), g = sm(3.05, 3.5, lb);   // paper is lighter: it follows the coins a beat later and floats down softly
    hinge.position.y = fb + 0.15 * nUp * (1 - g);                      // the note (money) slides straight up out of the wallet and back - no tilt
    // tossed by the push: each coin flies up, slows at the top and drops straight back into the slot (never hangs).
    // The upper coin leaves first and lands last, so the two only move apart. No flips: just a rocking tilt, small
    // enough that a coin never reaches the note behind it
    coins.forEach(({ c, from, to, toss: [s0, dur] }, i) => {
      const x = Math.min(1, Math.max(0, (lb - s0) / dur));
      const u = x + 0.85 * Math.sin(2 * Math.PI * x) / (2 * Math.PI);   // slow motion in mid-air: quick launch and drop, ~1/6 speed at the top
      const f = 4 * u * (1 - u);                                   // up and down, like a thrown coin
      c.position.lerpVectors(from, to, f);
      const ph = u * 7 + i * 1.9, a = 0.04 * Math.sin(Math.PI * u);   // the rocking slows down with them
      c.rotation.set(a * Math.cos(ph), 0, a * Math.sin(ph));
    }); };
  return s;
}

// 3 · Pie: a thicker pie that grows and shrinks between about half and full; the slice stays in its gap and eases out a little
function pie() {
  const s = pdfIcon('pie', { step: 0, depth: 0.55 });
  const [main, slice] = s.parts, k = s.k, [pcx, pcy] = s.pc;
  const C = new THREE.Vector2((61.6 - pcx) * k, (61.85 - pcy) * k), R0 = 62.9 * k, d = Math.PI / 180;
  const wedge = (a0, a1, r) => { const sh = new THREE.Shape(); sh.moveTo(C.x, C.y); sh.absarc(C.x, C.y, r, a0, a1, false); sh.lineTo(C.x, C.y); return solid2d(sh, 0.55, 0.03); };
  let last = -1;
  const dir = new THREE.Vector2(Math.cos(34 * d), Math.sin(34 * d));
  s.update = t => { floatIcon(s, t);
    const f = 0.58 + 0.27 * ease(t * 0.45);                       // starts a little over half, grows to a larger share and back - gentle
    const q = Math.round(f * 300) / 300;
    if (q !== last) { last = q; main.geometry.dispose(); main.geometry = wedge(59 * d, (59 + 301 * q) * d, R0); }
    const o = ease(t * 0.45 + 1.2) * 0.06;                        // the slice always stays; it eases out of its gap a little and back
    slice.position.set(dir.x * o, dir.y * o, 0); slice.scale.setScalar(1); slice.visible = true; };
  return s;
}

// 4 · Cards: the stack floats up, the cards spread apart and the whole fan turns from its tilt to lying level, then back
function cards() {
  const s = pdfIcon('cards', { depth: 0.1, step: 0.16, turn: -0.26 });
  const [back, mid, front] = s.parts;
  s.update = t => { floatIcon(s, t, 1.6); const o = ease(t * 0.55);
    s.g.rotation.z = -0.28 * o;                                   // from the drawing's tilt to horizontal
    at(back, 0.06 * o, 0.34 * o, -0.22 * o); back.rotation.z = 0.08 * Math.sin(t * 0.7);
    at(mid, 0.03 * o, 0.17 * o, -0.11 * o); mid.rotation.z = 0.05 * Math.sin(t * 0.7 + 1);
    at(front, 0, -0.06 * o, 0.06 * o); front.rotation.z = -0.03 * Math.sin(t * 0.7 + 2); };
  return s;
}

// 6 · Arrows: like the card icon - both arrows slide at the same time, each the way it points (apart), and back
function arrows() {
  const s = pdfIcon('arrows', { step: 0.035 });
  const arr = s.parts, dirs = arr.map(pointDir);
  s.update = t => { floatIcon(s, t);
    const slide = 0.3 * ease(t * 1.1);
    arr.forEach((a, i) => at(a, dirs[i] * slide)); };
  return s;
}

// 5 · Candles: three candlesticks side by side. Each pole stops at its block - one piece above, one below, each just
// touching the block - so nothing passes through anything. The blocks drift a little up and down and grow and shrink,
// like prices moving, and the pole pieces follow them
function candles() {
  const [s, g] = iconStage(-0.3);
  const W = 0.62, X = [-0.95, 0, 0.95], pr = 0.07, GAP = 0.003;
  const spec = [[-0.05, 0.95, -1.0, 0.85, lightMat], [-0.4, 0.7, -1.1, 0.4, darkMat], [0.25, 1.25, -0.75, 1.15, lightMat]];   // centre, height, pole bottom, pole top
  const rod = new THREE.CylinderGeometry(pr, pr, 1, 24), cap = new THREE.SphereGeometry(pr, 24, 12);
  const items = spec.map(([cy, h, pb, pt, m], i) => {
    const b = glassMesh(new RoundedBoxGeometry(W, 1, W, 5, 0.06), g, m); b.position.set(X[i], cy, 0); b.scale.y = h;
    const up = glassMesh(rod, g, darkMat), dn = glassMesh(rod, g, darkMat);
    glassMesh(cap, g, darkMat).position.set(X[i], pt, 0); glassMesh(cap, g, darkMat).position.set(X[i], pb, 0);   // rounded outer ends
    return { b, up, dn, cy, h, pb, pt, x: X[i] };
  });
  const place = (rodM, x, y0, y1) => { const L = Math.max(0.001, y1 - y0); rodM.scale.y = L; rodM.position.set(x, (y0 + y1) / 2, 0); };
  s.g = g; s.turn = -0.3;
  s.update = t => { floatIcon(s, t);
    items.forEach((it, i) => {
      const h = it.h * (1 + 0.18 * Math.sin(t * 0.8 - i * 1.7));
      let y = it.cy + 0.12 * Math.sin(t * 0.55 - i * 2.1);
      y = Math.min(it.pt - 0.12 - h / 2, Math.max(it.pb + 0.12 + h / 2, y));   // keeps some pole showing above and below
      it.b.scale.y = h; it.b.position.y = y;
      place(it.up, it.x, y + h / 2 + GAP, it.pt);                 // from just above the block to the top cap
      place(it.dn, it.x, it.pb, y - h / 2 - GAP);                 // from the bottom cap to just below the block
    }); };
  return s;
}



// 7 · Briefcase (from tamara's reference, flipped horizontally): a rounded case in two layers, a flap over the top of
// the front, a clasp and a chunky handle. Motion: it is picked up by the handle and sways a little, the flap opens
// a crack outward (with the clasp on it), closes, and the case is set down again.
function briefcase() {
  const [s, g] = iconStage(-0.32);
  const W = 2.5, H = 1.7, R = 0.24, D = 0.78, BK = 0.16, GAP = 0.025;
  const zb = -D / 2 + BK / 2, DF = D - BK - GAP, zf = D / 2 - DF / 2;
  glassMesh(solid2d(rrect(0, 0, W, H, R), BK, 0.05), g, lightMat).position.z = zb;
  glassMesh(solid2d(rrect(0, 0, W, H, R), DF, 0.08), g, lightMat).position.z = zf;
  // flap, hinged at the case's top front edge so it can open outward, away from everything
  const FH = 0.95, fy0 = H / 2 - FH, rb = 0.16, x0 = -W / 2, x1 = W / 2, y1 = H / 2;
  const flap = new THREE.Shape();
  flap.moveTo(x0 + rb, fy0); flap.lineTo(x1 - rb, fy0); flap.quadraticCurveTo(x1, fy0, x1, fy0 + rb);
  flap.lineTo(x1, y1 - R); flap.quadraticCurveTo(x1, y1, x1 - R, y1); flap.lineTo(x0 + R, y1); flap.quadraticCurveTo(x0, y1, x0, y1 - R);
  flap.lineTo(x0, fy0 + rb); flap.quadraticCurveTo(x0, fy0, x0 + rb, fy0);
  const FD = 0.09, zFace = D / 2;
  const hinge = new THREE.Group(); hinge.position.set(0, y1, zFace + 0.004); g.add(hinge);
  const fg = solid2d(flap, FD, 0.03); fg.translate(0, -y1, FD / 2);
  glassMesh(fg, hinge, lightMat);
  const clasp = glassMesh(solid2d(rrect(0, 0, 0.42, 0.32, 0.08), 0.13, 0.04), hinge, darkMat);
  clasp.position.set(0, fy0 + 0.02 - y1, FD + 0.13 / 2 + 0.004);
  // handle: a chunky upside-down U (about 2/5 of the case wide), its feet set into the top of the case
  const T = 0.21, HW = 1.05, HH = 0.5, HR = 0.24, ri = 0.06, SINK = 0.05;
  const h = new THREE.Shape(), L = -HW / 2, Rr = HW / 2, yb = -SINK;
  h.moveTo(L, yb); h.lineTo(L, HH - HR); h.quadraticCurveTo(L, HH, L + HR, HH); h.lineTo(Rr - HR, HH); h.quadraticCurveTo(Rr, HH, Rr, HH - HR);
  h.lineTo(Rr, yb); h.lineTo(Rr - T, yb); h.lineTo(Rr - T, HH - T - ri); h.quadraticCurveTo(Rr - T, HH - T, Rr - T - ri, HH - T);
  h.lineTo(L + T + ri, HH - T); h.quadraticCurveTo(L + T, HH - T, L + T, HH - T - ri); h.lineTo(L + T, yb); h.lineTo(L, yb);
  glassMesh(solid2d(h, 0.3, 0.09), g, lightMat).position.set(0, H / 2, 0);
  s.y0 = 1.3 - 0.22; g.position.y = s.y0;
  s.g = g; s.turn = -0.32;
  s.update = t => { floatIcon(s, t);
    const l = (t * 0.9) % 4.2;
    const lift = sm(0.3, 1.1, l) - sm(3.0, 3.9, l);                  // picked up, held, set down
    g.position.y += 0.12 * lift;
    g.rotation.z = 0.035 * lift * Math.sin(t * 1.6);                 // swings a touch from the handle while held
    hinge.rotation.x = -0.32 * (sm(1.0, 1.7, l) - sm(2.3, 3.0, l));  // flap opens a crack outward, then shuts
  };
  return s;
}

// 8 · Arrow leaving the coin (from tamara's reference): a light coin, a dark arrow (one solid block) standing in front of
// it and running out past its edge. Motion: the arrow slides further out of the coin the way it points, and back.
function outflow() {
  const [s, g] = iconStage(-0.32);
  const cx = 294.5, cy = 237, k = 2.5 / 312, P = (x, y) => new THREE.Vector2((x - cx) * k, -(y - cy) * k);
  const coin = new THREE.Shape(); coin.absarc((294.5 - cx) * k, -(255 - cy) * k, 137.5 * k, 0, Math.PI * 2, false);
  glassMesh(solid2d(coin, DEPTH, BV), g, lightMat);
  const a = new THREE.Shape();                                   // outline traced from the reference (pixels, y down)
  const m = (x, y) => P(x, y);
  a.moveTo(...m(199, 268).toArray()); a.lineTo(...m(368.7, 170).toArray()); a.lineTo(...m(352, 236).toArray());
  a.lineTo(...m(396, 247).toArray()); a.lineTo(...m(418, 160).toArray());
  a.quadraticCurveTo(...m(425, 116).toArray(), ...m(382, 103).toArray());
  a.lineTo(...m(303, 81).toArray()); a.lineTo(...m(293, 122).toArray()); a.lineTo(...m(342.5, 136).toArray());
  a.lineTo(...m(178, 231).toArray()); a.lineTo(...m(199, 268).toArray());
  const arrow = glassMesh(solid2d(a, DEPTH, BV), g, darkMat); arrow.position.z = DEPTH + 0.03;
  s.y0 = 1.3 - 0.12;                                             // a little lower: room for the arrow to slide out at the top
  s.g = g; s.turn = -0.32;
  // motion: the arrow slides out along the way it points (up and to the right), past the coin's edge, and back
  const dir = new THREE.Vector2(0.866, 0.5);
  s.update = t => { floatIcon(s, t);
    const out = 0.34 * ease(t * 1.1);
    arrow.position.x = dir.x * out; arrow.position.y = dir.y * out; };
  return s;
}

function sync() {
  const m = coinMat, Q = P4;
  m.color.set(Q.color); m.metalness = Q.metalness; m.roughness = Q.roughness; m.transmission = Q.transmission;
  m.ior = Q.ior; m.thickness = Q.thickness; m.attenuationColor.set(Q.attenuationColor); m.attenuationDistance = Q.attenuationDistance;
  m.clearcoat = Q.clearcoat; m.clearcoatRoughness = Q.clearcoatRoughness; m.specularColor.set(Q.specularColor);
  m.specularIntensity = Q.specularIntensity; m.envMapIntensity = Q.envMapIntensity; m.emissive.set(Q.emissive);
  m.emissiveIntensity = Q.emissiveIntensity; m.bumpScale = Q.bumpScale; m.iridescence = Q.iridescence;
  m.sheen = Q.sheen; m.sheenColor.set(Q.sheenColor); m.needsUpdate = true;
  syncDark();
}
sync();
return { makers: { exchange, wallet, pie, cards, candles, arrows, briefcase, outflow }, sync };
})(coinMat);
const makers = { deposit, twist, flow, growth, orbit, cards, bars, rise,
  ex4: set4.makers.exchange, wal4: set4.makers.wallet, pie4: set4.makers.pie, card4: set4.makers.cards, cand4: set4.makers.candles, arr4: set4.makers.arrows,
  brief4: set4.makers.briefcase, out4: set4.makers.outflow };
// every card its own scene, no repeats (8 scenes); cards without an entry keep their own hover background
const MAP4 = {"Accounts":"ex4","Wallets":"wal4","Stocks & ETFs":"pie4","Card":"card4","Crypto Trading":"cand4","Move":"arr4"};   // main product cards: set 4
const MAP = {"Accounts":"deposit","Crypto":"orbit","Stocks":"bars","Cards":"cards","Kai AI":"twist","Move Money":"flow",
  "Business accounts":"brief4","Payments":"out4","Treasury":"growth"};
const made = {};
const stageFor = k => made[k] || (made[k] = (st => { const f = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: P.bgBase })); f.rotation.x = -Math.PI / 2; f.position.y = -0.004; st.scene.add(f); st.bgParts = [f]; st.scene.traverse(o => { if (o.geometry === cycGeo) st.bgParts.push(o); }); return st; })(makers[k]()));
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
const cv = renderer.domElement; cv.className = "ic3d";
const _L = new THREE.Vector3();
let cur = null, st = null, until = 0, running = false, time = 0, last = 0, applied = false;
// One account product cards (#grid): each animation is measured over its whole loop, then sized and centred
// in the space above that card's title (per card, per card size); re-centred every frame so camera drift/pans stay centred
const _V = new THREE.Vector3(), _base = new THREE.Vector3(), _tmpB = new THREE.Box3();
function sceneBox(s) {
  if (s.__box) return s.__box;
  const box = new THREE.Box3(), skip = new Set([...(s.bgParts || []), s.floor]);
  for (let t = 0; t <= 30; t += 0.5) {
    s.update(t); s.scene.updateMatrixWorld(true);
    s.scene.traverse(o => { if (o.isMesh && o.visible && !skip.has(o)) { _tmpB.setFromObject(o); box.union(_tmpB); } });
  }
  return (s.__box = box);
}
function boxPx(cam, box, W, H) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let j = 0; j < 8; j++) {
    _V.set(j & 1 ? box.max.x : box.min.x, j & 2 ? box.max.y : box.min.y, j & 4 ? box.max.z : box.min.z).project(cam);
    const X = (_V.x + 1) / 2 * W, Y = (1 - _V.y) / 2 * H;
    x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y);
  }
  return { x0, x1, y0, y1 };
}
function gridFrame(c, W, H) {
  const cam = st.camera, L = new THREE.Vector3(0, st.look, 0), id = W + "x" + H + c.__key;
  const place = k => { cam.position.copy(_base).sub(L).multiplyScalar(k).add(L); cam.lookAt(L); cam.clearViewOffset(); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); };
  // target: the open area above the card title
  const cr = c.getBoundingClientRect(), nm = c.querySelector(".nm,.bt");
  const top = H * 0.07, bot = Math.max(top + H * 0.3, (nm ? nm.getBoundingClientRect().top - cr.top : H * 0.6) - H * 0.05);
  const rw = W * 0.5, rh = bot - top, cx = W / 2, cy = (top + bot) / 2;
  if (!c.__fit || c.__fit.id !== id) {
    const box = sceneBox(st); st.update(time); _base.copy(cam.position);
    let k = 1;
    const s4 = true;   /* every card scene (product cards and Business cards) is sized the same way */
    if (s4 && !st.__rbox) { const rb = new THREE.Box3(), tb = new THREE.Box3(), skip = new Set([...(st.bgParts || []), st.floor]); st.update(0); st.scene.updateMatrixWorld(true); st.scene.traverse(o => { if (o.isMesh && o.visible && !skip.has(o)) { tb.setFromObject(o); rb.union(tb); } }); st.__rbox = rb; st.update(time); }
    const T = W * (window.__ICON4 || 0.34) * (({card4:(window.__C4||1.35)})[c.__key] || 1);   // set 4: the resting icon covers about this many px (square root of its area)
    for (let i = 0; i < 8; i++) { place(k); const b = boxPx(cam, box, W, H); const RS = c.__key === "card4" ? (window.__C4R || 1.35) : 1; let r = Math.max((b.x1 - b.x0) / (rw * RS), (b.y1 - b.y0) / (rh * RS)); if (s4) { const q = boxPx(cam, st.__rbox, W, H); r = Math.max(r, Math.sqrt((q.x1 - q.x0) * (q.y1 - q.y0)) / T); } if (Math.abs(r - 1) < 0.01) break; k *= r; }
    c.__fit = { id, k };
  }
  _base.copy(cam.position); place(c.__fit.k);
  const b = boxPx(cam, st.__box, W, H);
  cam.setViewOffset(W, H, (b.x0 + b.x1) / 2 - cx, (b.y0 + b.y1) / 2 - cy, W, H); cam.updateProjectionMatrix();
}
function frame(now) {
  if (!running) return;
  if (now > until && !(cur && cur.matches(":hover"))) { running = false; return; }
  const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!reduce) time += dt * M.speed;
  const W = cur.clientWidth, H = cur.clientHeight, bc = W / H < 1.1, g = !bc && cur.classList.contains("gpc"); cur.classList.toggle("tall3d", bc);
  if (cv.__w !== W || cv.__h !== H) { renderer.setSize(W, H, false); cv.__w = W; cv.__h = H; }
  const wide = cur.__key === "growth", asp = W / H, fx = g ? (wide ? .66 : .72) : (bc ? .5 : (wide ? .6 : .68)), fy = g ? .5 : (bc ? .3 : .36);   // illustration sits about two-thirds across, clear of the text
  st.camera.aspect = asp;
  st.update(time);
  if (cur.closest("#grid,.bizsec")) { gridFrame(cur, W, H); renderer.render(st.scene, st.camera); requestAnimationFrame(frame); return; }
  // keep the whole scene in frame on narrow cards, then nudge it towards the upper right (text sits bottom-left)
  const k = (g ? 1.35 : bc ? 1.15 : 1.55) * (wide ? 1.1 : (cur.__key === "twist" || cur.__key === "flow") ? 1.12 : 1) * Math.max(1, (16 / 9) / asp) / 1.3;   // illustrations 30% larger
  _L.set(0, st.look, 0); st.camera.position.sub(_L).multiplyScalar(k).add(_L); st.camera.lookAt(_L);
  st.camera.setViewOffset(W, H, W / 2 - fx * W, H / 2 - fy * H, W, H);
  st.camera.updateProjectionMatrix();
  renderer.render(st.scene, st.camera);
  requestAnimationFrame(frame);
}
document.querySelectorAll(".pc,.gpc,.bc").forEach(c => {
  const nmT = ((c.querySelector(".nm,.bt b,b") || {}).textContent || "").trim();
    const key = (c.closest("#grid") && MAP4[nmT]) || MAP[nmT]; if (!key) return;
  const real = e => e.isTrusted && e.pointerType && e.pointerType !== "mouse";   /* phones: a finger on a card must not move the 3D scene — the active card drives it */
  c.addEventListener("pointerenter", e => { if (real(e)) return;
    const bg = c.querySelector(".cardbg"); if (!bg) return;
    st = stageFor(key); apply(); if (/4$/.test(key)) set4.sync(); const light = c.classList.contains("gpc") || !!c.closest("#grid,.bizsec"); st.bgParts.forEach(o => o.visible = !light); if (st.floor) st.floor.visible = !c.closest("#grid,.bizsec");   /* product cards: no drop shadow in frame */ renderer.setClearColor(light ? 0x000000 : P.bgBase, light ? 0 : 1);
    cur = c; c.__key = key; bg.prepend(cv); until = Infinity; last = performance.now();
    if (!running) { running = true; requestAnimationFrame(frame); }
  });
  c.addEventListener("pointerleave", e => { if (real(e)) return; until = performance.now() + 1000; });
});
