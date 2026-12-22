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
  import { createRoot } from "react-dom/client"; import { useEffect } from "react";
  import { useRoute } from "next/navigation";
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
  createRoot(document.getElementById("app")).render(<App />);
`;
const virtual = { "next/navigation": router, "next/link": link, "next/dynamic": "export default () => () => null;" };

await build({
  stdin: { contents: app, loader: "tsx", resolveDir: root },
  outfile: join(out, "site.js"), bundle: true, format: "iife", minify: true, jsx: "automatic", target: "es2022", legalComments: "none",
  alias: { "@": root },
  define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_CAL_LINK": '""' },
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

const css = readFileSync(join(root, "app/globals.css"), "utf8")
  .replace(/url\("?\/fonts\/([\w-]+\.woff2)"?\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync(join(pub, "fonts", f)).toString("base64")})`);
writeFileSync(join(out, "site.css"), css);
for (const d of ["stops", "photos", "portrait.jpg"]) if (existsSync(join(pub, d))) cpSync(join(pub, d), join(out, d), { recursive: true });
writeFileSync(join(out, "index.html"), `<!DOCTYPE html>
<html lang="en" data-tone="night">
<head>
<meta charset="utf-8">
<title>QuentinAI</title>
<meta name="claude:search" content="Preview of QuentinAI, the website at quentinbuilds.com. A personal website told as a 5 km run from a purple night to sunrise. Scroll and a 3D runner passes a landmark for each project, in front of a coastline drawn in coloured characters. Also has work, hackathons with a small walkable pixel map, a reel script timer, about and booking pages, in English, Swedish and German. A portfolio or landing page.">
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
