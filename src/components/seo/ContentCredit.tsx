export function ContentCredit({
  reviewer,
}: {
  reviewer: "Chuyên gia VisionD Soft" | "Chuyên gia D-VisUp";
}) {
  return (
    <p className="mt-10 text-sm text-slate-500">
      Nội dung được biên soạn và duyệt bởi {reviewer}. Cập nhật: 21/12/2026.
    </p>
  );
}
