// Shows precomputed folding states. The data hold the middle surface of the
// sheet; its two faces and the cut edge are added here.
import * as THREE from 'three';
import { TrackballControls } from './lib/TrackballControls.js';

// name of the data, label, whether there is also a version in thin paper
const MODELS = [['crane', 'עגור', false], ['cup', 'כוס', false], ['roll', 'קפל נודד', true], ['reverse', 'קיפולי היפוך', true]];
const parse = () => {                       // the address: #cup or #cup-thin
  const [id, paper] = location.hash.slice(1).split('-'), m = MODELS.find(q => q[0] === id) ?? MODELS[0];
  return { m, thin: m[2] && paper === 'thin', name: m[0] + (m[2] && paper === 'thin' ? '_thin' : '') };
};
const $ = id => document.getElementById(id);
const stage = $('stage'), slider = $('slider'), play = $('play');

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
stage.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
const orbit = new TrackballControls(camera, renderer.domElement);   // turns without limit in every direction
orbit.rotateSpeed = 2; orbit.zoomSpeed = 1.1; orbit.panSpeed = 0.5; orbit.dynamicDampingFactor = 0.18;
orbit.minDistance = 0.1; orbit.maxDistance = 12; orbit.keys = ['', '', ''];
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a948c, 1.7));
const sun = new THREE.DirectionalLight(0xfff2dc, 2.4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 4;
sun.shadow.normalBias = 0.004;
Object.assign(sun.shadow.camera, { left: -1.2, right: 1.2, top: 1.2, bottom: -1.2, near: 0.1, far: 6 });
scene.add(sun, sun.target);
const table = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.28 }));
table.receiveShadow = true;
scene.add(table);
const holder = new THREE.Group();          // turns the model upright when a step asks for it
scene.add(holder);

let model = null, at = 0, playing = false, dirty = true;

async function load(name) {
  const get = async f => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r; };
  const head = await (await get(`data/${name}.json`)).json();
  const packed = (await get(`data/${name}.bin`)).body.pipeThrough(new DecompressionStream('gzip'));
  const raw = new Uint8Array(await new Response(packed).arrayBuffer());
  let pos = 0;
  const take = (n, signed) => {           // low bytes first, then high bytes
    const a = new Uint16Array(n);
    for (let i = 0; i < n; i++) a[i] = raw[pos + i] | (raw[pos + n + i] << 8);
    pos += 2 * n;
    return signed ? new Int16Array(a.buffer) : a;
  };
  const n = head.vertices;
  const uv = take(2 * n), tri = take(3 * head.triangles), border = take(2 * head.border);
  const delta = take(3 * n * head.frames, true);
  const frames = [];
  const now = new Int32Array(3 * n);
  for (let f = 0; f < head.frames; f++) {
    const x = new Float32Array(3 * n);
    for (let c = 0; c < 3; c++) for (let i = 0; i < n; i++) {
      const k = 3 * i + c;
      now[k] = (now[k] + delta[f * 3 * n + c * n + i]) & 0xffff;
      x[k] = now[k] * head.scale + head.origin[c];
    }
    frames.push(x);
  }
  return { name, head, uv, tri, border, frames };
}

function build(m) {
  holder.clear();
  const { head, tri, border, uv } = m, n = head.vertices, b = head.border;
  // vertices: upper face, lower face, then four for every border edge
  m.pos = new Float32Array(3 * (2 * n + 4 * b));
  m.nor = new Float32Array(m.pos.length);
  const tex = new Float32Array(2 * (2 * n + 4 * b));
  const span = Math.max(...uv) || 1;
  for (let i = 0; i < 2 * n; i++) tex[i] = tex[2 * n + i] = uv[i] / span;
  const up = [], down = [], rim = [];
  for (let t = 0; t < tri.length; t += 3) {
    up.push(tri[t], tri[t + 1], tri[t + 2]);
    down.push(n + tri[t], n + tri[t + 2], n + tri[t + 1]);
  }
  for (let e = 0; e < b; e++) { const q = 2 * n + 4 * e; rim.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
  const g = m.geo = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('normal', new THREE.BufferAttribute(m.nor, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('uv', new THREE.BufferAttribute(tex, 2));
  g.setIndex([...up, ...down, ...rim]);
  g.addGroup(0, up.length, 0); g.addGroup(up.length, down.length, 1); g.addGroup(up.length * 2, rim.length, 2);
  m.sides = [head.top, head.bottom].map(color => {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1024;
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.flipY = false; map.anisotropy = 8;
    return { canvas, map, color };
  });
  m.painted = null;
  const mat = m.sides.map(s => new THREE.MeshStandardMaterial({ map: s.map, roughness: 0.92, shadowSide: THREE.DoubleSide }));
  mat.push(new THREE.MeshStandardMaterial({ color: head.top, roughness: 1, side: THREE.DoubleSide }));
  const mesh = new THREE.Mesh(g, mat);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  holder.add(mesh);
}

function paint(m, frame) {                 // the creases that are folded now, as faint lines
  const lines = $('creases').checked ? m.head.marks.filter(k => k.on.some(r => r[0] <= frame && frame < r[1])) : [];
  const key = lines.map(k => m.head.marks.indexOf(k)).join();
  if (key === m.painted) return;
  m.painted = key;
  const size = 1024 / (Math.max(...m.uv) * m.head.uvScale);
  for (const s of m.sides) {
    const c = s.canvas.getContext('2d');
    c.fillStyle = s.color; c.fillRect(0, 0, 1024, 1024);
    c.strokeStyle = 'rgba(40,25,15,.30)'; c.lineWidth = 2.2;
    for (const k of lines) {
      c.beginPath();
      k.line.forEach((p, i) => c[i ? 'lineTo' : 'moveTo']((p[0] - m.head.uvOrigin[0]) * size, (p[1] - m.head.uvOrigin[1]) * size));
      c.stroke();
    }
    s.map.needsUpdate = true;
  }
}

function pose(m, f) {
  const { frames, tri, border, head, pos, nor } = m, n = head.vertices, h = head.thickness / 2;
  const i0 = Math.min(Math.floor(f), frames.length - 1), i1 = Math.min(i0 + 1, frames.length - 1), s = f - i0;
  const A = frames[i0], B = frames[i1];
  const X = m.mid ??= new Float32Array(3 * n), N = m.mn ??= new Float32Array(3 * n);
  for (let i = 0; i < 3 * n; i++) X[i] = A[i] + (B[i] - A[i]) * s;
  const W = m.area ??= new Float32Array(n);
  N.fill(0); W.fill(0);
  for (let t = 0; t < tri.length; t += 3) {
    const a = 3 * tri[t], b = 3 * tri[t + 1], c = 3 * tri[t + 2];
    const ux = X[b] - X[a], uy = X[b + 1] - X[a + 1], uz = X[b + 2] - X[a + 2];
    const vx = X[c] - X[a], vy = X[c + 1] - X[a + 1], vz = X[c + 2] - X[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const l = Math.hypot(x, y, z);
    for (const k of [a, b, c]) { N[k] += x; N[k + 1] += y; N[k + 2] += z; W[k / 3] += l; }
  }
  for (let i = 0; i < 3 * n; i += 3) {
    const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1;
    const o = h * (l / (W[i / 3] || 1)) ** 2;      // on a sharp fold the faces come close, so neither breaks through the other
    for (let c = 0; c < 3; c++) {
      const v = N[i + c] /= l;
      pos[i + c] = X[i + c] + v * o; pos[3 * n + i + c] = X[i + c] - v * o;
      nor[i + c] = v; nor[3 * n + i + c] = -v;
    }
  }
  for (let e = 0; e < head.border; e++) {
    const a = 3 * border[2 * e], b = 3 * border[2 * e + 1], q = 3 * (2 * n + 4 * e);
    const d = [X[b] - X[a], X[b + 1] - X[a + 1], X[b + 2] - X[a + 2]];
    const o = [d[1] * N[a + 2] - d[2] * N[a + 1], d[2] * N[a] - d[0] * N[a + 2], d[0] * N[a + 1] - d[1] * N[a]];
    const l = Math.hypot(...o) || 1;
    for (let c = 0; c < 3; c++) {
      pos[q + c] = pos[a + c]; pos[q + 3 + c] = pos[b + c];
      pos[q + 6 + c] = pos[3 * n + a + c]; pos[q + 9 + c] = pos[3 * n + b + c];
      for (let k = 0; k < 12; k += 3) nor[q + k + c] = o[c] / l;
    }
  }
  m.geo.attributes.position.needsUpdate = m.geo.attributes.normal.needsUpdate = true;
  paint(m, Math.floor(f + 1e-6));
  const T = m.head.turns;
  holder.rotation.x = THREE.MathUtils.degToRad(T[i0] + (T[i1] - T[i0]) * s);
  holder.updateMatrix();
  let low = Infinity;
  const c = Math.cos(holder.rotation.x), q = Math.sin(holder.rotation.x);
  for (let i = 0; i < 6 * n; i += 3) low = Math.min(low, pos[i + 1] * q + pos[i + 2] * c);
  table.position.z = low - 0.001;
}

function show(f) {
  if (!model) return;
  at = Math.max(0, Math.min(model.frames.length - 1, f));
  pose(model, at);
  if (model.fit) follow(model, at);
  slider.value = at;
  const steps = model.head.steps;
  let k = steps.findIndex(s => at <= s.last + 1e-6);
  const started = at > 0;
  $('step').textContent = started ? steps[k].text : 'הנייר פרוש. מזיזים את הסליידר כדי לקפל.';
  [...$('ticks').children].forEach((b, i) => i === k && started ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  dirty = true;
}

// Centre and radius of the model in every state, smoothed along the slider, so
// that the camera follows the paper gently and keeps the reader's own viewpoint.
function measure(m) {
  const raw = m.frames.map((x, f) => {
    const t = THREE.MathUtils.degToRad(m.head.turns[f]), c = Math.cos(t), q = Math.sin(t);
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (let i = 0; i < x.length; i += 3) {
      const p = [x[i], x[i + 1] * c - x[i + 2] * q, x[i + 1] * q + x[i + 2] * c];
      for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); }
    }
    return [0, 1, 2].map(k => (lo[k] + hi[k]) / 2).concat(Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2);
  });
  const w = 14;
  m.fit = raw.map((_, f) => {
    const s = [0, 0, 0, 0]; let sum = 0;
    for (let j = -2 * w; j <= 2 * w; j++) {
      const g = Math.exp(-((j / w) ** 2)), r = raw[Math.max(0, Math.min(raw.length - 1, f + j))];
      sum += g; for (let k = 0; k < 4; k++) s[k] += g * r[k];
    }
    return s.map(v => v / sum);
  });
}

function fitAt(m, f) {
  const i = Math.min(Math.floor(f), m.fit.length - 1), j = Math.min(i + 1, m.fit.length - 1), s = f - i;
  return m.fit[i].map((v, k) => v + (m.fit[j][k] - v) * s);
}

function follow(m, f) {
  const now = fitAt(m, f), was = m.seen ?? now, c = new THREE.Vector3(...now);
  const away = camera.position.clone().sub(orbit.target).multiplyScalar(now[3] / was[3]);
  orbit.target.add(c.clone().sub(new THREE.Vector3(...was)));
  camera.position.copy(orbit.target).add(away);
  m.seen = now;
  sun.position.set(c.x - 1.0, c.y - 1.6, c.z + 2.2);
  sun.target.position.copy(c);
}

function frameCamera(m, at0 = at) {
  if (!m.fit) measure(m);
  const [x, y, z, r] = m.seen = fitAt(m, at0), d = new THREE.Vector3(...(m.head.view.from ?? [0.6, -1.9, 1.7]));
  const dist = 0.95 * r / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / Math.min(1, camera.aspect * 0.95);
  camera.up.set(0, 0, 1);
  orbit.target.set(x, y, z);
  camera.position.copy(orbit.target).addScaledVector(d.normalize(), dist);
  orbit.update();
}

function setPlaying(p) { playing = p; play.textContent = p ? 'עצירה' : 'הפעלה'; last = performance.now(); }

async function open() {
  const { m: chosen, thin, name } = parse(), id = chosen[0];
  if (model?.name === name) return;
  const mark = (a, on, v) => on ? a.setAttribute('aria-current', v) : a.removeAttribute('aria-current');
  [...$('models').children].forEach(a => { mark(a, a.dataset.id === id, 'page'); a.hash = '#' + a.dataset.id + (thin ? '-thin' : ''); });
  $('thick').hash = '#' + id;
  if (chosen[2]) $('thin').href = '#' + id + '-thin'; else $('thin').removeAttribute('href');
  $('thin').textContent = chosen[2] ? 'דק' : 'דק (עוד לא מוכן)';
  mark($('thick'), !thin, 'true'); mark($('thin'), thin, 'true');
  setPlaying(false);
  $('status').textContent = 'טוען…';
  try {
    const m = await load(name);
    if (parse().name !== name) return;
    model = m;
    build(m);
    const last = m.frames.length - 1;
    slider.max = last;
    $('ticks').replaceChildren(...m.head.steps.map((s, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = i + 1; b.title = s.text;
      b.style.right = `calc(8px + (100% - 16px) * ${s.last / last})`;
      b.onclick = () => { setPlaying(false); show(s.last); };
      return b;
    }));
    frameCamera(m, 0);
    show(0);
    $('status').textContent = '';
  } catch (e) {
    console.error(e);
    $('status').textContent = 'הדגם לא נטען. כדאי לרענן את הדף.';
  }
}

$('models').replaceChildren(...MODELS.map(([id, label]) => {
  const a = document.createElement('a'); a.href = '#' + id; a.dataset.id = id; a.textContent = label; return a;
}));
slider.addEventListener('input', () => { setPlaying(false); show(+slider.value); });
play.addEventListener('click', () => { if (!model) return; if (!playing && at >= model.frames.length - 1) show(0); setPlaying(!playing); });
addEventListener('hashchange', open);
$('creases').addEventListener('change', () => show(at));
$('home').addEventListener('click', () => { if (model) { orbit._lastAngle = 0; frameCamera(model); show(at); } });
$('pattern').addEventListener('click', () => {
  $('sheet').querySelector('img').src = $('sheet').querySelector('a').href = `cp/${parse().name}.svg`;
  $('sheet').showModal();
});
$('sheet').addEventListener('click', e => { if (e.target === $('sheet') || e.target.id === 'close') $('sheet').close(); });
orbit.addEventListener('change', () => { dirty = true; });
new ResizeObserver(() => {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix(); orbit.handleResize(); dirty = true;
}).observe(stage);

let last = performance.now();
renderer.setAnimationLoop(t => {
  if (playing) {
    show(at + Math.min(0.1, (t - last) / 1000) * 16);
    if (at >= model.frames.length - 1) setPlaying(false);
  }
  last = t;
  orbit.update();
  if (dirty && model) { renderer.render(scene, camera); dirty = false; }
});
window.viewer = { show, get model() { return model; }, camera, orbit };
open();
