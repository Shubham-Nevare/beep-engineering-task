
import { BriefcaseBusiness } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dce7e4] bg-[#fbfdfc]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-[#0f766e] p-2 text-white shadow-sm shadow-teal-900/10">
            <BriefcaseBusiness size={22} />
          </div>

          <span className="text-xl font-bold tracking-tight text-[#123047]">
            beep<span className="text-[#0f766e]">jobs.</span>
          </span>
        </div>

        <span className="rounded-full border border-[#f4d69a] bg-[#fff8e7] px-3 py-1.5 text-xs font-semibold text-[#8a5a00]">
          Fresher Edition
        </span>
      </div>
    </header>
  );
}
