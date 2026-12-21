import type { Metadata } from "next";
import { SeoArticlePage } from "@/components/seo/SeoArticlePage";
import { loadSeoDoc } from "@/lib/seo-markdown";
import { pageMetadata } from "@/lib/seo";

const doc = loadSeoDoc("visiondsoft__kiem-soat-can-thi.md");

export const metadata: Metadata = pageMetadata({
  title: doc.title,
  description: doc.description,
  path: doc.url,
  absoluteTitle: true,
});

export default function KiemSoatCanThiPage() {
  return <SeoArticlePage doc={doc} showSources />;
}
