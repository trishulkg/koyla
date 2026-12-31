(() => {
  'use strict';

  const IMG_A = 2800 / 1869;                 // photo aspect
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const RM = reduce.matches;                 // decided once per page load
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const body = document.body;
  const story = $('.story');
  const chips = $$('.steps a');
  const anchors = $$('.anchors span');

  /* Camera keyframes per step: z = zoom on the base fit, f = focus point in
     photo fractions, a = where that point sits on screen (viewport fractions). */
  const CAM = {
    wide: [
      { z: 1, f: [.5, .5], a: [.5, .5] },
      { z: 1, f: [.5, .5], a: [.5, .5] },
      { z: 1, f: [.5, .5], a: [.5, .5] },
      { z: 1.45, f: [.36, .62], a: [.4, .56] },
      { z: 2.7, f: [.33, .5], a: [.54, .54] },
      { z: 1.05, f: [.4, .55], a: [.5, .5] },
    ],
    tall: [
      { z: 1, f: [0, 1], a: [0, 1] },
      { z: 1, f: [0, 1], a: [0, 1] },
      { z: 1, f: [.69, .52], a: [.5, .55] },
      { z: 1.25, f: [.38, .6], a: [.52, .56] },
      { z: 2.5, f: [.33, .52], a: [.5, .6] },
      { z: .9, f: [.4, .55], a: [.5, .5] },
    ],
  };
  /* Look per step */
  const LOOK = [
    { dark: 0, blur: 0, type: 0, steam: 0, close: 0, scene: 1, stack: 0 },
    { dark: 1, blur: 0, type: 0, steam: 0, close: 0, scene: 1, stack: 0 },
    { dark: 1, blur: 0, type: 1, steam: 0, close: 0, scene: 1, stack: 0 },
    { dark: 1, blur: 1, type: .9, steam: .25, close: 0, scene: 1, stack: 0 },
    { dark: 1, blur: 1, type: 0, steam: 1, close: 1, scene: 1, stack: 0 },
    { dark: 1, blur: 1, type: 0, steam: .2, close: 0, scene: .16, stack: 1 },
  ];
  const LOOK_KEYS = Object.keys(LOOK[0]);

  let vw = 0, vh = 0, tall = false, sw = 0, sh = 0, storyTop = 0, storyLen = 1;
  let target = 0, current = 0, lastStep = -1, raf = 0, sceneMoving = false, lastFg = -1;
  const st0Dirty = () => stages.forEach(st => { st.lastS6 = null; });

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const mix = (c1, c2, t) => `rgb(${c1.map((c, i) => Math.round(lerp(c, c2[i], t))).join(',')})`;
  const INK = [29, 19, 11], CREAM = [245, 233, 213], WOOD = [220, 198, 166], CHAR = [20, 12, 7];

  /* ---------- solid layer walls: thin slices stacked under each face ---------- */
  function buildSlices(root) {
    $$('.layer', root).forEach(layer => {
      const handi = layer.classList.contains('l-handi');
      const mint = layer.classList.contains('l-mint');
      if (mint) return;
      const n = handi ? 20 : 6, step = handi ? 2.1 : 1.8;
      const frag = document.createDocumentFragment();
      for (let k = n; k >= 1; k--) {
        const i = document.createElement('i');
        const b = lerp(0.82, handi ? 0.3 : 0.5, k / n);
        i.style.transform = `translateZ(${-k * step}px)${handi ? ' scale(1.18)' : ''}`;
        i.style.filter = `brightness(${b.toFixed(2)})`;
        frag.appendChild(i);
      }
      if (handi) {                            // a lip that sits just proud of the rim
        const lip = document.createElement('i');
        lip.className = 'lip';
        frag.appendChild(lip);
      }
      layer.insertBefore(frag, layer.firstChild);
    });
  }

  /* ---------- one stage = one copy of the scene and its overlays ---------- */
  function makeStage(root, main) {
    return {
      root, main,
      scene: $('.scene', root), blurImg: $('.photo-blur', root), closeImg: $('.closeup', root),
      light: $('.light', root), edge: $('.edge', root), type: $('.type', root),
      t1: $('.t1', root), t2: $('.t2', root), pot: $('.pot', root),
      canvas: $('.air', root), explode: $('.explode', root), stack: $('.stack', root),
      layers: $$('.layer', root), labels: $$('.labels li', root), copies: $$('.copy', root),
      subA: $('.sub-a', root), subB: $('.sub-b', root),
      puffs: [], sparks: [],
    };
  }

  const firstStage = $('.stage');
  buildSlices(firstStage);
  let stages = [makeStage(firstStage, true)];

  // Reduced motion: six still frames, stacked, scrolling normally.
  if (RM) {
    body.classList.add('rm');
    for (let i = 1; i < 6; i++) {
      const c = firstStage.cloneNode(true);
      c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
      c.querySelectorAll('h1').forEach(h => { const h2 = document.createElement('p'); h2.className = h.className + ' h1-copy'; h2.innerHTML = h.innerHTML; h.replaceWith(h2); });
      c.setAttribute('aria-hidden', 'true');
      firstStage.parentNode.insertBefore(c, $('.anchors', story));
      stages.push(makeStage(c, false));
    }
    stages.forEach((st, i) => { st.frame = i; });
  }

  function sizeStage(st) {
    st.scene.style.width = sw + 'px';
    st.scene.style.height = sh + 'px';
    const want = sw * (tall ? 0.335 : 0.37);
    st.type.style.left = (tall ? 57.5 : 58) + '%';
    st.type.style.top = (tall ? 27 : 24) + '%';
    st.t1.style.fontSize = st.t2.style.fontSize = '100px';
    const w1 = st.t1.offsetWidth || 1, w2 = st.t2.offsetWidth || 1;
    st.t1.style.fontSize = (100 * want / w1) + 'px';
    st.t2.style.fontSize = (100 * want / w2) + 'px';
    const cr = Math.min(devicePixelRatio, tall ? 1.25 : 2);   // soft steam needs no retina canvas
    st.canvas.width = Math.round(vw * cr);
    st.canvas.height = Math.round(vh * cr);
    st.D = st.stack.getBoundingClientRect().width || 300;
  }

  function measure() {
    vw = innerWidth;
    vh = firstStage.clientHeight || innerHeight;
    tall = vw / vh < 0.8;
    body.classList.toggle('is-tall', tall);
    if (tall) { sw = vw * 2.1; sh = sw / IMG_A; }
    else { sw = Math.max(vw, vh * IMG_A); sh = sw / IMG_A; }
    stages.forEach(sizeStage);
    const r = story.getBoundingClientRect();
    storyTop = r.top + scrollY;
    storyLen = Math.max(1, story.offsetHeight - vh);
    anchors.forEach((a, i) => { a.style.top = stepY(i) - storyTop + 'px'; });
  }
  const stepY = i => RM ? stages[i].root.getBoundingClientRect().top + scrollY
                        : storyTop + (i === 0 ? 0 : (i / 6) * storyLen + vh * 0.02);

  /* ---------- exploded stack ---------- */
  function placeStack(st, t, show) {
    const D = st.D;
    const gap = lerp(D * 0.045, D * (tall ? 0.27 : 0.16), smooth(t));
    const tilt = lerp(70, 62, t);
    const lift = lerp(D * 0.25, 0, smooth(clamp(show * 1.4)));
    const ys = st.layers.map((el, i) => (i - 2.5) * gap + lift + (i === 0 ? -D * 0.06 * t : 0));
    st.layers.forEach((el, i) => { el.style.transform = `translate3d(0, ${ys[i]}px, 0) rotateX(${tilt}deg)`; });
    const sr = st.stack.getBoundingClientRect(), er = st.explode.getBoundingClientRect();
    st.labels.forEach((li, i) => {
      const ry = sr.top - er.top + D / 2 + ys[i] - 11;
      const lx = sr.left - er.left + D * 0.5 + D * 0.5 * (i === 5 ? 1.18 : 1) + 10;
      li.style.transform = `translate(${lx}px, ${ry}px)`;
      li.style.maxWidth = Math.max(120, vw - lx - 14) + 'px';
      li.style.opacity = clamp((t - 0.35 - i * 0.04) / 0.3);
    });
  }

  /* ---------- steam + embers ---------- */
  function drawAir(st, look, cam, dt) {
    const { canvas, puffs, sparks } = st;
    const ctx = canvas.getContext('2d');
    const k = canvas.width / vw;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (RM) return;
    const steam = look.steam, embers = look.dark * (0.35 + look.steam * 0.65) * (1 - look.stack * 0.6);
    if (steam > 0.02 && puffs.length < (tall ? 18 : 46) && Math.random() < 0.5) {
      const fx = 0.08 + Math.random() * 0.48, fy = 0.36 + Math.random() * 0.4;
      puffs.push({ x: cam.tx + fx * sw * cam.z, y: cam.ty + fy * sh * cam.z, r: 20 + Math.random() * 40, life: 0, max: 3 + Math.random() * 2.5, vx: (Math.random() - .5) * 14, vy: -(28 + Math.random() * 30), s: Math.random() * 6 });
    }
    if (embers > 0.05 && sparks.length < 34 && Math.random() < 0.35) {
      sparks.push({ x: Math.random() * vw, y: vh + 10, vx: (Math.random() - .5) * 18, vy: -(30 + Math.random() * 60), life: 0, max: 3 + Math.random() * 3, r: .8 + Math.random() * 1.8 });
    }
    ctx.save();
    ctx.scale(k, k);
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.life += dt; p.x += (p.vx + Math.sin(p.life * 1.3 + p.s) * 10) * dt; p.y += p.vy * dt; p.r += 26 * dt;
      const u = p.life / p.max;
      if (u >= 1) { puffs.splice(i, 1); continue; }
      const a = Math.sin(Math.PI * u) * (tall ? 0.045 : 0.09) * steam;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, `rgba(255,246,232,${a})`);
      g.addColorStop(1, 'rgba(255,246,232,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life += dt; s.x += (s.vx + Math.sin(s.life * 3 + i) * 12) * dt; s.y += s.vy * dt;
      const u = s.life / s.max;
      if (u >= 1 || s.y < -10) { sparks.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,${Math.round(150 - u * 60)},60,${(1 - u) * embers})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- render one stage at story position s6 (0..6) ---------- */
  function interp(list, s, keys) {
    const i = Math.max(0, Math.min(list.length - 1, Math.floor(s)));
    const j = Math.min(list.length - 1, i + 1);
    const e = smooth(clamp((s - i - 0.22) / 0.56));   // hold each state at both ends of its segment
    const out = {};
    keys.forEach(k => {
      const A = list[i][k], B = list[j][k];
      out[k] = Array.isArray(A) ? [lerp(A[0], B[0], e), lerp(A[1], B[1], e)] : lerp(A, B, e);
    });
    return out;
  }

  function render(st, s6, dt) {
    const s = clamp(s6, 0, 5);
    if (st.lastS6 === s6 && st.lastLook) { drawAir(st, st.lastLook, st.lastCam, dt); return st.lastLook; }
    const explodeT = clamp((s6 - 5) / 0.85);
    const cam0 = interp(tall ? CAM.tall : CAM.wide, s, ['z', 'f', 'a']);
    const look = interp(LOOK, s, LOOK_KEYS);
    const tx = cam0.a[0] * vw - cam0.f[0] * sw * cam0.z;
    const ty = cam0.a[1] * vh - cam0.f[1] * sh * cam0.z;
    st.scene.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${cam0.z.toFixed(4)})`;
    st.scene.style.opacity = look.scene;
    st.light.style.opacity = look.dark;
    st.edge.style.opacity = look.dark;
    st.blurImg.style.opacity = look.blur;
    st.closeImg.style.opacity = look.close;
    st.type.style.opacity = look.type;
    st.root.classList.toggle('soft', look.blur > 0.5);
    const bg = mix(WOOD, CHAR, look.dark);
    st.root.style.backgroundColor = bg;
    st.scene.style.setProperty('--stagebg', bg);
    st.root.style.setProperty('--fg', mix(INK, CREAM, look.dark));
    st.root.classList.toggle('dark', look.dark > 0.5);

    st.copies.forEach(el => {
      const at = +el.dataset.show;
      let o;
      if (at === 0) o = el.classList.contains('cue') ? 1 - clamp(s / 0.4) : 1 - clamp((s - 1.25) / 0.45);
      else if (at === 5) o = clamp((s6 - 4.7) / 0.4);
      else o = 1 - clamp(Math.abs(s - at) / 0.42 - 0.35);
      o = clamp(o);
      el.style.opacity = o;
      el.classList.toggle('on', o > 0.01);
    });
    const b = clamp((s - 0.5) / 0.3);
    st.subA.style.opacity = 1 - b; st.subB.style.opacity = b;

    st.explode.style.opacity = look.stack;
    st.explode.classList.toggle('on', look.stack > 0.01);
    if (look.stack > 0.01) placeStack(st, explodeT, look.stack);

    st.lastS6 = s6; st.lastLook = look; st.lastCam = { z: cam0.z, tx, ty };
    drawAir(st, look, st.lastCam, dt);
    return look;
  }

  /* ---------- scroll loop (motion) ---------- */
  let lastT = performance.now();
  function frame(now) {
    raf = 0;
    const dt = clamp((now - lastT) / 1000, 0, 0.05); lastT = now;
    current = lerp(current, target, 1 - Math.pow(0.0009, dt));
    if (Math.abs(current - target) < 0.0004) current = target;
    const s6 = current * 6;
    const moving = current !== target;
    if (moving !== sceneMoving) { sceneMoving = moving; stages[0].scene.style.willChange = moving ? 'transform' : 'auto'; }
    const look = render(stages[0], s6, dt);
    setChrome(look.dark, Math.round(clamp(s6 - 0.25, 0, 5)));
    const busy = current !== target || ((look.steam > 0.02 || look.dark > 0.05) && current < 1);
    if (busy) raf = requestAnimationFrame(frame);
  }

  function setChrome(dark, step) {
    const q = Math.round(dark * 40);
    if (q !== lastFg) { lastFg = q; document.documentElement.style.setProperty('--fg', mix(INK, CREAM, q / 40)); }
    body.classList.toggle('is-dark', dark > 0.5);
    if (step !== lastStep) {
      lastStep = step;
      chips.forEach((c, i) => { if (i === step) c.setAttribute('aria-current', 'step'); else c.removeAttribute('aria-current'); });
    }
  }

  function onScroll() {
    body.classList.toggle('past-story', scrollY > storyTop + story.offsetHeight - vh * 0.6);
    if (RM) {
      // which frame sits under the header
      let idx = 0;
      stages.forEach((st, i) => { if (st.root.getBoundingClientRect().top <= vh * 0.4) idx = i; });
      setChrome(idx === 0 ? 0 : 1, idx);
      return;
    }
    target = clamp((scrollY - storyTop) / storyLen);
    if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); }
  }

  function renderStill() {
    // reduced motion: each frame shows its step's settled state once
    stages.forEach(st => render(st, st.frame === 5 ? 6 : st.frame, 0));
  }

  /* ---------- order: honest demo ---------- */
  const toast = $('.toast');
  let toastTimer = 0;
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-order]');
    if (!el) return;
    e.preventDefault();
    toast.textContent = 'Koyla is a fictional kitchen, so this demo takes no orders. Nothing was charged.';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
  });

  chips.forEach((c, i) => c.addEventListener('click', e => {
    e.preventDefault();
    scrollTo({ top: stepY(i), behavior: RM ? 'auto' : 'smooth' });
  }));

  // the sharp close-up crop is only needed from step 4 on: fetch it after first paint
  const loadClose = () => stages.forEach(st => { st.closeImg.src = st.closeImg.dataset.src; });
  addEventListener('load', () => ('requestIdleCallback' in window ? requestIdleCallback(loadClose, { timeout: 1500 }) : setTimeout(loadClose, 600)));

  addEventListener('scroll', onScroll, { passive: true });
  let sized = '';
  addEventListener('resize', () => {
    const key = innerWidth + 'x' + (firstStage.clientHeight || innerHeight);
    if (key === sized) return;           // phone URL bar showing/hiding: nothing to re-lay out
    sized = key; st0Dirty(); measure(); if (RM) renderStill(); onScroll();
  });
  reduce.addEventListener?.('change', () => location.reload());
  const start = () => { sized = innerWidth + 'x' + (firstStage.clientHeight || innerHeight); measure(); if (RM) renderStill(); onScroll(); current = target; };
  if (document.fonts && document.fonts.load) document.fonts.load('800 100px "Anek Latin"').then(start, start);
  start();
})();
