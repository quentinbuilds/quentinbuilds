import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { pages } from "@/content/site";
import RouteMap from "@/components/RouteMap";
import Effects from "@/components/Effects";
import Footer from "@/components/Footer";
import { Km } from "@/components/sections";

type Key = "work" | "hackathons" | "playbook" | "about";
const order: (Key | "book")[] = ["work", "hackathons", "playbook", "about", "book"];

export async function resolveLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export default function SubPage({ lang, page, children }: { lang: Locale; page: Key; children: React.ReactNode }) {
  const p = pages[page];
  const next = order[order.indexOf(page) + 1];
  const n = pages[next];
  const href = `/${lang}/${next}`;
  return (
    <>
      <Effects />
      <main id="main">
        <RouteMap>
          <header className="pagehead">
            <div className="wrap">
              <div data-intro><Km label={p.km} text={t(p.teaser, lang)} /></div>
              <h1 className="pagehead__title" data-intro>{t(p.title, lang)}</h1>
              <p className="lead" data-intro>{t(p.lead, lang)}</p>
            </div>
          </header>
          {children}
          <section className="nextstop">
            <div className="wrap">
              <Link href={href} className="nextstop__link" data-cursor="hover">
                <span className="mono">{n.km} · {t(n.teaser, lang)}</span>
                <span className="nextstop__title">{t(n.title, lang)} <span className="arrow">→</span></span>
              </Link>
            </div>
          </section>
        </RouteMap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
