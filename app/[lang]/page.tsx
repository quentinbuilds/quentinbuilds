import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { pages, ui } from "@/content/site";
import AsciiPortrait from "@/components/AsciiPortrait";
import Effects from "@/components/Effects";
import Footer from "@/components/Footer";
import Journey from "@/components/Journey";
import { AudienceSection, FinishSection, Km } from "@/components/sections";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;

  return (
    <>
      <Effects />
      <main id="main">
        {/* KM 0 — hero */}
          <section className="hero">
            <div className="wrap hero__grid">
              <div className="hero__art">
                <AsciiPortrait label={t(ui.hero.portraitAlt, lang)} />
              </div>
              <div>
                <div data-intro><Km label="KM 0" text={t(ui.hero.kicker, lang).replace("KM 0 · ", "")} /></div>
                <h1 className="hero__title" data-intro>
                  <span className="hey">{t(ui.hero.hey, lang)}</span>
                  <span className="mrq">Mr.Q</span>
                </h1>
                <p className="hero__line" data-intro>
                  Quentin Feinäugle. {t(ui.hero.line, lang)}
                </p>
                <div className="hero__ctas" data-intro>
                  <Link className="btn" href={`/${lang}/book`}>{t(ui.hero.ctaPrimary, lang)} <span className="arrow">→</span></Link>
                  <Link className="btn btn--ghost" href={`/${lang}/work`}>{t(ui.hero.ctaSecondary, lang)} <span className="arrow">→</span></Link>
                </div>
              </div>
            </div>
            <div className="hero__scroll mono" aria-hidden>{t(ui.hero.scroll, lang)}<i /></div>
          </section>
        <Journey
          title={t(pages.routeTitle, lang)}
          hint={t(pages.routeHint, lang)}
          open={t(pages.open, lang)}
          stops={(["work", "hackathons", "playbook", "about", "book"] as const).map((k) => ({
            km: pages[k].km,
            title: t(pages[k].title, lang),
            teaser: t(pages[k].teaser, lang),
            href: `/${lang}/${k}`,
          }))}
        />
          <AudienceSection lang={lang} />
          <FinishSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
