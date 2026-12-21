import { JsonLd } from "@/components/seo/JsonLd";
import { AnswerSummary } from "@/components/seo/AnswerSummary";
import { ContentCredit } from "@/components/seo/ContentCredit";
import { FaqSection } from "@/components/seo/FaqSection";
import { SeoBlocks } from "@/components/seo/SeoBlocks";
import { SourcesList } from "@/components/seo/SourcesList";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import type { SeoDoc } from "@/lib/seo-markdown";

export function SeoArticlePage({
  doc,
  showSources = false,
}: {
  doc: SeoDoc;
  showSources?: boolean;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: doc.h1, path: doc.url },
        ])}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
        {doc.h1}
      </h1>
      {doc.answerSummary ? (
        <AnswerSummary className="mt-5 rounded-2xl border border-brand-100 bg-brand-50/40 p-4">
          <p>
            <strong>Trả lời nhanh:</strong> {doc.answerSummary}
          </p>
        </AnswerSummary>
      ) : null}
      <div className="mt-8">
        <SeoBlocks blocks={doc.blocks} />
      </div>
      {showSources ? <SourcesList sources={doc.sources} /> : null}
      <FaqSection
        className="mt-12"
        items={doc.faqs}
        title="Câu hỏi thường gặp"
      />
      <ContentCredit reviewer="Chuyên gia VisionD Soft" />
    </article>
  );
}
