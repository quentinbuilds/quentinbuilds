import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";
import { links, ui } from "@/content/site";

export default function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <p className="footer__big">quentin<span>builds</span></p>
            <Link className="btn" href={`/${lang}/book`}>{t(ui.nav.book, lang)} <span className="arrow">→</span></Link>
          </div>
          <div>
            <h3 className="mono">Elsewhere</h3>
            <ul>
              <li><a href={links.instagramMain} target="_blank" rel="noreferrer">Instagram · @mrq.jpg</a></li>
              <li><a href={links.instagramSecond} target="_blank" rel="noreferrer">Instagram · @quintus_insta</a></li>
              <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mono">Contact</h3>
            <ul>
              <li><a href={`mailto:${links.email}`}>Email</a></li>
              <li><a href={links.viralense} target="_blank" rel="noreferrer">Viralense</a></li>
              <li><a href={links.photography} target="_blank" rel="noreferrer">shotbyquentin.com</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom mono">
          <span>● {t(ui.footer.status, lang)}</span>
          <span>© {new Date().getFullYear()} Quentin Feinäugle · {t(ui.footer.signoff, lang)} 🫡</span>
        </div>
      </div>
    </footer>
  );
}
