import { BookPage } from "@/components/pages";
import { book } from "@/content/site";
import { getLang, metadataFor, type Params } from "@/lib/page";

export const generateMetadata = metadataFor("/book", book.title, book.lead);

export default async function Page({ params }: Params) {
  return <BookPage lang={await getLang(params)} />;
}
