import { existsSync } from "node:fs";
import { join } from "node:path";
import { AboutPage } from "@/components/pages";
import { about } from "@/content/site";
import { getLang, metadataFor, type Params } from "@/lib/page";

export const generateMetadata = metadataFor("/about", about.title, about.lead);

// Drop portrait.jpg or photos/<id>.jpg into /public and they show up on the next build.
const has = (file: string) => existsSync(join(process.cwd(), "public", file));

export default async function Page({ params }: Params) {
  return <AboutPage lang={await getLang(params)} portrait={has("portrait.jpg")} photos={about.photos.map((p) => p.id).filter((id) => has(`photos/${id}.jpg`))} />;
}
