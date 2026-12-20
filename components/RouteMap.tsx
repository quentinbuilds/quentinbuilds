"use client";
import { useEffect, useRef } from "react";
import { RunnerFigure, spark } from "./runner";

/**
 * The route: a dotted path that runs through every kilometre marker ([data-km]) on the page.
 * As you scroll, the glowing part of the route grows, a tiny ASCII runner moves along it,
 * and markers light up once you pass them.
 */
export default function RouteMap({ children }: { children: React.ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const base = useRef<SVGPathElement>(null);
  const live = useRef<SVGPathElement>(null);
  const runner = useRef<HTMLDivElement>(null);
  const fig = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = host.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let total = 0;
    let table: { len: number; x: number; y: number }[] = [];
    let marks: { el: HTMLElement; y: number; label: string }[] = [];
    let cur = 0, target = 0, raf = 0, lastLen = 0, phase = 0, speed = 0, facing: 1 | -1 = 1, lastX = 0, lastSpark = 0;
    const figure = new RunnerFigure(fig.current!, 64);

    const build = () => {
      const box = el.getBoundingClientRect();
      const W = box.width;
      const top = box.top + window.scrollY;
      svg.current!.setAttribute("viewBox", `0 0 ${W} ${box.height}`);
      const dots = Array.from(el.querySelectorAll<HTMLElement>("[data-km]"));
      marks = dots.map((d) => {
        const r = d.getBoundingClientRect();
        return { el: d.closest(".km") as HTMLElement, y: r.top + window.scrollY - top + r.height / 2, label: d.dataset.km || "" };
      });
      // The route runs down the side gutters, and only crosses the page in the empty space
      // between sections, so it never cuts through text.
      const wrap = el.querySelector<HTMLElement>(".wrap");
      const inner = wrap ? wrap.getBoundingClientRect() : box;
      const padL = wrap ? parseFloat(getComputedStyle(wrap).paddingLeft) : 24;
      const leftX = Math.max(10, inner.left - box.left + padL * 0.45);
      const rightX = Math.min(W - 10, inner.right - box.left - padL * 0.45);
      const secs = Array.from(el.querySelectorAll<HTMLElement>("section")).map((sec) => {
        const r = sec.getBoundingClientRect();
        const cs = getComputedStyle(sec);
        return { top: r.top + window.scrollY - top, bottom: r.bottom + window.scrollY - top, padT: parseFloat(cs.paddingTop), padB: parseFloat(cs.paddingBottom) };
      });
      if (secs.length < 2) return;
      const xs = (k: number) => (k % 2 === 0 ? leftX : rightX);
      let dStr = `M ${xs(0)} ${secs[0].top + secs[0].padT * 0.6}`;
      for (let k = 0; k < secs.length - 1; k++) {
        const a = secs[k], b = secs[k + 1];
        const y1 = a.bottom - a.padB * 0.45;
        const y2 = b.top + b.padT * 0.45;
        dStr += ` L ${xs(k)} ${y1}`;
        const my = (y1 + y2) / 2;
        dStr += ` C ${xs(k)} ${my}, ${xs(k + 1)} ${my}, ${xs(k + 1)} ${y2}`;
      }
      const last = secs[secs.length - 1];
      dStr += ` L ${xs(secs.length - 1)} ${last.bottom - last.padB * 0.4}`;
      base.current!.setAttribute("d", dStr);
      live.current!.setAttribute("d", dStr);
      total = live.current!.getTotalLength();
      live.current!.style.strokeDasharray = `${total}`;
      table = [];
      const N = 600;
      for (let i = 0; i <= N; i++) {
        const len = (total * i) / N;
        const p = live.current!.getPointAtLength(len);
        table.push({ len, x: p.x, y: p.y });
      }
      measure();
      cur = target;
      paint();
    };

    const lenAtY = (y: number) => {
      // y along the route only increases, so the first sample at or past y is the one
      let lo = 0, hi = table.length - 1;
      if (y <= table[0].y) return 0;
      if (y >= table[hi].y) return total;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (table[mid].y < y) lo = mid + 1; else hi = mid; }
      return table[lo].len;
    };

    const measure = () => {
      if (!table.length) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const y = window.scrollY + window.innerHeight * 0.62 - top;
      target = lenAtY(y);
    };

    const paint = () => {
      if (!table.length) return;
      live.current!.style.strokeDashoffset = `${total - cur}`;
      const i = Math.min(table.length - 1, Math.round((cur / total) * (table.length - 1)));
      const p = table[i];
      const moved = Math.abs(cur - lastLen);
      lastLen = cur;
      phase += moved * 0.11;
      speed = Math.min(1, speed * 0.9 + moved * 0.05);
      if (Math.abs(p.x - lastX) > 0.6) facing = p.x > lastX ? 1 : -1;
      lastX = p.x;
      const r = runner.current!;
      r.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -78%)`;
      r.classList.toggle("is-right", p.x > el.clientWidth / 2);
      const now = performance.now();
      figure.draw(phase, speed, facing, now);
      if (!reduced && speed > 0.25 && now - lastSpark > 50 && sparks.current) { spark(sparks.current, p.x, p.y + 4); lastSpark = now; }
      let passed = "KM 0";
      for (const m of marks) {
        const on = p.y >= m.y - 2;
        m.el?.classList.toggle("is-passed", on);
        if (on) passed = m.label;
      }
      if (tag.current) tag.current.textContent = passed;
    };

    const loop = () => {
      cur += (target - cur) * (reduced ? 1 : 0.14);
      paint();
      raf = reduced && Math.abs(target - cur) < 0.5 ? 0 : requestAnimationFrame(loop);
    };
    const onScroll = () => { measure(); if (!raf) raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);

    build();
    const ro = new ResizeObserver(() => build());
    ro.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("load", build);
    const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
    fontsReady?.then(build);

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", build);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={host} style={{ position: "relative" }}>
      <div className="route" aria-hidden>
        <svg ref={svg} preserveAspectRatio="none">
          <defs>
            <linearGradient id="routeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffc46b" />
              <stop offset="50%" stopColor="#ff8a3d" />
              <stop offset="100%" stopColor="#ff5a2b" />
            </linearGradient>
          </defs>
          <path ref={base} className="route__base" />
          <path ref={live} className="route__live" />
        </svg>
        <div ref={sparks} className="sparks" />
        <div ref={runner} className="runner">
          <canvas ref={fig} />
          <span ref={tag} className="runner__tag">KM 0</span>
        </div>
      </div>
      {children}
    </div>
  );
}
