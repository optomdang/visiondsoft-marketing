type AnswerSummaryProps = {
  children: React.ReactNode;
  className?: string;
};

/** Khối tóm tắt 2–3 câu đầu trang, dành cho AI trích dẫn. Chưa gắn nội dung mới lên trang. */
export function AnswerSummary({ children, className }: AnswerSummaryProps) {
  return (
    <section
      data-answer-summary=""
      aria-label="Tóm tắt"
      className={className}
    >
      <div className="text-base leading-relaxed text-apple-text">{children}</div>
    </section>
  );
}
