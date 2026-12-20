import SubPage, { resolveLang } from "@/components/SubPage";
import { PlaybookSection } from "@/components/sections";
import { locales, t } from "@/lib/i18n";
import { pages } from "@/content/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await resolveLang(params);
  return { title: `${t(pages.playbook.title, lang)} · Mr.Q` };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await resolveLang(params);
  return (
    <SubPage lang={lang} page="playbook">
      <PlaybookSection lang={lang} hideHead />
    </SubPage>
  );
}
