import { Matrix4 } from "three";

/**
 * The run cycle. Joint angles are keyed over one full stride (0 to 1, starting when the right
 * foot lands), sampled with a periodic spline, and turned into one matrix per bone.
 */

export const BONES = 13;
const P = { pelvis: 0, chest: 1, head: 2, uaR: 3, faR: 4, uaL: 5, faL: 6, thR: 7, shR: 8, ftR: 9, thL: 10, shL: 11, ftL: 12 };

type Key = [t: number, deg: number][];

const HIP: Key = [[0, 33], [0.15, 17], [0.3, -4], [0.38, -13], [0.48, -8], [0.6, 22], [0.74, 52], [0.88, 43]];
const KNEE: Key = [[0, 14], [0.14, 42], [0.28, 26], [0.38, 17], [0.48, 58], [0.6, 108], [0.72, 98], [0.86, 40], [0.95, 14]];
const ANKLE: Key = [[0, 6], [0.15, 20], [0.28, 6], [0.38, -26], [0.5, -20], [0.7, -4], [0.88, 8]];

// Jogging on the spot, for when the page stands still.
const HIP_IDLE: Key = [[0, 8], [0.25, 6], [0.5, 10], [0.72, 34], [0.9, 18]];
const KNEE_IDLE: Key = [[0, 14], [0.2, 22], [0.45, 18], [0.7, 74], [0.9, 34]];
const ANKLE_IDLE: Key = [[0, -6], [0.2, 12], [0.48, -14], [0.72, -22], [0.92, -12]];

const spline = (keys: Key, t: number) => {
  t -= Math.floor(t);
  const n = keys.length;
  let i = n - 1;
  for (let q = 0; q < n; q++) if (keys[q][0] <= t) i = q;
  const at = (k: number): [number, number] => {
    const w = Math.floor(k / n);
    const e = keys[((k % n) + n) % n];
    return [e[0] + w, e[1]];
  };
  const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  const u = (t - p1[0]) / (p2[0] - p1[0]);
  const m1 = ((p2[1] - p0[1]) / (p2[0] - p0[0])) * (p2[0] - p1[0]);
  const m2 = ((p3[1] - p1[1]) / (p3[0] - p1[0])) * (p2[0] - p1[0]);
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * p1[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[1] + (u3 - u2) * m2;
};

const rad = Math.PI / 180;
const A = 32 * rad;
const M = () => new Matrix4();
const T = (x: number, y: number, z: number) => M().makeTranslation(x, y, z);
const RX = (a: number) => M().makeRotationX(a);
const RY = (a: number) => M().makeRotationY(a);
const RZ = (a: number) => M().makeRotationZ(a);
const mul = (...m: Matrix4[]) => m.reduce((a, b) => a.multiply(b), M());

const HIP_Y = 0.94, KNEE_Y = 0.5, ANKLE_Y = 0.09, WAIST_Y = 1.05, NECK_Y = 1.52, SH_Y = 1.43, SH_Z = 0.175, LEG_Z = 0.085;

/** Fills 13 matrices for a moment of the stride. `run` blends from jogging on the spot (0) to running (1). */
export function pose(phase: number, run: number, out: Matrix4[]) {
  const mix = (a: number, b: number) => a + (b - a) * run;
  const leg = (t: number) => ({
    hip: mix(spline(HIP_IDLE, t), spline(HIP, t)) * rad,
    knee: mix(spline(KNEE_IDLE, t), spline(KNEE, t)) * rad,
    ankle: mix(spline(ANKLE_IDLE, t), spline(ANKLE, t)) * rad,
  });
  const R = leg(phase), L = leg(phase + 0.5);
  const w = Math.PI * 2 * phase;
  const lean = mix(2, 10) * rad;
  const twist = Math.cos(w) * mix(3, 9) * rad;

  // root at the pelvis; height is solved below so the standing foot stays on the ground
  const pelvisLocal = mul(RY(twist * 0.7), RX(Math.sin(w) * mix(1, 3) * rad), RZ(-lean * 0.35));
  const legChain = (s: 1 | -1, a: typeof R) => {
    const th = mul(pelvisLocal, T(0, 0, LEG_Z * s), RY(-twist * 0.7), RX(s * -1.5 * rad), RZ(a.hip));
    const shn = mul(th, T(0, KNEE_Y - HIP_Y, 0), RZ(-a.knee));
    const ft = mul(shn, T(0, ANKLE_Y - KNEE_Y, 0), RZ(a.ankle));
    const e = ft.elements;
    const y = (x: number, yy: number) => e[1] * x + e[5] * yy + e[13];
    return { th, sh: shn, ft, low: Math.min(y(-0.07, -0.09), y(0.17, -0.085)) };
  };
  const r = legChain(1, R), l = legChain(-1, L);
  const stance = -Math.min(r.low, l.low);
  // flight: both feet leave the ground around .43 and .93 of the stride
  const fl = ((phase * 2) % 1 + 1) % 1;
  const air = Math.max(0, Math.sin(((fl - 0.72) / 0.28) * Math.PI)) * (fl > 0.72 ? 1 : 0);
  const y = stance + air * mix(0.012, 0.05);
  const root = T(0, y, 0);

  const set = (i: number, m: Matrix4, bx: number, by: number, bz: number, rx = 0) => {
    out[i].copy(root).multiply(m);
    if (rx) out[i].multiply(RX(rx));
    out[i].multiply(T(-bx, -by, -bz));
  };
  set(P.pelvis, pelvisLocal, 0, HIP_Y, 0);
  const chest = mul(pelvisLocal, T(0, WAIST_Y - HIP_Y, 0), RZ(-lean * 0.65), RY(-twist * 1.9));
  set(P.chest, chest, 0, WAIST_Y, 0);
  const head = mul(chest, T(0, NECK_Y - WAIST_Y, 0), RY(twist * 1.2), RZ(lean * 0.8));
  set(P.head, head, 0, NECK_Y, 0);
  for (const s of [1, -1] as const) {
    const [th, sh, ft] = s > 0 ? [P.thR, P.shR, P.ftR] : [P.thL, P.shL, P.ftL];
    const c = s > 0 ? r : l;
    set(th, c.th, 0, HIP_Y, LEG_Z * s);
    set(sh, c.sh, 0, KNEE_Y, LEG_Z * s);
    set(ft, c.ft, 0, ANKLE_Y, LEG_Z * s);
    // arms swing against the leg on their own side
    const sw = -Math.cos(w + (s > 0 ? 0 : Math.PI));
    const ua = mul(chest, T(0, SH_Y - WAIST_Y, SH_Z * s), RX(-s * 11 * rad), RZ((mix(-8, -14) + sw * mix(12, 40)) * rad));
    const fa = mul(ua, T(0, -0.28, 0), RY(s * 22 * rad), RZ((mix(86, 98) + sw * mix(6, 16)) * rad));
    // undo the sculpted arm angle so both segments hang straight before posing
    const undo = s * A;
    const [u, f] = s > 0 ? [P.uaR, P.faR] : [P.uaL, P.faL];
    set(u, ua, 0, SH_Y, SH_Z * s, undo);
    set(f, fa, 0, SH_Y - Math.cos(A) * 0.28, (SH_Z + Math.sin(A) * 0.28) * s, undo);
  }
}

export const makeBones = () => Array.from({ length: BONES }, () => new Matrix4());
