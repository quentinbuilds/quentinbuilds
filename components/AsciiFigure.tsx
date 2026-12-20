"use client";
import { useEffect, useRef } from "react";

type Color = "" | "o" | "g" | "m";
const W = 44;
const H = 20;

class Grid {
  ch: string[][] = [];
  co: Color[][] = [];
  constructor() {
    for (let y = 0; y < H; y++) {
      this.ch.push(Array(W).fill(" "));
      this.co.push(Array(W).fill(""));
    }
  }
  put(x: number, y: number, s: string, c: Color = "") {
    if (y < 0 || y >= H) return;
    for (let i = 0; i < s.length; i++) {
      const xx = Math.round(x) + i;
      if (xx < 0 || xx >= W) continue;
      if (s[i] === "\u0000") continue;
      this.ch[y][xx] = s[i];
      this.co[y][xx] = c;
    }
  }
  box(x: number, y: number, w: number, h: number, c: Color = "m") {
    this.put(x, y, "╭" + "─".repeat(w - 2) + "╮", c);
    for (let i = 1; i < h - 1; i++) { this.put(x, y + i, "│", c); this.put(x + w - 1, y + i, "│", c); }
    this.put(x, y + h - 1, "╰" + "─".repeat(w - 2) + "╯", c);
  }
  html() {
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return this.ch
      .map((row, y) => {
        let out = "", run = "", cur: Color = this.co[y][0];
        const flush = () => { if (run) out += cur ? `<span class="${cur}">${esc(run)}</span>` : esc(run); run = ""; };
        row.forEach((ch, x) => { const c = this.co[y][x]; if (c !== cur) { flush(); cur = c; } run += ch; });
        flush();
        return out;
      })
      .join("\n");
  }
}

const fmt = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1e3 ? (n / 1e3).toFixed(1) + "K" : String(n));

/** Viralense: a reel that cuts itself while views climb and hearts float up. */
function reel(t: number) {
  const g = new Grid();
  const px = 14, py = 0;
  g.box(px, py, 16, 20, "m");
  g.put(px + 6, py + 1, "▬▬▬", "m");
  const cut = Math.floor(t / 900) % 4;
  const scenes = [
    ["  ╲│╱   ", " ─ ◉ ─  ", "  ╱│╲   ", "▁▂▃▅▇▅▃▂"],
    [" ┌────┐ ", " │ ▶  │ ", " └────┘ ", " HOOK!  "],
    ["  (◕◡◕) ", "  /|\\   ", "  / \\   ", "  TALK  "],
    [" * 5.0 *", " BOOKED ", " ✓ ✓ ✓  ", " +LEADS "],
  ];
  scenes[cut].forEach((line, i) => g.put(px + 4, py + 5 + i, line, i === 3 ? "o" : ""));
  const prog = (t % 3600) / 3600;
  g.put(px + 2, py + 13, "━".repeat(Math.round(prog * 12)).padEnd(12, "┄"), "o");
  g.put(px + 2, py + 15, ["HOOK", "CTX ", "TALK", "CTA "][cut] + " " + String(cut + 1) + "/4", "m");
  const views = Math.floor(1240 * Math.pow(1.0009, t / 10)) % 2400000;
  g.put(px + 2, py + 17, "◉ " + fmt(views), "g");
  for (let i = 0; i < 6; i++) {
    const life = ((t / 1400 + i * 0.37) % 1);
    const hx = px + 17 + Math.round(Math.sin(life * 6 + i) * 2) + (i % 3) * 3;
    const hy = 17 - Math.floor(life * 16);
    g.put(hx, hy, life < 0.8 ? "♥" : "·", i % 2 ? "o" : "g");
  }
  g.put(0, 9, "CUT", "m");
  g.put(0, 10, (cut + 1) + "/4", "o");
  return g;
}

/** Paradeq: slides travel from the big screen through a QR code to every phone in the room. */
function slides(t: number) {
  const g = new Grid();
  const n = (Math.floor(t / 1600) % 9) + 1;
  g.box(0, 1, 20, 10, "m");
  g.put(2, 3, "SLIDE " + String(n).padStart(2, "0"), "g");
  g.put(2, 5, "▇▇▇▇▇▇▇ ▇▇▇", "");
  g.put(2, 6, "▇▇▇▇ ▇▇▇▇▇▇", "");
  g.put(2, 8, "◢◤ ◢◤ ◢◤", "o");
  g.put(7, 12, "(◕‿◕)", "");
  g.put(7, 13, " /|\\ ", "");
  g.put(5, 14, "SPEAKER", "m");
  const qr = ["█▀▀█ ▄▀", "█▄▄█ ▀▄", "▄ ▀▄▄▀█"];
  qr.forEach((l, i) => g.put(22, 4 + i, l, ""));
  g.put(22, 8, "SCAN ME", "m");
  const phones = [[31, 1], [38, 4], [31, 11], [38, 14]];
  phones.forEach(([x, y], i) => {
    g.box(x, y, 6, 6, "m");
    const lag = (t / 1600 + i * 0.13) % 1;
    const shown = lag > 0.25 ? n : n === 1 ? 9 : n - 1;
    g.put(x + 1, y + 2, String(shown).padStart(2, "0") + "▇", lag > 0.25 ? "o" : "");
    g.put(x + 1, y + 3, i === 2 && lag > 0.5 ? "AI?" : "▇▇ ", i === 2 && lag > 0.5 ? "g" : "");
  });
  for (let i = 0; i < 5; i++) {
    const p = ((t / 900) + i * 0.2) % 1;
    const x = Math.round(20 + p * 14);
    const y = Math.round(6 + Math.sin(p * Math.PI * 2 + i) * 4);
    g.put(x, y, "•", "o");
  }
  g.put(0, 18, "LIVE · 4 PHONES IN SYNC · NO APP", "m");
  return g;
}

/** Kilometer Studios: a runner with a bag, the ground and the kilometres scrolling past. */
function runner(t: number) {
  const g = new Grid();
  const f = Math.floor(t / 140) % 4;
  const frames = [
    ["   ◯  ", "  /█\\▣", "  /▌  ", " /  \\ "],
    ["   ◯  ", "  ─█─▣", "   ▌\\ ", "  /  |"],
    ["   ◯  ", "  \\█/▣", "   ▌  ", "  |\\  "],
    ["   ◯  ", "  ─█─▣", "  /▌  ", " |  \\ "],
  ];
  const bob = f % 2;
  frames[f].forEach((l, i) => g.put(17, 8 + i + bob, l, i === 0 ? "g" : ""));
  const off = Math.floor(t / 60);
  const ground = "▁▁▂▁▁▁▃▁▁▁▁▂▁▁▁▁▁▂▁▁▃▁▁▁▁▁▂▁▁▁";
  let line = "";
  for (let x = 0; x < W; x++) line += ground[(x + off) % ground.length];
  g.put(0, 13, line, "m");
  for (let k = 0; k < 3; k++) {
    const x = ((k * 16 - off) % 48 + 48) % 48 - 2;
    g.put(x, 14, "┃", "o");
    g.put(x - 1, 15, "KM" + ((Math.floor(off / 48) + k) % 42), "o");
  }
  const sun = ["  \\ | /  ", "-- ◯ --", "  / | \\  "];
  sun.forEach((l, i) => g.put(32, 1 + i, l, "g"));
  g.put(1, 2, "MALMÖ", "m");
  g.put(1, 3, "07:30 · 5K", "m");
  for (let i = 0; i < 3; i++) g.put(14 - i * 3, 10 + bob, "·", i ? "m" : "g");
  g.put(1, 18, "PACE 5'12\"  ·  RUN YOUR LIFE", "m");
  return g;
}

/** Hintora: a tiny companion that moves over an app window and points at what to click next. */
function companion(t: number) {
  const g = new Grid();
  g.box(0, 0, 44, 18, "m");
  g.put(2, 1, "● ● ●  design-app.exe", "m");
  g.put(1, 2, "─".repeat(42), "m");
  const buttons: [number, number, string][] = [[3, 4, "[ File ]"], [13, 4, "[ Layers ]"], [25, 4, "[ Export ]"], [3, 14, "[ New frame ]"], [28, 14, "[ Share ]"]];
  const step = Math.floor(t / 1800) % buttons.length;
  buttons.forEach(([x, y, s], i) => g.put(x, y, s, i === step ? "o" : ""));
  g.put(10, 8, "┌────────────────┐", "m");
  g.put(10, 9, "│   your canvas  │", "m");
  g.put(10, 10, "└────────────────┘", "m");
  const [bx, by, bs] = buttons[step];
  const [px, py] = buttons[(step + buttons.length - 1) % buttons.length];
  const k = Math.min(1, (t % 1800) / 700);
  const e = 1 - Math.pow(1 - k, 3);
  const cx = Math.round(px + (bx - px) * e + bs.length / 2 - 2);
  const cy = Math.round((py + (by - py) * e) + (by < 9 ? 2 : -2));
  g.put(cx, cy, "(•‿•)", "g");
  g.put(cx + 2, cy + (by < 9 ? -1 : 1), by < 9 ? "↑" : "↓", "g");
  if (k >= 1) {
    const tips = ["open a file", "check layers", "export it", "add a frame", "share it"];
    const tip = `step ${step + 1}: ${tips[step]}`;
    g.put(Math.min(cx + 6, 42 - tip.length), cy, tip, "o");
  }
  g.put(1, 19, "STEP " + (step + 1) + "/5 · LEARNING ANY SOFTWARE", "m");
  return g;
}

const SCENES = { reel, slides, runner, companion };

export default function AsciiFigure({ kind, label }: { kind: keyof typeof SCENES; label: string }) {
  const pre = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const el = pre.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = SCENES[kind];
    let raf = 0, visible = false, last = 0;
    const start = performance.now();
    const draw = (now: number) => {
      if (now - last > 66) { el.innerHTML = scene(now - start).html(); last = now; }
      if (visible) raf = requestAnimationFrame(draw);
    };
    el.innerHTML = scene(reduced ? 2400 : 0).html();
    if (reduced) return;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [kind]);

  return <pre ref={pre} role="img" aria-label={label} />;
}
