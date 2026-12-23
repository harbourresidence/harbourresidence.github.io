/* Mərtəbənin 3D maketi. Plan şəklindəki divarları oxuyub 3D qaldırır; mənzilin üzərinə gələndə onun divarları yüksəlir.
   Məlumat və kliklər saytın özündən gəlir (#scroller svg): mənzil seçiləndə həmin svg elementinin onclick-i çağırılır. */
import * as T from "./three.module.js";

const SOLD = 0x0c0e12, RES = 0xf09632, GILT = 0xdeb078, WALL = 0xe9e3d6;
const H_LOW = 5, H_MID = 15, H_HI = 54;
let S = null;
const cache = new Map();

export function toggle(btn, box) {
  if (S) { off(); btn.setAttribute("aria-pressed", "false"); btn.textContent = "3D"; }
  else { on(box); btn.setAttribute("aria-pressed", "true"); btn.textContent = "2D"; }
}

function on(box) {
  const cv = document.createElement("canvas");
  cv.className = "f3c";
  box.appendChild(cv);
  box.classList.add("f3");
  const rn = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  rn.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const sc = new T.Scene();
  sc.add(new T.HemisphereLight(0xffffff, 0x8a7a68, 1.5));
  const sun = new T.DirectionalLight(0xfff1dc, 2.2);
  sun.position.set(-0.55, 1, 0.5);
  sc.add(sun);
  const cam = new T.PerspectiveCamera(32, 1, 10, 20000);
  const grp = new T.Group();
  sc.add(grp);
  const scr = box.querySelector("#scroller");
  S = { box, cv, rn, sc, cam, grp, scr, az: -0.22, pol: 0.8, z: 1, w: 1600, h: 500, units: [], dirty: true, raf: 0, hot: null, arm: null, ptr: new Map(), gen: 0 };

  S.mo = new MutationObserver(ms => {
    if (ms.some(m => m.type === "childList" && m.target === scr)) build(); else paint();
  });
  S.mo.observe(scr, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  S.ro = new ResizeObserver(size);
  S.ro.observe(box);

  S.zoom = e => {
    e.stopImmediatePropagation();
    S.z = clamp(S.z * (e.currentTarget.id === "zin" ? 0.8 : 1.25), 0.25, 1.6);
    S.dirty = true;
  };
  S.zb = ["zin", "zout"].map(id => document.getElementById(id)).filter(Boolean);
  S.zb.forEach(b => b.addEventListener("click", S.zoom, true));

  cv.addEventListener("click", e => e.stopPropagation());
  cv.addEventListener("wheel", e => {
    if (e.ctrlKey) return;
    const z = clamp(S.z * (e.deltaY < 0 ? 0.87 : 1.15), 0.25, 1.6);
    if (z === S.z) return;
    e.preventDefault();
    S.z = z; S.dirty = true;
  }, { passive: false });
  cv.addEventListener("pointerdown", down);
  cv.addEventListener("pointermove", move);
  cv.addEventListener("pointerup", up);
  cv.addEventListener("pointercancel", e => S.ptr.delete(e.pointerId));
  cv.addEventListener("pointerleave", e => e.pointerType === "mouse" && hover(null));

  size();
  if (cam.aspect < 1) { S.az = -1.15; S.pol = 0.95; }
  build();
  const loop = () => { S && (S.raf = requestAnimationFrame(loop), frame()); };
  loop();
}

function off() {
  cancelAnimationFrame(S.raf);
  S.mo.disconnect();
  S.ro.disconnect();
  S.zb.forEach(b => b.removeEventListener("click", S.zoom, true));
  hover(null);
  clear();
  S.rn.dispose();
  S.cv.remove();
  S.box.classList.remove("f3");
  S = null;
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function clear() {
  S.grp.traverse(o => {
    o.geometry && o.geometry.dispose();
    if (o.material) { o.material.map && o.material.map.dispose(); o.material.dispose(); }
  });
  S.grp.clear();
  S.units = [];
}

function size() {
  if (!S) return;
  const w = S.box.clientWidth, h = S.box.clientHeight;
  if (!w || !h) return;
  S.rn.setSize(w, h, false);
  S.cam.aspect = w / h;
  S.cam.updateProjectionMatrix();
  S.dirty = true;
}

function pts(g) {
  const p = g.querySelector("polygon");
  if (p) return [p.getAttribute("points").trim().split(/\s+/).map(s => s.split(",").map(Number))];
  return [...g.querySelectorAll("rect")].map(r => {
    const x = +r.getAttribute("x"), y = +r.getAttribute("y"), w = +r.getAttribute("width"), h = +r.getAttribute("height");
    return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  });
}

function label(a, b) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 128;
  const x = c.getContext("2d");
  x.textAlign = "center";
  x.shadowColor = "rgba(20,12,6,.95)"; x.shadowBlur = 10;
  x.fillStyle = "#fff";
  x.font = "600 58px Jost,system-ui,sans-serif";
  x.fillText(a, 128, 62);
  x.font = "400 30px Jost,system-ui,sans-serif";
  x.fillStyle = "#f3e9dc";
  x.fillText(b, 128, 106);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
  s.renderOrder = 5;
  return s;
}

/* Plan şəklindən divar maskası: fon tünd, divarlar qalın açıq xətlərdir; nazik mebel xətləri və yazılar silinir. */
function wallMask(img, w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.imageSmoothingQuality = "high";
  x.drawImage(img, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data, n = w * h;
  const a = new Uint8Array(n), b = new Uint8Array(n);
  for (let i = 0; i < n; i++) a[i] = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11 > 96 ? 1 : 0;
  for (let y = 1; y < h - 1; y++) for (let q = 1; q < w - 1; q++) {
    const i = y * w + q;
    b[i] = a[i] & a[i - 1] & a[i + 1] & a[i - w] & a[i + w] & a[i - w - 1] & a[i - w + 1] & a[i + w - 1] & a[i + w + 1];
  }
  a.fill(0);
  for (let y = 1; y < h - 1; y++) for (let q = 1; q < w - 1; q++) {
    const i = y * w + q;
    if (b[i]) { a[i] = a[i - 1] = a[i + 1] = a[i - w] = a[i + w] = a[i - w - 1] = a[i - w + 1] = a[i + w - 1] = a[i + w + 1] = 1; }
  }
  return a;
}

/* Hər pikselin hansı mənzilə düşdüyü (çoxbucaqlının sətir-sətir doldurulması). */
function idMap(polys, w, h) {
  const id = new Uint8Array(w * h);
  polys.forEach((list, k) => list.forEach(p => {
    let y0 = h, y1 = 0;
    p.forEach(q => { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(h - 1, Math.ceil(y1)); y++) {
      const xs = [], yc = y + 0.5;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const a = p[i], b = p[j];
        if ((a[1] > yc) !== (b[1] > yc)) xs.push(a[0] + (yc - a[1]) / (b[1] - a[1]) * (b[0] - a[0]));
      }
      xs.sort((m, n) => m - n);
      for (let i = 0; i + 1 < xs.length; i += 2)
        for (let q = Math.max(0, Math.round(xs[i])); q < Math.min(w, Math.round(xs[i + 1])); q++) id[y * w + q] = k + 1;
    }
  }));
  return id;
}

/* Maskadan qutular: sətirdəki ardıcıl piksellər, eyni enli alt sətirlərlə birləşdirilir. */
function boxes(own, w, h, bit, out) {
  let open = new Map();
  for (let y = 0; y <= h; y++) {
    const next = new Map();
    if (y < h) for (let q = 0; q < w; q++) {
      if (!(own[y * w + q] & bit)) continue;
      const x0 = q;
      while (q < w && own[y * w + q] & bit) q++;
      const key = x0 * 4096 + q, o = open.get(key);
      if (o) { open.delete(key); next.set(key, o); } else next.set(key, { x0, x1: q, y0: y });
    }
    open.forEach(o => out.push(o.x0, o.y0, o.x1, y));
    open = next;
  }
}

function wallGeo(r) {
  const n = r.length / 4, pos = new Float32Array(n * 90), nor = new Float32Array(n * 90);
  let k = 0;
  const quad = (a, b, c, d, nx, ny, nz) => {
    for (const p of [a, b, c, a, c, d]) { pos[k] = p[0]; pos[k + 1] = p[1]; pos[k + 2] = p[2]; nor[k] = nx; nor[k + 1] = ny; nor[k + 2] = nz; k += 3; }
  };
  for (let i = 0; i < r.length; i += 4) {
    const x0 = r[i], z0 = r[i + 1], x1 = r[i + 2], z1 = r[i + 3];
    quad([x0, 1, z0], [x0, 1, z1], [x1, 1, z1], [x1, 1, z0], 0, 1, 0);
    quad([x0, 0, z1], [x1, 0, z1], [x1, 1, z1], [x0, 1, z1], 0, 0, 1);
    quad([x1, 0, z0], [x0, 0, z0], [x0, 1, z0], [x1, 1, z0], 0, 0, -1);
    quad([x1, 0, z1], [x1, 0, z0], [x1, 1, z0], [x1, 1, z1], 1, 0, 0);
    quad([x0, 0, z0], [x0, 0, z1], [x0, 1, z1], [x0, 1, z0], -1, 0, 0);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(pos, 3));
  g.setAttribute("normal", new T.BufferAttribute(nor, 3));
  return g;
}

function walls(img, polys, w, h) {
  const m = wallMask(img, w, h), id = idMap(polys, w, h), own = new Uint32Array(w * h), R = 5;
  const dx = [0, R, -R, 0, 0, R, R, -R, -R], dy = [0, 0, 0, R, -R, R, -R, R, -R];
  for (let y = 0; y < h; y++) for (let q = 0; q < w; q++) {
    const i = y * w + q;
    if (!m[i]) continue;
    let o = 0;
    for (let d = 0; d < 9; d++) {
      const xx = q + dx[d], yy = y + dy[d];
      if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
      const v = id[yy * w + xx];
      if (v && v < 31) o |= 1 << (v - 1);
    }
    own[i] = o || (1 << 31);
  }
  const res = [];
  for (let k = 0; k <= polys.length; k++) {
    const out = [];
    boxes(own, w, h, k < polys.length ? (1 << k) : (1 << 31), out);
    res.push(out);
  }
  return res;
}

function load(href) {
  if (!cache.has(href)) cache.set(href, new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = href; }));
  return cache.get(href);
}

function build() {
  if (!S) return;
  hover(null);
  S.arm = null;
  clear();
  const gen = ++S.gen;
  const svg = S.scr.querySelector("svg");
  if (!svg) return;
  const vb = svg.viewBox.baseVal, w = S.w = Math.round(vb.width), h = S.h = Math.round(vb.height);

  const slab = new T.Mesh(new T.BoxGeometry(w + 36, 16, h + 36), new T.MeshStandardMaterial({ color: 0x1d1510, roughness: 0.9 }));
  slab.position.set(w / 2, -8.5, h / 2);
  S.grp.add(slab);

  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const els = [...svg.querySelectorAll("g.u")], polys = els.map(pts);
  els.forEach((g, i) => {
    const shapes = polys[i].map(p => new T.Shape(p.map(q => new T.Vector2(q[0], -q[1]))));
    const tint = new T.Mesh(new T.ShapeGeometry(shapes), new T.MeshBasicMaterial({ transparent: true, depthWrite: false }));
    tint.rotation.x = -Math.PI / 2;
    tint.position.y = 0.6;
    const pg = new T.ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false });
    pg.rotateX(-Math.PI / 2);
    const pick = new T.Mesh(pg, new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
    pick.scale.y = H_MID;
    const wall = new T.Mesh(new T.BufferGeometry(), new T.MeshStandardMaterial({ color: WALL, roughness: 0.8 }));
    wall.scale.y = still ? H_MID : 0.01;
    const tx = g.querySelectorAll("text");
    const sp = label(tx[0] ? tx[0].textContent : g.dataset.no, tx[1] ? tx[1].textContent : "");
    const k = Math.max(w * 0.05, 62);
    sp.scale.set(k, k / 2, 1);
    sp.position.set(tx[0] ? +tx[0].getAttribute("x") : 0, 0, tx[0] ? +tx[0].getAttribute("y") + 6 : 0);
    pick.userData = { el: g, tint, wall, sp, H: H_MID, t0: performance.now() + (still ? 0 : 250 + i * 28) };
    S.grp.add(tint, pick, wall, sp);
    S.units.push(pick);
  });
  paint();

  const img = svg.querySelector("image");
  if (!img) return;
  const href = img.getAttribute("href");
  load(href).then(im => {
    if (!S || gen !== S.gen) return;
    const tx = new T.Texture(im);
    tx.colorSpace = T.SRGBColorSpace;
    tx.anisotropy = S.rn.capabilities.getMaxAnisotropy();
    tx.needsUpdate = true;
    const pl = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tx }));
    pl.rotation.x = -Math.PI / 2;
    pl.position.set(w / 2, 0, h / 2);
    S.grp.add(pl);
    const key = href + "|" + els.length;
    let r = cache.get(key);
    if (!r) { r = walls(im, polys, w, h); cache.set(key, r); }
    S.units.forEach((p, i) => { p.userData.wall.geometry.dispose(); p.userData.wall.geometry = wallGeo(r[i]); });
    const common = new T.Mesh(wallGeo(r[els.length]), new T.MeshStandardMaterial({ color: 0xb9b2a4, roughness: 0.85 }));
    common.scale.y = H_MID * 0.8;
    S.grp.add(common);
    S.dirty = true;
  }).catch(() => {});
}

function paint() {
  if (!S) return;
  for (const p of S.units) {
    const u = p.userData, c = u.el.classList;
    const sold = c.contains("s-sold"), res = c.contains("s-res"), offc = c.contains("off"), hi = (c.contains("hot") || c.contains("sel")) && !sold && !offc;
    const col = sold ? new T.Color(SOLD) : res ? new T.Color(RES) : new T.Color(getComputedStyle(u.el).getPropertyValue("--c").trim() || "#deb078");
    u.tint.material.color.copy(col);
    u.tint.material.opacity = offc ? 0.04 : sold ? 0.66 : hi ? 0.5 : res ? 0.42 : 0.26;
    u.wall.material.color.set(sold ? 0x5d6369 : offc ? 0x7d776c : hi ? 0xfff6e6 : WALL);
    u.wall.material.emissive.set(hi ? GILT : 0x000000);
    u.wall.material.emissiveIntensity = 0.22;
    u.H = sold || offc ? H_LOW : hi ? H_HI : H_MID;
    u.sp.material.opacity = offc ? 0.15 : sold ? 0.55 : 1;
  }
  S.dirty = true;
}

function frame() {
  const now = performance.now();
  for (const p of S.units) {
    const u = p.userData, m = u.wall;
    if (now < u.t0) { S.dirty = true; continue; }
    const d = u.H - m.scale.y;
    if (Math.abs(d) > 0.05) { m.scale.y += d * 0.16; S.dirty = true; } else m.scale.y = u.H;
    u.sp.position.y = m.scale.y + 20;
  }
  if (!S.dirty) return;
  S.dirty = false;
  const a = S.cam.aspect, v = S.cam.fov * Math.PI / 360;
  const ca = Math.abs(Math.cos(S.az)), sa = Math.abs(Math.sin(S.az));
  const fitW = ((ca * S.w + sa * S.h) * 0.66) / (Math.tan(v) * a), fitH = ((sa * S.w + ca * S.h) * 0.5 * Math.cos(S.pol) + 90) / Math.tan(v);
  const d = Math.max(fitW, fitH) * S.z, sp = Math.sin(S.pol);
  const tg = new T.Vector3(S.w / 2, 10, S.h / 2);
  S.cam.position.set(tg.x + d * sp * Math.sin(S.az), tg.y + d * Math.cos(S.pol), tg.z + d * sp * Math.cos(S.az));
  S.cam.lookAt(tg);
  S.rn.render(S.sc, S.cam);
}

const ray = new T.Raycaster(), v2 = new T.Vector2();
function hit(e) {
  const r = S.cv.getBoundingClientRect();
  v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(v2, S.cam);
  const h = ray.intersectObjects(S.units, false).find(o => !o.object.userData.el.classList.contains("off"));
  return h ? h.object.userData.el : null;
}

function hover(el) {
  if (!S || S.hot === el) return;
  S.hot && S.hot.onmouseleave && S.hot.onmouseleave();
  S.hot = el;
  el && el.onmouseenter && el.onmouseenter();
  S.cv.style.cursor = el ? "pointer" : "";
}

function gap() { const p = [...S.ptr.values()]; return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); }

function down(e) {
  S.ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
  try { S.cv.setPointerCapture(e.pointerId); } catch (_) {}
  S.d = { x: e.clientX, y: e.clientY, moved: S.ptr.size > 1 };
  if (S.ptr.size === 2) S.g0 = gap() * S.z;
}

function move(e) {
  const p = S.ptr.get(e.pointerId);
  if (!p) { e.pointerType === "mouse" && hover(hit(e)); return; }
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (S.ptr.size === 2) { S.z = clamp(S.g0 / gap(), 0.25, 1.6); S.d.moved = true; S.dirty = true; return; }
  if (!S.d.moved && Math.hypot(e.clientX - S.d.x, e.clientY - S.d.y) < 6) return;
  S.d.moved = true;
  e.pointerType === "mouse" && hover(null);
  S.az -= dx * 0.008;
  S.pol = clamp(S.pol - dy * 0.006, 0.12, 1.32);
  S.dirty = true;
}

/* Kompüterdə: üzərinə gələndə divarlar qalxır, klik mənzili açır. Toxunuşda: birinci toxunuş divarları qaldırır, ikincisi açır. */
function up(e) {
  const had = S.ptr.delete(e.pointerId);
  if (!had || !S.d || S.d.moved || S.ptr.size) return;
  const el = hit(e);
  if (!el) { if (e.pointerType !== "mouse") { S.arm = null; hover(null); } return; }
  if (e.pointerType !== "mouse" && S.arm !== el && !el.classList.contains("s-sold")) { S.arm = el; hover(el); return; }
  el.onclick && el.onclick();
}
