"use client";
import { useEffect, useRef } from "react";
import { Q_TRACE, stage } from "@/lib/stage";

/** The live route map. The full run draws the letter Q. */
export default function Trace({ unit = "km" }: { unit?: string }) {
  const lit = useRef<SVGPathElement>(null), dot = useRef<SVGCircleElement>(null), num = useRef<HTMLSpanElement>(null), host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // frames can still arrive after React has let go of the refs
    const p = lit.current!, d = dot.current!, n = num.current!, h = host.current!, L = p.getTotalLength();
    p.style.strokeDasharray = `${L}`;
    let shown = "";
    const f = ({ km }: { km: number }) => {
      const u = Math.min(1, Math.max(0, km / 5.2)), at = p.getPointAtLength(u * L);
      p.style.strokeDashoffset = `${L * (1 - u)}`;
      d.setAttribute("cx", `${at.x}`); d.setAttribute("cy", `${at.y}`);
      h.style.opacity = `${Math.min(1, Math.max(0, km * 4 - 0.4))}`;
      const s = Math.min(5, Math.max(0, km)).toFixed(2);
      if (s !== shown) { n.textContent = shown = s; }
    };
    f({ km: stage.state.km }); stage.frames.add(f);
    return () => { stage.frames.delete(f); };
  }, []);
  return (
    <div className="trace" ref={host} aria-hidden>
      <svg viewBox="8 8 88 90"><path d={Q_TRACE} className="trace__all" /><path ref={lit} d={Q_TRACE} className="trace__lit" /><circle ref={dot} r="4.6" className="trace__dot" /></svg>
      <p><span ref={num}>0.00</span> {unit}</p>
    </div>
  );
}
