import { CanvasTexture, LinearFilter } from "three";
import { look, tone } from "../look";

/** The glowing screens along the route. Each one is a small canvas that redraws a few times a second. */
type G = CanvasRenderingContext2D;
const INK = "#0b1a5e", BLUE = "#2b5be0", CREAM = "#fff1d6", ORANGE = "#ff8a3d", RED = "#ff5426", GOLD = "#ffc65c", SKY = "#8fb4ff";

function screen(w: number, h: number, draw: (g: G, t: number) => void) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  const tex = new CanvasTexture(c);
  tex.minFilter = tex.magFilter = LinearFilter; tex.generateMipmaps = false;
  let last = -1;
  return {
    tex,
    tick(t: number) {
      const f = Math.floor(t * 12);
      if (f === last) return;
      last = f; g.save(); draw(g, t); g.restore(); tex.needsUpdate = true;
    },
  };
}
export type Screen = ReturnType<typeof screen>;
const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = tone(c); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const rect = (g: G, x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = tone(c); g.fillRect(x, y, w, h); };

/** Viralense: a reel that keeps cutting, with the view count climbing. */
export const reel = () => screen(108, 192, (g, t) => {
  const cut = Math.floor(t / 1.1) % 5, u = (t / 1.1) % 1;
  if (cut === 0) { rect(g, 0, 0, 108, 192, ORANGE); disc(g, 54, 84 - u * 10, 34, CREAM); rect(g, 0, 122, 108, 70, INK); }
  if (cut === 1) { rect(g, 0, 0, 108, 192, SKY); rect(g, 20 + u * 6, 60, 60, 46, CREAM); g.strokeStyle = tone(CREAM); g.lineWidth = 8; g.beginPath(); g.arc(82 + u * 6, 82, 14, -1.5, 1.6); g.stroke(); rect(g, 0, 118, 108, 74, RED); }
  if (cut === 2) { rect(g, 0, 0, 108, 192, INK); g.translate(54, 90); g.scale(1 + u * 0.25, 1 + u * 0.25); disc(g, 0, -26, 17, GOLD); rect(g, -24, -6, 48, 70, ORANGE); }
  if (cut === 3) { rect(g, 0, 0, 108, 192, GOLD); for (let i = 0; i < 5; i++) rect(g, 12 + i * 18, 130 - i * 18 * (0.4 + u * 0.6), 12, 192, i === 4 ? RED : INK); }
  if (cut === 4) { rect(g, 0, 0, 108, 192, BLUE); for (let i = 0; i < 7; i++) disc(g, 15 + ((i * 41) % 90), 150 - ((u * 90 + i * 26) % 150), 8, i % 2 ? CREAM : RED); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  // progress and view count
  rect(g, 8, 8, 92, 5, "rgba(255,255,255,.35)"); rect(g, 8, 8, 92 * ((t / 5.5) % 1), 5, CREAM);
  rect(g, 8, 160, 62, 22, INK);
  g.fillStyle = tone(CREAM); g.font = "900 19px sans-serif"; g.textBaseline = "middle"; g.textAlign = "left";
  const v = Math.min(2.1, 0.2 + ((t * 0.16) % 2.2));
  g.fillText(`${v.toFixed(1)}M`, 13, 172);
});

const QR = ["1111111010101111111", "1000001011001000001", "1011101001101011101", "1011101010001011101", "1011101001101011101", "1000001010101000001", "1111111010101111111", "0000000011100000000", "1010111100110110101", "0110010011010011010", "1101101010111001101", "0000000010100110010", "1111111001101011010", "1000001011010110100", "1011101010011101011", "1011101000110010110", "1011101011001101001", "1000001001101011010", "1111111010110010111"];
export const SLIDE = [CREAM, BLUE, ORANGE, INK];
/** Paradeq: slides on the big screen, starting with the code you scan. */
export const slides = () => screen(224, 126, (g, t) => {
  const n = Math.floor(t / 3) % 4, u = Math.min(1, ((t / 3) % 1) * 3);
  rect(g, 0, 0, 224, 126, SLIDE[n]);
  if (n === 0) QR.forEach((r, y) => [...r].forEach((c, x) => c === "1" && rect(g, 60 + x * 5.5, 11 + y * 5.5, 5.6, 5.6, INK)));
  if (n === 1) [0.35, 0.5, 0.42, 0.7, 0.95].forEach((v, i) => rect(g, 34 + i * 34, 108 - 84 * v * u, 24, 84 * v * u, i === 4 ? ORANGE : CREAM));
  if (n === 2) { g.lineWidth = 26; [[-1.57, 0.9, INK], [0.9, 2.6, CREAM], [2.6, 4.71, RED]].forEach(([a, b, c]) => { g.strokeStyle = tone(c as string); g.beginPath(); g.arc(112, 63, 36, a as number, (a as number) + ((b as number) - (a as number)) * u); g.stroke(); }); }
  if (n === 3) { g.strokeStyle = tone(GOLD); g.lineWidth = 9; g.beginPath(); [[20, 104], [62, 82], [100, 90], [146, 48], [200, 18]].slice(0, 2 + Math.ceil(u * 3)).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
});

/** Brokémon's little world on the giant handheld. */
const MAP = ["TTTTTTTTTTTTTT", "T..,,...~~~~.T", "T.H.,,..~~~~.T", "T.D......~~..T", "T.====.......T", "T....=..TT.H.T", "T.,,.====TT.DT", "T.,,....=====T", "T..TT...,,...T", "TTTTTTTTTTTTTT"];
export const brokemon = () => screen(112, 80, (g, t) => {
  const P = ["#133a12", "#2f6b2c", "#8fb61b", "#cfe65a"];
  MAP.forEach((r, y) => [...r].forEach((c, x) => {
    rect(g, x * 8, y * 8, 8, 8, c === "T" || c === "~" ? P[1] : c === "=" ? P[2] : c === "H" || c === "D" ? P[0] : P[3]);
    if (c === "T") rect(g, x * 8 + 2, y * 8 + 1, 4, 4, P[0]);
    if (c === ",") { rect(g, x * 8 + 1, y * 8 + 2, 2, 4, P[1]); rect(g, x * 8 + 5, y * 8 + 3, 2, 4, P[1]); }
    if (c === "~" && (x + Math.floor(t * 2)) % 3 === 0) rect(g, x * 8 + 1, y * 8 + 3, 5, 1, P[3]);
    if (c === "H") rect(g, x * 8 + 1, y * 8 + 2, 6, 3, P[2]);
  }));
  const path = [[2, 4], [5, 4], [5, 6], [8, 6], [8, 7], [11, 7], [8, 7], [8, 6], [5, 6], [5, 4]];
  const s = (t * 0.9) % path.length, i = Math.floor(s), a = path[i], b = path[(i + 1) % path.length], k = s - i;
  const x = (a[0] + (b[0] - a[0]) * k) * 8, y = (a[1] + (b[1] - a[1]) * k) * 8;
  rect(g, x, y - 3, 8, 10, "#7a1407"); rect(g, x + 1, y - 2, 6, 4, "#ffdcae"); rect(g, x + 1, y + 2, 6, 4, RED);
});

/** Hintora: an app window, and the companion showing where to click. */
export const companion = () => screen(200, 130, (g, t) => {
  rect(g, 0, 0, 200, 130, CREAM); rect(g, 0, 0, 200, 16, INK); [ORANGE, GOLD, SKY].forEach((c, i) => disc(g, 11 + i * 13, 8, 4, c));
  rect(g, 0, 16, 46, 114, SKY);
  const spots = [[24, 40], [104, 48], [164, 98], [24, 84]];
  const s = t / 1.6, i = Math.floor(s) % 4, k = Math.min(1, (s % 1) * 2.2), e = k * k * (3 - 2 * k);
  [[8, 32, 32, 14], [62, 34, 84, 28], [140, 86, 48, 24], [8, 76, 32, 14]].forEach(([x, y, w, h], q) => rect(g, x, y, w, h, q === i && k === 1 ? ORANGE : q % 3 ? "#c9d6fb" : BLUE));
  const p = spots[(i + 3) % 4], n = spots[i], x = p[0] + (n[0] - p[0]) * e, y = p[1] + (n[1] - p[1]) * e + Math.sin(t * 5) * 2;
  disc(g, x + 6, y - 4, 15, RED); disc(g, x + 1, y - 7, 3.4, CREAM); disc(g, x + 11, y - 7, 3.4, CREAM); disc(g, x + 2, y - 7, 1.6, INK); disc(g, x + 12, y - 7, 1.6, INK);
});

/** A word or number in the site's display face, for banners and the kilometre boards. */
export function lettering(text: string, w: number, h: number, ink: string, paper: string | null, stretch = 100) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const tex = new CanvasTexture(c);
  tex.minFilter = tex.magFilter = LinearFilter; tex.generateMipmaps = false;
  const draw = () => {
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, w, h);
    if (paper) rect(g, 0, 0, w, h, paper);
    g.fillStyle = tone(ink); g.textAlign = "center"; g.textBaseline = "alphabetic";
    g.font = `900 100px ${look.font}, sans-serif`;
    c.style.fontStretch = `${stretch}%`;
    const m = g.measureText(text), th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const k = Math.min((w * 0.9) / m.width, (h * (paper ? 0.62 : 0.96)) / th);
    g.setTransform(k, 0, 0, k, w / 2, h / 2 + ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2) * k);
    g.fillText(text, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0);
    tex.needsUpdate = true;
  };
  draw();
  document.fonts?.load(`900 100px ${look.font}`).then(draw, () => {});
  return tex;
}
