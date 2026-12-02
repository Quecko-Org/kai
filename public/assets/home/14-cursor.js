/* custom cursor (same as the Terminal direction): a dot on the pointer and a ring that trails it; the ring grows over
   links and buttons and shows "Scroll" over the header until you start; light over dark areas, deep teal on light ones */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const cur = document.createElement('div'); cur.className = 'kcur'; cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<span class="kcur__ring"><b></b></span><span class="kcur__dot"></span>';
  document.body.appendChild(cur);
  const dot = cur.querySelector('.kcur__dot'), ring = cur.querySelector('.kcur__ring'), lab = ring.querySelector('b');
  const st1 = document.getElementById('st1'); if (st1 && !st1.dataset.cursor) st1.dataset.cursor = 'Scroll';
  document.documentElement.classList.add('has-kcur');
  const hero = document.getElementById('heroArt');
  let mx = -100, my = -100, rx = -100, ry = -100, seen = false, overEl = null;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (!seen) { seen = true; rx = mx; ry = my; cur.style.opacity = 1; } }, { passive: true });
  document.addEventListener('pointerover', e => {
    overEl = e.target;
    const link = e.target.closest('a, button, input, [role="button"], .btn1, .btn2, .btn3, .pc, summary');
    const zone = e.target.closest('[data-cursor]');
    cur.classList.toggle('is-link', !!link);
    cur.classList.toggle('is-label', !link && !!zone && (zone !== st1 || (window.__PRE || 0) < .02));
    if (zone) lab.textContent = zone.dataset.cursor;
  });
  addEventListener('scroll', () => { if ((window.__PRE || 0) >= .02) cur.classList.remove('is-label'); }, { passive: true });
  document.addEventListener('pointerleave', () => { cur.style.opacity = 0; seen = false; });
  addEventListener('pointerdown', () => cur.classList.add('is-down'));
  addEventListener('pointerup', () => cur.classList.remove('is-down'));
  const tick = () => {
    requestAnimationFrame(tick);
    rx += (mx - rx) * .16; ry += (my - ry) * .16;
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
    // light over the particle header (inside its frame) and dark sections, deep teal on the light page
    let dark = false;
    if (hero) { const c = document.getElementById('clip'), r = (c || hero).getBoundingClientRect(), cp = c ? getComputedStyle(c).clipPath : '';
      const m = /inset\(([\d.]+)px ([\d.]+)px ([\d.]+)px ([\d.]+)px/.exec(cp || ''), t = m ? +m[1] : 0, rr = m ? +m[2] : 0, b = m ? +m[3] : 0, l = m ? +m[4] : 0;
      dark = mx > r.left + l && mx < r.right - rr && my > r.top + t && my < r.bottom - b; }
    if (!dark && overEl && overEl.closest) dark = !!overEl.closest('[data-tone="dark"],.bizsec,#oaBan,.o12-clip');
    cur.classList.toggle('on-dark', dark);
  };
  requestAnimationFrame(tick);
})();
