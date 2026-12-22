import Link from "next/link";
import { about, book, hackathons, links, playbook, ui, work } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { look } from "@/lib/look";
import Booking from "./Booking";
import Footer from "./Footer";
import HackMap from "./HackMap";
import Head from "./Head";
import Portrait from "./Portrait";
import ScriptTimer from "./ScriptTimer";

type P = { lang: Locale };

function Next({ lang, to, label, ground }: P & { to: string; label: string; ground: string }) {
  return (
    <Link className="next over" href={`/${lang}/${to}`} data-ground={ground}>
      <span>{ui.next[lang]}</span>
      <strong>{label}</strong>
    </Link>
  );
}

export function WorkPage({ lang }: P) {
  const grounds = ["blue", "cream", "orange", "ink"];
  return (
    <>
      <main id="main">
        <Head km={1} title={work.title[lang]} lead={work.lead[lang]} />
        {work.projects.map((p, i) => (
          <article key={p.id} id={p.id} className="project over" data-ground={grounds[i]}>
            <img src={`/stops/${look.id === "bluehour" ? "" : `${look.id}/`}${p.id}.jpg`} alt="" width={1200} height={1200} loading="lazy" />
            <div className="project__text">
              <h2>{p.name}</h2>
              <p className="project__pitch">{p.pitch[lang]}</p>
              {p.body[lang].map((b) => <p key={b}>{b}</p>)}
              <dl>
                <div><dt>{work.role[lang]}</dt><dd>{p.role[lang]}</dd></div>
                <div><dt>{work.since[lang]}</dt><dd>{p.since[lang]}</dd></div>
              </dl>
              <ul>{p.offers[lang].map((o) => <li key={o}>{o}</li>)}</ul>
              {p.href && (p.href.startsWith("http") ? <a className="btn" href={p.href}>{p.cta[lang]}</a> : <Link className="btn" href={`/${lang}${p.href}`}>{p.cta[lang]}</Link>)}
            </div>
          </article>
        ))}
        <Next lang={lang} to="hackathons" label={ui.nav.hackathons[lang]} ground="cream" />
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function HackathonsPage({ lang }: P) {
  const h = hackathons;
  return (
    <>
      <main id="main">
        <Head km={4.1} title={h.title[lang]} lead={h.lead[lang]} />
        <section className="over band" data-ground="blue">
          <div className="band__head"><h2>{h.game.title[lang]}</h2><p>{h.game.help[lang]}</p></div>
          <HackMap lang={lang} />
        </section>
        <section className="over band" data-ground="cream">
          <h2>{h.listTitle[lang]}</h2>
          <ol className="hacks">
            {h.list.map((x) => (
              <li key={x.id}>
                <div><h3>{x.name}</h3><p>{[x.when[lang], x.place[lang]].filter(Boolean).join(", ")}</p></div>
                <div><p>{x.built[lang]}</p>{x.role && <p className="hacks__role">{x.role[lang]}</p>}</div>
                <p className="hacks__won">{x.result?.[lang]}</p>
              </li>
            ))}
          </ol>
        </section>
        <Next lang={lang} to="playbook" label={ui.nav.playbook[lang]} ground="orange" />
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function PlaybookPage({ lang }: P) {
  const { timer, guide } = playbook;
  return (
    <>
      <main id="main">
        <Head km={2.5} title={playbook.title[lang]} lead={playbook.lead[lang]} />
        <section className="over band" data-ground="orange">
          <div className="band__head"><h2>{timer.title[lang]}</h2><p>{timer.help[lang]}</p></div>
          <ScriptTimer lang={lang} />
        </section>
        <section className="over band" data-ground="cream">
          <div className="band__head"><h2>{guide.title[lang]}</h2><p>{guide.help[lang]}</p></div>
          <ul className="tips">{guide.tips.map((t) => <li key={t.t.en}><h3>{t.t[lang]}</h3><p>{t.b[lang]}</p></li>)}</ul>
        </section>
        <Next lang={lang} to="about" label={ui.nav.about[lang]} ground="blue" />
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function AboutPage({ lang, portrait = false, photos = [] }: P & { portrait?: boolean; photos?: string[] }) {
  const a = about, str = (v: string | Record<Locale, string>) => (typeof v === "string" ? v : v[lang]);
  return (
    <>
      <main id="main">
        <Head km={-0.1} title={a.title[lang]} lead={a.lead[lang]} />
        <section className={`over band letter${portrait ? " letter--photo" : ""}`} data-ground="cream">
          {portrait && <Portrait src="/portrait.jpg" label={a.portrait[lang]} />}
          <div>{a.letter[lang].map((p) => <p key={p}>{p}</p>)}<p className="letter__sign">Mr.Q</p></div>
        </section>
        <section className="over band" data-ground="blue">
          <h2>{a.numbersTitle[lang]}</h2>
          <ul className="numbers">{a.numbers.map((n) => <li key={n.l.en}><b>{n.n[lang]}</b><span>{n.l[lang]}</span></li>)}</ul>
        </section>
        <section className="over band" data-ground="ink">
          <h2>{a.rootsTitle[lang]}</h2>
          <ol className="roots">{a.roots.map((r) => <li key={str(r.y)}><time>{str(r.y)}</time><h3>{str(r.n)}</h3><p>{r.b[lang]}</p></li>)}</ol>
        </section>
        <section className="over band" data-ground="orange">
          <div className="band__head"><h2>{a.photosTitle[lang]}</h2><p>{a.photosBody[lang]}</p></div>
          <ul className={`photos${photos.length ? " photos--grid" : ""}`}>
            {a.photos.map((p) => (
              <li key={p.id}><a href={links.photography}>
                {photos.includes(p.id) && <img src={`/photos/${p.id}.jpg`} alt="" loading="lazy" />}
                <strong>{p.t}</strong><span>{p.p[lang]}</span>
              </a></li>
            ))}
          </ul>
          <p><a className="btn btn--ink" href={links.photography}>{a.photosCta[lang]}</a></p>
        </section>
        <Next lang={lang} to="book" label={ui.nav.book[lang]} ground="cream" />
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function BookPage({ lang }: P) {
  return (
    <>
      <main id="main">
        <Head km={5.2} title={book.title[lang]} lead={book.lead[lang]} />
        <section className="over band" data-ground="cream"><Booking lang={lang} /></section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
