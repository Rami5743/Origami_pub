// Shows precomputed folding states. The data hold the middle surface of the
// sheet; its two faces and the cut edge are added here.
import { english, tr, localize } from './english.js?v=774a0f77';
localize(document.body);
const pageLink = path => {
  const query = new URLSearchParams();
  if (english()) query.set('lang', 'en');
  if (path === 'turtle.html') query.set('v', 'c69cbcd0');
  return path + (query.size ? '?' + query : '');
};
const sign = () => ($('track').dir || document.documentElement.dir) === 'rtl' ? -1 : 1;
import * as THREE from 'three';
import { TrackballControls } from './lib/TrackballControls.js';
import { LineSegments2 } from './lib/LineSegments2.js';
import { LineSegmentsGeometry } from './lib/LineSegmentsGeometry.js';
import { LineMaterial } from './lib/LineMaterial.js';
import { PAPERS, dress } from './paper.js';

// name of the data, label, the proportions for which each way of computing exists,
// and the thickness of the paper in both, over the side of the sheet
// The personal site's embedded viewer also imports the public header.
const draft = document.querySelector('header[data-draft]') !== null;
const catalog = [
  ['crane', 'עגור', { geo: ['thick', 'thin'], geo2: ['thick', 'thin'], geo3: ['thick', 'thin'], physical: ['thick'] }, [0.0016, 0.0007]],
  ['cup', 'כוס', { geo: ['thick', 'thin'], geo2: ['thick', 'thin'], geo3: ['thick', 'thin'], physical: ['thick', 'thin'] }, [0.004, 0.0007]],
  ['roll', 'קפל נודד', { geo: ['thick', 'thin'], geo2: ['thick', 'thin'], geo3: ['thick', 'thin'], physical: ['thick', 'thin'] }, [0.003, 0.0007]],
  ['reverse', 'קיפולי היפוך', { geo: ['thick', 'thin'], geo2: ['thick', 'thin'], geo3: ['thick', 'thin'], physical: ['thick', 'thin'] }, [0.0016, 0.0007]],
  ['reverse2', 'קיפולי היפוך 2', { geo: [], geo2: [], geo3: [], physical: [] }, [0.0016, 0.0007], 'ideal'],
  ['leg', 'רגל קרנף', { geo: [], geo2: [], geo3: [], physical: [] }, [0.0016, 0.0007], 'ideal'],
  ['turtle', 'צב', { geo: ['thin'], geo2: [], geo3: [], physical: [] }, [0.0016, 0.0004], 'ideal'],
  ['rhino', 'קרנף', { geo: ['thick', 'thin'], geo2: [], geo3: ['thick', 'thin'], physical: [] }, [0.0016, 0.0004], 'ideal']];      // the last word: what is shown when the address names only the model
// Only completed runs belong on the landing page. Reuse the full catalog's
// labels and paper thicknesses, with a separate list of published sizes.
const released = {
  cup:   { geo: ['thick', 'thin'], geo2: ['thick', 'thin'] },
  crane: { geo: ['thick', 'thin'], geo2: ['thick', 'thin'] },
  rhino: { geo: ['thin'], geo2: [] }
};
const MODELS = draft ? catalog : Object.entries(released).map(([id, runs]) => {
  const [, label, , sizes] = catalog.find(m => m[0] === id);
  return [id, label, runs, sizes, runs.geo[0]];
});
const DIAGRAMS = ['rhino','turtle'];               // models with a page of folding diagrams, <name>.html
// The address: #cup, #cup-thin or #cup-ideal (no thickness), and -geo2, -geo3 or -physical after it for the
// other ways of computing. The first geometric model is shown unless another one is asked for.
const WAYS = draft ? [['geo', 'גאומטרי'], ['geo2', 'גאומטרי 2'], ['geo3', 'גאומטרי 3'], ['physical', 'פיזיקלי']] : [['geo', 'גרסה 1'], ['geo2', 'גרסה 2']];
const parse = () => {
  const [id, ...rest] = location.hash.slice(1).split('-'), m = MODELS.find(q => q[0] === id) ?? MODELS[0], has = m[2];
  if (!draft && rest.includes('geo3')) rest.push('geo2');
  const asked = WAYS.slice(1).find(w => rest.includes(w[0]))?.[0] ?? '', any = k => WAYS.some(w => has[w[0]].includes(k));
  let kind = draft && rest.includes('ideal') ? 'ideal' : rest.includes('thin') ? 'thin' : m[4] && !rest.includes('thick') ? m[4] : 'thick';
  if (kind === 'thin' && !any(kind)) kind = 'thick';
  if (!any(kind)) kind = draft ? 'ideal' : m[4];
  const way = kind === 'ideal' ? null : asked && has[asked].includes(kind) ? asked : WAYS.find(w => has[w[0]].includes(kind))[0];
  // Keep public Version 2 links stable while loading the third geometric engine's data.
  const engine = !draft && way === 'geo2' ? 'geo3' : way;
  return { m, kind, way, asked, only: !any('thick') && !any('thin'), name: m[0] + (kind === 'thick' ? '' : '_' + kind) + (engine && engine !== 'physical' ? '_' + engine : '') };
};
const address = (id, kind, way) => '#' + id + (kind === 'thick' && (!draft || !MODELS.find(q => q[0] === id)[4]) ? '' : '-' + kind) + (way && way !== 'geo' ? '-' + way : '');
const $ = id => document.getElementById(id);
// The personal gallery embeds the controls without site navigation.
if (window.self !== window.top) $('drafts')?.remove();
const stage = $('stage'), slider = $('slider'), play = $('play');

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
stage.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.04, 50);
const orbit = new TrackballControls(camera, renderer.domElement);   // turns without limit in every direction
orbit.rotateSpeed = 2; orbit.zoomSpeed = 1.1; orbit.panSpeed = 0.5; orbit.dynamicDampingFactor = 0.18;
orbit.minDistance = 0.1; orbit.maxDistance = 12; orbit.keys = ['', '', ''];
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a948c, 1.7));
const sun = new THREE.DirectionalLight(0xfff2dc, 2.4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 4;
sun.shadow.normalBias = 0.004;
sun.shadow.intensity = 0.55;          // a shadow on the paper is lighter than a side of the paper that is turned away from the light, so the two are told apart
Object.assign(sun.shadow.camera, { left: -1.2, right: 1.2, top: 1.2, bottom: -1.2, near: 0.1, far: 6 });
scene.add(sun, sun.target);
const table = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.5 }));
table.receiveShadow = true;
scene.add(table);
const holder = new THREE.Group();          // turns the model upright when a step asks for it
scene.add(holder);

// The paper that is chosen: its kind, and the colours that the reader gave to its sides.
let kind = 'kami', dyed = {};
try { ({ kind = kind, dyed = dyed } = JSON.parse(localStorage.getItem('paper')) ?? {}); } catch { /* the first choice stays */ }
if (!PAPERS[kind]) kind = 'kami';
const colors = head => dyed[kind] ?? PAPERS[kind].colors ?? [head.top, head.bottom];
// The proportions of the data are those of a sheet of this kind with this side, in cm
const size = (m, i) => PAPERS[kind].mm / 10 / m[3][i];
const cm = v => v.toFixed(v < 10 ? 1 : 0).replace('.0', '');
function clothe() {
  if (!model) return;
  const c = colors(model.head), { m, kind: k } = parse(), side = size(m, k === 'thick' ? 0 : 1);
  for (const p of model.parts) if (p.mesh) {
    const [up, down, rim] = p.mesh.material;
    dress(up, kind, 0, c[0], side); dress(down, kind, 1, c[1], side); rim.color.set(c[0]);
  }
  $('top').value = c[0]; $('bottom').value = c[1];
  dirty = true;
}
function choose() {                       // after a change of the paper or of its colours
  try { localStorage.setItem('paper', JSON.stringify({ kind, dyed })); } catch { /* it holds until the page is left */ }
  label(); clothe();
}
function label() {
  const { m } = parse();
  const unit = english() ? 'cm' : 'ס"מ';
  $('thick').textContent = `${tr('קטן')} (${cm(size(m, 0))} ${unit})`;
  $('thin').textContent = `${tr('גדול')} (${cm(size(m, 1))} ${unit})`;
  $('kind').value = kind;
}

let model = null, at = 0, playing = false, dirty = true, until = null;       // until: the state at which playing stops
const MANY = 20, STEP = 38;      // a model with many steps has a long slider, of which a part is seen: STEP pixels (a centimetre) at least for every step, and three times that on average
let held = false;                // the reader drags the slider: then it is not scrolled

// Where every step begins on a long slider, in pixels, and where the last one ends. The more states a step has, the longer it is.
function marks() {
  const m = model;
  if (!m.marks) {
    const n = m.head.steps.map((s, k) => s.last - (k ? m.head.steps[k - 1].last : 0)), all = 3 * STEP * n.length;
    let c = all / n.reduce((a, b) => a + b);
    for (let i = 0; i < 20; i++) c *= all / n.reduce((a, b) => a + Math.max(STEP, c * b), 0);
    m.marks = n.reduce((a, b) => [...a, a[a.length - 1] + Math.max(STEP, c * b)], [0]);
  }
  return m.marks;
}
// The place on the slider for a state, and back.
function along(f) {
  const l = model.head.steps;
  if (!model.name.startsWith('turtle_') && l.length <= MANY) return f;
  const k = Math.max(0, l.findIndex(s => f <= s.last + 1e-6)), a = k ? l[k - 1].last : 0, w = marks();
  return w[k] + (w[k + 1] - w[k]) * (f - a) / (l[k].last - a);
}
function state(v) {
  const l = model.head.steps;
  if (!model.name.startsWith('turtle_') && l.length <= MANY) return v;
  const w = marks(), k = Math.max(0, w.findIndex(x => v <= x) - 1), a = k ? l[k - 1].last : 0;
  return a + (l[k].last - a) * (v - w[k]) / (w[k + 1] - w[k]);
}
// The scroll bar under a long slider: its grip shows which part is seen, and can be dragged.
function grip() {
  const t = $('track'), all = t.scrollWidth, w = t.clientWidth;
  $('grip').style.width = `${100 * w / all}%`; $('grip').style.insetInlineStart = `${100 * Math.abs(t.scrollLeft) / all}%`;
}
$('track').addEventListener('scroll', grip);
new ResizeObserver(grip).observe($('track'));
$('scroll').addEventListener('pointerdown', e => {
  const t = $('track'), box = $('scroll').getBoundingClientRect(), g = $('grip').getBoundingClientRect(), on = e.clientX >= g.left && e.clientX <= g.right, off = on ? (english() ? e.clientX - g.left : g.right - e.clientX) : g.width / 2;
  const go = x => { t.scrollLeft = sign() * (((english() ? x - box.left : box.right - x) - off) / box.width) * t.scrollWidth; };
  go(e.clientX); $('scroll').setPointerCapture(e.pointerId); $('scroll').onpointermove = m => go(m.clientX); e.preventDefault();
});
for (const e of ['pointerup', 'pointercancel']) $('scroll').addEventListener(e, () => { $('scroll').onpointermove = null; });
// Scrolls a long slider so that its handle is seen, with a few steps after it.
function reveal() {
  const t = $('track'), w = t.clientWidth, x = 8 + along(at), from = Math.abs(t.scrollLeft);     
  if ((model.name.startsWith('turtle_') || model.head.steps.length > MANY) && (x < from + 1.5 * STEP || x > from + w - 3 * STEP)) t.scrollLeft = sign() * Math.max(0, x - w / 2);
}


const sum = bytes => { let h = 0x811c9dc5; for (const b of bytes) h = Math.imul(h ^ b, 0x01000193) >>> 0; return h; };

async function load(name) {
  // The description and the places are two files. The browser may still keep one of them from an
  // earlier version, so the description carries the checksum of the places that belong to it.
  const get = async (f, how) => { const r = await fetch(f, how); if (!r.ok) throw new Error(f); return r; };
  let head, packed;
  for (let turn = 0; ; turn++) {
    const q = turn || name.startsWith('turtle_') ? `?t=${Date.now()}` : '';
    head = await (await get(`data/${name}.json${q}`, { cache: 'no-cache' })).json();
    if (head.files) return { name, head, parts: head.parts.map(h => ({ start: h.start, wait: h })), length: head.frames };      // every part has a file of its own, see bring
    packed = await (await get(`data/${name}.bin${q || `?v=${head.sum}`}`)).arrayBuffer();
    if (turn > 2 || sum(new Uint8Array(packed)) === head.sum) break;
  }
  // a model may consist of parts, each with triangles of its own, for one stretch of the slider
  const parts = decode(await unzip(packed), (head.parts ?? [head]).map(h => ({ ...head, ...h })), name);
  return { name, head, parts, length: head.parts ? head.frames : parts[0].frames.length };
}

const unzip = async packed => new Uint8Array(await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());

// A large model: the part that is shown and the ones beside it are loaded, and those far away are given up.
const NEAR = 2, FAR = 5;
function bring(m, k) {
  const wanted = [k, k + 1, k - 1, k + 2].filter(i => m.parts[i]?.wait && !m.parts[i].coming && Math.abs(i - k) <= NEAR);
  m.parts.forEach((p, i) => { if (p.mesh && Math.abs(i - k) > FAR) { holder.remove(p.mesh); p.geo.dispose(); p.mesh.material.forEach(x => x.dispose()); m.parts[i] = { start: p.start, wait: m.head.parts[i] }; } });
  for (const i of wanted) {
    const stub = m.parts[i]; stub.coming = true;
    (async () => {
      const r = await fetch(`data/${m.name}/${i}.bin?v=${stub.wait.sum}`); if (!r.ok) throw new Error(r.url);
      const [p] = decode(await unzip(await r.arrayBuffer()), [{ ...m.head, ...stub.wait }], m.name);
      if (model !== m || m.parts[i] !== stub) return;
      m.parts[i] = p; build(p); clothe(); show(at);
    })().catch(e => { console.error(e); setTimeout(() => { stub.coming = false; if (model === m) dirty = true, show(at); }, 3000); });
  }
}

function decode(raw, heads, name) {
  let pos = 0;
  return heads.map(part);

  function part(head) {
  const take = (n, signed) => {           // low bytes first, then high bytes
    const a = new Uint16Array(n);
    for (let i = 0; i < n; i++) a[i] = raw[pos + i] | (raw[pos + n + i] << 8);
    pos += 2 * n;
    return signed ? new Int16Array(a.buffer) : a;
  };
  const names = n => {                    // numbers of vertices: a third byte follows in a large part
    const a = take(n);
    if (!head.big) return a;
    const b = Uint32Array.from(a, (v, i) => v | raw[pos + i] << 16);
    pos += n;
    return b;
  };
  const n = head.vertices;
  const uv = take(2 * n), tri = names(3 * head.triangles);
  const cuts = take(3 * (head.cuts ?? 0)), fine = head.fine ? take(3 * head.fine) : tri, border = names(2 * head.border);
  const delta = take(3 * n * head.frames, true);
  const frames = [];
  const now = new Int32Array(3 * n);
  // On thin, densely folded packets one more byte keeps adjacent sheets
  // apart after packing. The extra deltas follow the thickness channel.
  const residual = head.detail ? new Int8Array(3 * n) : null;
  let sub = pos + n * head.frames;
  for (let f = 0; f < head.frames; f++) {
    const x = new Float32Array(3 * n);
    for (let c = 0; c < 3; c++) for (let i = 0; i < n; i++) {
      const k = 3 * i + c;
      now[k] = (now[k] + delta[f * 3 * n + c * n + i]) & 0xffff;
      if (residual) residual[k] += raw[sub++];
      x[k] = (now[k] + (residual ? residual[k] / 254 : 0)) * head.scale + head.origin[c];
    }
    frames.push(x);
  }
  // how much of its thickness the paper has at every vertex: it is thinner where many folds meet
  const full = [];
  const bytes = () => { const all = []; for (let f = 0, was = new Uint8Array(n); f < head.frames; f++) {
    const k = new Uint8Array(n);
    for (let i = 0; i < n; i++) k[i] = was[i] + raw[pos++];
    all.push(was = k);
  } return all; };
  if (head.thin) full.push(...bytes());
  if (residual) pos = sub;
  if (head.levels === 2) { const high = bytes(); full.forEach((k, f) => { full[f] = Uint16Array.from(k, (v, i) => v + 256 * high[f][i]); }); }      // more than 64 places in the pile
  // where the points are on the sheet, if that changes: they go with a fold that moves over it
  const glide = [];
  if (head.glide) {
    const step = take(2 * n * head.frames, true);
    for (let f = 0, was = new Uint16Array(2 * n); f < head.frames; f++) {
      const u = new Uint16Array(2 * n);
      for (let c = 0; c < 2; c++) for (let i = 0; i < n; i++) u[2 * i + c] = was[2 * i + c] + step[f * 2 * n + c * n + i];
      glide.push(was = u);
    }
  }
  return refine({ name, head, uv, tri, cuts, fine, border, frames, full, glide, start: head.start ?? 0 });
  }
}

// The data give the vertices of the physical model. Triangle sides that cross a
// bend are cut into pieces, and the new vertices lie on a smooth curve.
function refine(m) {
  const { cuts, head } = m, n = head.vertices;
  let total = n;
  for (let e = 0; e < cuts.length; e += 3) total += cuts[e + 2] - 1;
  const uv = new Float32Array(2 * total);
  uv.set(m.uv);
  for (let e = 0, i = n; e < cuts.length; e += 3) {
    const [a, b, k] = cuts.subarray(e, e + 3);
    for (let j = 1; j < k; j++, i++) for (let c = 0; c < 2; c++) uv[2 * i + c] = uv[2 * a + c] + (uv[2 * b + c] - uv[2 * a + c]) * j / k;
  }
  return Object.assign(m, { uv, total, mid: new Float32Array(3 * total), mn: new Float32Array(3 * total), area: new Float32Array(total) });
}

// A place on the sheet has several vertices where its triangles are seen in different states. They
// share one normal, unless the paper is folded between them.
function join(m) {
  const { mn: N, area: W, total: n, uv } = m;
  if (!m.twins) {
    const at = new Map();
    for (let i = 0; i < n; i++) { const k = uv[2 * i] * 65536 + uv[2 * i + 1]; at.has(k) ? at.get(k).push(3 * i) : at.set(k, [3 * i]); }
    m.twins = [...at.values()].filter(g => g.length > 1);
  }
  for (const g of m.twins) {
    const was = g.map(i => [N[i], N[i + 1], N[i + 2], W[i / 3]]), size = was.map(v => Math.hypot(v[0], v[1], v[2]) || 1);
    g.forEach((i, a) => was.forEach((v, b) => {
      if (a === b || v[0] * was[a][0] + v[1] * was[a][1] + v[2] * was[a][2] < 0.7 * size[a] * size[b]) return;
      for (let c = 0; c < 3; c++) N[i + c] += v[c];
      W[i / 3] += v[3];
    }));
  }
}

// Normals of a surface, not yet of unit length: the sum of N and the sum of the lengths.
function gather(X, tri, N, W) {
  N.fill(0); W.fill(0);
  for (let t = 0; t < tri.length; t += 3) {
    const a = 3 * tri[t], b = 3 * tri[t + 1], c = 3 * tri[t + 2];
    const ux = X[b] - X[a], uy = X[b + 1] - X[a + 1], uz = X[b + 2] - X[a + 2];
    const vx = X[c] - X[a], vy = X[c + 1] - X[a + 1], vz = X[c + 2] - X[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const l = Math.hypot(x, y, z);
    for (const k of [a, b, c]) { N[k] += x; N[k + 1] += y; N[k + 2] += z; W[k / 3] += l; }
  }
}

// Places of the new vertices: a cubic curve that leaves both ends of the side at
// right angles to the normals, nearly a circle when the ends are alike.
function bend(m) {
  const { cuts, mid: X, mn: N, area: W } = m;
  if (!cuts.length) return;
  gather(X, m.tri, N, W);
  const d = [0, 0, 0], ta = [0, 0, 0], tb = [0, 0, 0];
  const leave = (v, l0, size, out) => {
    const l = Math.hypot(N[v], N[v + 1], N[v + 2]) || 1, h = (d[0] * N[v] + d[1] * N[v + 1] + d[2] * N[v + 2]) / l / l;
    for (let c = 0; c < 3; c++) out[c] = d[c] - h * N[v + c];
    const q = Math.hypot(...out), ok = q > 0.05 * l0;
    for (let c = 0; c < 3; c++) out[c] = (ok ? out[c] / q : d[c] / l0) * size;
  };
  for (let e = 0, i = 3 * m.head.vertices; e < cuts.length; e += 3) {
    const a = 3 * cuts[e], b = 3 * cuts[e + 1], k = cuts[e + 2];
    for (let c = 0; c < 3; c++) d[c] = X[b + c] - X[a + c];
    const l = Math.hypot(...d) + 1e-20;
    const cos = (N[a] * N[b] + N[a + 1] * N[b + 1] + N[a + 2] * N[b + 2]) / (Math.hypot(N[a], N[a + 1], N[a + 2]) * Math.hypot(N[b], N[b + 1], N[b + 2]) || 1);
    const size = l / Math.cos(Math.acos(Math.max(-1, Math.min(1, cos))) / 4) ** 2;
    leave(a, l, size, ta); leave(b, l, size, tb);
    for (let j = 1; j < k; j++, i += 3) {
      const s = j / k, s2 = s * s, s3 = s2 * s;
      for (let c = 0; c < 3; c++) X[i + c] = (2 * s3 - 3 * s2 + 1) * X[a + c] + (s3 - 2 * s2 + s) * ta[c] + (3 * s2 - 2 * s3) * X[b + c] + (s3 - s2) * tb[c];
    }
  }
}

// Layers of paper without thickness lie at the same place. The data say which faces are covered by
// another layer, and those are left out, and they give the order of the layers in the pile. First the
// distance of the nearest layer is found for every pixel. All layers that lie there and are parallel to
// it count as one place, and of those the one that is outermost in the order is drawn, whatever their distances are.
const LAYER = 4e-5, TOGETHER = 1.5e-3;
const front = new THREE.WebGLRenderTarget(1, 1, { type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(1, 1, THREE.FloatType) });
const range = { value: new THREE.Vector2(0.1, 10) };
const SNUG = 4e-4, snug = { value: 0 };                     // layers as close as this count as one place though they are a little less parallel: not in the last step, where a model is open and its faces are curved
const probe = new THREE.ShaderMaterial({
  side: THREE.FrontSide,
  vertexShader: `attribute float level; varying float pile; varying vec3 seenAt;
    void main() { pile = level; vec4 p = modelViewMatrix * vec4(position, 1.0); seenAt = p.xyz; gl_Position = level > 500.0 ? vec4(0.0, 0.0, 2.0, 1.0) : projectionMatrix * p; }`,
  fragmentShader: 'varying float pile; varying vec3 seenAt; void main() { vec3 n = normalize(cross(dFdx(seenAt), dFdy(seenAt))); if (n.z < 0.0) n = -n; gl_FragColor = vec4(n.xy, pile, -seenAt.z); gl_FragDepth = clamp(-seenAt.z / 50.0, 0.0, 1.0); }',
});
function piled(material) {
  material.onBeforeCompile = s => {
    s.uniforms.front = { value: front.texture }; s.uniforms.range = range; s.uniforms.snug = snug;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float level; varying float pile; varying vec3 seenAt;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        pile = level; seenAt = mvPosition.xyz;
        if (level > 500.0) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform highp sampler2D front; uniform vec2 range; uniform float snug; varying float pile; varying vec3 seenAt;')
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        vec4 first = texelFetch(front, ivec2(gl_FragCoord.xy), 0); float nearest = first.w, far = -seenAt.z; vec3 facing = normalize(cross(dFdx(seenAt), dFdy(seenAt)));
        vec3 lies = vec3(first.xy, sqrt(max(0.0, 1.0 - dot(first.xy, first.xy))));
        float slant = max(0.2, abs(dot(facing, normalize(seenAt))));
        if (nearest > 0.0 && (abs(dot(facing, lies)) > 0.9986 && abs(far - nearest) < ${TOGETHER} / slant || abs(dot(facing, lies)) > 0.985 && abs(far - nearest) < snug / slant)) far = nearest - (pile - first.z) * 1e-5 + (far - nearest) * 1e-3 + (pile < first.z - 0.5 ? ${TOGETHER} : 0.0);      // what is lower in the pile goes behind the next face too, or it shows on the line between two faces
        gl_FragDepth = clamp((1.0 / range.x - 1.0 / far) / (1.0 / range.x - 1.0 / range.y), 0.0, 1.0);`);
  };
  return material;
}
// Finds the nearest layer of every pixel, before the picture is drawn.
function sound() {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2()), p = model.parts.find(p => p.mesh?.visible);
  if (front.width !== size.x || front.height !== size.y) front.setSize(size.x, size.y);
  range.value.set(camera.near, camera.far);
  const last = model.head.steps?.at(-2)?.last; snug.value = last !== undefined && at > last ? 0 : SNUG;
  renderer.info.render.frame++;                              // otherwise the library takes the vertices for already sent, and finds the layers of the state before
  const others = scene.children.filter(o => o !== holder && o.visible), was = p.mesh.material, shadows = renderer.shadowMap.autoUpdate, background = scene.background;
  others.forEach(o => { o.visible = false; }); p.mesh.material = [probe, probe, probe]; renderer.shadowMap.autoUpdate = false; scene.background = null;
  const clear = renderer.getClearColor(new THREE.Color()), alpha = renderer.getClearAlpha();
  renderer.setClearColor(0x000000, 0); renderer.setRenderTarget(front); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.setClearColor(clear, alpha);
  others.forEach(o => { o.visible = true; }); p.mesh.material = was; renderer.shadowMap.autoUpdate = shadows; scene.background = background;
}
// The inside of a model that has closed gets hardly any light.
// The paper is not a box: its border is round, so that two sides that meet exactly are seen as two layers with a groove between them.
// The round part is about 0.2 mm wide on a sheet of 20 cm, and never narrower than two pixels. The sheet is a rectangle, or a square that
// stands on a corner, by its places in the data.
const edged = (mat, box) => { const was = mat.onBeforeCompile; mat.onBeforeCompile = (shader, r) => {
  was?.call(mat, shader, r);
  shader.vertexShader = 'varying vec2 onSheet;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nonSheet = uv;');
  shader.fragmentShader = 'varying vec2 onSheet;\n' + shader.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    float inner = ${box ? `min(min(onSheet.x - ${box[0]}, ${box[2]} - onSheet.x), min(onSheet.y - ${box[1]}, ${box[3]} - onSheet.y))` : '(0.707107 - abs(onSheet.x) - abs(onSheet.y)) * 0.707107'};
    float round_ = 1.0 - clamp(inner / max(0.001, 2.2 * fwidth(inner)), 0.0, 1.0);
    if (round_ > 0.0) {
      vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), a = cross(py, normal), b = cross(normal, px);
      vec3 out_ = -sign(dot(px, a)) * (dFdx(inner) * a + dFdy(inner) * b);
      if (dot(out_, out_) > 0.0) normal = normalize(normal * sqrt(1.0 - 0.8 * round_ * round_) + normalize(out_) * 0.89 * round_);
    }`).replace('#include <opaque_fragment>', `outgoingLight *= 1.0 - 0.4 * round_ * round_;      // little light comes into the groove
    #include <opaque_fragment>`);
}; mat.customProgramCacheKey = () => (mat.userData.key ?? '') + box; };
const darken = mat => { const was = mat.onBeforeCompile; mat.userData.dark = 0; return (shader, r) => {
  was?.call(mat, shader, r);
  Object.defineProperty(shader.uniforms.dark = {}, 'value', { get: () => mat.userData.dark });
  shader.fragmentShader = 'uniform float dark;\n' + shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight *= 1.0 - dark;\n#include <opaque_fragment>');
}; };
const HIDDEN = 1000;

function build(m) {
  const { head, fine: tri, border, total: n } = m, b = head.border;
  // vertices: upper face, lower face, then four for every border edge
  m.pos = new Float32Array(3 * (2 * n + 4 * b));
  m.nor = new Float32Array(m.pos.length);
  const up = [], down = [], rim = [];
  for (let t = 0; t < tri.length; t += 3) {
    up.push(tri[t], tri[t + 1], tri[t + 2]);
    if (t < tri.length - 3 * (head.lone ?? 0)) down.push(n + tri[t], n + tri[t + 2], n + tri[t + 1]);      // the last ones have a lower face that is never seen
  }
  for (let e = 0; e < b; e++) { const q = 2 * n + 4 * e; rim.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
  const g = m.geo = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('normal', new THREE.BufferAttribute(m.nor, 3).setUsage(THREE.DynamicDrawUsage));
  const st = m.st = new Float32Array(2 * m.pos.length / 3);   // the place on the sheet, whose side is 1
  const place = (i, v) => { for (let c = 0; c < 2; c++) st[2 * i + c] = m.uv[2 * v + c] * head.uvScale + head.uvOrigin[c]; };
  for (let i = 0; i < n; i++) { place(i, i); place(n + i, i); }
  for (let e = 0; e < b; e++) { const q = 2 * n + 4 * e; place(q, border[2 * e]); place(q + 1, border[2 * e + 1]); place(q + 2, border[2 * e]); place(q + 3, border[2 * e + 1]); }
  g.setAttribute('uv', new THREE.BufferAttribute(st, 2).setUsage(m.glide.length ? THREE.DynamicDrawUsage : THREE.StaticDrawUsage));
  g.setIndex([...up, ...down, ...rim]);
  g.addGroup(0, up.length, 0); g.addGroup(up.length, down.length, 1); g.addGroup(up.length + down.length, rim.length, 2);
  const paper = color => new THREE.MeshStandardMaterial({ color, roughness: 0.92, shadowSide: THREE.DoubleSide, flatShading: !head.thickness && !head.levels });
  const mat = [paper(head.top), paper(head.bottom)];
  if (head.levels) {
    m.level = new Float32Array(m.pos.length / 3);
    g.setAttribute('level', new THREE.BufferAttribute(m.level, 1).setUsage(THREE.DynamicDrawUsage));
    mat.forEach(piled);
  }
  mat.push(new THREE.MeshStandardMaterial({ color: head.top, roughness: 1, side: THREE.DoubleSide }));
  if (head.lone) mat[1].onBeforeCompile = darken(mat[1]);
  if (head.levels) mat.forEach(x => { x.userData.key = 'piled'; });
  if (head.lone) mat[1].userData.key += 'dark';
  const box = [Infinity, Infinity, -Infinity, -Infinity]; let round = 0;
  for (let i = 0; i < n; i++) { const x = st[2 * i], y = st[2 * i + 1]; box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); round = Math.max(round, Math.abs(x) + Math.abs(y)); }
  const corner = box[0] < -0.01 && round < 0.72;           // a square on its corner, round the middle
  mat.slice(0, 2).forEach(x => edged(x, corner ? null : box.map(v => v.toFixed(5))));
  const mesh = new THREE.Mesh(g, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = head.thickness > 0;           // layers without thickness would shade each other in patches
  mesh.frustumCulled = false;
  mesh.visible = false;
  m.mesh = mesh;
  holder.add(mesh);
}

// Creases are lines of constant width on the screen, drawn along the triangle
// sides that lie on them.
const ink = new LineMaterial({ color: 0x1a120c, linewidth: 1.8, transparent: true, opacity: 0.8 });
const drawn = new LineSegments2(new LineSegmentsGeometry(), ink);
drawn.matrixAutoUpdate = false; drawn.frustumCulled = false; drawn.visible = false;
scene.add(drawn);

function onCreases(m) {                    // for every crease, pairs of neighbouring vertices along it
  const { head, uv, total: n } = m, at = i => [uv[2 * i], uv[2 * i + 1]].map((v, k) => v * head.uvScale + head.uvOrigin[k]);
  return head.marks.map(({ path, line }) => {
    if (path) return path;
    const [a, b] = line;
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], on = [];
    for (let i = 0; i < n; i++) {
      const p = at(i), x = p[0] - a[0], y = p[1] - a[1], s = x * u[0] + y * u[1];
      if (Math.abs(x * u[1] - y * u[0]) < 8e-5 && s > -8e-5 && s < L + 8e-5) on.push([s, i]);
    }
    return on.sort((p, q) => p[0] - q[0]).map(p => p[1]);
  });
}

function paint(m, frame) {                 // the creases that are folded now
  m.along ??= onCreases(m);
  strips.visible = false;
  if (m.head.levels) { drawn.visible = false; return; }      // drawn anew for every place of the eye
  const out = [], X = m.pos, low = 3 * m.total;
  if ($('creases').checked) m.head.marks.forEach((k, j) => {
    if (!k.on.some(r => r[0] <= frame && frame < r[1])) return;
    const v = m.along[j];
    for (let i = 1; i < v.length; i++) for (const face of [0, low]) for (const q of [v[i - 1], v[i]]) out.push(X[face + 3 * q], X[face + 3 * q + 1], X[face + 3 * q + 2]);
  });
  drawn.visible = out.length > 0;
  if (!out.length) return;
  drawn.geometry.dispose();
  drawn.geometry = new LineSegmentsGeometry().setPositions(out);
}

// On paper without thickness a line is a strip that lies in its facet, on both sides of the
// crease, at the level of that facet. Its width is constant on the screen.
const strips = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0x1a120c, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
strips.frustumCulled = false; strips.visible = false;
scene.add(strips);
function paintPiled(m, frame) {
  const out = [], { mid: X, mn: N, level } = m, eye = holder.worldToLocal(camera.position.clone());
  const pixel = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / stage.clientHeight;
  const V = () => new THREE.Vector3(), a = V(), b = V(), n = V(), along = V(), look = V(), into = V(), q = V();
  if ($('creases').checked) for (const k of m.head.marks) {
    if (!k.on.some(r => r[0] <= frame && frame < r[1])) continue;
    for (const [v, side] of [[k.path, 1], [k.other, -1]]) for (let i = 1; i < v.length; i += 2) {
      a.fromArray(X, 3 * v[i - 1]); b.fromArray(X, 3 * v[i]); n.fromArray(N, 3 * v[i - 1]);
      look.subVectors(eye, a); const far = look.length(); look.normalize();
      const l = level[v[i] + (n.dot(look) < 0 ? m.total : 0)];       // of the face that looks at the eye
      along.subVectors(b, a); if (l === HIDDEN || along.length() < 1e-9) continue; along.normalize();
      into.crossVectors(n, along).multiplyScalar(side).normalize();
      const seen = Math.abs(into.dot(q.crossVectors(along, look).normalize())), wide = 0.9 * pixel * far / Math.max(seen, 0.15);
      const at = (p, w) => { q.copy(p).addScaledVector(into, w); look.subVectors(eye, q).normalize(); q.addScaledVector(look, (l + 0.4) * LAYER); return q.toArray(); };
      const c = [at(a, 0), at(b, 0), at(b, wide), at(a, wide)];
      for (const j of [0, 1, 2, 0, 2, 3]) out.push(...c[j]);
    }
  }
  strips.visible = out.length > 0;
  if (!out.length) return;
  strips.geometry.dispose();
  strips.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(out, 3));
}

// The lines run on both faces of the paper. They are moved a little towards the
// eye, less than one sheet, so that a sheet lying over them still hides them.
function lift(m) {
  if (m.head.levels) {
    const p = m.parts.find(p => p.mesh?.visible);
    paintPiled(p, Math.floor(at - p.start + 1e-6));
    strips.rotation.copy(holder.rotation);
    return;
  }
  const c = camera.position, k = 1 - (m.head.parts ? 0.5 * m.head.thickness : 0.8 * m.head.thickness + 0.0006) / c.distanceTo(orbit.target);
  drawn.matrix.makeTranslation(c.x * (1 - k), c.y * (1 - k), c.z * (1 - k)).scale(new THREE.Vector3(k, k, k)).multiply(holder.matrix);
  drawn.matrixWorldNeedsUpdate = true;
}

// The points of the triangles lie at other places of the sheet than before, and its texture stays where it was.
function slide({ st, border, head, geo, total: n }, U, V, s) {
  for (let c = 0; c < 2; c++) {
    const k = head.uvScale, o = head.uvOrigin[c], at = i => (U[2 * i + c] + (V[2 * i + c] - U[2 * i + c]) * s) * k + o;
    for (let i = 0; i < n; i++) st[2 * i + c] = st[2 * (n + i) + c] = at(i);
    for (let e = 0; e < head.border; e++) {
      const q = 2 * (2 * n + 4 * e) + c;
      st[q] = st[q + 4] = at(border[2 * e]); st[q + 2] = st[q + 6] = at(border[2 * e + 1]);
    }
  }
  geo.attributes.uv.needsUpdate = true;
}

function pose(model, g) {
  let k = 0;
  model.parts.forEach((p, i) => { if (g >= p.start) k = i; });
  const m = model.parts[k];
  if (model.head.files) { bring(model, k); model.late = !!m.wait; $('status').textContent = m.wait ? tr('טוען…') : ''; if (m.wait) return; }
  for (const p of model.parts) if (p.mesh) p.mesh.visible = false;
  m.mesh.visible = true;
  const f = g - m.start;
  if (m.head.lone) m.mesh.material[1].userData.dark = 0.75 * Math.min(1, f / 12);
  const { frames, border, head, pos, nor, total: n, mid: X, mn: N, area: W } = m, h = head.thickness * (head.thin ? 0.42 : 0.5);      // layers that touch are drawn a hair apart
  const i0 = Math.min(Math.floor(f), frames.length - 1), i1 = Math.min(i0 + 1, frames.length - 1), s = f - i0;
  const A = frames[i0], B = frames[i1], K = m.full[i0], K1 = m.full[i1];
  for (let i = 0; i < A.length; i++) X[i] = A[i] + (B[i] - A[i]) * s;
  if (m.glide.length) slide(m, m.glide[i0], m.glide[i1], s);
  bend(m);
  gather(X, m.fine, N, W);
  if (m.level) join(m);
  for (let i = 0; i < 3 * n; i += 3) {
    const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1;
    const o = h * (l / (W[i / 3] || 1)) ** 2 * (K ? (K[i / 3] + (K1[i / 3] - K[i / 3]) * s) / 255 : 1);      // on a sharp fold the faces come close, so neither breaks through the other
    for (let c = 0; c < 3; c++) {
      const v = N[i + c] /= l;
      pos[i + c] = X[i + c] + v * o; pos[3 * n + i + c] = X[i + c] - v * o;
      nor[i + c] = v; nor[3 * n + i + c] = -v;
    }
  }
  if (m.level) {
    // At a flat state only the layers that are seen have a place in the order. On the way from it or to it more of them come into sight,
    // so the whole order is taken from the neighbouring state, which has them all.
    const count = k => { let c = 0; for (let i = 0; i < n; i++) c += (k[i] & 1) + (k[i] >> 1 & 1); return c; };
    const a = s > 0 ? count(K) : 1, b = s > 0 ? count(K1) : 0, Q = a > b ? K : b > a ? K1 : s < 0.5 ? K : K1;
    for (let i = 0; i < n; i++) {
      const seen = Q[i], v = (Q[i] >> 2) - (m.head.levels === 2 ? 128 : 32);
      m.level[i] = seen & 1 ? v : HIDDEN; m.level[n + i] = seen & 2 ? -v : HIDDEN;
    }
    m.geo.attributes.level.needsUpdate = true;
  }
  for (let e = 0; e < (m.level ? 0 : head.border); e++) {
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
  const T = model.head.turns, j0 = Math.min(Math.floor(g), T.length - 1), j1 = Math.min(j0 + 1, T.length - 1);
  holder.rotation.x = THREE.MathUtils.degToRad(T[j0] + (T[j1] - T[j0]) * (g - j0));
  holder.updateMatrix();
  let low = Infinity;
  const c = Math.cos(holder.rotation.x), q = Math.sin(holder.rotation.x);
  for (let i = 0; i < 6 * n; i += 3) low = Math.min(low, pos[i + 1] * q + pos[i + 2] * c);
  table.position.z = low - 0.001;
}

function show(f) {
  if (!model) return;
  at = Math.max(0, Math.min(model.length - 1, f));
  pose(model, at);
  if (model.fit) follow(model, at);
  slider.value = along(at);
  if (!held) reveal();
  caption();
  dirty = true;
}

function caption() {
  const steps = model.head.steps;
  let k = steps.findIndex(s => at <= s.last + 1e-6);
  const started = at > 0;
  const many = model.name.startsWith('turtle_') || steps.length > MANY;                          // then the steps are those of the diagrams, with their numbers
  $('step').textContent = started ? (many ? `${k + 1}. ` : '') + tr(steps[k].text) : tr(model.head.before ?? 'הנייר פרוש. מזיזים את הסליידר כדי לקפל.');
  if (many) $('diagrams').hash = '#s' + (k + 1);
  [...$('ticks').children].forEach(b => +b.dataset.step === k && started ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
}

// Centre and radius of the model in every state, smoothed along the slider, so
// that the camera follows the paper gently and keeps the reader's own viewpoint.
function measure(m) {
  const states = m.head.files ? [] : Array.from({ length: m.length }, (_, f) => { const p = m.parts.findLast(p => f >= p.start) ?? m.parts[0]; return p.frames[f - p.start]; });
  const upright = (b, f) => { const t = THREE.MathUtils.degToRad(m.head.turns[f] ?? 0), c = Math.cos(t), q = Math.sin(t); return [b[0], b[1] * c - b[2] * q, b[1] * q + b[2] * c, b[3]]; };      // the boxes in the data are those of the paper before it is turned
  const raw = m.head.boxes?.map(upright) ?? states.map((x, f) => {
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

function setPlaying(p) { playing = p; if (!p) until = null; play.textContent = tr(p ? 'עצירה' : 'הפעלה'); last = performance.now(); }

let wish = ['thick', ''];               // the way of showing that was chosen last, for the models that offer a choice
async function open() {
  const { m: chosen, kind: form, way, asked, only, name } = parse(), id = chosen[0], has = chosen[2], thin = WAYS.some(w => has[w[0]].includes('thin'));
  if (!only && (draft || has.geo.length > 1)) wish = [form, draft ? asked : way];
  const mark = (a, on, v) => on ? a.setAttribute('aria-current', v) : a.removeAttribute('aria-current');
  const link = (a, to) => to ? a.setAttribute('href', to) : a.removeAttribute('href');
  for (const a of $('models').children) {
    const target = MODELS.find(q => q[0] === a.dataset.id);
    mark(a, target === chosen, 'page');
    if (draft) {
      a.href = target[2].geo.length && !target[4] ? address(target[0], ...wish) : '#' + target[0];
    } else {
      const size = target[2].geo.includes(wish[0]) ? wish[0] : target[4];
      const method = target[2][wish[1]]?.includes(size) ? wish[1] : 'geo';
      a.href = address(target[0], size, method);
    }
  }
  $('paper').hidden = only;
  $('diagrams').hidden = !DIAGRAMS.includes(id); $('diagrams').href = pageLink(id + '.html');
  const selected = draft ? asked : way;
  $('thick').hidden = (!draft || id === 'turtle') && !has.geo.includes('thick');
  link($('thick'), !$('thick').hidden && address(id, 'thick', selected));
  link($('thin'), thin && address(id, 'thin', selected));
  label();
  if (draft) link($('ideal'), address(id, 'ideal', asked));
  (draft ? ['thick', 'thin', 'ideal'] : ['thick', 'thin']).forEach(k => mark($(k), form === k, 'true'));
  $('way').hidden = form === 'ideal';
  for (const [k, text] of WAYS) {
    const there = has[k].includes(form);
    $(k).hidden = (!draft || id === 'turtle') && !there;
    link($(k), there && address(id, form, k));
    $(k).textContent = tr(text) + (there ? '' : ' (' + tr('עוד לא מוכן') + ')');
    mark($(k), way === k, 'true');
  }
  if (model?.name === name) return;
  setPlaying(false);
  $('status').textContent = tr('טוען…');
  try {
    const m = await load(name);
    if (parse().name !== name) return;
    model = m;
    holder.clear();
    m.parts.forEach(p => { if (!p.wait) build(p); });
    clothe();
    const last = m.length - 1;
    const many = m.name.startsWith('turtle_') || m.head.steps.length > MANY;
    $('prev').hidden = $('next').hidden = !many;
    slider.max = along(last);
    $('bar').classList.toggle('many', many);
    $('long').style.width = many ? `${along(last) + 16}px` : '';
    grip();
    const place = x => `calc(8px + (100% - 16px) * ${x / along(last)})`, from = i => i ? m.head.steps[i - 1].last : 0;
    $('ticks').replaceChildren(...m.head.steps.map((s, i) => {   // every number stands in the middle of its step
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = i + 1; b.title = tr(s.text); b.dataset.step = i;
      b.style.insetInlineStart = place((along(from(i)) + along(s.last)) / 2);
      b.onclick = () => { setPlaying(false); show(s.last); };
      return b;
    }), ...m.head.steps.slice(0, -1).map(s => { const i = document.createElement('i'); i.style.insetInlineStart = place(along(s.last)); return i; }));      // and a line between two steps
    frameCamera(m, 0);
    show(0);
    if (!m.head.files) $('status').textContent = '';
  } catch (e) {
    console.error(e);
    $('status').textContent = tr('הדגם לא נטען. כדאי לרענן את הדף.');
  }
}

$('models').replaceChildren(...MODELS.map(([id, label]) => {
  const a = document.createElement('a'); a.href = '#' + id; a.dataset.id = id; a.textContent = tr(label); return a;
}));
slider.addEventListener('input', () => { setPlaying(false); show(state(+slider.value)); });
slider.addEventListener('pointerdown', () => { held = true; });
for (const e of ['pointerup', 'pointercancel']) addEventListener(e, () => { held = false; });
// To the end of the step before, or through the next step.
$('prev').addEventListener('click', () => { if (!model) return; setPlaying(false); const l = model.head.steps.map(s => s.last).filter(x => x < at - 1e-6); show(l.length ? l[l.length - 1] : 0); });
$('next').addEventListener('click', () => { if (!model) return; until = model.head.steps.map(s => s.last).find(x => x > at + 1e-6) ?? null; if (until !== null) setPlaying(true); });
play.addEventListener('click', () => { if (!model) return; if (!playing && at >= model.length - 1) show(0); setPlaying(!playing); });
addEventListener('hashchange', open);
// Update labels without loading the mesh again or moving the camera.
new MutationObserver(() => {
  for (const [id, label] of MODELS) $('models').querySelector(`[data-id="${id}"]`).textContent = tr(label);
  for (const opt of $('kind').options) opt.text = tr(PAPERS[opt.value].label);
  play.textContent = tr(playing ? 'עצירה' : 'הפעלה');
  const status = $('status');
  if (status.textContent) status.textContent = tr(status.textContent.startsWith('טוען') || status.textContent.startsWith('Loading') ? 'טוען…' : 'הדגם לא נטען. כדאי לרענן את הדף.');
  label();
  const {m,kind:form} = parse();
  for (const [k,text] of WAYS) $(k).textContent = tr(text) + (m[2][k].includes(form) ? '' : ' (' + tr('עוד לא מוכן') + ')');
  if (!$('diagrams').hidden) $('diagrams').href = pageLink(m[0]+'.html') + $('diagrams').hash;
  const full = $('sheet')?.querySelector('a');
  if (full?.hash) full.href = pageLink('cp.html') + full.hash;
  if (!model) return;
  for (const b of $('ticks').querySelectorAll('button')) b.title = tr(model.head.steps[b.dataset.step].text);
  caption(); reveal(); grip();
}).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
$('kind').replaceChildren(...Object.entries(PAPERS).map(([k, p]) => new Option(tr(p.label), k)));
$('kind').addEventListener('change', () => { kind = $('kind').value; choose(); });
['top', 'bottom'].forEach((q, i) => $(q).addEventListener('input', () => { if (!model) return; const c = [...colors(model.head)]; c[i] = $(q).value; dyed[kind] = c; choose(); }));
$('undye').addEventListener('click', () => { delete dyed[kind]; choose(); });
$('creases').addEventListener('change', () => show(at));
$('home').addEventListener('click', () => { if (model) { orbit._lastAngle = 0; frameCamera(model); show(at); } });
$('pattern')?.addEventListener('click', () => {
  $('sheet').querySelector('img').src = `cp/${parse().name}.svg`;
  $('sheet').querySelector('a').href = pageLink('cp.html') + `#${parse().name}`;
  $('sheet').showModal();
});
$('sheet')?.addEventListener('click', e => { if (e.target === $('sheet') || e.target.closest('#close')) $('sheet').close(); });
orbit.addEventListener('change', () => { dirty = true; });
new ResizeObserver(() => {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false); ink.resolution.set(w, h);
  camera.aspect = w / h; camera.updateProjectionMatrix(); orbit.handleResize(); dirty = true;
}).observe(stage);

let last = performance.now();
renderer.setAnimationLoop(t => {
  if (playing && !model?.late) {
    show(at + Math.min(0.1, (t - last) / 1000) * 16);
    if (until !== null && at >= until) { show(until); setPlaying(false); }
    if (at >= model.length - 1) setPlaying(false);
  }
  last = t;
  orbit.update();
  if (dirty && model) {
    const near = Math.max(0.04, camera.position.distanceTo(orbit.target) - 1.1);       // as far as the model allows: layers that touch need all the precision of the depth
    if (Math.abs(near - camera.near) > 0.01) { camera.near = near; camera.updateProjectionMatrix(); }
    lift(model); if (model.head.levels) sound(); renderer.render(scene, camera); dirty = false;
  }
});
window.viewer = { show, get model() { return model; }, camera, orbit };
open();
