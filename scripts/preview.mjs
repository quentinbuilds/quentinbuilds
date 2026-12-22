// Builds the whole site as a few static files that run without a server, for sharing a preview.
//   node scripts/preview.mjs [folder]     (default: .preview)
// Pages live behind plain hashes: #en, #sv-work, #de-hackathons, #en-work-paradeq.
import { build } from "esbuild";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, ".."), out = join(root, process.argv[2] ?? ".preview"), pub = join(root, "public");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const photos = existsSync(join(pub, "photos")) ? readdirSync(join(pub, "photos")).filter((f) => f.endsWith(".jpg")).map((f) => f.slice(0, -4)) : [];
const portrait = existsSync(join(pub, "portrait.jpg"));

const router = `
  import { useSyncExternalStore } from "react";
  const RE = /^(en|sv|de)(?:-(work|hackathons|playbook|about|book))?(?:-([a-z]+))?$/;
  let now = { path: "/en", id: "" };
  const read = () => { const m = RE.exec(location.hash.slice(1)); if (m && ("/" + m[1] + (m[2] ? "/" + m[2] : "") !== now.path || (m[3] || "") !== now.id)) now = { path: "/" + m[1] + (m[2] ? "/" + m[2] : ""), id: m[3] || "" }; return now; };
  read();
  export const useRoute = () => useSyncExternalStore((f) => { addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, read);
  export const usePathname = () => useRoute().path;
  export const toHash = (href) => { const [p, id] = href.split("#"); return "#" + p.split("/").filter(Boolean).join("-") + (id ? "-" + id : ""); };
`;
const link = `
  import { createElement } from "react"; import { toHash } from "next/navigation";
  export default function Link({ href, ...rest }) { return createElement("a", { href: toHash(href), ...rest }); }
`;
const app = `
  import { createRoot } from "react-dom/client"; import { useEffect, useState } from "react";
  import { useRoute } from "next/navigation"; import { flushSync } from "react-dom";
  import { LOOKS, look, lookVars, setLook } from "@/lib/look"; import { stage } from "@/lib/stage";
  import Stage from "@/components/Stage"; import Nav from "@/components/Nav"; import Run from "@/components/Run";
  import { WorkPage, HackathonsPage, PlaybookPage, AboutPage, BookPage } from "@/components/pages";
  const PAGES = { work: WorkPage, hackathons: HackathonsPage, playbook: PlaybookPage, about: AboutPage, book: BookPage };
  function App() {
    const { path, id } = useRoute(), [, lang, page] = path.split("/"), Page = PAGES[page] ?? Run;
    useEffect(() => {
      document.documentElement.lang = lang;
      const el = id && document.getElementById(id);
      scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - 60 : 0, behavior: "instant" });
    }, [path, id]);
    return <><Stage /><Nav lang={lang} /><Page key={path} lang={lang} portrait={${portrait}} photos={${JSON.stringify(photos)}} /></>;
  }
  const dress = (id) => {
    setLook(id); const h = document.documentElement;
    h.removeAttribute("style"); h.dataset.look = id;
    for (const [k, v] of Object.entries(lookVars())) h.style.setProperty(k, v);
    stage.set({ tone: look.dawn < 0 ? "day" : "night" });
    try { localStorage.setItem("look", id); } catch {}
  };
  function Looks() {
    const [id, setId] = useState(first);
    const pick = (n) => {
      if (n === id) return;
      const y = scrollY;
      document.querySelectorAll("canvas.world, canvas.runners").forEach((c) => c.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext());
      dress(n); flushSync(() => setId(n)); scrollTo({ top: y, behavior: "instant" });
    };
    return <><App key={id} /><div className="looks" role="group" aria-label="Look"><b aria-hidden="true">{LOOKS[id].name}</b>{Object.values(LOOKS).map((l) => <button key={l.id} aria-label={l.name} aria-pressed={l.id === id} onClick={() => pick(l.id)}><i style={{ background: \`linear-gradient(90deg, \${l.page.blue} 0 34%, \${l.page.cream} 34% 67%, \${l.page.orange} 67%)\` }} /><span>{l.name}</span></button>)}</div></>;
  }
  let first = "blossom"; try { const k = localStorage.getItem("look"); if (k in LOOKS) first = k; } catch {}
  dress(first);
  createRoot(document.getElementById("app")).render(<Looks />);
`;
const virtual = { "next/navigation": router, "next/link": link, "next/dynamic": "export default () => () => null;" };

await build({
  stdin: { contents: app, loader: "tsx", resolveDir: root },
  outfile: join(out, "site.js"), bundle: true, format: "iife", minify: true, jsx: "automatic", target: "es2022", legalComments: "none",
  alias: { "@": root },
  define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_CAL_LINK": '""', "process.env.NEXT_PUBLIC_LOOK": '""' },
  plugins: [{
    name: "preview",
    setup(b) {
      b.onResolve({ filter: /^next\/(navigation|link|dynamic)$/ }, (a) => ({ path: a.path, namespace: "next" }));
      b.onLoad({ filter: /.*/, namespace: "next" }, (a) => ({ contents: virtual[a.path], loader: "js", resolveDir: root }));
      // files sit next to the page here, not at the root of a domain
      b.onLoad({ filter: /components[\\/][^\\/]+\.tsx$/ }, (a) => ({ contents: readFileSync(a.path, "utf8").replace(/([`"])\/(stops|photos|portrait\.jpg)/g, "$1$2"), loader: "tsx" }));
    },
  }],
});

const css = ["globals", "looks"].map((f) => readFileSync(join(root, `app/${f}.css`), "utf8")).join("\n")
  .replace(/url\("?\/fonts\/([\w-]+\.woff2)"?\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync(join(pub, "fonts", f)).toString("base64")})`);
writeFileSync(join(out, "site.css"), css + `
/* the switch between looks, only in the preview */
.looks { position: fixed; z-index: 30; left: 50%; bottom: 14px; translate: -50% 0; display: flex; gap: 2px; padding: 5px; border-radius: 12px; background: #fff; box-shadow: 0 3px 18px rgb(0 0 0 / .28); }
.looks button { display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 13px; border: 0; border-radius: 8px; background: none; color: #16181d; font: 600 15px/1 var(--text); white-space: nowrap; cursor: pointer; }
.looks button:hover { background: #ececef; }
.looks button[aria-pressed="true"] { background: #16181d; color: #fff; }
.looks b { display: none; }
.looks i { width: 27px; height: 14px; border-radius: 4px; }
.hero { bottom: 84px !important; }
@media (max-width: 1100px) { .looks { flex-wrap: wrap; justify-content: center; width: max-content; gap: 0 2px; } .looks b { display: block; flex: 0 0 100%; text-align: center; color: #16181d; font: 600 13px/1 var(--text); padding: 5px 0 3px; } .looks span { display: none; } .looks button { padding: 0 8px; min-height: 36px; } }
@media (max-width: 620px) { .looks { bottom: 4px; padding: 2px; gap: 0; } .looks b { padding: 3px 0 0; font-size: 12px; } .looks button { min-height: 34px; padding: 0 5px; } .hero { bottom: 60px !important; } .trace { bottom: 64px !important; } }
`);
for (const d of ["stops", "photos", "portrait.jpg"]) if (existsSync(join(pub, d))) cpSync(join(pub, d), join(out, d), { recursive: true });
writeFileSync(join(out, "index.html"), `<!DOCTYPE html>
<html lang="en" data-tone="night">
<head>
<meta charset="utf-8">
<title>QuentinAI, eight looks</title>
<meta name="claude:search" content="Preview of QuentinAI, the website at quentinbuilds.com, in eight looks to compare (Blue hour, Midsummer, Heat, Noon, Blossom, First snow, After hours, Vinyl), each with its own colours and display font and a switch at the bottom. A personal website told as a 5 km run from blue hour to sunrise. Scroll and a 3D runner passes a landmark for each project, in front of a coastline drawn in coloured characters. Also has work, hackathons with a small walkable pixel map, a reel script timer, about and booking pages, in English, Swedish and German. A portfolio or landing page.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="site.css">
</head>
<body>
<div id="app"></div>
<script src="site.js"></script>
</body>
</html>
`);
console.log("Preview written to", out);
