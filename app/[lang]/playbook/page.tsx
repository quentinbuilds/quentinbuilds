import { PlaybookPage } from "@/components/pages";
import { playbook } from "@/content/site";
import { getLang, metadataFor, type Params } from "@/lib/page";

export const generateMetadata = metadataFor("/playbook", playbook.title, playbook.lead);

export default async function Page({ params }: Params) {
  return <PlaybookPage lang={await getLang(params)} />;
}
