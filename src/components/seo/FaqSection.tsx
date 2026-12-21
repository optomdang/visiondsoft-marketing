import { JsonLd } from "@/components/seo/JsonLd";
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
      <JsonLd data={faqPageJsonLd(items)} />
      <h2 className="text-xl font-bold text-slate-800">{title}</h2>
      <dl className="mt-4 space-y-4">
        {items.map(item => (
          <div key={item.q}>
            <dt className="font-semibold text-slate-800">{item.q}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-600">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
