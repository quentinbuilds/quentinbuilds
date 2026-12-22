import { WorkPage } from "@/components/pages";
import { work } from "@/content/site";
import { getLang, metadataFor, type Params } from "@/lib/page";

export const generateMetadata = metadataFor("/work", work.title, work.lead);

export default async function Page({ params }: Params) {
  return <WorkPage lang={await getLang(params)} />;
}
