import { RichText } from "@/components/seo/RichText";
import type { SeoBlock } from "@/lib/seo-markdown";

export function SeoBlocks({ blocks }: { blocks: SeoBlock[] }) {
  return (
    <div className="space-y-5 text-sm leading-relaxed text-slate-700 md:text-base">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} className="pt-4 text-2xl font-bold tracking-tight text-slate-800">
              <RichText text={block.text} />
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={index} className="pt-2 text-lg font-semibold text-slate-800">
              <RichText text={block.text} />
            </h3>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.items.map(item => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "ol") {
          return (
            <ol key={index} className="list-decimal space-y-2 pl-5">
              {block.items.map(item => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="rounded-xl border border-brand-100 bg-brand-50/50 px-4 py-3 text-slate-700"
            >
              <RichText text={block.text} />
            </blockquote>
          );
        }
        if (block.type === "table") {
          return (
            <div key={index} className="overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead>
                  <tr>
                    {block.headers.map(header => (
                      <th
                        key={header}
                        className="border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-800"
                      >
                        <RichText text={header} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className="border border-slate-200 px-3 py-2 align-top">
                          <RichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <p key={index}>
            <RichText text={block.text} />
          </p>
        );
      })}
    </div>
  );
}
