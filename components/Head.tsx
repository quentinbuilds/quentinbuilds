"use client";
import { useEffect, useRef } from "react";
import { calmFrom, stage, toneAt } from "@/lib/stage";

/** The top of every inner page: the runner goes to this page's stop, and the title sits in the sky. */
export default function Head({ km, title, lead, children }: { km: number; title: string; lead: string; children?: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null), host = useRef<HTMLElement>(null);
  useEffect(() => {
    const head = host.current!;
    let raf = 0;
    const f = () => {
      raf = 0;
      const H = innerHeight, y = scrollY, u = Math.min(1, y / H);
      stage.set({ km: km + u * 0.14, tone: toneAt(km), calm: calmFrom(box.current, km, Math.max(0, 1 - u * 0.6)), covered: y > head.offsetHeight });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(f); };
    f(); addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, [km]);
  return (
    <header ref={host} className="head">
      <div ref={box} className="head__box">
        <h1 className={title.length > 10 ? "is-long" : undefined}>{title}</h1>
        <p>{lead}</p>
        {children}
      </div>
    </header>
  );
}
