"use client";
import { useEffect, useRef, useState } from "react";

const PAL = ["#0f380f", "#306230", "#8bac0f", "#9bbc0f"];
const MAP = [
  "TTTTTTTTTTTTTTTTTTTTTTTTT",
  "T.......,,,,....~~~~~~..T",
  "T..HHH..,,,,....~~~~~~..T",
  "T..HDH..........~~~~~~..T",
  "T...=...........,,,,....T",
  "T...=====================",
  "T.......=.......,,,,....T",
  "T.,,,,..=..TT...........T",
  "T.,,,,..=..TT....HHH....T",
  "T.......=........HDH....T",
  "T..TT...==========......T",
  "T..TT...................T",
  "T.....,,,,,,.......TT...T",
  "T.....,,,,,,.......TT...T",
  "TTTTTTTTTTTTTTTTTTTTTTTTT",
];
const S = 8;

/** A tiny playable nod to Brokémon: a 16x16-tile-style Game Boy world. Arrow keys or WASD to walk. */
export default function BrokemonEgg() {
  const [open, setOpen] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!open) return;
    const c = canvas.current!;
    const g = c.getContext("2d")!;
    c.width = MAP[0].length * S; c.height = MAP.length * S;
    const p = { x: 4, y: 6 };
    let t = 0, raf = 0;
    const solid = (x: number, y: number) => "TH~".includes(MAP[y]?.[x] ?? "T");
    const tile = (ch: string, x: number, y: number) => {
      const px = x * S, py = y * S;
      g.fillStyle = PAL[3]; g.fillRect(px, py, S, S);
      if (ch === "T") { g.fillStyle = PAL[1]; g.fillRect(px + 1, py, 6, 6); g.fillStyle = PAL[0]; g.fillRect(px + 3, py + 6, 2, 2); }
      if (ch === ",") { g.fillStyle = PAL[2]; g.fillRect(px + 1, py + 2, 1, 2); g.fillRect(px + 5, py + 4, 1, 2); }
      if (ch === "~") { g.fillStyle = PAL[1]; g.fillRect(px, py, S, S); g.fillStyle = PAL[2]; g.fillRect(px + ((t >> 4) % 4), py + 3, 3, 1); }
      if (ch === "=") { g.fillStyle = PAL[2]; g.fillRect(px, py, S, S); }
      if (ch === "H") { g.fillStyle = PAL[0]; g.fillRect(px, py, S, S); g.fillStyle = PAL[1]; g.fillRect(px + 1, py + 1, 6, 3); }
      if (ch === "D") { g.fillStyle = PAL[0]; g.fillRect(px, py, S, S); g.fillStyle = PAL[2]; g.fillRect(px + 2, py + 3, 4, 5); }
    };
    const draw = () => {
      t++;
      MAP.forEach((row, y) => [...row].forEach((ch, x) => tile(ch, x, y)));
      const bob = (t >> 4) % 2;
      g.fillStyle = PAL[0];
      g.fillRect(p.x * S + 2, p.y * S + bob, 4, 3);
      g.fillRect(p.x * S + 1, p.y * S + 3 + bob, 6, 4);
      g.fillStyle = PAL[3]; g.fillRect(p.x * S + 3, p.y * S + 1 + bob, 2, 1);
      raf = requestAnimationFrame(draw);
    };
    const key = (e: KeyboardEvent) => {
      const d: Record<string, [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
      const m = d[e.key];
      if (!m) return;
      e.preventDefault();
      if (!solid(p.x + m[0], p.y + m[1])) { p.x += m[0]; p.y += m[1]; }
    };
    c.addEventListener("keydown", key);
    c.focus();
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); c.removeEventListener("keydown", key); };
  }, [open]);

  return (
    <div>
      <button className="egg" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? "■ close" : "▶ press start"}
      </button>
      {open && (
        <canvas ref={canvas} className="egg-screen" tabIndex={0} aria-label="Tiny Brokémon world. Use the arrow keys to walk." />
      )}
    </div>
  );
}
