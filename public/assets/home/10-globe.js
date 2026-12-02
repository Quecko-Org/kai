/* Kai Personal: the globe as a three.js particle globe. Square "pixel" dots trace the continents (Natural Earth 1:110m land,
   rasterised to 0.5 deg), a sparse faint scatter marks the oceans. It follows the existing globe's centre, size and rotation
   (window.__gv), so the routes, city dots and price tags drawn on the 2D canvas stay aligned on top. Dots fly in to form the
   globe when the section arrives, and push away from the pointer. */
import * as THREE from 'three';
(() => {
  const gc = document.getElementById("gcv"), st = document.getElementById("st5"), bitsEl = document.getElementById("landBits");
  if (!gc || !st || !bitsEl) return;
  let R; try { R = new THREE.WebGLRenderer({ antialias: false, alpha: true }); } catch (e) { return; }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); R.setClearColor(0x000000, 0);
  const cv = R.domElement; cv.id = "pglobe"; cv.setAttribute("aria-hidden", "true"); gc.parentNode.insertBefore(cv, gc);
  // land mask 720 x 360 (0.5 deg), row 0 = 90N, col 0 = 180W
  const raw = atob(bitsEl.textContent.trim()), MW = 720, MH = 360;
  const land = (lon, lat) => { const c = Math.min(MW - 1, Math.max(0, Math.floor((lon + 180) / 360 * MW))), r = Math.min(MH - 1, Math.max(0, Math.floor((90 - lat) / 180 * MH))), i = r * MW + c; return (raw.charCodeAt(i >> 3) >> (i & 7)) & 1; };
  // elegant set: coastlines traced as single rows of dots, a faint sparse sprinkle over the land, no ocean dots
  const pos = [], start = [], kind = [], seed = [], GA = Math.PI * (3 - Math.sqrt(5));
  const cloud = () => { const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), d = 1.7 + Math.random() * 1.9; start.push(Math.sin(b) * Math.cos(a) * d, Math.cos(b) * d, Math.sin(b) * Math.sin(a) * d); };
  const put = (lon, lat, k) => { const la = lat * Math.PI / 180, lo = lon * Math.PI / 180; pos.push(Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)); kind.push(k); seed.push(Math.random()); cloud(); };
  const cell = (c, r) => { c = (c + MW) % MW; if (r < 0 || r >= MH) return 0; const i = r * MW + c; return (raw.charCodeAt(i >> 3) >> (i & 7)) & 1; };
  for (let r = 0; r < MH; r++) {
    const lat = 90 - (r + .5) * 180 / MH, skip = Math.max(1, Math.round(1 / Math.max(.08, Math.cos(lat * Math.PI / 180))));
    for (let c = 0; c < MW; c += 1) {
      if (!cell(c, r)) continue;
      if (cell(c - 1, r) && cell(c + 1, r) && cell(c, r - 1) && cell(c, r + 1)) continue;   // interior cell, not coast
      if (c % skip) continue;                                                               // even spacing toward the poles
      put(-180 + (c + .5) * 360 / MH / 2, lat, 1);
    }
  }
  const N = 70000, NL = 200000;                                   // continents: densely filled, not just outlined
  for (let i = 0; i < NL; i++) {
    const y = 1 - (i + 0.5) / NL * 2, rr = Math.sqrt(1 - y * y), th = GA * i;
    const x = Math.cos(th) * rr, z = Math.sin(th) * rr;
    const lat = Math.asin(y) * 180 / Math.PI, lon = Math.atan2(x, z) * 180 / Math.PI;
    if (!land(lon, lat)) continue;
    pos.push(x, y, z); kind.push(0.5); seed.push(Math.random()); cloud();
  }
  for (let i = 0; i < N; i++) {                                   // ocean: the same light scatter as before
    const y = 1 - (i + 0.5) / N * 2, rr = Math.sqrt(1 - y * y), th = GA * i * 1.0003;
    const x = Math.cos(th) * rr, z = Math.sin(th) * rr;
    if (land(Math.atan2(x, z) * 180 / Math.PI, Math.asin(y) * 180 / Math.PI) || Math.random() > .11) continue;
    pos.push(x, y, z); kind.push(0); seed.push(Math.random()); cloud();
  }
  // free dust: drifts around the globe in a thin shell, so the whole sphere reads as moving particles
  for (let i = 0; i < 9000; i++) {
    const y = Math.random() * 2 - 1, th = Math.random() * 6.283, rr = Math.sqrt(1 - y * y);
    pos.push(Math.cos(th) * rr, y, Math.sin(th) * rr); kind.push(2); seed.push(Math.random());
    const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), d = 1.7 + Math.random() * 1.9;
    start.push(Math.sin(b) * Math.cos(a) * d, Math.cos(b) * d, Math.sin(b) * Math.sin(a) * d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("aStart", new THREE.Float32BufferAttribute(start, 3));
  g.setAttribute("aKind", new THREE.Float32BufferAttribute(kind, 1));
  g.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1));
  const U = { uR: { value: 100 }, uForm: { value: 0 }, uMouse: { value: new THREE.Vector2(-9999, -9999) }, uPush: { value: 0 }, uPx: { value: 2 }, uDpr: { value: R.getPixelRatio() }, uTime: { value: 0 }, uTxt: { value: new THREE.Vector4(-1e5, -1e5, -1e5, -1e5) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `
      uniform float uR, uForm, uPush, uPx, uDpr, uTime; uniform vec2 uMouse; uniform vec4 uTxt;
      attribute vec3 aStart; attribute float aKind, aSeed; varying float vA, vK, vMint;
      void main() {
        float t = clamp((uForm - aSeed * 0.45) / 0.55, 0.0, 1.0); t = t * t * (3.0 - 2.0 * t);
        vec3 h = position;
        float ph = aSeed * 6.283;
        if (aKind > 1.5) {
          // free dust: streams around the sphere's axis at its own speed and height, bobbing in latitude
          float a = uTime * (0.05 + aSeed * 0.12) + ph * 3.0;
          float ca = cos(a), sa = sin(a);
          h = vec3(h.x * ca - h.z * sa, h.y + sin(uTime * 0.4 + ph * 5.0) * 0.05, h.x * sa + h.z * ca);
          h = normalize(h) * (1.01 + 0.09 * fract(aSeed * 13.7) + 0.02 * sin(uTime * 0.7 + ph));
        } else {
          // every dot drifts in a small slow loop around its home, so the surface is always moving
          vec3 n = normalize(h), tu = normalize(cross(n, vec3(0.0, 1.0, 0.0)) + 1e-4), tv = cross(n, tu);
          float s1 = uTime * (0.35 + aSeed * 0.5) + ph * 7.0;
          h += (tu * cos(s1) + tv * sin(s1 * 1.3)) * 0.007 + n * sin(uTime * 0.6 + ph * 11.0) * 0.006;
        }
        vec3 p = mix(aStart, h, t) * uR;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        // the pointer only nudges a few dots near it: they drift outward and swirl, then settle back
        vec2 dlt = wp.xy - uMouse; float d = length(dlt), rad = uR * 0.16;
        float pick = step(aSeed, 0.3) * step(0.0, wp.z);
        float f = (1.0 - smoothstep(0.0, rad, d)) * uPush * pick;
        vec2 dir = d > 0.001 ? dlt / d : vec2(0.0);
        wp.xy += (dir + vec2(-dir.y, dir.x) * 0.6) * f * uR * 0.09; wp.z += f * uR * 0.08;
        gl_Position = projectionMatrix * viewMatrix * wp;
        float front = smoothstep(-0.25 * uR, 0.35 * uR, wp.z);
        vA = mix(aKind > 0.75 && aKind < 1.5 ? 0.035 : 0.05, 1.0, front) * smoothstep(0.0, 0.25, t) * (0.75 + 0.25 * sin(uTime * 1.3 + ph * 9.0));
        vK = aKind;
        { float xr = (wp.x - uTxt.x) / max(1.0, uR); vMint = 1.0 - smoothstep(-1.05, 0.35, xr); vMint *= vMint; }
        gl_PointSize = uPx * uDpr * (aKind > 1.5 ? 0.8 : aKind > 0.75 ? 0.9 : aKind > 0.25 ? 0.75 : 0.75);
      }`,
    fragmentShader: `
      varying float vA, vK, vMint;
      void main() {
        vec2 c = gl_PointCoord - 0.5; float e = 1.0 - smoothstep(0.3, 0.5, length(c));   // soft round dust grain
        vec3 coastC = vec3(0.04, 0.17, 0.19), landC = vec3(0.07, 0.24, 0.27), seaC = vec3(0.42, 0.62, 0.65), dustC = vec3(0.25, 0.45, 0.48);
        vec3 col = vK > 1.5 ? dustC : vK > 0.75 ? coastC : vK > 0.25 ? landC : seaC;
        float a = vK > 1.5 ? 0.5 : vK > 0.75 ? 1.0 : vK > 0.25 ? 0.75 : 0.4;
        col = mix(col, vec3(0.53, 0.72, 0.74), vMint); a *= mix(1.0, 0.6, vMint);   /* left side (under the text): softer teal */
        gl_FragColor = vec4(col, vA * a * e);
      }` });
  const dots = new THREE.Points(g, mat); dots.frustumCulled = false;
  const tilt = new THREE.Group(), spin = new THREE.Group(); spin.add(dots); tilt.add(spin);
  dots.renderOrder = 1;
  const scene = new THREE.Scene(); scene.add(tilt);
  const cam = new THREE.OrthographicCamera(0, 100, 0, -100, -5000, 5000); cam.position.z = 1000;
  // pointer: canvas-local pixels (y up, matching the camera)
  let mx = -9999, my = -9999, push = 0, pushT = 0;
  st.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = -(e.clientY - r.top); pushT = 1; }, { passive: true });
  st.addEventListener("pointerleave", () => { pushT = 0; });
  const D = window.__gDrag = { lon: 0, lat: 0 }; let drag = null, vLon = 0, vLat = 0;
  const onGlobe = e => { const gv = window.__gv; if (!gv) return false; const r = gc.getBoundingClientRect(), off = window.__gOFF || 0;
    return Math.hypot(e.clientX - r.left - gv.cx, e.clientY - r.top - (gv.cy + off)) < gv.R * 1.05; };
  st.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch" || e.button !== 0 || e.target.closest("a,button,input") || !onGlobe(e)) return;
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; vLon = vLat = 0; st.setPointerCapture(e.pointerId); st.classList.add("gdrag"); e.preventDefault();
  });
  st.addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) { if (!drag) st.classList.toggle("ggrab", e.pointerType !== "touch" && onGlobe(e)); return; }
    const gv = window.__gv, k = 180 / Math.PI / Math.max(60, gv.R), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    const now = performance.now(), mdt = Math.max(8, now - (drag.t || now - 16)) / 1000; drag.t = now;
    drag.x = e.clientX; drag.y = e.clientY; D.lon += -dx * k; D.lat = Math.max(-60, Math.min(60, D.lat + dy * k));
    vLon = vLon * 0.5 + (-dx * k / mdt) * 0.5; vLat = vLat * 0.5 + (dy * k / mdt) * 0.5;   // degrees per second, for the release glide
  });
  const endDrag = e => { if (!drag) return; if (performance.now() - (drag.t || 0) > 90) vLon = vLat = 0; vLon = Math.max(-150, Math.min(150, vLon)); vLat = Math.max(-90, Math.min(90, vLat)); try { st.releasePointerCapture(drag.id); } catch (_) {} drag = null; st.classList.remove("gdrag"); };
  st.addEventListener("pointerup", endDrag); st.addEventListener("pointercancel", endDrag);
  let formT = null, lw = 0, lh = 0, last = performance.now(), sm = new THREE.Vector2(-9999, -9999);
  window.__pglobe = true;
  const loop = now => {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const gv = window.__gv, off = window.__gOFF || 0; if (!gv || document.hidden) return;
    const r = gc.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    // sit exactly on top of the 2D canvas (routes/tags draw over the dots)
    if (cv.style.top !== gc.offsetTop + "px" || cv.style.left !== gc.offsetLeft + "px") { cv.style.left = gc.offsetLeft + "px"; cv.style.top = gc.offsetTop + "px"; }
    const W = gc.clientWidth, H = gc.clientHeight; if (!W || !H) return;
    if (W !== lw || H !== lh) { R.setSize(W, H, false); cv.style.width = W + "px"; cv.style.height = H + "px"; cam.right = W; cam.bottom = -H; cam.updateProjectionMatrix(); lw = W; lh = H; }
    if (formT === null && r.top < innerHeight * 0.85) formT = now;
    U.uForm.value = formT === null ? 0 : Math.min(1, (now - formT) / 2600);
    U.uR.value = Math.max(1, gv.R); U.uPx.value = Math.max(1.5, gv.R * 0.0068); U.uTime.value = now / 1000;
    tilt.position.set(gv.cx, -(gv.cy + off), 0);
    U.uTxt.value.set(gv.cx, 0, 0, 0);   // globe centre x, for the left-to-right colour shift
    tilt.rotation.x = gv.lat * Math.PI / 180; spin.rotation.y = -gv.lon * Math.PI / 180;
    if (!drag && (Math.abs(vLon) > 0.05 || Math.abs(vLat) > 0.05)) { D.lon += vLon * dt; D.lat = Math.max(-60, Math.min(60, D.lat + vLat * dt)); const f = Math.pow(0.08, dt); vLon *= f; vLat *= f; } else if (!drag) vLon = vLat = 0;
    if (drag || vLon || vLat) { try { if (typeof scene4 === "function") scene4(window.__gQ || 0); } catch (_) {} }
    push += ((drag ? 0 : pushT) - push) * Math.min(1, dt * 5); U.uPush.value = push;
    sm.x += (mx - sm.x) * Math.min(1, dt * 12); sm.y += (my - sm.y) * Math.min(1, dt * 12); U.uMouse.value.copy(sm);
    R.render(scene, cam);
  };
  requestAnimationFrame(loop);
})();
