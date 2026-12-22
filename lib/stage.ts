import type { Calm } from "@/lib/world/world";

/**
 * The world lives in the layout and never reloads. Pages only tell it where on the route they are,
 * so moving from one page to another sends the runner there.
 */
export type Tone = "night" | "day";
type State = { km: number; calm: Calm; tone: Tone; covered: boolean };
const NONE: Calm = { x: 0.25, y: 0.5, w: 0.3, h: 0.3, amount: 0, color: "#061457" };

export const stage = {
  state: { km: -0.1, calm: NONE, tone: "night", covered: false } as State,
  subs: new Set<(s: State) => void>(),
  frames: new Set<(f: { km: number; speed: number }) => void>(),
  set(p: Partial<State>) { Object.assign(this.state, p); this.subs.forEach((f) => f(this.state)); },
  clear() { this.set({ calm: { ...this.state.calm, amount: 0 } }); },
};

/** From this kilometre on the sky is bright, and text turns from cream to ink. */
export const DAWN = 3.72;
export const toneAt = (km: number): Tone => (km >= DAWN ? "day" : "night");
/** Colour the picture settles into behind text. */
export const calmColor = (km: number) => (km < 1.6 ? "#081a6b" : km < 2.9 ? "#0f348f" : km < DAWN ? "#154596" : km < 4.8 ? "#dcedfa" : "#fff1d3");

/** Measures an element and turns it into a calm area, in fractions of the window. */
export function calmFrom(el: HTMLElement | null, km: number, amount = 1): Calm {
  if (!el) return NONE;
  const r = el.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
  const px = Math.min(110, W * 0.09), py = 70;
  return { x: (r.left + r.width / 2) / W, y: (r.top + r.height / 2) / H, w: (r.width / 2 + px) / W, h: (r.height / 2 + py) / H, amount, color: calmColor(km) };
}
/** The Q drawn as a GPS trace: once around the block, then out through the tail. */
export const Q_TRACE = "M69 71 L63 77 L55 80 L45 81.5 L37 79 L27 75 L20.5 66 L17 57 L18.5 46 L17.5 38 L23 28 L31 21.5 L40 18 L50 19 L59 17.5 L69 21 L77 28.5 L81 38 L80 47 L82 56 L78 64 L69 71 L58 58 L69 71 L76 80 L88 90";
