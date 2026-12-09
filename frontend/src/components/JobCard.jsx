
import {
    MapPin,
    BriefcaseBusiness,
    ArrowUpRight,
    GraduationCap,
  } from "lucide-react";
  
  export default function JobCard({ job }) {
    const initials = job.company
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  
    return (
      <article className="group flex h-full flex-col rounded-2xl border border-[#dce7e4] bg-white p-5 shadow-sm shadow-[#123047]/5 transition hover:-translate-y-0.5 hover:border-[#77bdb5] hover:shadow-lg hover:shadow-[#0f766e]/10">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dff5f1] font-bold text-[#0f766e]">
            {initials}
          </div>
  
          <div className="min-w-0">
            <h2 className="font-bold leading-snug text-[#123047] group-hover:text-[#0f766e]">
              {job.title}
            </h2>
  
            <p className="mt-1 text-sm text-[#667f8d]">
              {job.company}
            </p>
          </div>
        </div>
  
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#eff4f3] px-3 py-1.5 text-xs font-medium text-[#526e7b]">
            <MapPin size={14} />
            {job.city}
          </span>
  
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#eff4f3] px-3 py-1.5 text-xs font-medium text-[#526e7b]">
            <BriefcaseBusiness size={14} />
            {job.experience}
          </span>
        </div>
  
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-2 border-t border-[#edf2f1] pt-4">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#237568]">
              <GraduationCap size={16} />
              Fresher friendly
            </span>
  
            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#e4f3f0] px-3 py-2 text-sm font-semibold text-[#115e59] transition hover:bg-[#0f766e] hover:text-white"
            >
              View job
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </article>
    );
  }
  