"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { home, links, ui } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { calmFrom, Q_TRACE, stage, toneAt } from "@/lib/stage";
import Trace from "./Trace";

const START = -0.1, FINISH = 5.2;

/** The home page: one 5 km run. Scrolling moves the runner, and every stop holds still long enough to read. */
export default function Run({ lang }: { lang: Locale }) {
  const root = useRef<HTMLElement>(null), title = useRef<HTMLHeadingElement>(null);
  const [time, setTime] = useState("");
  const s = home.stops, l = (p: string) => `/${lang}/${p}`;

  const stops = [
    { id: "viralense", km: 1, t: s.viralense.title, k: s.viralense.km, b: s.viralense.body[lang], a: [[l("work#viralense"), s.viralense.more[lang]], [links.viralense, "viralense.com"]] },
    { id: "paradeq", km: 2, t: s.paradeq.title, k: s.paradeq.km, b: s.paradeq.body[lang], a: [[l("book"), s.paradeq.more[lang]], [l("work#paradeq"), s.viralense.more[lang]]] },
    { id: "water", km: 2.5, t: s.water.title[lang], k: s.water.km, b: s.water.body[lang], a: [[l("playbook"), s.water.more[lang]]] },
    { id: "kilometer", km: 3.25, t: s.kilometer.title, k: s.kilometer.km, b: s.kilometer.body[lang], a: [[l("work#kilometer"), s.kilometer.more[lang]]] },
    { id: "hackathons", km: 4.1, t: s.hackathons.title[lang], k: s.hackathons.km, b: s.hackathons.body[lang], a: [[l("hackathons"), s.hackathons.more[lang]]] },
  ];

  useEffect(() => {
    const host = root.current!, mega = title.current!;
    const secs = [...host.querySelectorAll<HTMLElement>("[data-km]")];
    const panels = secs.map((e) => e.querySelector<HTMLElement>("[data-panel]")!);
    let marks: [y: number, km: number][] = [], raf = 0, active = -1, t0 = 0, done = false;

    const measure = () => {
      const H = innerHeight; marks = [];
      secs.forEach((e) => {
        const top = e.getBoundingClientRect().top + scrollY, hold = e.offsetHeight - H, km = +e.dataset.km!;
        const first = km === START, last = km === FINISH;
        // while a panel holds, the runner keeps drifting forward a little
        marks.push([top, first ? km : km - 0.05], [top + hold, last ? km : km + (first ? 0.12 : 0.05)]);
      });
    };
    const at = (y: number) => {
      if (y <= marks[0][0]) return marks[0][1];
      for (let i = 0; i < marks.length - 1; i++) {
        const [a, ka] = marks[i], [b, kb] = marks[i + 1];
        if (y <= b) { const u = (y - a) / Math.max(1, b - a), e = i % 2 ? u * u * (3 - 2 * u) : u; return ka + (kb - ka) * e; }
      }
      return marks[marks.length - 1][1];
    };
    const tick = () => {
      raf = 0;
      const y = scrollY, H = innerHeight, km = at(y);
      if (y > 40 && !t0) t0 = performance.now();
      let best = -1, bv = 0;
      secs.forEach((_, i) => {
        const [a] = marks[i * 2], [b] = marks[i * 2 + 1];
        const out = Math.max(a - y, y - b, 0) / H;
        const v = Math.max(0, 1 - out * 2.4);
        panels[i].style.setProperty("--v", v.toFixed(3));
        panels[i].inert = v < 0.25;
        if (v > bv) { bv = v; best = i; }
      });
      mega.style.setProperty("--go", Math.min(1, Math.max(0, y / (H * 0.95))).toFixed(4));
      active = best;
      const here = +(secs[Math.max(0, active)]?.dataset.km ?? 0);
      const calm = active >= 0 ? calmFrom(panels[active].querySelector("[data-calm]"), here, Math.min(1, bv * 1.3)) : { ...stage.state.calm, amount: 0 };
      stage.set({ km, calm, tone: toneAt(km), covered: y > marks[marks.length - 1][0] + H * 1.15 });
      if (!done && best === secs.length - 1 && bv > 0.9 && t0) {
        done = true;
        const sec = Math.max(1, Math.round((performance.now() - t0) / 1000));
        setTime(`${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`);
      }
      if (y < 10) { t0 = 0; done = false; }
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const again = () => { measure(); ask(); };
    measure(); tick();
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", again);
    const ro = new ResizeObserver(again); ro.observe(host);
    return () => { removeEventListener("scroll", ask); removeEventListener("resize", again); ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <main id="main" ref={root} className="run">
      <section className="leg leg--start" data-km={START}>
        <div className="leg__hold">
          <h1 ref={title} className="mega"><span>Quentin</span> <span>builds</span></h1>
          <div data-panel className="hero">
            <p className="hero__line" data-calm>{home.line[lang]}</p>
            <p className="hero__go">
              <Link className="btn" href={l("book")}>{ui.nav.book[lang]}</Link>
              <a className="quiet" href="#viralense">{home.start[lang]}</a>
            </p>
          </div>
        </div>
      </section>

      {stops.map((p) => (
        <section key={p.id} id={p.id} className="leg" data-km={p.km}>
          <div className="leg__hold">
            <div data-panel className="stop">
              <div data-calm>
                <p className="stop__km">{p.k}</p>
                <h2 className={`stop__name${p.t.length > 10 ? " stop__name--long" : ""}`}>{p.t}</h2>
                <p className="stop__body">{p.b}</p>
                <p className="stop__links">
                  {p.a.map(([href, label], i) => href.startsWith("http")
                    ? <a key={href} className={i ? "quiet" : "btn"} href={href}>{label}</a>
                    : <Link key={href} className={i ? "quiet" : "btn"} href={href}>{label}</Link>)}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section id="finish" className="leg leg--finish" data-km={FINISH}>
        <div className="leg__hold">
          <div data-panel className="stop">
            <div data-calm>
              <div className="result">
                <svg viewBox="8 8 88 90" aria-hidden><path d={Q_TRACE} /></svg>
                <p>{time ? s.finish.time[lang].replace("{t}", time) : s.finish.km}</p>
              </div>
              <h2 className="stop__name">{s.finish.title[lang]}</h2>
              <p className="stop__body">{s.finish.body[lang]}</p>
              <p className="stop__links">
                <Link className="btn btn--big" href={l("book")}>{ui.nav.book[lang]}</Link>
                <a className="quiet" href="#main">{s.finish.again[lang]}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Trace />
    </main>
  );
}
