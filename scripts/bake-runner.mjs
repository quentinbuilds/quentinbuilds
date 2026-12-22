/**
 * Sculpts the runner. Each garment and body part is a signed-distance field; surface nets turns it
 * into a mesh, and every vertex gets skinned to its two nearest bones. The result is packed into
 * lib/world/runner-mesh.ts, so the site ships a small sculpted figure and no model file.
 *
 *   node scripts/bake-runner.mjs
 */
import { writeFileSync } from "node:fs";

const STEP = 0.024;

// ---------- bind pose (metres, facing +x, y up, right side is +z) ----------
const A = (32 * Math.PI) / 180; // arms are sculpted 32° away from the body
const sh = (s) => [0, 1.43, 0.175 * s];
const el = (s) => [0, 1.43 - Math.cos(A) * 0.28, (0.175 + Math.sin(A) * 0.28) * s];
const wr = (s) => [0, 1.43 - Math.cos(A) * 0.53, (0.175 + Math.sin(A) * 0.53) * s];
const hd = (s) => [0, 1.43 - Math.cos(A) * 0.62, (0.175 + Math.sin(A) * 0.62) * s];
const hp = (s) => [0, 0.94, 0.085 * s];
const kn = (s) => [0, 0.5, 0.085 * s];
const an = (s) => [0, 0.09, 0.085 * s];

const B = { pelvis: 0, chest: 1, head: 2, uaR: 3, faR: 4, uaL: 5, faL: 6, thR: 7, shR: 8, ftR: 9, thL: 10, shL: 11, ftL: 12 };
const NEAR = {
  0: [1, 7, 10], 1: [0, 2, 3, 5], 2: [1], 3: [1, 4], 4: [3], 5: [1, 6], 6: [5],
  7: [0, 8], 8: [7, 9], 9: [8], 10: [0, 11], 11: [10, 12], 12: [11],
};

// ---------- distance functions ----------
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a) => Math.hypot(a[0], a[1], a[2]);
const cone = (a, b, ra, rb, sx = 1, sz = 1) => (p) => {
  const q = [p[0], p[1], p[2]];
  const ab = sub(b, a);
  const t = Math.max(0, Math.min(1, dot(sub(q, a), ab) / dot(ab, ab)));
  const d = [(q[0] - a[0] - ab[0] * t) / sx, q[1] - a[1] - ab[1] * t, (q[2] - a[2] - ab[2] * t) / sz];
  return (len(d) - (ra + (rb - ra) * t)) * Math.min(1, sx, sz);
};
const ell = (c, r) => (p) => {
  const q = [(p[0] - c[0]) / r[0], (p[1] - c[1]) / r[1], (p[2] - c[2]) / r[2]];
  const g = [q[0] / r[0], q[1] / r[1], q[2] / r[2]];
  const k = len(q);
  return (k * (k - 1)) / (len(g) || 1e-6);
};
const box = (c, h, r, tilt = 0) => (p) => {
  let q = sub(p, c);
  const s = Math.sin(tilt), k = Math.cos(tilt);
  q = [q[0] * k - q[1] * s, q[0] * s + q[1] * k, q[2]];
  const d = [Math.abs(q[0]) - h[0] + r, Math.abs(q[1]) - h[1] + r, Math.abs(q[2]) - h[2] + r];
  return Math.hypot(Math.max(d[0], 0), Math.max(d[1], 0), Math.max(d[2], 0)) + Math.min(Math.max(d[0], d[1], d[2]), 0) - r;
};
const smin = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - (h * h * k) / 4;
};

const side = (s) => (s > 0 ? "R" : "L");
const both = (f) => [...f(1), ...f(-1)];

/** Every part: material id, smoothing, primitives with their bone, optional clip that cuts it. */
const parts = [
  { // skin
    mat: 0, k: 0.035,
    prims: [
      [B.head, ell([0.012, 1.66, 0], [0.092, 0.112, 0.074])],
      [B.head, ell([0.045, 1.6, 0], [0.058, 0.062, 0.052])], // jaw
      [B.head, cone([0.098, 1.655, 0], [0.112, 1.632, 0], 0.011, 0.014)], // nose
      [B.head, ell([0.0, 1.64, 0.076], [0.02, 0.032, 0.011])],
      [B.head, ell([0.0, 1.64, -0.076], [0.02, 0.032, 0.011])],
      [B.chest, cone([-0.006, 1.42, 0], [0.004, 1.57, 0], 0.06, 0.05)],
      ...both((s) => [
        [B["ua" + side(s)], cone(sh(s), el(s), 0.048, 0.037)],
        [B["fa" + side(s)], cone(el(s), wr(s), 0.04, 0.026)],
        [B["fa" + side(s)], cone(wr(s), hd(s), 0.03, 0.026, 1.25, 0.8)],
        [B["th" + side(s)], cone(hp(s), kn(s), 0.085, 0.05)],
        [B["sh" + side(s)], cone(kn(s), an(s), 0.05, 0.033)],
        [B["sh" + side(s)], ell([-0.022, 0.375, 0.085 * s], [0.045, 0.115, 0.046])], // calf
      ]),
    ],
  },
  { // shirt
    mat: 1, k: 0.05, clip: (p) => 0.965 - p[1],
    prims: [
      [B.chest, ell([0.0, 1.31, 0], [0.122, 0.19, 0.182])],
      [B.chest, cone([-0.005, 1.425, -0.13], [-0.005, 1.425, 0.13], 0.066, 0.066)],
      [B.pelvis, cone([0, 1.13, 0], [0, 0.96, 0], 0.112, 0.128, 1, 1.28)],
      ...both((s) => [[B["ua" + side(s)], cone(sh(s), [0, 1.43 - Math.cos(A) * 0.17, (0.175 + Math.sin(A) * 0.17) * s], 0.066, 0.068)]]),
    ],
  },
  { // shorts
    mat: 2, k: 0.03, clip: (p) => 0.665 - p[1],
    prims: [
      [B.pelvis, cone([0, 1.03, 0], [0, 0.93, 0], 0.112, 0.112, 1, 1.25)],
      ...both((s) => [[B["th" + side(s)], cone([-0.008, 0.95, 0.084 * s], [0.0, 0.64, 0.09 * s], 0.101, 0.092, 1.08, 0.88)]]),
    ],
  },
  { // socks
    mat: 6, k: 0.02, clip: (p) => p[1] - 0.225,
    prims: both((s) => [[B["sh" + side(s)], cone([0, 0.26, 0.085 * s], an(s), 0.047, 0.041)]]),
  },
  { // shoes
    mat: 3, k: 0.03, clip: (p) => 0.026 - p[1],
    prims: both((s) => [
      [B["ft" + side(s)], cone([-0.028, 0.085, 0.085 * s], [-0.02, 0.05, 0.085 * s], 0.044, 0.046)],
      [B["ft" + side(s)], cone([0.0, 0.062, 0.085 * s], [0.155, 0.035, 0.092 * s], 0.047, 0.036, 1, 1.05)],
    ]),
  },
  { // soles
    mat: 7, k: 0.02,
    prims: both((s) => [[B["ft" + side(s)], box([0.062, 0.019, 0.088 * s], [0.142, 0.019, 0.05], 0.018, -0.03)]]),
  },
  { // cap
    mat: 4, k: 0.02, clip: (p) => 1.672 - p[1] - p[0] * 0.1,
    prims: [
      [B.head, ell([0.006, 1.672, 0], [0.108, 0.122, 0.09])],
      [B.head, ell([0.13, 1.688, 0], [0.085, 0.012, 0.068])],
    ],
  },
  { // bag
    mat: 5, k: 0.02,
    prims: [
      [B.chest, box([-0.178, 1.285, 0], [0.068, 0.19, 0.125], 0.045, 0.06)],
      [B.chest, box([-0.246, 1.215, 0], [0.024, 0.09, 0.095], 0.022, 0.06)],
    ],
  },
  { // straps and buckle
    mat: 8, k: 0.01,
    prims: [
      ...both((s) => [
        [B.chest, cone([-0.1, 1.45, 0.075 * s], [0.0, 1.503, 0.09 * s], 0.014, 0.014, 1, 1.7)],
        [B.chest, cone([0.0, 1.503, 0.09 * s], [0.094, 1.42, 0.092 * s], 0.014, 0.014, 1, 1.7)],
        [B.chest, cone([0.094, 1.42, 0.092 * s], [0.118, 1.27, 0.1 * s], 0.014, 0.013, 1, 1.7)],
        [B.chest, cone([0.118, 1.27, 0.1 * s], [0.06, 1.17, 0.15 * s], 0.013, 0.012, 1, 1.5)],
      ]),
      [B.chest, cone([0.124, 1.335, -0.095], [0.124, 1.335, 0.095], 0.009, 0.009)],
      [B.chest, box([-0.2, 1.46, 0], [0.012, 0.03, 0.03], 0.01)], // handle
    ],
  },
];

const evalPart = (part, p) => {
  let d = 1e9;
  for (const [, f] of part.prims) d = d > 1e8 ? f(p) : smin(d, f(p), part.k);
  if (part.clip) d = Math.max(d, part.clip(p));
  return d;
};

// ---------- surface nets ----------
const pos = [], nor = [], mats = [], bones = [], weights = [], idx = [];
function mesh(part) {
  const step = part.mat === 8 || part.mat === 7 ? STEP * 0.62 : part.mat === 4 || part.mat === 3 ? STEP * 0.75 : STEP;
  // bounds by probing coarsely
  const lo = [9, 9, 9], hi = [-9, -9, -9];
  for (let x = -0.4; x < 0.4; x += 0.025) for (let y = -0.05; y < 1.9; y += 0.025) for (let z = -0.62; z < 0.62; z += 0.025)
    if (evalPart(part, [x, y, z]) < 0.03) [x, y, z].forEach((v, i) => { lo[i] = Math.min(lo[i], v); hi[i] = Math.max(hi[i], v); });
  const o = lo.map((v) => v - 0.04 + 0.0013);
  const n = hi.map((v, i) => Math.ceil((v + 0.04 - o[i]) / step) + 1);
  const at = (i, j, k) => i + n[0] * (j + n[1] * k);
  const f = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++)
    f[at(i, j, k)] = evalPart(part, [o[0] + i * step, o[1] + j * step, o[2] + k * step]);
  const cell = new Int32Array(f.length).fill(-1);
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    const c = [0, 0, 0]; let m = 0;
    const v = (a, b, d) => f[at(i + a, j + b, k + d)];
    for (let e = 0; e < 12; e++) {
      const ax = e >> 2, u = e & 1, w = (e >> 1) & 1;
      const p0 = [0, 0, 0], p1 = [0, 0, 0];
      p0[(ax + 1) % 3] = p1[(ax + 1) % 3] = u; p0[(ax + 2) % 3] = p1[(ax + 2) % 3] = w; p1[ax] = 1;
      const a = v(...p0), b = v(...p1);
      if (a < 0 === b < 0) continue;
      const t = a / (a - b);
      for (let q = 0; q < 3; q++) c[q] += p0[q] + (p1[q] - p0[q]) * t;
      m++;
    }
    if (!m) continue;
    const p = [o[0] + (i + c[0] / m) * step, o[1] + (j + c[1] / m) * step, o[2] + (k + c[2] / m) * step];
    const e = 0.004;
    const g = [0, 1, 2].map((q) => { const a = [...p], b = [...p]; a[q] += e; b[q] -= e; return evalPart(part, a) - evalPart(part, b); });
    const gl = len(g) || 1;
    // pull the vertex onto the surface
    const d = evalPart(part, p);
    const nn = g.map((x) => x / gl);
    for (let q = 0; q < 3; q++) p[q] -= nn[q] * d * 0.8;
    cell[at(i, j, k)] = pos.length / 3;
    pos.push(...p); nor.push(...nn); mats.push(part.mat);
    // skinning
    const byBone = {};
    for (const [b, fn] of part.prims) byBone[b] = Math.min(byBone[b] ?? 9, fn(p));
    let best = +Object.keys(byBone).reduce((a, b) => (byBone[a] <= byBone[b] ? a : b));
    let second = best, sw = 0;
    const W = part.mat === 1 || part.mat === 2 ? 0.075 : 0.05;
    for (const b of NEAR[best]) if (byBone[b] !== undefined) {
      const w = Math.max(0, W - (byBone[b] - byBone[best])) / W * 0.5;
      if (w > sw) { sw = w; second = b; }
    }
    bones.push(best, second); weights.push(1 - sw);
  }
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const a = f[at(i, j, k)];
    for (let ax = 0; ax < 3; ax++) {
      const d = [0, 0, 0]; d[ax] = 1;
      const b = f[at(i + d[0], j + d[1], k + d[2])];
      if (a < 0 === b < 0) continue;
      const u = [0, 0, 0], w = [0, 0, 0]; u[(ax + 1) % 3] = 1; w[(ax + 2) % 3] = 1;
      const q = [
        cell[at(i, j, k)], cell[at(i - u[0], j - u[1], k - u[2])],
        cell[at(i - u[0] - w[0], j - u[1] - w[1], k - u[2] - w[2])], cell[at(i - w[0], j - w[1], k - w[2])],
      ];
      if (q.some((x) => x < 0)) continue;
      if (a < 0) idx.push(q[0], q[1], q[2], q[0], q[2], q[3]); else idx.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    }
  }
}

// skin hidden under clothes is dropped
parts[0].hide = (p) => (p[1] > 0.72 && p[1] < 1.42 && Math.abs(p[2]) < 0.24) || p[1] < 0.18 || (p[1] > 1.72);
for (const part of parts) {
  const i0 = idx.length;
  mesh(part);
  if (part.hide) {
    const keep = [];
    for (let i = i0; i < idx.length; i += 3) {
      const h = [0, 1, 2].every((q) => part.hide(pos.slice(idx[i + q] * 3, idx[i + q] * 3 + 3)));
      if (!h) keep.push(idx[i], idx[i + 1], idx[i + 2]);
    }
    idx.length = i0; for (const v of keep) idx.push(v);
  }
}
// compact unused vertices
const map = new Map(); const used = [];
for (let i = 0; i < idx.length; i++) { let m = map.get(idx[i]); if (m === undefined) { m = used.length; map.set(idx[i], m); used.push(idx[i]); } idx[i] = m; }

const V = used.length;
const buf = Buffer.alloc(8 + V * 16 + idx.length * 2);
buf.writeUInt32LE(V, 0); buf.writeUInt32LE(idx.length, 4);
used.forEach((v, n) => {
  const o = 8 + n * 16;
  for (let q = 0; q < 3; q++) buf.writeInt16LE(Math.round(pos[v * 3 + q] * 16000), o + q * 2);
  for (let q = 0; q < 3; q++) buf.writeInt8(Math.max(-127, Math.min(127, Math.round(nor[v * 3 + q] * 127))), o + 6 + q);
  buf.writeUInt8(mats[v], o + 9);
  buf.writeUInt8(bones[v * 2], o + 10); buf.writeUInt8(bones[v * 2 + 1], o + 11);
  buf.writeUInt8(Math.round(weights[v] * 255), o + 12);
});
idx.forEach((v, n) => buf.writeUInt16LE(v, 8 + V * 16 + n * 2));
if (V > 65535) throw new Error("too many vertices");
writeFileSync(new URL("../lib/world/runner-mesh.ts", import.meta.url), `// Generated by scripts/bake-runner.mjs. Do not edit by hand.\nexport const RUNNER_MESH =\n  "${buf.toString("base64")}";\n`);
console.log(`${V} vertices, ${idx.length / 3} triangles, ${(buf.length / 1024).toFixed(0)} KB`);
