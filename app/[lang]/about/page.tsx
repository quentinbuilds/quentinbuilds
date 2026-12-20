import SubPage, { resolveLang } from "@/components/SubPage";
import { NoteSection,RootsSection,AudienceSection,LensSection } from "@/components/sections";
import { locales, t } from "@/lib/i18n";
import { pages } from "@/content/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await resolveLang(params);
  return { title: `${t(pages.about.title, lang)} · Mr.Q` };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await resolveLang(params);
  return (
    <SubPage lang={lang} page="about">
      <NoteSection lang={lang} hideHead />
      <RootsSection lang={lang} />
      <AudienceSection lang={lang} />
      <LensSection lang={lang} />
    </SubPage>
  );
}
