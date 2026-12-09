
import { Search, X } from "lucide-react";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="relative w-full">
      <Search
        size={21}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718b98]"
      />

      <input
        type="search"
        aria-label="Search jobs"
        placeholder="Search job titles or companies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-white/20 bg-white py-4 pl-12 pr-12 text-sm text-[#123047] outline-none shadow-lg shadow-[#082f49]/10 transition placeholder:text-[#7a919c] focus:border-[#5eead4] focus:ring-4 focus:ring-[#99f6e4]/30"
      />

      {search && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setSearch("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#718b98] hover:text-[#123047]"
        >
          <X size={20} />
        </button>
      )}
    </div>
  );
}
