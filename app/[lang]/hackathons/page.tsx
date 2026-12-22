import { HackathonsPage } from "@/components/pages";
import { hackathons } from "@/content/site";
import { getLang, metadataFor, type Params } from "@/lib/page";

export const generateMetadata = metadataFor("/hackathons", hackathons.title, hackathons.lead);

export default async function Page({ params }: Params) {
  return <HackathonsPage lang={await getLang(params)} />;
}
