"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RunnerFigure, spark } from "./runner";

export type Stop = { km: string; title: string; teaser: string; href: string };

type Pt = { x: number; y: number };

const LANDSCAPE: Pt[] = [
  { x: 0.05, y: 0.86 }, { x: 0.2, y: 0.6 }, { x: 0.38, y: 0.78 }, { x: 0.56, y: 0.5 }, { x: 0.74, y: 0.7 }, { x: 0.92, y: 0.44 },
];
const PORTRAIT: Pt[] = [
  { x: 0.5, y: 0.97 }, { x: 0.24, y: 0.82 }, { x: 0.74, y: 0.69 }, { x: 0.28, y: 0.56 }, { x: 0.72, y: 0.44 }, { x: 0.42, y: 0.31 },
];

/** Catmull-Rom through the points, as cubic Béziers. */
function smoothPath(p: Pt[]) {
  let d = `M ${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

function hills(w: number, h: number, base: number, amp: number, freq: number, seed: number) {
  let d = `M 0 ${h}`;
  for (let x = 0; x <= w; x += w / 60) {
    const y = h * base - amp * h * (0.55 * Math.sin(x / w * freq * 6.28 + seed) + 0.3 * Math.sin(x / w * freq * 13 + seed * 2) + 0.15 * Math.sin(x / w * 41 + seed));
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + ` L ${w} ${h} Z`;
}

/**
 * The home page route: a pinned night landscape with a winding road. Scrolling runs the
 * runner along the road from stop to stop; each stop is a page of the site.
 */
export default function Journey({ stops, title, hint, open }: { stops: Stop[]; title: string; hint: string; open: string }) {
  const host = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const road = useRef<SVGPathElement>(null);
  const lit = useRef<SVGPathElement>(null);
  const runnerEl = useRef<HTMLDivElement>(null);
  const fig = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<{ w: number; h: number; pts: Pt[]; d: string; far: string; mid: string; near: string } | null>(null);
  const [active, setActive] = useState(0);

  // geometry follows the stage size
  useEffect(() => {
    const build = () => {
      const r = stage.current!.getBoundingClientRect();
      const w = r.width, h = r.height;
      const base = w / h > 1 ? LANDSCAPE : PORTRAIT;
      const pts = base.map((p) => ({ x: p.x * w, y: p.y * h }));
      setGeo({ w, h, pts, d: smoothPath(pts), far: hills(w, h, 0.5, 0.08, 1.3, 1), mid: hills(w, h, 0.62, 0.07, 2.1, 4), near: hills(w, h, 0.8, 0.05, 3.2, 7) });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(stage.current!);
    return () => ro.disconnect();
  }, []);

  // scroll drives the runner
  useEffect(() => {
    if (!geo) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const path = road.current!;
    const total = path.getTotalLength();
    lit.current!.style.strokeDasharray = `${total}`;
    // length along the road at each stop
    const stopLen = geo.pts.map((p) => {
      let best = 0, bestD = Infinity;
      for (let l = 0; l <= total; l += total / 400) {
        const q = path.getPointAtLength(l);
        const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
        if (d < bestD) { bestD = d; best = l; }
      }
      return best;
    });
    const figure = new RunnerFigure(fig.current!, 76);
    let cur = 0, target = 0, last = 0, phase = 0, speed = 0, facing: 1 | -1 = 1, lastX = 0, lastSpark = 0, raf = 0;

    const measure = () => {
      const r = host.current!.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      target = p * total;
    };
    const loop = () => {
      cur += (target - cur) * (reduced ? 1 : 0.12);
      const moved = Math.abs(cur - last);
      last = cur;
      phase += moved * 0.09;
      speed = Math.min(1, speed * 0.9 + moved * 0.04);
      const q = path.getPointAtLength(cur);
      if (Math.abs(q.x - lastX) > 0.4) facing = q.x > lastX ? 1 : -1;
      lastX = q.x;
      const now = performance.now();
      runnerEl.current!.style.transform = `translate(${q.x}px, ${q.y}px) translate(-50%, -82%)`;
      figure.draw(phase, speed, facing, now);
      lit.current!.style.strokeDashoffset = `${total - cur}`;
      if (!reduced && speed > 0.2 && now - lastSpark > 45) { spark(sparks.current!, q.x, q.y); lastSpark = now; }
      let a = 0;
      stopLen.forEach((l, i) => { if (cur >= l - 2) a = i; });
      setActive((prev) => (prev === a ? prev : a));
      const p = cur / total;
      host.current!.style.setProperty("--jp", p.toFixed(4));
      raf = requestAnimationFrame(loop);
    };
    measure();
    cur = target;
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [geo]);

  const current = active > 0 ? stops[active - 1] : null;

  return (
    <section ref={host} className="journey" aria-label={title}>
      <div ref={stage} className="journey__stage">
        {geo && (
          <svg ref={svg} className="journey__svg" viewBox={`0 0 ${geo.w} ${geo.h}`} width={geo.w} height={geo.h} aria-hidden>
            <defs>
              <linearGradient id="litGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#ffc46b" />
                <stop offset="1" stopColor="#ff5a2b" />
              </linearGradient>
              <radialGradient id="moonGlow">
                <stop offset="0" stopColor="rgba(255,236,200,0.9)" />
                <stop offset="0.25" stopColor="rgba(255,196,107,0.35)" />
                <stop offset="1" stopColor="rgba(255,196,107,0)" />
              </radialGradient>
            </defs>
            <g className="j-moon"><circle cx={geo.w * 0.82} cy={geo.h * 0.16} r={geo.h * 0.16} fill="url(#moonGlow)" /><circle cx={geo.w * 0.82} cy={geo.h * 0.16} r={geo.h * 0.035} fill="#fbe9c8" /></g>
            <path className="j-far" d={geo.far} />
            <g className="j-lights">
              {Array.from({ length: 36 }, (_, i) => (
                <circle key={i} cx={((i * 97) % 100) / 100 * geo.w} cy={geo.h * (0.52 + ((i * 37) % 10) / 100)} r={1.3} className={i % 5 === 0 ? "warm" : ""} style={{ animationDelay: `${(i % 7) * 0.4}s` }} />
              ))}
            </g>
            <path className="j-mid" d={geo.mid} />
            <path className="j-near" d={geo.near} />
            <path ref={road} className="j-road" d={geo.d} />
            <path className="j-road-line" d={geo.d} />
            <path ref={lit} className="j-road-lit" d={geo.d} />
            {geo.pts.map((p, i) =>
              i === 0 ? (
                <g key={i} transform={`translate(${p.x} ${p.y})`}><circle r={6} className="j-start" /></g>
              ) : (
                <g key={i} transform={`translate(${p.x} ${p.y})`} className={`j-stop${active >= i ? " is-on" : ""}`}>
                  <line x1={0} y1={0} x2={0} y2={-46} />
                  <circle r={9} />
                  <circle r={4} className="core" />
                </g>
              ),
            )}
          </svg>
        )}
        <div ref={sparks} className="sparks" />
        <div ref={runnerEl} className="runner journey__runner"><canvas ref={fig} /></div>

        {geo && stops.map((s, i) => {
          const p = geo.pts[i + 1];
          return (
            <Link key={s.href} href={s.href} className={`j-sign${active >= i + 1 ? " is-on" : ""}`} style={{ left: p.x, top: p.y - 46 }}>
              <span className="mono">{s.km}</span>
              <b>{s.title}</b>
            </Link>
          );
        })}

        <div className="journey__head wrap">
          <h2 className="h2">{title}</h2>
          <p className="mono journey__hint">{hint} ↓</p>
        </div>

        <div className="journey__panel" aria-live="polite">
          {current ? (
            <div key={current.href} className="journey__card">
              <span className="mono">{current.km}</span>
              <h3>{current.title}</h3>
              <p>{current.teaser}</p>
              <Link className="btn btn--sm" href={current.href}>{open} <span className="arrow">→</span></Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
