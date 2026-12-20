"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { locales, t, type Locale } from "@/lib/i18n";
import { ui } from "@/content/site";

export default function Nav({ lang }: { lang: Locale }) {
  const pathname = usePathname() || `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const rest = pathname.replace(/^\/(en|sv|de)(?=\/|$)/, "");
  const home = `/${lang}`;
  const onHome = rest === "" || rest === "/";

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${hidden ? " is-hidden" : ""}`}>
      <Link href={home} className="nav__brand" aria-label="Mr.Q, home">
        <span className="nav__pulse" aria-hidden />
        MR<b>.</b>Q
      </Link>
      <nav className="nav__links" aria-label="Primary">
        <a className="hide-sm" href={onHome ? "#work" : `${home}#work`}>{t(ui.nav.work, lang)}</a>
        <a className="hide-sm" href={onHome ? "#hackathons" : `${home}#hackathons`}>{t(ui.nav.hackathons, lang)}</a>
        <a className="hide-sm" href={onHome ? "#playbook" : `${home}#playbook`}>{t(ui.nav.playbook, lang)}</a>
        <div className="lang" role="group" aria-label="Language">
          {locales.map((l) => (
            <Link key={l} href={`/${l}${rest}`} aria-current={l === lang} hrefLang={l}>
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
        <Link className="btn btn--sm" href={`${home}/book`}>
          {t(ui.nav.book, lang)} <span className="arrow">→</span>
        </Link>
      </nav>
    </header>
  );
}
