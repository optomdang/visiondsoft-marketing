import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_LINKS } from "@/content/contact";
import {
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
  PRIVACY_UPDATED,
  type PrivacyBlock,
  type PrivacyInline,
} from "@/content/privacy";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Chính sách quyền riêng tư",
  description:
    "Chính sách quyền riêng tư của VisionD Soft: dữ liệu chúng tôi thu thập, cách sử dụng, bảo vệ và quyền của bạn.",
  path: "/chinh-sach-bao-mat",
});

function PrivacyInlineText({ content }: { content: PrivacyInline[] }) {
  return (
    <>
      {content.map((part, index) => {
        if (typeof part === "string") {
          return <span key={index}>{part}</span>;
        }
        if ("strong" in part) {
          return <strong key={index}>{part.strong}</strong>;
        }
        const external = part.link.external;
        return (
          <a
            key={index}
            className="text-brand-700 underline"
            href={part.link.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {part.link.label}
          </a>
        );
      })}
    </>
  );
}

function PrivacyBlocks({
  blocks,
  appendPhone = false,
}: {
  blocks: PrivacyBlock[];
  appendPhone?: boolean;
}) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        const isLast = index === blocks.length - 1;
        return (
          <p key={index}>
            <PrivacyInlineText content={block.content} />
            {appendPhone && isLast ? CONTACT_LINKS.phone : null}
          </p>
        );
      })}
    </>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-10 scroll-mt-24">
      <h2 className="text-xl font-bold text-slate-800">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-600">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Trang chủ", path: "/" },
          { name: "Chính sách quyền riêng tư", path: "/chinh-sach-bao-mat" },
        ])}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
        Chính sách quyền riêng tư
      </h1>
      <p className="mt-3 text-sm text-slate-500">Cập nhật lần cuối: {PRIVACY_UPDATED}</p>

      <p className="mt-6 text-[15px] leading-relaxed text-slate-600">
        <PrivacyInlineText content={PRIVACY_INTRO} />
      </p>

      {PRIVACY_SECTIONS.map(section => (
        <Section key={section.id} id={section.id} title={section.title}>
          <PrivacyBlocks
            blocks={section.blocks}
            appendPhone={section.id === "lien-he"}
          />
        </Section>
      ))}

      <p className="mt-12 flex flex-wrap gap-4 text-sm">
        <Link href="/" className="text-brand-700 underline">
          ← Về trang chủ
        </Link>
        <Link href="/bang-gia" className="text-brand-700 underline">
          Bảng giá
        </Link>
      </p>
    </div>
  );
}
