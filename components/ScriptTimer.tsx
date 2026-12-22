"use client";
import { useEffect, useMemo, useState } from "react";
import { playbook } from "@/content/site";
import type { Locale } from "@/lib/i18n";

const WPM = [130, 155, 185];
const HOOK = 3;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function timeScript(text: string, wpm: number) {
  const per = 60 / wpm;
  let t = 0;
  const lines = text.split(/(?<=[.!?…])\s+|\n+/).map((s) => s.trim()).filter(Boolean).map((s) => {
    const words = s.split(/\s+/).length, start = t;
    t += words * per;
    return { s, words, start, end: t };
  });
  const all = text.trim().split(/\s+/).filter(Boolean);
  const n = Math.round(HOOK / per);
  return { lines, total: t, count: all.length, hook: all.slice(0, n).join(" ") + (all.length > n ? "…" : "") };
}

export default function ScriptTimer({ lang }: { lang: Locale }) {
  const c = playbook.timer;
  const [text, setText] = useState(c.sample[lang]);
  const [pace, setPace] = useState(1);
  const [copied, setCopied] = useState(false);
  useEffect(() => { try { const v = localStorage.getItem("reel-script"); if (v) setText(v); } catch {} }, []);
  const change = (v: string) => { setText(v); try { localStorage.setItem("reel-script", v); } catch {} };
  const r = useMemo(() => timeScript(text, WPM[pace]), [text, pace]);
  const verdict = !r.count ? c.verdicts.empty : r.total < 12 ? c.verdicts.short : r.total <= 35 ? c.verdicts.good : r.total <= 60 ? c.verdicts.long : c.verdicts.over;
  const span = Math.max(r.total, 15);
  const copy = async () => {
    try { await navigator.clipboard.writeText(r.lines.map((l) => `${clock(l.start)}  ${l.s}`).join("\n")); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };

  return (
    <div className="timer">
      <div className="timer__in">
        <label htmlFor="script">{c.label[lang]}</label>
        <textarea id="script" value={text} rows={9} onChange={(e) => change(e.target.value)} />
        <fieldset>
          <legend>{c.pace[lang]}</legend>
          {c.paces[lang].map((p, i) => (
            <label key={p}><input type="radio" name="pace" checked={pace === i} onChange={() => setPace(i)} /><span>{p}</span></label>
          ))}
        </fieldset>
      </div>
      <div className="timer__out">
        <p className="timer__total" aria-live="polite"><b>{Math.round(r.total)}</b> {c.seconds[lang]}</p>
        <p className="timer__verdict">{verdict[lang]} {c.words[lang].replace("{n}", String(r.count))}.</p>
        <div className="timer__bar" aria-hidden>
          {r.lines.map((l, i) => <i key={i} style={{ left: `${(l.start / span) * 100}%`, width: `calc(${((l.end - l.start) / span) * 100}% - 3px)` }} />)}
          <u style={{ left: `${(HOOK / span) * 100}%` }}>3 s</u>
        </div>
        <h3>{c.hook[lang]}</h3>
        <p className="timer__hook">{r.hook || "…"}</p>
        <div className="timer__head"><h3>{c.cuts[lang]}</h3><button className="btn btn--small" onClick={copy} disabled={!r.count}>{copied ? c.copied[lang] : c.copy[lang]}</button></div>
        <ol>{r.lines.map((l, i) => <li key={i}><time>{clock(l.start)}</time><span>{l.s}</span></li>)}</ol>
      </div>
    </div>
  );
}
