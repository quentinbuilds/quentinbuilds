"use client";
import { useEffect } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";

const GLYPHS = "▓▒░#%&@*+=-:.01";

function decode(el: HTMLElement, duration = 900) {
  const final = el.dataset.text || el.textContent || "";
  el.dataset.text = final;
  const start = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    const shown = Math.floor(p * final.length);
    let out = final.slice(0, shown);
    for (let i = shown; i < final.length; i++) out += final[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    el.textContent = out;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Page-wide motion: scroll reveals, decoding text, counters, magnetic buttons, card glow and tilt. */
export default function Effects() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, overwrite: true }),
      });

      document.querySelectorAll<HTMLElement>("[data-decode]").forEach((el) => {
        el.dataset.text = el.textContent || "";
        ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => decode(el) });
      });

      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const lang = document.documentElement.lang || "en";
        const fmt = (n: number) =>
          n >= 1e6
            ? new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(n / 1e6) + "M"
            : new Intl.NumberFormat(lang).format(Math.round(n));
        const obj = { v: 0 };
        el.textContent = fmt(0) + suffix;
        ScrollTrigger.create({
          trigger: el, start: "top 85%", once: true,
          onEnter: () => gsap.to(obj, { v: to, duration: 2.2, ease: "power3.out", onUpdate: () => { el.textContent = fmt(obj.v) + suffix; } }),
        });
      });

      // hero intro
      gsap.from(".hero [data-intro]", { opacity: 0, y: 50, duration: 1.3, ease: "expo.out", stagger: 0.1, delay: 0.15 });
      gsap.from(".hero__art", { opacity: 0, scale: 0.94, duration: 1.6, ease: "expo.out" });

      // parallax on project figures
      gsap.utils.toArray<HTMLElement>(".project__fig").forEach((fig) => {
        gsap.fromTo(fig, { yPercent: 8 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: fig, scrub: true } });
      });
    });

    // magnetic buttons
    const mags = Array.from(document.querySelectorAll<HTMLElement>(".btn"));
    const onMove = (e: PointerEvent) => {
      const b = e.currentTarget as HTMLElement;
      const r = b.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      b.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    };
    const onLeave = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    mags.forEach((b) => { b.addEventListener("pointermove", onMove); b.addEventListener("pointerleave", onLeave); });

    // glow that follows the pointer on cards, and tilt on figures
    const onCard = (e: PointerEvent) => {
      const c = e.currentTarget as HTMLElement;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".play__card"));
    cards.forEach((c) => c.addEventListener("pointermove", onCard));

    const onTilt = (e: PointerEvent) => {
      const f = e.currentTarget as HTMLElement;
      const r = f.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      f.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 8}deg)`;
    };
    const offTilt = (e: PointerEvent) => { const f = e.currentTarget as HTMLElement; f.style.transform = ""; };
    const figs = Array.from(document.querySelectorAll<HTMLElement>(".project__fig-inner"));
    figs.forEach((f) => { f.addEventListener("pointermove", onTilt); f.addEventListener("pointerleave", offTilt); });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      ctx.revert();
      mags.forEach((b) => { b.removeEventListener("pointermove", onMove); b.removeEventListener("pointerleave", onLeave); });
      cards.forEach((c) => c.removeEventListener("pointermove", onCard));
      figs.forEach((f) => { f.removeEventListener("pointermove", onTilt); f.removeEventListener("pointerleave", offTilt); });
      window.removeEventListener("load", refresh);
    };
  }, []);
  return null;
}
