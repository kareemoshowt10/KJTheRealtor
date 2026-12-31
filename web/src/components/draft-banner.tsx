export function DraftBanner() {
  return (
    <div
      role="status"
      className="bg-[#3b2a12] px-4 py-2 text-center text-[0.78rem] font-semibold tracking-wide text-[#f8e7c4]"
    >
      <strong className="text-white">DRAFT prototype</strong>
      {" — "}
      not the live site. Layout research only. Existing Kareem copy and contact
      details.
    </div>
  );
}
