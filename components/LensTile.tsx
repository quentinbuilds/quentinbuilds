"use client";
import { useEffect, useRef, useState } from "react";

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/**
 * A photo tile. Until real photos are added at /photos/1.jpg ... /photos/6.jpg it shows
 * a dithered blue-hour scene, so the strip never looks broken.
 */
export default function LensTile({ i, alt }: { i: number; alt: string }) {
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  // The image can fail before React attaches onError, so check once on mount too.
  useEffect(() => {
    const im = photo.current;
    if (im && im.complete && im.naturalWidth === 0) setFailed(true);
  }, []);

  useEffect(() => {
    if (!failed) return;
    const c = canvas.current!;
    const w = 60, h = 80;
    c.width = w; c.height = h;
    const g = c.getContext("2d")!;
    const img = g.createImageData(w, h);
    const horizon = 0.55 + ((i * 7) % 5) * 0.04;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const v = y / h;
        let r = 20 + v * 90, gg = 28 + v * 40, b = 90 + v * 30;
        if (v > horizon) { r = 12; gg = 16; b = 40; }
        const sun = Math.hypot(x - w * ((i * 0.23) % 1), y - h * horizon) / w;
        if (sun < 0.5) { const k = 1 - sun / 0.5; r += 220 * k; gg += 110 * k; b -= 40 * k; }
        if (v > horizon && (x + i * 9) % 17 < 3 && y < h * (horizon + 0.12 + ((x * 13) % 7) / 50)) { r = 255; gg = 160; b = 70; }
        const tsh = (BAYER[(y % 4) * 4 + (x % 4)] / 16 - 0.5) * 60;
        const q = (n: number) => (n + tsh > 128 ? Math.min(255, n + 40) : Math.max(0, n - 30));
        const o = (y * w + x) * 4;
        img.data[o] = q(r); img.data[o + 1] = q(gg); img.data[o + 2] = q(b); img.data[o + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
  }, [failed, i]);

  return (
    <div className="lens__tile" data-reveal>
      {failed ? (
        <canvas ref={canvas} role="img" aria-label={alt} style={{ imageRendering: "pixelated" }} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={photo} src={`/photos/${i}.jpg`} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
