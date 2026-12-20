"use client";
import { useEffect, useRef, useState } from "react";

const RAMP = " .,:;i1tfLCG08@";
const PALETTE: [number, number, number][] = [
  [20, 28, 80], // ink
  [61, 70, 160], // dusk
  [255, 90, 43], // ember
  [255, 138, 61], // sodium
  [255, 196, 107], // gold
  [246, 236, 217], // cream
];

function ramp(l: number): [number, number, number] {
  const x = Math.min(0.999, Math.max(0, l)) * (PALETTE.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const a = PALETTE[i], b = PALETTE[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

/** Placeholder portrait (a lit head-and-shoulders silhouette) used until /portrait.jpg is added. */
function drawPlaceholder(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  const bg = g.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#0b1030"); bg.addColorStop(1, "#151a44");
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const cx = w * 0.5;
  // shoulders
  const sh = g.createRadialGradient(w * 0.72, h * 0.75, 10, cx, h, w * 0.7);
  sh.addColorStop(0, "#ffb070"); sh.addColorStop(0.45, "#7a4a6a"); sh.addColorStop(1, "#1a1d48");
  g.fillStyle = sh;
  g.beginPath(); g.ellipse(cx, h * 1.02, w * 0.48, h * 0.3, 0, Math.PI, 0); g.fill();
  // neck
  g.fillStyle = "#6b4f6e"; g.fillRect(cx - w * 0.08, h * 0.5, w * 0.16, h * 0.2);
  // head
  const hd = g.createRadialGradient(w * 0.62, h * 0.33, 6, cx, h * 0.38, w * 0.3);
  hd.addColorStop(0, "#ffe2b8"); hd.addColorStop(0.35, "#e9a074"); hd.addColorStop(0.75, "#6a4a72"); hd.addColorStop(1, "#22224e");
  g.fillStyle = hd;
  g.beginPath(); g.ellipse(cx, h * 0.38, w * 0.2, h * 0.2, 0, 0, Math.PI * 2); g.fill();
  // hair
  const hr = g.createLinearGradient(cx - w * 0.2, h * 0.15, cx + w * 0.2, h * 0.3);
  hr.addColorStop(0, "#3a2c3a"); hr.addColorStop(1, "#f0c890");
  g.fillStyle = hr;
  g.beginPath(); g.ellipse(cx + w * 0.01, h * 0.24, w * 0.215, h * 0.11, -0.12, Math.PI * 0.95, Math.PI * 2.05); g.fill();
  // rim light
  g.strokeStyle = "rgba(255,196,107,0.9)"; g.lineWidth = w * 0.012;
  g.beginPath(); g.ellipse(cx, h * 0.38, w * 0.2, h * 0.2, 0, -Math.PI * 0.45, Math.PI * 0.35); g.stroke();
  // eyes and mouth hints
  g.fillStyle = "rgba(30,20,50,0.75)";
  g.beginPath(); g.ellipse(cx - w * 0.07, h * 0.37, w * 0.025, h * 0.012, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(cx + w * 0.07, h * 0.37, w * 0.025, h * 0.012, 0, 0, Math.PI * 2); g.fill();
  g.fillRect(cx - w * 0.05, h * 0.47, w * 0.1, h * 0.008);
  return c;
}

type Cell = { ch: string; col: string; lum: number; dx: number; dy: number; vx: number; vy: number };

export default function AsciiPortrait({ label, src = "/portrait.jpg" }: { label: string; src?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [developed, setDeveloped] = useState(false);
  const developedRef = useRef(false);
  const rerun = useRef<() => void>(() => {});
  developedRef.current = developed;

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let source: CanvasImageSource | null = null;
    let cells: Cell[] = [];
    let cols = 0, rows = 0, cw = 0, chh = 0, W = 0, H = 0;
    let raf = 0, visible = true, start = performance.now();
    let develop = 0; // 0 = ascii, 1 = photo
    const pointer = { x: -9999, y: -9999, active: false };

    const build = () => {
      if (!source) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = c.getBoundingClientRect();
      W = rect.width; H = rect.height;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const fontPx = W < 420 ? 8 : W < 640 ? 9.5 : 11;
      cw = fontPx * 0.62; chh = fontPx * 1.08;
      cols = Math.floor(W / cw); rows = Math.floor(H / chh);
      const s = document.createElement("canvas");
      s.width = cols; s.height = rows;
      const g = s.getContext("2d", { willReadFrequently: true })!;
      // object-fit: cover, characters are taller than wide so correct for that
      const sw = (source as HTMLImageElement).width, shh = (source as HTMLImageElement).height;
      const targetRatio = (cols * cw) / (rows * chh);
      let sx = 0, sy = 0, sW = sw, sH = shh;
      if (sw / shh > targetRatio) { sW = shh * targetRatio; sx = (sw - sW) / 2; } else { sH = sw / targetRatio; sy = (shh - sH) * 0.25; }
      g.drawImage(source, sx, sy, sW, sH, 0, 0, cols, rows);
      const data = g.getImageData(0, 0, cols, rows).data;
      cells = new Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const r = data[i * 4], gg = data[i * 4 + 1], b = data[i * 4 + 2];
        let lum = (0.299 * r + 0.587 * gg + 0.114 * b) / 255;
        lum = Math.pow(lum, 0.9);
        const [pr, pg, pb] = ramp(lum);
        // 70% palette, 30% real colour so a real photo keeps some skin tone
        const cr = Math.round(pr * 0.7 + r * 0.3), cg = Math.round(pg * 0.7 + gg * 0.3), cb = Math.round(pb * 0.7 + b * 0.3);
        cells[i] = {
          ch: RAMP[Math.min(RAMP.length - 1, Math.floor(lum * RAMP.length))],
          col: `rgb(${cr},${cg},${cb})`,
          lum, dx: 0, dy: 0, vx: 0, vy: 0,
        };
      }
      ctx.font = `${fontPx}px ${getComputedStyle(document.body).getPropertyValue("--font-mono") || "monospace"}, monospace`;
      ctx.textBaseline = "top";
    };

    const frame = (now: number) => {
      const t = now - start;
      ctx.clearRect(0, 0, W, H);
      const target = developedRef.current ? 1 : 0;
      develop = reduced ? target : develop + (target - develop) * 0.08;

      if (develop > 0.01 && source) {
        ctx.globalAlpha = develop;
        const sw = (source as HTMLImageElement).width, sh = (source as HTMLImageElement).height;
        const scale = Math.max(W / sw, H / sh);
        ctx.drawImage(source, (W - sw * scale) / 2, (H - sh * scale) * 0.25, sw * scale, sh * scale);
        ctx.globalAlpha = 1;
      }

      const reveal = reduced ? 1 : Math.min(1, t / 1600); // top-to-bottom decode on load
      const R = 90;
      const ascii = 1 - develop;
      if (ascii > 0.01) {
        for (let y = 0; y < rows; y++) {
          const rowReveal = reveal * (rows + 12) - y;
          if (rowReveal <= 0) break;
          for (let x = 0; x < cols; x++) {
            const cell = cells[y * cols + x];
            if (!cell || cell.ch === " ") continue;
            const px = x * cw, py = y * chh;
            if (!reduced) {
              const ddx = px - pointer.x, ddy = py - pointer.y;
              const d2 = ddx * ddx + ddy * ddy;
              if (pointer.active && d2 < R * R) {
                const d = Math.sqrt(d2) || 1;
                const f = (1 - d / R) * 3.2;
                cell.vx += (ddx / d) * f; cell.vy += (ddy / d) * f;
              }
              cell.vx += -cell.dx * 0.09; cell.vy += -cell.dy * 0.09;
              cell.vx *= 0.78; cell.vy *= 0.78;
              cell.dx += cell.vx; cell.dy += cell.vy;
            }
            let ch = cell.ch;
            if (rowReveal < 12) ch = RAMP[(Math.random() * RAMP.length) | 0];
            else if (!reduced && Math.random() < 0.0015) ch = RAMP[(Math.random() * RAMP.length) | 0];
            const moved = Math.abs(cell.dx) + Math.abs(cell.dy);
            ctx.globalAlpha = ascii * (rowReveal < 12 ? 0.6 : 1);
            ctx.fillStyle = moved > 2 ? "#ffc46b" : cell.col;
            ctx.fillText(ch, px + cell.dx, py + cell.dy);
          }
        }
        ctx.globalAlpha = 1;
      }
      // slow scanline
      if (!reduced) {
        const sy = ((t / 14) % (H + 80)) - 40;
        const grad = ctx.createLinearGradient(0, sy - 40, 0, sy + 40);
        grad.addColorStop(0, "rgba(255,138,61,0)"); grad.addColorStop(0.5, "rgba(255,138,61,0.08)"); grad.addColorStop(1, "rgba(255,138,61,0)");
        ctx.fillStyle = grad; ctx.fillRect(0, sy - 40, W, 80);
      }
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    };

    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
    rerun.current = run;

    const img = new Image();
    img.decoding = "async";
    img.onload = () => { source = img; build(); start = performance.now(); run(); };
    img.onerror = () => { source = drawPlaceholder(480, 600); build(); start = performance.now(); run(); };
    img.src = src;

    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; pointer.x = pointer.y = -9999; };
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) run(); });
    io.observe(c);
    const ro = new ResizeObserver(() => { build(); run(); });
    ro.observe(c);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      c.removeEventListener("pointermove", onMove); c.removeEventListener("pointerleave", onLeave);
    };
  }, [src]);

  return (
    <>
      <canvas
        ref={canvas}
        role="img"
        aria-label={label}
        data-cursor="ascii"
        onClick={() => { setDeveloped((d) => !d); requestAnimationFrame(() => rerun.current()); }}
        style={{ cursor: "none" }}
      />
      <div className="hero__art-ui mono" aria-hidden>
        <span>FIG 00 · SELF</span>
        <span>{developed ? "● DEVELOPED" : "○ TAP TO DEVELOP"}</span>
      </div>
    </>
  );
}
