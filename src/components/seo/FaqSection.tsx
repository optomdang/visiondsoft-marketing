import { JsonLd } from "@/components/seo/JsonLd";
import { RichText } from "@/components/seo/RichText";
import { plainText } from "@/lib/seo-markdown";
import { faqPageJsonLd } from "@/lib/structured-data";

export type FaqItem = {
  q: string;
  a: string;
};

type FaqSectionProps = {
  items: readonly FaqItem[];
  title?: string;
  className?: string;
};

/** Q&A luôn hiện trong HTML + JSON-LD FAQPage. Chưa gắn nội dung mới lên trang. */
export function FaqSection({
  items,
  title = "Câu hỏi thường gặp",
  className,
}: FaqSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className={className}>
      <JsonLd
        data={faqPageJsonLd(
          items.map(item => ({ q: plainText(item.q), a: plainText(item.a) })),
        )}
      />
      <h2 className="text-xl font-bold text-slate-800">{title}</h2>
      <dl className="mt-4 space-y-4">
        {items.map(item => (
          <div key={item.q}>
            <dt className="font-semibold text-slate-800">
              <RichText text={item.q} />
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-600">
              <RichText text={item.a} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
