import Footer from "@/components/Footer";
import Run from "@/components/Run";
import { getLang, metadataFor, type Params } from "@/lib/page";

export const generateMetadata = metadataFor("");

export default async function Home({ params }: Params) {
  const lang = await getLang(params);
  return <><Run lang={lang} /><Footer lang={lang} /></>;
}
