"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { book, links } from "@/content/site";
import type { Locale } from "@/lib/i18n";

const Cal = dynamic(() => import("./CalEmbed"), { ssr: false });

/** Shows the Cal.com calendar once a link is set, and a short email form until then. */
export default function Booking({ lang }: { lang: Locale }) {
  const [topic, setTopic] = useState(0);
  const [msg, setMsg] = useState("");
  const mail = `mailto:${links.email}?subject=${encodeURIComponent(book.topics[topic].s[lang])}&body=${encodeURIComponent(msg)}`;
  if (links.cal) return (
    <div className="booking">
      <h2>{book.pick[lang]}</h2>
      <Cal link={links.cal} lang={lang} />
      <p className="booking__or">{book.or[lang]} <a href={`mailto:${links.email}`}>{links.email}</a></p>
    </div>
  );
  return (
    <form className="booking booking--mail" onSubmit={(e) => { e.preventDefault(); location.href = mail; }}>
      <fieldset>
        <legend>{book.write[lang]}</legend>
        {book.topics.map((t, i) => (
          <label key={t.id}><input type="radio" name="topic" checked={topic === i} onChange={() => setTopic(i)} /><span>{t.l[lang]}</span></label>
        ))}
      </fieldset>
      <div>
        <label htmlFor="message">{book.message[lang]}</label>
        <textarea id="message" rows={5} value={msg} placeholder={book.placeholder[lang]} onChange={(e) => setMsg(e.target.value)} />
        <button className="btn btn--big">{book.send[lang]}</button>
        <p className="booking__or">{book.or[lang]} <a href={`mailto:${links.email}`}>{links.email}</a></p>
      </div>
    </form>
  );
}
