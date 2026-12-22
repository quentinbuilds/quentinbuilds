import Link from "next/link";
import { links, ui } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export default function Footer({ lang, ground = "ink" }: { lang: Locale; ground?: "ink" | "cream" | "orange" | "violet" }) {
  return (
    <footer className="foot over" data-ground={ground}>
      <p className="foot__out">{ui.out[lang]}</p>
      <div className="foot__cols">
        <ul>
          <li><a href={links.instagram}>Instagram @mrq.jpg</a></li>
          <li><a href={links.instagram2}>Instagram @quintus_insta</a></li>
        </ul>
        <ul>
          <li><a href={links.linkedin}>LinkedIn</a></li>
          <li><a href={links.github}>GitHub</a></li>
          <li><a href={links.photography}>shotbyquentin.com</a></li>
        </ul>
        <ul>
          <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
          <li><Link href={`/${lang}/book`}>{ui.nav.book[lang]}</Link></li>
        </ul>
        <p>{ui.status[lang]}</p>
      </div>
    </footer>
  );
}
