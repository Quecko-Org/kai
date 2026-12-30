/* Kai hero: the numbers behind the particle landscape, worked out off the page's main thread.

   The hero (phero.js) needs about 700,000 grains laid over the land, the mesh that hides the far side of the
   hills, and where every grain goes when the dust gathers into the Kai icon and the globe. Working these out
   takes a second or more, and it used to happen on the page itself: nothing could move while it ran, not the
   cursor, not a scroll (team feedback doc, task 8, FB-016). This file is that same work, number for number, in
   a form that runs in a worker (started by home/00-hero-build.js), so the page stays free meanwhile.

   Two ways in:
   - as a worker: it answers the messages at the bottom of this file;
   - as a plain import (phero.js does this if the worker cannot be had): it leaves kaiHeroBuilder on the
     global object and the same work runs on the page, as it did before.

   The page's width is passed in as innerWidth: under 760 px the model is lighter (fewer droplets, grains and
   mesh rows), exactly as before. Nothing here touches the document. */
function kaiHeroBuilder(innerWidth) {

/* ---------- the terrain model: built once on load, then fixed ----------
   A winding river valley runs through the middle (the viewer stands on its floor). Mountain ranges with
   branching ridges rise on both sides. Then thousands of simulated rain droplets erode the slopes, cutting
   gullies, sharpening ridgelines and laying sediment on the valley floors, which is what makes it read as real land. */
// terrain:build-start (scripts/terrain.mjs runs exactly this code to write the baked files; rerun it after any change here)
const T_SIZE = 560, T_N = 512;
const buildHeights = () => {
  // small, fast gradient noise
  const perm = new Uint8Array(512); { const p = [...Array(256).keys()]; let sd = 7;
    for (let i = 255; i > 0; i--) { sd = (sd * 16807) % 2147483647; const j = sd % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; }
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  const grad = (h, x, y) => { const a = h * 0.0245436926; return Math.cos(a) * x + Math.sin(a) * y; };
  const noise = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), xf = x - X, yf = y - Y, xi = X & 255, yi = Y & 255;
    const u = fade(xf), v = fade(yf);
    const n00 = grad(perm[xi + perm[yi]], xf, yf), n10 = grad(perm[xi + 1 + perm[yi]], xf - 1, yf),
          n01 = grad(perm[xi + perm[yi + 1]], xf, yf - 1), n11 = grad(perm[xi + 1 + perm[yi + 1]], xf - 1, yf - 1);
    return ((n00 + u * (n10 - n00)) + v * ((n01 + u * (n11 - n01)) - (n00 + u * (n10 - n00)))) * 1.4; };
  const fbm = (x, y, o = 6) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += noise(x, y) * a; x = x * 2.02 + 17.3; y = y * 2.02 - 9.1; a *= .5; } return s; };
  const ridged = (x, y) => { let s = 0, a = .5, w = 1; for (let i = 0; i < 6; i++) { let n = 1 - Math.abs(noise(x, y)); n = n * n * (3 - 2 * n); s += n * a * w; w = Math.min(1, n * 1.8); x = x * 2.03 + 5.7; y = y * 2.03 + 3.3; a *= .5; } return s; };

  const N = T_N, H = new Float32Array(N * N), cell = T_SIZE / (N - 1);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i / (N - 1) - .5) * T_SIZE, z = (j / (N - 1) - .5) * T_SIZE, r = Math.hypot(x, z);
    const qx = x * .0055, qz = z * .0055;
    const wx = qx + fbm(qx + 3.1, qz - 1.7, 4) * .7, wz = qz + fbm(qx - 6.2, qz + 4.4, 4) * .7;   // domain warp: ranges bend and branch
    const base = fbm(wx, wz) * .5 + .5, rid = ridged(wx * 1.25, wz * 1.25);
    let m = Math.pow(Math.max(0, base * .75 + rid * .4 - .15), 1.25);   // rounded shoulders, softer summits
    // the river valley: a meandering corridor through the middle, widening with distance
    const vz = z - 26 * Math.sin(x * .013) - 11 * Math.sin(x * .029 + 1.3);
    const vw = 16 + Math.abs(x) * .06;
    const away = Math.max(0, Math.abs(vz) - vw);
    const mask = Math.min(1, Math.pow(away / 80, 1.1)) * (.55 + .45 * Math.min(1, r / 130));
    H[j * N + i] = m * 120 * mask + (fbm(qx * 3, qz * 3, 3) * .5 + .5) * 4 * (1 - mask * .5) + r * r * .00015;
  }

  // hydraulic erosion (droplet model)
  const hAt = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, k = yi * N + xi;
    const a = H[k], b = H[k + 1], c = H[k + N], d = H[k + N + 1];
    return [a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v, (b - a) * (1 - v) + (d - c) * v, (c - a) * (1 - u) + (d - b) * u]; };
  let sd = 12345; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const DROPS = innerWidth < 760 ? 60000 : 110000;
  for (let n = 0; n < DROPS; n++) {
    let x = rnd() * (N - 3) + 1, y = rnd() * (N - 3) + 1, dx = 0, dy = 0, speed = 1, water = 1, sed = 0;
    for (let life = 0; life < 40; life++) {
      const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi;
      const [h0, gx, gy] = hAt(x, y);
      dx = dx * .05 - gx * .95; dy = dy * .05 - gy * .95;
      const len = Math.hypot(dx, dy); if (len < 1e-6) break; dx /= len; dy /= len;
      x += dx; y += dy;
      if (x < 1 || y < 1 || x > N - 2 || y > N - 2) break;
      const dh = hAt(x, y)[0] - h0;
      const cap = Math.max(-dh * speed * water * 4, .01);
      const k = yi * N + xi, w = [(1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v], ks = [k, k + 1, k + N, k + N + 1];
      if (sed > cap || dh > 0) {
        const amt = dh > 0 ? Math.min(dh, sed) : (sed - cap) * .3;
        sed -= amt; for (let q = 0; q < 4; q++) H[ks[q]] += amt * w[q];
      } else {
        const amt = Math.min((cap - sed) * .3, -dh);
        // erode with a small soft brush so gullies come out smooth rather than pitted
        for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
          const wt = (ox === 0 && oy === 0 ? .36 : (ox && oy ? .06 : .1));
          H[k + oy * N + ox] -= amt * wt;
        }
        sed += amt;
      }
      speed = Math.sqrt(Math.max(0, speed * speed + dh * 4)); water *= .97;
    }
  }
  // a light smoothing pass: rounds the summits and ridge crests without losing the gullies
  for (let pass = 0; pass < 2; pass++) {
    const C = H.slice();
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const k = j * N + i;
      H[k] = C[k] * .4 + (C[k - 1] + C[k + 1] + C[k - N] + C[k + N]) * .12 + (C[k - N - 1] + C[k - N + 1] + C[k + N - 1] + C[k + N + 1]) * .03; }
  }
  return H;
};
// terrain:build-end
/* The model takes over a second to compute (several on a phone). So the same numbers are baked into two files by
   scripts/terrain.mjs from the code above and downloaded instead (V1 fixes doc, N1); land() is handed the
   file's numbers. If the file could not be had it is handed nothing, and the land is computed here. */
const LITE = innerWidth < 760;
const R_FAR = 620, FAR_N = 256, FAR_SIZE = R_FAR * 2, ORB_R = 15;

/* The land: its heights, the wide map of the far ranges, the mesh, and the grains. */
function land(heights) {
  if (!heights) heights = buildHeights();

  /* the whole world's height: the modelled valley near the viewer, blending into the distant ranges */
  const hS = (x, z) => { const fx = Math.min(T_N - 1.001, Math.max(0, (x / T_SIZE + .5) * (T_N - 1))), fz = Math.min(T_N - 1.001, Math.max(0, (z / T_SIZE + .5) * (T_N - 1)));
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * T_N + i;
    return heights[k] * (1 - u) * (1 - v) + heights[k + 1] * u * (1 - v) + heights[k + T_N] * (1 - u) * v + heights[k + T_N + 1] * u * v; };
  /* The far ranges are noise on a lattice, one sine per lattice point. Laying out the grains asks for the same few
     thousand lattice points over a hundred million times, and those sines were most of the three seconds and more the
     hero took to appear on a desktop once its files were in (team feedback doc, task 1, FB-001). Each lattice point is
     worked out once and kept in HC. The values are exactly the same numbers as before, so the land is the same
     land, grain for grain. Points outside the table (none are, with this land) are worked out directly. */
  const HC = new Float64Array(512 * 512).fill(NaN);
  const hRaw = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const hLat = (a, b) => { if (a < 0 || a > 511 || b < -256 || b > 255) return hRaw(a, b); const k = a * 512 + b + 256, v = HC[k]; return v === v ? v : (HC[k] = hRaw(a, b)); };
  const vn = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return (hLat(X, Y) * (1 - u) + hLat(X + 1, Y) * u) * (1 - v) + (hLat(X, Y + 1) * (1 - u) + hLat(X + 1, Y + 1) * u) * v; };
  const ridgeB = (x, y) => { let s = 0, a = .5; for (let i = 0; i < 5; i++) { let n = 1 - Math.abs(vn(x, y) * 2 - 1); n = n * n * (3 - 2 * n); s += n * a; x = x * 2.1 + 3.7; y = y * 2.1 - 1.3; a *= .5; } return s; };
  // far ranges: rise beyond the modelled valley and stand on the horizon all the way round
  // (r is the distance from the middle, which the caller has already; within 250 the ridges count for nothing, so they are not worked out there)
  const hFar = (x, z, r) => { const m = Math.min(1, Math.max(0, (r - 250) / 170)); return (m > 0 ? Math.pow(ridgeB(x * .0032 + 11, z * .0032 - 7), 1.9) * 170 * m : 0) + r * r * .00012; };
  const hAll = (x, z) => { const r = Math.hypot(x, z), w = Math.min(1, Math.max(0, (r - 215) / 55)); return w <= 0 ? hS(x, z) : w >= 1 ? hFar(x, z, r) : hS(x, z) * (1 - w) + hFar(x, z, r) * w; };
  // the same heights baked into a wide, coarser map, so the hidden ground matches the far ranges exactly
  const farH = new Float32Array(FAR_N * FAR_N);
  for (let j = 0; j < FAR_N; j++) for (let i = 0; i < FAR_N; i++) farH[j * FAR_N + i] = hAll((i / (FAR_N - 1) - .5) * FAR_SIZE, (j / (FAR_N - 1) - .5) * FAR_SIZE);

  /* the mesh of the land: rings round the viewer, close together near the eye and wider apart toward the horizon */
  const RS = LITE ? 230 : 340, AS = LITE ? 700 : 1100;
  const rad = k => 2.5 * Math.pow(R_FAR / 2.5, k / (RS - 1));
  const landPos = new Float32Array(RS * (AS + 1) * 3), landIdx = new Uint32Array((RS - 1) * AS * 6);
  { let n = 0; for (let k = 0; k < RS; k++) for (let a = 0; a <= AS; a++) { const th = a / AS * Math.PI * 2, r = rad(k); landPos[n++] = Math.cos(th) * r; landPos[n++] = 0; landPos[n++] = Math.sin(th) * r; } }
  { let n = 0; for (let k = 0; k < RS - 1; k++) for (let a = 0; a < AS; a++) { const i0 = k * (AS + 1) + a, i1 = i0 + AS + 1; landIdx[n++] = i0; landIdx[n++] = i1; landIdx[n++] = i0 + 1; landIdx[n++] = i0 + 1; landIdx[n++] = i1; landIdx[n++] = i1 + 1; } }

  /* the particles. Real, individual grains: scattered evenly over the true surface area (steep faces
     get as many as flat ground), finer near the eye and sparser toward the horizon. */
  let sd = 99; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const want = LITE ? 360000 : 700000;
  // distance bands: each band gets exactly its share of grains (finer near the eye, sparse on far ranges)
  const densAt = r => Math.min(1, Math.max(r > 320 ? .016 : .12, Math.exp(-(r - 12) / 30)));
  const bands = []; let tot = 0;
  for (let r0 = 0; r0 < R_FAR; r0 += 4) { const w = densAt(r0 + 2) * Math.PI * ((r0 + 4) ** 2 - r0 ** 2); bands.push([r0, w]); tot += w; }
  let most = 0; for (const [, w] of bands) most += Math.round(want * w / tot);        // no band can hold more than its share
  let pos = new Float32Array(most * 3), nor = new Float32Array(most * 3), cre = new Float32Array(most), rn = new Float32Array(most), g = 0;
  for (const [r0, w] of bands) {
    const n = Math.round(want * w / tot);
    for (let got = 0, tries = 0; got < n && tries < n * 12; tries++) {
    const r = Math.sqrt(r0 * r0 + rnd() * ((r0 + 4) ** 2 - r0 * r0)), a = rnd() * 6.2832, x = Math.cos(a) * r, z = Math.sin(a) * r;
    const e = r > 230 ? 3 : 1.2, H_ = hAll, h = H_(x, z), hE = H_(x + e, z), hW = H_(x - e, z), hS_ = H_(x, z + e), hN = H_(x, z - e), gx = (hE - hW) / (2 * e), gz = (hS_ - hN) / (2 * e);   // the four heights around the grain, each asked for once
    const area = Math.sqrt(1 + gx * gx + gz * gz);                               // true surface area per unit of ground
    if (rnd() > Math.min(area, 2.5) / 2.5) continue;
    got++;
    const nl = Math.hypot(-gx, 1, -gz);
    const lap = (4 * h - hE - hW - hS_ - hN) / (e * e);
    pos[g * 3] = x; pos[g * 3 + 1] = h; pos[g * 3 + 2] = z; nor[g * 3] = -gx / nl; nor[g * 3 + 1] = 1 / nl; nor[g * 3 + 2] = -gz / nl; cre[g] = Math.min(1, Math.max(0, lap * .5 - .12)); rn[g] = rnd(); g++;
    }
  }
  if (g < most) { pos = pos.slice(0, g * 3); nor = nor.slice(0, g * 3); cre = cre.slice(0, g); rn = rn.slice(0, g); }

  /* three numbers of its own for every grain: its place in the cloud the dust gathers out of, and in the bubble */
  const pq = new Float32Array(g * 3);
  { let sd = 777; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < g * 3; i += 3) { pq[i] = r(); pq[i + 1] = r(); pq[i + 2] = r() < .35 ? .56 + r() * .44 : r() * .55; } }

  return { heights, farH, landPos, landIdx, pos, nor, cre, rn, pq };
}

/* Where every grain goes when the dust gathers: the Kai icon inside a globe of the Earth (tgt; tk marks the
   icon's grains), then one orb (tgt2).
   px: the Kai logotype drawn 600 x 600 by the page (the picture's RGBA bytes); maskText: the map of the Earth's
   land the page carries (#landBits); NG: how many grains there are. Returns nothing if the picture is empty. */
function targets(px, maskText, NG) {
  const W = 600, H = 600, fill = [], edge = [];
  const on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && px[(y * W + x) * 4 + 3] > 128;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) { fill.push(x, y); if (!on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1)) edge.push(x, y); }
  if (!fill.length) return null;
  const LW = ORB_R * .95, sc = LW / W, T = new Float32Array(NG * 3), T2 = new Float32Array(NG * 3), K = new Float32Array(NG);
  let sd = 4242; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  // the Earth as particles: coastlines traced densely, land finely dotted, oceans almost empty, a few loose specks around
  const MASK = (() => { try { const t = (maskText || '').trim(); return t ? atob(t) : null; } catch (e) { return null; } })(), MW = 720, MH = 360;
  const landAt = (lon, lat) => { if (!MASK) return 0; lon = ((lon + 540) % 360) - 180; const c = Math.min(MW - 1, Math.max(0, Math.floor((lon + 180) / 360 * MW))), rr = Math.min(MH - 1, Math.max(0, Math.floor((90 - lat) / 180 * MH))), k = rr * MW + c; return (MASK.charCodeAt(k >> 3) >> (k & 7)) & 1; };
  // precomputed coast and land cells (area-weighted toward the equator), so building the globe is instant
  const coast = [], landC = [];
  if (MASK) for (let rr = 0; rr < MH; rr++) { const lat = 90 - (rr + .5) / MH * 180, w = Math.cos(lat / 57.2958);
    for (let c = 0; c < MW; c++) { const lon = (c + .5) / MW * 360 - 180; if (!landAt(lon, lat) || r() > w) continue;
      const edge = !landAt(lon + .6, lat) || !landAt(lon - .6, lat) || !landAt(lon, lat + .6) || !landAt(lon, lat - .6);
      (edge ? coast : landC).push(lon, lat); } }
  const put = (out, i, lon, lat, R) => { const la = lat / 57.2958, lo = lon / 57.2958; out[i] = Math.cos(la) * Math.sin(lo) * R; out[i + 1] = Math.sin(la) * R; out[i + 2] = Math.cos(la) * Math.cos(lo) * R; };
  const globePt = (out, i) => {
    const k = r();
    if (k < .06 || !MASK) { const R = ORB_R * (k < .06 ? 1.12 + r() * .7 : 1); const u = r() * 2 - 1, th = r() * 6.2832, q = Math.sqrt(1 - u * u); out[i] = Math.cos(th) * q * R; out[i + 1] = u * R; out[i + 2] = Math.sin(th) * q * R; return; }
    const R = ORB_R * (1 + (r() - .5) * .012);
    if (k < .1) { const u = r() * 2 - 1; put(out, i, r() * 360 - 180, Math.asin(u) * 57.2958, R); return; }   // a faint scatter over the oceans
    const L = k < .5 ? coast : landC, n = Math.floor(r() * L.length / 2) * 2;
    put(out, i, L[n] + (r() - .5) * .5, L[n + 1] + (r() - .5) * .5, R);
  };
  const sph = (rad, out, i) => { const u = r() * 2 - 1, th = r() * 6.2832, q = Math.sqrt(1 - u * u); out[i] = Math.cos(th) * q * rad; out[i + 1] = u * rad; out[i + 2] = Math.sin(th) * q * rad; };
  for (let i = 0; i < NG; i++) {
    if (r() < .2) {                                   // the Kai icon: solid with crisp edges, a little depth
      const L = r() < .4 ? edge : fill, k = Math.floor(r() * L.length / 2) * 2;
      T[i * 3] = (L[k] - W / 2 + r() - .5) * sc; T[i * 3 + 1] = -(L[k + 1] - H / 2 + r() - .5) * sc; T[i * 3 + 2] = (r() - .5) * LW * .2; K[i] = 1;
    } else { globePt(T, i * 3); K[i] = 0; }            // the Earth in particles
    sph(ORB_R * .8 * (r() < .88 ? 1 + (r() - .5) * .02 : Math.cbrt(r())), T2, i * 3);   // one orb: a glowing shell with a soft core
  }
  return { tgt: T, tgt2: T2, tk: K };
}

return { land, targets };
}

/* ---------- as a worker ----------
   {type:'land', width, heights}: heights is the baked file's bytes, or null if it could not be had.
       -> {type:'land', ...the arrays}; heights comes back only if it had to be computed here.
   {type:'logo', px, mask}: the logotype's picture and the Earth's land map; may arrive before the land is done.
       -> {type:'targets', tgt, tgt2, tk}, or {type:'targets', none:true} if the picture was empty.
   Anything that goes wrong -> {type:'error'}: the page then does the work itself. */
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  let B = null, NG = 0, logo = null;
  const sendTargets = () => { const m = logo; logo = null; const t = B.targets(new Uint8ClampedArray(m.px), m.mask, NG);
    if (t) self.postMessage({ type: 'targets', tgt: t.tgt, tgt2: t.tgt2, tk: t.tk }, [t.tgt.buffer, t.tgt2.buffer, t.tk.buffer]); else self.postMessage({ type: 'targets', none: true }); };
  self.onmessage = e => { const m = e.data;
    try {
      if (m.type === 'land') {
        B = kaiHeroBuilder(m.width);
        const r = B.land(m.heights ? new Float32Array(m.heights) : null); NG = r.pos.length / 3;
        const out = { type: 'land', farH: r.farH, landPos: r.landPos, landIdx: r.landIdx, pos: r.pos, nor: r.nor, cre: r.cre, rn: r.rn, pq: r.pq };
        if (!m.heights) out.heights = r.heights;
        self.postMessage(out, Object.keys(out).filter(k => k !== 'type').map(k => out[k].buffer));
        if (logo) sendTargets();
      } else if (m.type === 'logo') { logo = m; if (NG) sendTargets(); }
    } catch (err) { self.postMessage({ type: 'error', message: String(err && err.message || err) }); }
  };
} else self.__kaiHeroBuilder = kaiHeroBuilder;
