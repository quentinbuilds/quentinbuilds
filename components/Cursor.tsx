"use client";
import { useEffect, useRef } from "react";

/** A dot + trailing ring cursor that grows over links and turns into a brush over ASCII art. Desktop only. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const el = e.target as HTMLElement;
      wrap.current?.classList.toggle("is-hover", !!el.closest("a, button, [data-cursor='hover']"));
      wrap.current?.classList.toggle("is-ascii", !!el.closest("[data-cursor='ascii']"));
    };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrap} className="cursor" aria-hidden>
      <div ref={dot} className="cursor__dot" style={{ position: "fixed", left: 0, top: 0 }} />
      <div ref={ring} className="cursor__ring" />
    </div>
  );
}
