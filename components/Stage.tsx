"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { look } from "@/lib/look";
import { stage } from "@/lib/stage";
import type { World } from "@/lib/world/world";

/** The two canvases behind and in front of the page: the world drawn in characters, and the runners. */
export default function Stage() {
  const back = useRef<HTMLCanvasElement>(null), front = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let world: World | null = null, dead = false, clean = () => {};

    if (!reduced) {
      const l = (lenis.current = new Lenis({ lerp: 0.11, anchors: true }));
      let raf = requestAnimationFrame(function loop(t) { l.raf(t); raf = requestAnimationFrame(loop); });
      clean = () => { cancelAnimationFrame(raf); l.destroy(); lenis.current = null; };
    }

    (async () => {
      try {
        const [{ World: W }] = await Promise.all([import("@/lib/world/world"), document.fonts?.load(`900 100px ${look.font}`).catch(() => {})]);
        if (dead) return;
        world = new W({ back: back.current!, front: front.current!, reduced, onFrame: (f) => stage.frames.forEach((s) => s(f)) });
      } catch { setFailed(true); return; }
      const w = world;
      w.go(stage.state.km, true); w.setCalm(stage.state.calm, true); w.intro(); w.start();
      document.documentElement.classList.add("has-world");

      const sync = () => {
        const s = stage.state;
        w.go(s.km); w.setCalm(s.calm);
        if (s.covered || document.hidden) w.stop(); else w.start();
      };
      stage.subs.add(sync); sync();
      const size = () => w.resize();
      const move = (e: PointerEvent) => { if (e.pointerType === "mouse") w.pointer(e.clientX / innerWidth, e.clientY / innerHeight, true); };
      const leave = () => w.pointer(0.5, 0.5, false);
      addEventListener("resize", size); addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave); document.addEventListener("visibilitychange", sync);
      const prev = clean;
      clean = () => {
        prev(); stage.subs.delete(sync); removeEventListener("resize", size); removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave); document.removeEventListener("visibilitychange", sync);
      };
    })();
    return () => { dead = true; clean(); world?.dispose(); };
  }, []);

  // a new page starts at its top, even mid-scroll
  useEffect(() => { if (!location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true }); }, [path]);

  // text and navigation follow the light
  useEffect(() => {
    const set = () => { document.documentElement.dataset.tone = stage.state.tone; };
    stage.subs.add(set); set();
    return () => { stage.subs.delete(set); };
  }, []);

  return (
    <>
      <div className={`sky${failed ? " sky--only" : ""}`} aria-hidden />
      <canvas ref={back} className="world" aria-hidden hidden={failed} />
      <canvas ref={front} className="runners" aria-hidden hidden={failed} />
    </>
  );
}
