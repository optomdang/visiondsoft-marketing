import type { ReactNode } from "react";

const TOKEN =
  /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s)]+|PMID:\s*\d+|DOI:\s*10\.\S+)/g;

function pubmedHref(pmid: string): string {
  return `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
}

export function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let index = 0;

  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(<strong key={index}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(<em key={index}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(<code key={index}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const external = /^https?:\/\//.test(link[2]);
        nodes.push(
          <a
            key={index}
            href={link[2]}
            className="text-apple-link hover:underline"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {link[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    } else if (/^PMID:/i.test(token)) {
      const pmid = token.replace(/PMID:\s*/i, "");
      nodes.push(
        <a
          key={index}
          href={pubmedHref(pmid)}
          className="text-apple-link hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {token}
        </a>,
      );
    } else if (/^DOI:/i.test(token)) {
      const doi = token.replace(/DOI:\s*/i, "").replace(/[).,;]+$/, "");
      nodes.push(
        <a
          key={index}
          href={`https://doi.org/${doi}`}
          className="text-apple-link hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {token}
        </a>,
      );
    } else {
      nodes.push(
        <a
          key={index}
          href={token}
          className="text-apple-link hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {token}
        </a>,
      );
    }
    index += 1;
    last = start + token.length;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
