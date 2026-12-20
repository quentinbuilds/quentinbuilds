import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { links, ui } from "@/content/site";
import CalEmbed from "@/components/CalEmbed";
import Footer from "@/components/Footer";

export const metadata = { title: "Chat with me · Quentin Feinäugle" };

export default async function Book({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const b = ui.book;
  return (
    <>
      <main id="main" className="book">
        <div className="wrap book__grid">
          <div>
            <span className="km"><span className="km__dot" style={{ background: "var(--sodium)", borderColor: "var(--gold)" }} />{t(b.kicker, lang)}</span>
            <h1 className="h2" style={{ marginTop: 20 }}>{t(b.title, lang)}<em>.</em></h1>
            <p className="lead" style={{ marginTop: 20 }}>{t(b.body, lang)}</p>
            <ul className="book__facts">
              {b.facts.map((f, i) => <li key={i}>{t(f, lang)}</li>)}
            </ul>
            <p className="book__fallback">
              {t(b.fallback, lang)} <a href={`mailto:${links.email}`}>{links.email}</a>
            </p>
            <Link className="btn btn--ghost btn--sm" href={`/${lang}`} style={{ marginTop: 20 }}>
              <span className="arrow">←</span> {t(b.back, lang)}
            </Link>
          </div>
          <div className="book__cal">
            <div className="book__loading mono" aria-hidden>Loading calendar…</div>
            <CalEmbed calLink={links.cal} lang={lang} />
          </div>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
