import { Color, Vector3 } from "three";
import { look, type Look } from "../look";

const cols = ["top", "mid", "low", "cloud", "glow", "sun", "sky", "ground", "rim"] as const;
const nums = ["glowAmt", "sunY", "lamp", "key", "stars"] as const;
export type Light = Record<(typeof cols)[number], Color> & Record<(typeof nums)[number], number> & { dir: Vector3 };

type Key = Light & { t: number };
let of: Look | null = null, parsed: Key[] = [];
const keys = () => {
  if (of !== look) { of = look; parsed = look.sky.map((s) => ({ ...s, ...Object.fromEntries(cols.map((c) => [c, new Color(s[c])])) })) as unknown as Key[]; }
  return parsed;
};

export function makeLight(): Light {
  const o = { dir: new Vector3() } as Light;
  cols.forEach((c) => (o[c] = new Color()));
  nums.forEach((n) => (o[n] = 0));
  return o;
}

/** Sky and light from the start (0) to the finish (1). The whole site takes its light from here. */
export function lightAt(t: number, o: Light) {
  const parsed = keys();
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
