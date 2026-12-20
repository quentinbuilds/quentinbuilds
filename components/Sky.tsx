"use client";
import { useEffect, useRef } from "react";

/** The blue-hour sky: a gradient that darkens from dusk to night as you scroll, with stars and film grain. */
export default function Sky() {
  const stars = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        root.style.setProperty("--p", p.toFixed(3));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const c = stars.current!;
    const ctx = c.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pts: { x: number; y: number; r: number; tw: number }[] = [];
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((window.innerWidth * window.innerHeight) / 9000);
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight * 0.85,
        r: Math.random() * 1.2 + 0.2,
        tw: Math.random() * Math.PI * 2,
      }));
    };
    resize();
    window.addEventListener("resize", resize);
    let starRaf = 0;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const s of pts) {
        const a = reduced ? 0.7 : 0.45 + 0.55 * Math.sin(t / 900 + s.tw);
        ctx.fillStyle = `rgba(246,236,217,${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) starRaf = requestAnimationFrame(draw);
    };
    starRaf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(starRaf);
    };
  }, []);

  return (
    <div className="sky" aria-hidden>
      <div className="sky__grad" />
      <canvas ref={stars} className="sky__stars" />
      <div className="sky__grain" />
    </div>
  );
}
