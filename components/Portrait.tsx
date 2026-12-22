"use client";
import { useEffect, useRef } from "react";
import { RAMP } from "@/lib/world/glyphs";

/** A photo redrawn in coloured characters. The cells around the pointer develop into the photo. */
export default function Portrait({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!, img = new Image();
    let raf = 0, mx = -9, my = -9, r = 0, to = 0, last = -1;
    img.onload = () => {
      const w = c.clientWidth, h = c.clientHeight, dpr = Math.min(2, devicePixelRatio || 1), cw = 7, ch = 11, cols = Math.ceil(w / cw), rows = Math.ceil(h / ch);
      c.width = w * dpr; c.height = h * dpr;
      const k = Math.max(w / img.width, h / img.height), iw = img.width * k, ih = img.height * k, ox = (w - iw) / 2, oy = (h - ih) / 2;
      const s = document.createElement("canvas"); s.width = cols; s.height = rows;
      const q = s.getContext("2d")!; q.drawImage(img, ox / cw, oy / ch, iw / cw, ih / ch);
      const d = q.getImageData(0, 0, cols, rows).data;
      const draw = () => {
        r += (to - r) * 0.14;
        if (Math.abs(r - last) > 0.2 || to > 0) {
          last = r;
          g.setTransform(dpr, 0, 0, dpr, 0, 0); g.drawImage(img, ox, oy, iw, ih);
          g.font = `700 ${ch}px ui-monospace, Menlo, Consolas, monospace`; g.textBaseline = "top";
          for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
            const n = Math.sin(x * 12.98 + y * 78.23) * 43758.5, j = (n - Math.floor(n) - 0.5) * 44;
            if (Math.hypot(x * cw - mx, y * ch - my) + j < r) continue;
            const o = (y * cols + x) * 4, [R, G, B] = [d[o], d[o + 1], d[o + 2]], l = (R * 0.3 + G * 0.55 + B * 0.15) / 255;
            g.fillStyle = `rgb(${R * 0.62},${G * 0.62},${B * 0.66})`; g.fillRect(x * cw, y * ch, cw, ch);
            g.fillStyle = `rgb(${R * 1.3 + 14},${G * 1.3 + 14},${B * 1.3 + 14})`; g.fillText(RAMP[1 + Math.floor(l * (RAMP.length - 2))], x * cw, y * ch);
          }
        }
        raf = requestAnimationFrame(draw);
      };
      draw();
    };
    img.src = src;
    const move = (e: PointerEvent) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; to = 130; };
    const out = () => { to = 0; };
    c.addEventListener("pointermove", move); c.addEventListener("pointerdown", move); c.addEventListener("pointerleave", out);
    return () => { cancelAnimationFrame(raf); c.removeEventListener("pointermove", move); c.removeEventListener("pointerdown", move); c.removeEventListener("pointerleave", out); };
  }, [src]);
  return <canvas ref={ref} className="portrait" role="img" aria-label={label} />;
}
