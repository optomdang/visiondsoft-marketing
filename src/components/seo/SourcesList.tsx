import type { SeoSource } from "@/lib/seo-markdown";

export function SourcesList({ sources }: { sources: SeoSource[] }) {
  if (sources.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-slate-800">Nguồn nghiên cứu</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
        {sources.map(source => (
          <li key={`${source.label}-${source.href ?? ""}`}>
            {source.href ? (
              <a
                href={source.href}
                className="text-apple-link hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {source.label}
              </a>
            ) : (
              source.label
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
