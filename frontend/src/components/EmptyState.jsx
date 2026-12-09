
import { SearchX } from "lucide-react";

export default function EmptyState({ resetFilters }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#bdd0cb] bg-white px-6 py-16 text-center">
      <div className="mb-5 rounded-full bg-[#e4f3f0] p-5 text-[#0f766e]">
        <SearchX size={36} />
      </div>

      <h2 className="text-xl font-bold text-[#123047]">
        No jobs found
      </h2>

      <p className="mt-2 max-w-sm text-sm text-[#667f8d]">
        Try a different search keyword or select another
        location to discover more opportunities.
      </p>

      <button
        onClick={resetFilters}
        className="mt-6 cursor-pointer rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#115e59]"
      >
        Clear all filters
      </button>
    </div>
  );
}
