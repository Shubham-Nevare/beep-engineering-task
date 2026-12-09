
import { MapPin } from "lucide-react";

export default function CityFilter({
  cities,
  selectedCity,
  setSelectedCity,
}) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#365466]">
        <MapPin size={17} />
        Filter by location
      </div>

      <div className="flex flex-wrap gap-2">
        {["All cities", ...cities].map((city) => (
          <button
            key={city}
            type="button"
            aria-pressed={selectedCity === city}
            onClick={() => setSelectedCity(city)}
            className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition ${
              selectedCity === city
                ? "border-[#0f766e] bg-[#0f766e] text-white shadow-sm"
                : "border-[#dce7e4] bg-white text-[#4b6675] shadow-sm shadow-[#123047]/5 hover:border-[#67b9b1] hover:text-[#0f766e]"
            }`}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
