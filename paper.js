// The kinds of paper: their thickness, their colours and how their surface looks.
// The pictures are made here and laid on the sheet at its real size.
import * as THREE from 'three';

export const PAPERS = {
  kami: { label: 'קאמי', mm: 0.08, tile: 3, bump: 0.25, rough: [0.72, 0.95], draw: kami },
  origamido: { label: 'אוריגמידו', mm: 0.065, tile: 5, bump: 0.9, rough: [0.97, 0.97], colors: ['#b98d5c', '#b98d5c'], draw: origamido }
};
const N = 1024;

function random(seed) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }

// smooth noise that continues over the edges of the picture, from -1 to 1
function clouds(rnd, cells) {
  const g = Float32Array.from({ length: cells * cells }, () => 2 * rnd() - 1), out = new Float32Array(N * N), s = v => v * v * (3 - 2 * v);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x * cells / N, v = y * cells / N, i = Math.floor(u), j = Math.floor(v), a = s(u - i), b = s(v - j), at = (p, q) => g[(q % cells) * cells + p % cells];
    out[y * N + x] = (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  }
  return out;
}

// fibres: thin bent lines, drawn again beyond every edge they cross
function fibres(rnd, count, length, width, light) {
  const c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, N, N); g.lineCap = 'round';
  for (let k = 0; k < count; k++) {
    const pts = [[rnd() * N, rnd() * N]], l = length * (0.4 + rnd()); let a = rnd() * 2 * Math.PI, turn = (rnd() - 0.5) * 0.25;
    for (let i = 0; i < 14; i++) { turn += (rnd() - 0.5) * 0.12; a += turn; const p = pts[i]; pts.push([p[0] + Math.cos(a) * l / 14, p[1] + Math.sin(a) * l / 14]); }
    g.strokeStyle = rnd() < 0.6 ? `rgba(255,255,255,${light * rnd()})` : `rgba(0,0,0,${light * rnd()})`; g.lineWidth = width * (0.5 + rnd());
    for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) {
      if (!pts.some(([x, y]) => x + dx > -9 && x + dx < N + 9 && y + dy > -9 && y + dy < N + 9)) continue;
      g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + dx, y + dy)); g.stroke();
    }
  }
  const d = g.getImageData(0, 0, N, N).data; return Float32Array.from({ length: N * N }, (_, i) => d[4 * i] / 127.5 - 1);
}

function picture(at, color) {                // at(i): brightness from 0 to 1
  const c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'), im = g.createImageData(N, N);
  for (let i = 0; i < N * N; i++) { const v = 255 * at(i); im.data[4 * i] = im.data[4 * i + 1] = im.data[4 * i + 2] = v; im.data[4 * i + 3] = 255; }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// kami: smooth machine-made paper with a fine grain, printed on one side
function kami() {
  const rnd = random(7), f = fibres(rnd, 5000, 60, 1.6, 0.35), n = clouds(rnd, 256);
  const bump = picture(i => 0.5 + 0.3 * f[i] + 0.15 * n[i]);
  return [[picture(i => 0.985 + 0.012 * n[i], true), bump], [picture(i => 0.975 + 0.03 * f[i], true), bump]];
}

// Origamido: handmade from long plant fibres, soft, cloudy when seen closely, and dyed through
function origamido() {
  const rnd = random(3), f = fibres(rnd, 900, 480, 2.0, 0.6), h = fibres(rnd, 5000, 120, 1.3, 0.3), a = clouds(rnd, 9), b = clouds(rnd, 34), n = clouds(rnd, 200);
  const color = picture(i => Math.min(1, 0.93 + 0.07 * f[i] + 0.035 * h[i] + 0.045 * a[i] + 0.035 * b[i]), true);
  const bump = picture(i => 0.5 + 0.28 * f[i] + 0.16 * h[i] + 0.1 * b[i] + 0.08 * n[i]);
  return [[color, bump], [color, bump]];
}

const made = {};
// Gives a material the surface of one side of a paper. cm: the side of the sheet.
export function dress(material, name, side, color, cm) {
  const p = PAPERS[name], [map, bump] = (made[name] ??= p.draw())[side];
  for (const t of [map, bump]) t.repeat.setScalar(cm / p.tile);
  Object.assign(material, { map, bumpMap: bump, bumpScale: p.bump, roughness: p.rough[side] });
  material.color.set(color); material.needsUpdate = true;
}
