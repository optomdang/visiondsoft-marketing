#!/usr/bin/env node
/**
 * Sinh public/llms-full.txt từ nguồn chữ đang phục vụ các trang.
 * Chỉ dùng dữ kiện đã có trên site. Không thêm claim marketing mới.
 */
import { register } from "node:module";
import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

register(new URL("./llms-loader.mjs", import.meta.url));

const { CONTACT_LINKS } = await import("../src/content/contact.ts");
const {
  LANDING_HERO,
  LANDING_KSCT,
  LANDING_SLIDER,
  LANDING_SLIDES,
  LANDING_SPLIT,
} = await import("../src/content/landing.ts");
const {
  PLAN_TIERS,
  PRICING_FEATURE_ROWS,
  PRICING_QUOTA_ROWS,
  formatPlanPrice,
} = await import("../src/content/pricing.ts");
const {
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
  PRIVACY_UPDATED,
} = await import("../src/content/privacy.ts");
const {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
} = await import("../src/lib/site.ts");
const { NAP, NAP_ZALO_URL } = await import("../src/content/nap.ts");
const { loadSeoDoc, plainText } = await import("../src/lib/seo-markdown.ts");

const SEO_PAGES = [
  "visiondsoft__trang-chu.md",
  "visiondsoft__bang-gia-faq.md",
  "visiondsoft__phan-mem-cua-hang-kinh.md",
  "visiondsoft__phan-mem-ban-hang-phong-kham.md",
  "visiondsoft__kiem-soat-can-thi.md",
  "visiondsoft__cong-cu-mien-phi.md",
];

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = join(root, "public/llms-full.txt");

function cellText(value) {
  if (value === true) return "Có";
  if (value === false) return "Không";
  return String(value);
}

function inlineToMarkdown(content) {
  return content
    .map(part => {
      if (typeof part === "string") return part;
      if (part && typeof part === "object" && "strong" in part) return `**${part.strong}**`;
      if (part && typeof part === "object" && "link" in part) {
        return `[${part.link.label}](${part.link.href})`;
      }
      return "";
    })
    .join("");
}

function planPriceLine(plan) {
  const price = formatPlanPrice(plan);
  if (plan.monthlyVnd === null) {
    return "Liên hệ — Tùy biến dự án";
  }
  return [price.primary + (price.primarySuffix ?? ""), price.secondary].filter(Boolean).join(" ");
}

function featureTable() {
  const header = ["Tính năng", ...PLAN_TIERS.map(plan => plan.name)];
  const sep = header.map(() => "---");
  const rows = PRICING_FEATURE_ROWS.map(row => [
    row.label,
    cellText(row.free),
    cellText(row.pro),
    cellText(row.pro_plus),
    cellText(row.ultra),
    cellText(row.system),
  ]);
  const quota = PRICING_QUOTA_ROWS.map(row => [
    row.label,
    cellText(row.free),
    cellText(row.pro),
    cellText(row.pro_plus),
    cellText(row.ultra),
    cellText(row.system),
  ]);
  return [header, sep, ...rows, ...quota]
    .map(cols => `| ${cols.join(" | ")} |`)
    .join("\n");
}

function privacyMarkdown() {
  const lines = [
    "# Chính sách quyền riêng tư",
    "",
    `URL: ${SITE_URL}/chinh-sach-bao-mat`,
    "",
    `Cập nhật lần cuối: ${PRIVACY_UPDATED}`,
    "",
    inlineToMarkdown(PRIVACY_INTRO),
    "",
  ];

  for (const section of PRIVACY_SECTIONS) {
    lines.push(`## ${section.title}`, "");
    for (const block of section.blocks) {
      if (block.type === "ul") {
        for (const item of block.items) lines.push(`- ${item}`);
        lines.push("");
        continue;
      }
      let text = inlineToMarkdown(block.content);
      if (section.id === "lien-he") text += CONTACT_LINKS.phone;
      lines.push(text, "");
    }
  }

  lines.push(`[Trang chủ](${SITE_URL}/) · [Bảng giá](${SITE_URL}/bang-gia)`);
  return lines.join("\n");
}

function homeMarkdown() {
  const lines = [
    `# ${LANDING_HERO.title}`,
    "",
    `URL: ${SITE_URL}/`,
    "",
    LANDING_HERO.subtitle,
    "",
    LANDING_HERO.cta,
    "",
    `Ảnh: ${LANDING_HERO.imageAlt}`,
    "",
    `## ${LANDING_KSCT.eyebrow}`,
    "",
    `### ${LANDING_KSCT.title}`,
    "",
    LANDING_KSCT.subtitle,
    "",
    `Ảnh: ${LANDING_KSCT.imageAlt}`,
    "",
  ];

  for (const block of LANDING_SPLIT) {
    lines.push(`### ${block.title}`, "", block.description, "", `Ảnh: ${block.imageAlt}`, "");
  }

  lines.push(`## ${LANDING_SLIDER.title}`, "", LANDING_SLIDER.note, "");
  for (const slide of LANDING_SLIDES) {
    lines.push(
      `### ${slide.index} — ${slide.title}`,
      "",
      slide.description,
      "",
      `Ảnh: ${slide.imageAlt}`,
      "",
    );
  }

  lines.push(
    "## Thử nghiệm VisionD.",
    "",
    "Biểu mẫu: Tên phòng khám / Trung tâm kính; Họ và tên; Số điện thoại.",
    "",
    "Gửi yêu cầu thiết lập hệ thống",
    "",
    `Hoặc xem [bảng giá công khai](${SITE_URL}/bang-gia) trước khi đăng ký, hoặc đọc [chính sách quyền riêng tư](${SITE_URL}/chinh-sach-bao-mat).`,
  );

  return lines.join("\n");
}

function pricingMarkdown() {
  const lines = [
    "# Bảng báo giá VisionD Soft",
    "",
    `URL: ${SITE_URL}/bang-gia`,
    "",
    "Hệ thống tích hợp công nghệ AI, khuyến nghị chuyên gia, dữ liệu nghiên cứu khoa học cập nhật mới nhất. Gói **Ultra** được khuyên dùng cho phòng khám chuyên sâu.",
    "",
  ];

  for (const plan of PLAN_TIERS.filter(plan => plan.id !== "system")) {
    lines.push(`## ${plan.name}${plan.badge ? ` (${plan.badge})` : ""}`, "");
    lines.push(`${plan.featureCount} tính năng`, "");
    lines.push(planPriceLine(plan), "");
    lines.push(`- Người dùng: ${plan.quotas.users}`);
    lines.push(`- Phiếu khám/ngày: ${plan.quotas.examsPerDay}`);
    lines.push(`- Hóa đơn/ngày: ${plan.quotas.financeDocsPerDay}`);
    lines.push(`- ${plan.cta}`, "");
  }

  const system = PLAN_TIERS.find(plan => plan.id === "system");
  if (system) {
    lines.push(
      `## ${system.name} — Tùy biến doanh nghiệp`,
      "",
      "Không giới hạn người dùng, tính năng đầy đủ + hỗ trợ riêng",
      "",
      system.cta,
      "",
    );
  }

  lines.push(
    "Giá niêm yết chưa bao gồm VAT (nếu có)",
    "",
    "## So sánh chi tiết",
    "",
    `Đầy đủ ${PRICING_FEATURE_ROWS.length} dòng tính năng theo bảng báo giá chính thức. Hạn mức reset theo ngày.`,
    "",
    featureTable(),
    "",
    "* Giá trên chưa bao gồm thuế VAT (nếu có). Vui lòng liên hệ Hotline để được tư vấn gói System.",
    "",
    "## Chọn gói và bắt đầu",
    "",
    "Thanh toán trực tuyến & kích hoạt tự động đang triển khai. Liên hệ để được hỗ trợ ngay.",
    "",
    `Liên hệ tư vấn: ${CONTACT_LINKS.zalo}`,
    "",
    `[Về trang chủ](${SITE_URL}/) · [Chính sách quyền riêng tư](${SITE_URL}/chinh-sach-bao-mat)`,
  );

  return lines.join("\n");
}

function seoDocMarkdown(filename) {
  const doc = loadSeoDoc(filename);
  const lines = [
    `# ${doc.h1}`,
    "",
    `URL: ${SITE_URL}${doc.url === "/" ? "/" : doc.url}`,
    "",
    `Trả lời nhanh: ${plainText(doc.answerSummary)}`,
    "",
  ];

  for (const block of doc.blocks) {
    if (block.type === "h2") lines.push(`## ${plainText(block.text)}`, "");
    else if (block.type === "h3") lines.push(`### ${plainText(block.text)}`, "");
    else if (block.type === "p" || block.type === "quote") lines.push(plainText(block.text), "");
    else if (block.type === "ul") {
      for (const item of block.items) lines.push(`- ${plainText(item)}`);
      lines.push("");
    } else if (block.type === "ol") {
      block.items.forEach((item, index) => lines.push(`${index + 1}. ${plainText(item)}`));
      lines.push("");
    } else if (block.type === "table") {
      lines.push(`| ${block.headers.map(plainText).join(" | ")} |`);
      lines.push(`| ${block.headers.map(() => "---").join(" | ")} |`);
      for (const row of block.rows) lines.push(`| ${row.map(plainText).join(" | ")} |`);
      lines.push("");
    }
  }

  if (doc.faqs.length) {
    lines.push("## Câu hỏi thường gặp", "");
    for (const item of doc.faqs) {
      lines.push(`### ${plainText(item.q)}`, "", plainText(item.a), "");
    }
  }

  if (doc.sources.length) {
    lines.push("## Nguồn nghiên cứu", "");
    for (const source of doc.sources) {
      lines.push(source.href ? `- [${source.label}](${source.href})` : `- ${source.label}`);
    }
    lines.push("");
  }

  lines.push("Nội dung được biên soạn và duyệt bởi Chuyên gia VisionD Soft. Cập nhật: 21/12/2026.", "");
  return lines.join("\n");
}

function buildDocument() {
  return [
    `# ${SITE_NAME} — nội dung đầy đủ`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `Nguồn: các trang công khai của ${SITE_URL}. Chỉ gồm chữ đang có trên site.`,
    "",
    "## Điều hướng và liên hệ",
    "",
    `- Trang chủ: ${SITE_URL}/`,
    `- Sản phẩm: ${SITE_URL}/#san-pham`,
    `- Báo giá / Bảng giá: ${SITE_URL}/bang-gia`,
    `- Phần mềm cửa hàng kính: ${SITE_URL}/phan-mem-cua-hang-kinh`,
    `- Phần mềm bán hàng phòng khám: ${SITE_URL}/phan-mem-ban-hang-phong-kham`,
    `- Kiểm soát cận thị: ${SITE_URL}/kiem-soat-can-thi`,
    `- Công cụ miễn phí: ${SITE_URL}/cong-cu-mien-phi`,
    `- Chính sách quyền riêng tư: ${SITE_URL}/chinh-sach-bao-mat`,
    `- D-VisUp: https://nhuocthi.vn`,
    `- Email: ${SITE_EMAIL}`,
    `- Văn phòng: ${NAP.addressDisplay}`,
    `- Điện thoại / Zalo: ${NAP.phone} — ${NAP_ZALO_URL}`,
    `- YouTube: ${NAP.youtube}`,
    `- Facebook: ${CONTACT_LINKS.facebook}`,
    `- Cộng đồng: ${CONTACT_LINKS.community}`,
    `- Bản quyền © ${new Date().getFullYear()} VisionD Soft. Bảo lưu mọi quyền.`,
    "",
    "---",
    "",
    homeMarkdown(),
    "",
    "---",
    "",
    pricingMarkdown(),
    "",
    "---",
    "",
    privacyMarkdown(),
    "",
    ...SEO_PAGES.flatMap(filename => ["---", "", seoDocMarkdown(filename), ""]),
  ].join("\n");
}

const markdown = buildDocument();
await writeFile(outFile, markdown, "utf8");
console.log(`Wrote ${outFile} (${markdown.length} chars)`);
