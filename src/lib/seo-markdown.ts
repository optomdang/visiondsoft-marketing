import { readFileSync } from "node:fs";
import { join } from "node:path";

export type SeoFaq = { q: string; a: string };

export type SeoSource = {
  label: string;
  href?: string;
};

export type SeoBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type SeoDoc = {
  url: string;
  title: string;
  description: string;
  h1: string;
  answerSummary: string;
  blocks: SeoBlock[];
  faqs: SeoFaq[];
  sources: SeoSource[];
};

const SKIP_HEADINGS = new Set([
  "nguồn / dữ kiện dùng",
  "nguồn",
  "cần chủ site bổ sung",
]);

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  if (!raw.startsWith("---\n")) {
    throw new Error("SEO markdown missing frontmatter");
  }
  const end = raw.indexOf("\n---\n", 4);
  if (end < 0) throw new Error("SEO markdown frontmatter not closed");
  const fm = raw.slice(4, end);
  const data: Record<string, string> = {};
  for (const line of fm.split("\n")) {
    const match = line.match(/^([a-z_]+):\s*(.*)$/i);
    if (!match) continue;
    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[match[1]] = value;
  }
  return { data, body: raw.slice(end + 5) };
}

function isSkippedHeading(text: string): boolean {
  return SKIP_HEADINGS.has(text.trim().toLowerCase());
}

function isImplementationNote(line: string): boolean {
  return /ghi chú triển khai/i.test(line);
}

function isAuthorLine(line: string): boolean {
  return /người viết\s*\/\s*duyệt chuyên môn/i.test(line);
}

function isTableSeparator(line: string): boolean {
  return /^\|?\s*:?-{3,}/.test(line.trim());
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map(cell => cell.trim());
}

function pubmedHref(pmid: string): string {
  return `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
}

function collectSources(markdown: string): SeoSource[] {
  const sources: SeoSource[] = [];
  const seen = new Set<string>();

  const add = (label: string, href?: string) => {
    const key = `${label}|${href ?? ""}`;
    if (seen.has(key)) return;
    seen.add(key);
    sources.push(href ? { label, href } : { label });
  };

  for (const match of markdown.matchAll(/PMID:\s*(\d+)/gi)) {
    add(`PMID: ${match[1]}`, pubmedHref(match[1]));
  }
  if (/myopiainstitute\.org/i.test(markdown)) {
    add("IMI Clinical Management Guidelines (myopiainstitute.org)", "https://myopiainstitute.org");
  }
  if (/đồng thuận WSPOS/i.test(markdown)) {
    add("Đồng thuận WSPOS về kiểm soát cận thị");
  }
  for (const match of markdown.matchAll(/DOI:\s*(10\.\S+)/gi)) {
    const doi = match[1].replace(/[).,;]+$/, "");
    add(`DOI: ${doi}`, `https://doi.org/${doi}`);
  }
  return sources;
}

export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseSeoMarkdown(raw: string): SeoDoc {
  const { data, body } = parseFrontmatter(raw);
  const lines = body.replace(/\r\n/g, "\n").split("\n");

  let h1 = "";
  let answerSummary = "";
  const blocks: SeoBlock[] = [];
  const faqs: SeoFaq[] = [];
  let inFaq = false;
  let skipping = false;
  let currentFaq: SeoFaq | null = null;
  let paragraph: string[] = [];
  let list: { type: "ul" | "ol"; items: string[] } | null = null;
  let table: { headers: string[]; rows: string[][] } | null = null;
  let quote: string[] = [];

  const flushParagraph = () => {
    const text = paragraph.join(" ").trim();
    paragraph = [];
    if (!text) return;
    if (inFaq && currentFaq) {
      currentFaq.a = currentFaq.a ? `${currentFaq.a} ${text}` : text;
      return;
    }
    blocks.push({ type: "p", text });
  };

  const flushList = () => {
    if (!list) return;
    if (inFaq && currentFaq) {
      currentFaq.a = [currentFaq.a, ...list.items].filter(Boolean).join(" ");
    } else {
      blocks.push(list);
    }
    list = null;
  };

  const flushTable = () => {
    if (!table) return;
    blocks.push({ type: "table", headers: table.headers, rows: table.rows });
    table = null;
  };

  const flushQuote = () => {
    const text = quote.join(" ").trim();
    quote = [];
    if (!text || isImplementationNote(text)) return;
    if (inFaq && currentFaq) {
      currentFaq.a = currentFaq.a ? `${currentFaq.a} ${text}` : text;
      return;
    }
    blocks.push({ type: "quote", text });
  };

  const flushAll = () => {
    flushParagraph();
    flushList();
    flushTable();
    flushQuote();
  };

  const flushFaq = () => {
    if (currentFaq) {
      faqs.push({ q: currentFaq.q, a: currentFaq.a.trim() });
      currentFaq = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (trimmed.startsWith("## ")) {
      flushAll();
      flushFaq();
      const heading = trimmed.slice(3).trim();
      if (isSkippedHeading(heading)) {
        skipping = true;
        inFaq = false;
        continue;
      }
      skipping = false;
      if (/^câu hỏi thường gặp/i.test(heading)) {
        inFaq = true;
        continue;
      }
      inFaq = false;
      blocks.push({ type: "h2", text: heading });
      continue;
    }

    if (skipping) continue;

    if (trimmed.startsWith("# ")) {
      flushAll();
      h1 = trimmed.slice(2).trim();
      continue;
    }

    if (trimmed.startsWith("### ")) {
      flushAll();
      const heading = trimmed.slice(4).trim();
      if (inFaq) {
        flushFaq();
        currentFaq = { q: heading, a: "" };
        continue;
      }
      blocks.push({ type: "h3", text: heading });
      continue;
    }

    if (!trimmed) {
      flushAll();
      continue;
    }

    if (isImplementationNote(trimmed) || isAuthorLine(trimmed)) {
      flushAll();
      continue;
    }

    if (/\[CẦN BỔ SUNG/i.test(trimmed)) {
      continue;
    }

    const answerMatch = trimmed.match(/^\*\*Trả lời nhanh:\*\*\s*(.+)$/);
    if (answerMatch) {
      flushAll();
      answerSummary = answerMatch[1].trim();
      continue;
    }

    if (trimmed.startsWith(">")) {
      flushParagraph();
      flushList();
      flushTable();
      quote.push(trimmed.replace(/^>\s?/, ""));
      continue;
    }

    if (trimmed.startsWith("|")) {
      flushParagraph();
      flushList();
      flushQuote();
      if (isTableSeparator(trimmed)) continue;
      const cells = splitTableRow(trimmed);
      if (!table) {
        table = { headers: cells, rows: [] };
      } else {
        table.rows.push(cells);
      }
      continue;
    }

    const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      flushParagraph();
      flushTable();
      flushQuote();
      if (!list || list.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(ulMatch[1]);
      continue;
    }

    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      flushParagraph();
      flushTable();
      flushQuote();
      if (!list || list.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(olMatch[1]);
      continue;
    }

    flushList();
    flushTable();
    flushQuote();
    paragraph.push(trimmed);
  }

  flushAll();
  flushFaq();

  const published = [
    h1,
    answerSummary,
    ...blocks.flatMap(block => {
      if (block.type === "ul" || block.type === "ol") return block.items;
      if (block.type === "table") return [...block.headers, ...block.rows.flat()];
      return [block.text];
    }),
    ...faqs.flatMap(item => [item.q, item.a]),
  ].join("\n");

  return {
    url: data.url ?? "",
    title: data.title ?? "",
    description: data.description ?? "",
    h1,
    answerSummary,
    blocks,
    faqs,
    sources: collectSources(published),
  };
}

export function loadSeoDoc(filename: string): SeoDoc {
  const raw = readFileSync(join(process.cwd(), "src/content/seo", filename), "utf8");
  return parseSeoMarkdown(raw);
}
