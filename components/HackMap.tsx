"use client";
import { useEffect, useRef, useState } from "react";
import { hackathons } from "@/content/site";
import { tone } from "@/lib/look";
import type { Locale } from "@/lib/i18n";

/**
 * A small walkable map in the spirit of Brokémon: Denmark on the left, Sweden in the middle,
 * Finland top right, and an island for the hackathon that happened online.
 */
const W = 30, H = 16, S = 16;
const HOUSES: { id: string; x: number; y: number; roof: string; icon: string[] }[] = [
  { id: "hintora", x: 5, y: 1, roof: "#ff5426", icon: ["..###..", ".#####.", "#.###.#", "#######", ".#####.", "..###.."] },
  { id: "idealab", x: 1, y: 6, roof: "#2b5be0", icon: ["..###..", ".#####.", ".#####.", "..###..", "..###..", "...#..."] },
  { id: "milo", x: 5, y: 11, roof: "#ff8a3d", icon: [".#####.", "#.#.###", "...##.#", "#.#.###", "#######", ".#...#."] },
  { id: "h2m", x: 18, y: 5, roof: "#ff5426", icon: ["#######", "#.....#", "#.#.#.#", "#.#.#.#", "#######", "...#..."] },
  { id: "imessage", x: 18, y: 10, roof: "#2b5be0", icon: [".#####.", "#######", "#.#.#.#", "#######", ".#####.", ".#....."] },
  { id: "junction", x: 25, y: 2, roof: "#ff8a3d", icon: ["###....", "#.##...", "#..##..", "#...###", "##..#.#", "##....."] },
];
type P = { x: number; y: number };
const START: P = { x: 15, y: 9 };
const seed = (x: number, y: number) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return v - Math.floor(v); };

function makeMap() {
  const m: string[][] = Array.from({ length: H }, () => Array(W).fill("~"));
  const land = (x0: number, y0: number, x1: number, y1: number) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (!((x === x0 || x === x1) && (y === y0 || y === y1))) m[y][x] = "."; };
  land(0, 5, 9, 14); land(13, 2, 23, 14); land(24, 1, 29, 7); land(3, 0, 10, 4);
  for (let x = 9; x <= 13; x++) m[9][x] = "=";
  for (let x = 10; x <= 14; x++) m[3][x] = "=";
  for (let y = 4; y <= 6; y++) m[y][23] = m[y][24] = y === 5 ? "=" : m[y][23];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y][x] === "." && seed(x, y) > 0.8) m[y][x] = seed(y, x) > 0.45 ? "T" : ",";
  for (const h of HOUSES) for (let y = h.y - 1; y < h.y + 4; y++) for (let x = h.x - 1; x < h.x + 4; x++) if (m[y]?.[x] && x >= 0 && "T,".includes(m[y][x])) m[y][x] = ".";
  m[START.y][START.x] = ".";
  for (const h of HOUSES) for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) m[h.y + y][h.x + x] = "H";
  // trodden paths from the start to every door
  for (const h of HOUSES) for (const p of route(m, START, { x: h.x + 1, y: h.y + 2 })) if (m[p.y][p.x] !== "=") m[p.y][p.x] = "p";
  return m;
}
const open = (m: string[][], x: number, y: number) => !"~TH".includes(m[y]?.[x] ?? "~");
function route(m: string[][], a: P, b: P): P[] {
  const key = (p: P) => p.y * W + p.x, from = new Map<number, P | null>([[key(a), null]]), q = [a];
  while (q.length) {
    const c = q.shift()!;
    if (c.x === b.x && c.y === b.y) { const out: P[] = []; let k: P | null = c; while (k) { out.unshift(k); k = from.get(key(k)) ?? null; } return out.slice(1); }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = { x: c.x + dx, y: c.y + dy }; if (open(m, n.x, n.y) && !from.has(key(n))) { from.set(key(n), c); q.push(n); } }
  }
  return [];
}

export default function HackMap({ lang }: { lang: Locale }) {
  const c = hackathons.game;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [at, setAt] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const go = useRef<(id: string) => void>(() => {});
  const hack = hackathons.list.find((h) => h.id === at);

  useEffect(() => {
    const el = canvas.current!, g = el.getContext("2d")!, m = makeMap();
    el.width = W * S; el.height = H * S;
    const bg = document.createElement("canvas"); bg.width = el.width; bg.height = el.height;
    const b = bg.getContext("2d")!;
    const R = (k: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, col: string) => { k.fillStyle = tone(col); k.fillRect(x, y, w, h); };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isWater = (x: number, y: number) => (m[y]?.[x] ?? "~") === "~";
    m.forEach((row, y) => row.forEach((t, x) => {
      const X = x * S, Y = y * S, r = seed(x + 3, y + 5);
      if (t === "~") return;
      if (t === "=") { R(b, X, Y + 2, S, 12, "#b8672f"); for (let i = 0; i < 4; i++) R(b, X + i * 4, Y + 2, 1, 12, "#7d3f1f"); R(b, X, Y + 1, S, 2, "#ffc65c"); R(b, X, Y + 13, S, 2, "#7d3f1f"); return; }
      R(b, X, Y, S, S, "#ffd890");
      if (r > 0.5) R(b, X + 3 + r * 8, Y + 4 + r * 5, 2, 1, "#f0b55e");
      if (t === "p") { R(b, X, Y, S, S, "#fff1d6"); if (r > 0.6) R(b, X + 5, Y + 9, 2, 2, "#f3d9a4"); }
      if (t === ",") for (const [i, j] of [[2, 4], [8, 2], [11, 9], [4, 10]]) { R(b, X + i, Y + j, 1, 3, "#e08a3a"); R(b, X + i + 2, Y + j + 1, 1, 2, "#e08a3a"); }
      if (t === "T") { R(b, X + 6, Y + 11, 4, 5, "#6b3a2a"); R(b, X + 2, Y + 3, 12, 9, "#0f348f"); R(b, X + 4, Y, 8, 4, "#0f348f"); R(b, X + 4, Y + 2, 4, 3, "#2b5be0"); R(b, X + 3, Y + 7, 3, 2, "#2b5be0"); }
      // foam where land meets water
      if (isWater(x, y + 1)) { R(b, X, Y + 13, S, 3, "#e08a3a"); }
      if (isWater(x, y - 1)) R(b, X, Y, S, 1, "#fff1d6");
      if (isWater(x - 1, y)) R(b, X, Y, 1, S, "#fff1d6");
      if (isWater(x + 1, y)) R(b, X + 15, Y, 1, S, "#e08a3a");
    }));
    for (const h of HOUSES) {
      const X = h.x * S, Y = h.y * S;
      R(b, X + 2, Y + 15, 44, 17, "#fff8e8"); R(b, X + 2, Y + 15, 44, 2, "#d9b987"); R(b, X + 2, Y + 30, 44, 2, "#0b1a5e");
      R(b, X, Y, 48, 16, h.roof); R(b, X, Y + 13, 48, 3, "#0b1a5e"); R(b, X + 2, Y, 44, 1, "#fff1d6");
      R(b, X + 19, Y + 18, 10, 14, "#0b1a5e"); R(b, X + 26, Y + 25, 1, 2, "#ffc65c");
      for (const q of [6, 34]) { R(b, X + q, Y + 20, 8, 7, "#0b1a5e"); R(b, X + q + 1, Y + 21, 6, 5, "#ffc65c"); }
      h.icon.forEach((l, j) => [...l].forEach((p, i) => p === "#" && R(b, X + 17 + i * 2, Y + 1 + j * 2, 2, 2, "#fff1d6")));
    }

    const p = { ...START }, from = { ...START };
    let u = 1, dir = 0, queue: P[] = [], held: string[] = [], raf = 0, last = 0, steps = 0, on = false, now: string | null = null;
    const DIR: Record<string, [number, number, number]> = { ArrowDown: [0, 1, 0], ArrowUp: [0, -1, 1], ArrowLeft: [-1, 0, 2], ArrowRight: [1, 0, 3], s: [0, 1, 0], w: [0, -1, 1], a: [-1, 0, 2], d: [1, 0, 3] };
    const step = (dx: number, dy: number, d: number) => { dir = d; if (!open(m, p.x + dx, p.y + dy)) return false; from.x = p.x; from.y = p.y; p.x += dx; p.y += dy; u = 0; steps++; return true; };
    const arrive = () => {
      const h = HOUSES.find((h) => h.x + 1 === p.x && h.y + 2 === p.y);
      const id = h?.id ?? null;
      if (id && queue.length === 0) dir = 1;
      if (id !== now && (id === null || queue.length === 0)) { now = id; if (id) { setAt(id); setSeen((s) => (s.includes(id) ? s : [...s, id])); } }
    };
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(60, t - last); last = t;
      if (u < 1) { u = Math.min(1, u + dt / 135); if (u === 1) arrive(); }
      if (u === 1) {
        const k = held[held.length - 1];
        if (k) { queue = []; step(...DIR[k]); }
        else if (queue.length) { const n = queue.shift()!, dx = n.x - p.x, dy = n.y - p.y; step(dx, dy, dx ? (dx > 0 ? 3 : 2) : dy > 0 ? 0 : 1); }
      }
      R(g, 0, 0, el.width, el.height, "#1f52d6");
      const w = reduced ? 0 : Math.floor(t / 380);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (isWater(x, y)) { const q = seed(x, y); if (q > 0.55) R(g, x * S + ((w * 2 + q * 40) % 12), y * S + 4 + ((q * 97) % 8), 5, 1, "#8fb4ff"); }
      g.drawImage(bg, 0, 0);
      for (const h of HOUSES) if (now !== h.id) { const bob = reduced ? 0 : Math.round(Math.sin(t / 260 + h.x) * 1.5); R(g, h.x * S + 22, h.y * S - 9 + bob, 4, 5, "#fff1d6"); R(g, h.x * S + 22, h.y * S - 3 + bob, 4, 2, "#fff1d6"); }
      // the walker
      const e = u, X = Math.round((from.x + (p.x - from.x) * e) * S), Y = Math.round((from.y + (p.y - from.y) * e) * S) - 5, f = u < 1 ? (steps + (u > 0.5 ? 1 : 0)) % 2 : 2;
      R(g, X + 3, Y + 18, 10, 2, "rgba(11,26,94,.35)");
      R(g, X + 4, Y + 15, 3, f === 0 ? 2 : 4, "#0b1a5e"); R(g, X + 9, Y + 15, 3, f === 1 ? 2 : 4, "#0b1a5e");
      R(g, X + 3, Y + 9, 10, 6, "#fff8e8"); if (dir !== 0) R(g, X + (dir === 3 ? 1 : dir === 2 ? 11 : 4), Y + 9, dir === 1 ? 8 : 4, 6, "#ff8a3d");
      R(g, X + 3, Y + 3, 10, 7, "#e2a67f"); R(g, X + 2, Y, 12, 4, "#ff5426");
      if (dir === 0) { R(g, X + 3, Y + 4, 10, 1, "#c33a12"); R(g, X + 5, Y + 6, 2, 2, "#0b1a5e"); R(g, X + 9, Y + 6, 2, 2, "#0b1a5e"); }
      if (dir === 1) R(g, X + 3, Y + 4, 10, 4, "#6b3a2a");
      if (dir === 2) { R(g, X - 1, Y + 3, 5, 1, "#c33a12"); R(g, X + 4, Y + 6, 2, 2, "#0b1a5e"); }
      if (dir === 3) { R(g, X + 12, Y + 3, 5, 1, "#c33a12"); R(g, X + 10, Y + 6, 2, 2, "#0b1a5e"); }
    };
    const walk = (to: P) => { held = []; queue = route(m, p, to); if (!queue.length && u === 1) arrive(); };
    go.current = (id) => { const h = HOUSES.find((h) => h.id === id); if (h) walk({ x: h.x + 1, y: h.y + 2 }); };
    const down = (e: KeyboardEvent) => { if (!DIR[e.key]) return; e.preventDefault(); if (!held.includes(e.key)) held.push(e.key); };
    const up = (e: KeyboardEvent) => { held = held.filter((k) => k !== e.key); };
    const blur = () => { held = []; };
    const tap = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left) / r.width) * W), y = Math.floor(((e.clientY - r.top) / r.height) * H);
      const h = HOUSES.find((h) => x >= h.x && x < h.x + 3 && y >= h.y - 1 && y < h.y + 3);
      if (h) go.current(h.id); else if (open(m, x, y)) walk({ x, y });
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(draw); } else if (!e.isIntersecting) { on = false; cancelAnimationFrame(raf); } });
    io.observe(el);
    el.addEventListener("keydown", down); addEventListener("keyup", up); el.addEventListener("blur", blur); el.addEventListener("pointerdown", tap);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.removeEventListener("keydown", down); removeEventListener("keyup", up); el.removeEventListener("blur", blur); el.removeEventListener("pointerdown", tap); };
  }, []);

  return (
    <div className="map">
      <canvas ref={canvas} tabIndex={0} role="img" aria-label={c.label[lang]} />
      <div className="map__say" aria-live="polite">
        {hack ? (
          <><h3>{hack.name}</h3><p>{hack.built[lang]}</p>{hack.result && <p className="map__won">{hack.result[lang]}</p>}</>
        ) : <p>{c.hello[lang]}</p>}
        <p className="map__count">{c.visited[lang].replace("{n}", String(seen.length))}</p>
      </div>
    </div>
  );
}
