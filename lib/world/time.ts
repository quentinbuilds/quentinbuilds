import { Color, Vector3 } from "three";

/** Colours of the sky and light from blue hour (0) to sunrise (1). The whole site takes its light from here. */
type Stop = {
  t: number; top: string; mid: string; low: string; cloud: string; glow: string; sun: string; sky: string; ground: string; rim: string;
  glowAmt: number; sunY: number; lamp: number; key: number; stars: number;
};
const S: Stop[] = [
  { t: 0, top: "#061457", mid: "#1746c4", low: "#4f93f2", cloud: "#0d2f94", glow: "#ff8a3a", sun: "#ff8440", sky: "#3f69de", ground: "#0d1a5c", rim: "#ff9d55", glowAmt: 0.85, sunY: -0.16, lamp: 1, key: 0.3, stars: 1 },
  { t: 0.3, top: "#0a1f75", mid: "#2059d6", low: "#74a9f4", cloud: "#173f9f", glow: "#ff8636", sun: "#ff8440", sky: "#4a76e4", ground: "#122268", rim: "#ff9d55", glowAmt: 1, sunY: -0.12, lamp: 1, key: 0.5, stars: 0.6 },
  { t: 0.58, top: "#164a9e", mid: "#4d8fe2", low: "#ffc194", cloud: "#4a6fb0", glow: "#ff8230", sun: "#ff8a40", sky: "#7ea3ea", ground: "#20397c", rim: "#ffb06a", glowAmt: 1.05, sunY: -0.07, lamp: 0.85, key: 0.8, stars: 0.1 },
  { t: 0.8, top: "#3b86d2", mid: "#a8d0ec", low: "#ffcb8f", cloud: "#ffa872", glow: "#ff8f35", sun: "#ff9f4c", sky: "#b4c8ea", ground: "#4a5e94", rim: "#ffc485", glowAmt: 1.05, sunY: -0.015, lamp: 0.4, key: 1.05, stars: 0 },
  { t: 1, top: "#8bcdfb", mid: "#fff0cf", low: "#ffdc9c", cloud: "#fff6e2", glow: "#ffb44c", sun: "#ffcb86", sky: "#e6ecf4", ground: "#ad9c9e", rim: "#fff0cf", glowAmt: 0.9, sunY: 0.075, lamp: 0, key: 1.35, stars: 0 },
];

const cols = ["top", "mid", "low", "cloud", "glow", "sun", "sky", "ground", "rim"] as const;
const nums = ["glowAmt", "sunY", "lamp", "key", "stars"] as const;
export type Light = Record<(typeof cols)[number], Color> & Record<(typeof nums)[number], number> & { dir: Vector3 };

const parsed = S.map((s) => ({ ...s, ...Object.fromEntries(cols.map((c) => [c, new Color(s[c])])) })) as unknown as (Light & { t: number })[];

export function makeLight(): Light {
  const o = { dir: new Vector3() } as Light;
  cols.forEach((c) => (o[c] = new Color()));
  nums.forEach((n) => (o[n] = 0));
  return o;
}

export function lightAt(t: number, o: Light) {
  t = Math.min(1, Math.max(0, t));
  let i = 0;
  while (i < parsed.length - 2 && parsed[i + 1].t < t) i++;
  const a = parsed[i], b = parsed[i + 1];
  const u = (t - a.t) / (b.t - a.t);
  cols.forEach((c) => o[c].lerpColors(a[c], b[c], u));
  nums.forEach((n) => (o[n] = a[n] + (b[n] - a[n]) * u));
  o.dir.set(0.42, Math.max(0.16, o.sunY + 0.22), -0.8).normalize();
  return o;
}
