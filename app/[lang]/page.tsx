import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { hackathons, links, note, playbook, projects, roots, stats, ui } from "@/content/site";
import AsciiPortrait from "@/components/AsciiPortrait";
import AsciiFigure from "@/components/AsciiFigure";
import RouteMap from "@/components/RouteMap";
import Effects from "@/components/Effects";
import BrokemonEgg from "@/components/BrokemonEgg";
import LensTile from "@/components/LensTile";
import Footer from "@/components/Footer";

function Km({ label, text }: { label: string; text?: string }) {
  return (
    <span className="km">
      <span className="km__dot" data-km={label} />
      {label}
      {text ? <span style={{ opacity: 0.7 }}>· {text}</span> : null}
    </span>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const s = ui.sections;

  return (
    <>
      <Effects />
      <main id="main">
        <RouteMap>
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
                  <a className="btn btn--ghost" href="#work">{t(ui.hero.ctaSecondary, lang)} <span className="arrow">↓</span></a>
                </div>
              </div>
            </div>
            <div className="hero__scroll mono" aria-hidden>{t(ui.hero.scroll, lang)}<i /></div>
          </section>

          {/* Now building */}
          <section className="section" id="work">
            <div className="wrap">
              <div className="section__head">
                <span className="mono" style={{ color: "var(--sodium)" }}>{t(s.building, lang)}</span>
                <h2 className="h2" data-reveal>{t(s.buildingTitle, lang)}</h2>
              </div>
              <div className="projects">
                {projects.map((p, i) => (
                  <article className="project" key={p.name}>
                    <div className="project__fig" data-reveal>
                      <div className="project__fig-inner" data-cursor="hover">
                        <div className="chrome" aria-hidden><i /><i /><i /></div>
                        <span className="fig-label mono" aria-hidden>FIG 0{i + 1} · {p.figure.toUpperCase()}</span>
                        <AsciiFigure kind={p.figure} label={`${p.name} animation`} />
                      </div>
                    </div>
                    <div>
                      <div className="project__meta" data-reveal>
                        <Km label={p.km} text={p.since} />
                      </div>
                      <h3 className="project__name" data-reveal data-decode>{p.name}</h3>
                      <p className="project__role" data-reveal>{t(p.role, lang)}</p>
                      <p className="project__blurb" data-reveal>{t(p.blurb, lang)}</p>
                      <div className="tags" data-reveal>{p.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                      {p.href ? (
                        <a className="btn btn--ghost btn--sm" href={p.href} target="_blank" rel="noreferrer" data-reveal>
                          {t(ui.visit, lang)} {p.name} <span className="arrow">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Hackathon log */}
          <section className="section" id="hackathons">
            <div className="wrap">
              <div className="section__head">
                <Km label="KM 5" text={t(s.hackathons, lang)} />
                <h2 className="h2" data-reveal>{t(s.hackathonsTitle, lang)}</h2>
              </div>
              <div className="log">
                {hackathons.map((h) => (
                  <article className={`hack${h.highlight ? " hack--hl" : ""}`} key={h.name} data-reveal>
                    <div className="hack__date mono">{h.date}</div>
                    <div>
                      <h3 className="hack__name">{h.name}</h3>
                      {h.place ? <div className="hack__place">{h.place}</div> : null}
                      <p className="hack__built">{t(h.built, lang)}</p>
                      <div className="hack__facts">
                        {h.role ? <span><b>{t(ui.role, lang)}:</b> {t(h.role, lang)}</span> : null}
                      </div>
                      {h.easterEgg ? <BrokemonEgg /> : null}
                    </div>
                    {h.result ? <span className="badge">{t(h.result, lang)}</span> : <span />}
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Audience */}
          <section className="section" id="audience">
            <div className="wrap">
              <div className="section__head">
                <Km label="KM 6" text={t(s.audience, lang)} />
                <h2 className="h2" data-reveal>{t(s.audienceTitle, lang)}</h2>
              </div>
              <div className="stats" data-reveal>
                {stats.map((st) => (
                  <div className="stat" key={st.value}>
                    <div className="stat__num" data-count={st.value} data-suffix={st.suffix}>
                      {st.value >= 1e6 ? `${(st.value / 1e6).toFixed(1)}M` : st.value.toLocaleString("en")}{st.suffix}
                    </div>
                    <div className="stat__label">{t(st.label, lang)}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="marquee" aria-hidden>
              <div className="marquee__track">
                {[0, 1].map((k) => (
                  <div key={k} style={{ display: "flex", gap: 48 }}>
                    <span>Viralense</span><span>Paradeq</span><span>Kilometer Studios</span><span>Hintora</span>
                    <span>Junction</span><span>Brokémon</span><span>Hack to Market</span><span>Sunrise &amp; Run</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Roots */}
          <section className="section">
            <div className="wrap">
              <div className="section__head">
                <Km label="KM 7" text={t(s.roots, lang)} />
                <h2 className="h2" data-reveal>{t(s.rootsTitle, lang)}</h2>
              </div>
              <div className="roots">
                {roots.map((r) => (
                  <div className="root" key={r.name} data-reveal>
                    <div className="root__years mono">{r.years === "Now" ? (lang === "sv" ? "Nu" : lang === "de" ? "Jetzt" : "Now") : r.years}</div>
                    <h3 className="root__name">{r.name}</h3>
                    <p>{t(r.what, lang)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Playbook */}
          <section className="section" id="playbook">
            <div className="wrap">
              <div className="section__head">
                <Km label="KM 8" text={t(s.playbook, lang)} />
                <h2 className="h2" data-reveal>{t(s.playbookTitle, lang)}</h2>
              </div>
              <div className="play">
                {playbook.map((p) => (
                  <article className="play__card" key={p.tag} data-reveal data-cursor="hover">
                    <div className="play__top mono"><span>{p.tag}</span><span className="soon">{t(ui.soon, lang)}</span></div>
                    <div>
                      <h3 className="play__title">{t(p.title, lang)}</h3>
                      <p>{t(p.body, lang)}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Lens */}
          <section className="section" id="lens">
            <div className="wrap">
              <div className="section__head">
                <Km label="KM 9" text={t(s.lens, lang)} />
                <h2 className="h2" data-reveal>{t(s.lensTitle, lang)}</h2>
              </div>
              <div className="lens">
                {[1, 2, 3, 4, 5, 6].map((i) => <LensTile key={i} i={i} alt={`Photo ${i} by Quentin`} />)}
              </div>
              <a className="btn btn--ghost" href={links.photography} target="_blank" rel="noreferrer" style={{ marginTop: 24 }}>
                {t(s.lensCta, lang)} <span className="arrow">↗</span>
              </a>
            </div>
          </section>

          {/* Note */}
          <section className="section">
            <div className="wrap">
              <div className="section__head">
                <Km label="KM 10" text={t(s.note, lang)} />
              </div>
              <article className="letter" data-reveal>
                <div className="letter__stamp">LUND<br />SWEDEN<br />2026<br />✦</div>
                <dl className="letter__head">
                  <dt>{lang === "sv" ? "Till" : lang === "de" ? "An" : "To"}</dt><dd style={{ margin: 0 }}>{lang === "en" ? "You" : "Du"}</dd>
                  <dt>{lang === "sv" ? "Från" : lang === "de" ? "Von" : "From"}</dt><dd style={{ margin: 0 }}>Quentin Feinäugle</dd>
                  <dt>{lang === "sv" ? "Ang." : lang === "de" ? "Betr." : "Re"}</dt><dd style={{ margin: 0 }}>{lang === "sv" ? "Varför jag bygger" : lang === "de" ? "Warum ich baue" : "Why I build"}</dd>
                </dl>
                {note[lang].map((para, i) => <p key={i}>{para}</p>)}
                <div className="letter__sign">Mr.Q out ✌︎</div>
              </article>
            </div>
          </section>

          {/* Finish */}
          <section className="section finish" id="finish">
            <div className="wrap">
              <Km label="KM 11" text={t(s.finish, lang)} />
              <div className="finish__line" style={{ marginTop: 30 }} aria-hidden />
              <h2 className="h2" data-reveal>{t(s.finishTitle, lang)}</h2>
              <p className="lead" data-reveal>{t(s.finishBody, lang)}</p>
              <Link className="btn" href={`/${lang}/book`} data-reveal>{t(ui.nav.book, lang)} <span className="arrow">→</span></Link>
            </div>
          </section>
        </RouteMap>
      </main>
      <Footer lang={lang} />
    </>
  );
}
