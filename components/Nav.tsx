"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ui } from "@/content/site";
import { locales, type Locale } from "@/lib/i18n";

const PAGES = ["work", "hackathons", "playbook", "about"] as const;

export default function Nav({ lang }: { lang: Locale }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const rest = path.split("/").slice(2).join("/");
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);
  // over page content the bar takes that section's colours
  useEffect(() => {
    const f = () => {
      const el = document.elementsFromPoint(innerWidth / 2, 34).find((e) => (e as HTMLElement).closest?.("[data-ground]"));
      const g = (el?.closest("[data-ground]") as HTMLElement | null)?.dataset.ground ?? "";
      setSolid(!!g); document.documentElement.dataset.bar = g;
    };
    f(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f);
    return () => { removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, [path]);

  return (
    <header className={`nav${solid ? " nav--solid" : ""}`}>
      <Link href={`/${lang}`} className="nav__logo" aria-label="Mr.Q">Mr.Q</Link>
      <nav className="nav__links" aria-label={ui.menu[lang]}>
        {PAGES.map((p) => <Link key={p} href={`/${lang}/${p}`} aria-current={rest === p ? "page" : undefined}>{ui.nav[p][lang]}</Link>)}
      </nav>
      <div className="nav__lang" role="group" aria-label={ui.language[lang]}>
        {locales.map((l) => <Link key={l} href={`/${l}${rest ? `/${rest}` : ""}`} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>{l.toUpperCase()}</Link>)}
      </div>
      <Link className="btn btn--small nav__cta" href={`/${lang}/book`}>{ui.nav.book[lang]}</Link>
      <button className="nav__burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? ui.close[lang] : ui.menu[lang]}</button>
      <div className="menu" id="menu" hidden={!open}>
        {[...PAGES, "book" as const].map((p) => <Link key={p} href={`/${lang}/${p}`} aria-current={rest === p ? "page" : undefined} onClick={() => setOpen(false)}>{ui.nav[p][lang]}</Link>)}
      </div>
    </header>
  );
}
