import { JsonLd } from "@/components/seo/JsonLd";

type LastUpdatedProps = {
  /** ISO 8601 date or datetime, used as `dateTime` and JSON-LD `dateModified`. */
  dateTime: string;
  /** Visible date text already used on the site, e.g. 18/12/2026. */
  children: React.ReactNode;
  label?: string;
  className?: string;
};

/** Ngày cập nhật hiển thị + `dateModified`. Chưa gắn nội dung mới lên trang. */
export function LastUpdated({
  dateTime,
  children,
  label = "Cập nhật lần cuối",
  className,
}: LastUpdatedProps) {
  return (
    <>
      <p className={className}>
        {label}: <time dateTime={dateTime}>{children}</time>
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          dateModified: dateTime,
        }}
      />
    </>
  );
}
