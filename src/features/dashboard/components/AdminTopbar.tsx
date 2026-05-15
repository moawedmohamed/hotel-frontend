import { Search, CalendarRange, ArrowUpRight } from "lucide-react";
import type { ReportRange } from "../types/dashboard.types";
import { reportRangeOptions } from "../constants/dashboard.constants";

interface AdminTopbarProps {
  range: ReportRange;
  onRangeChange: (value: ReportRange) => void;
}

export const AdminTopbar = ({ range, onRangeChange }: AdminTopbarProps) => {
  return (
    <div className="mt-15  flex flex-col gap-4 border-b border-[#ece4d8] pb-6 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-[#b28a5b]">
          Operations Overview
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-[#1d2b3a]">
          Performance Intelligence
        </h1>
        <p className="mt-2 text-sm text-[#6c6358]">
          A live pulse on occupancy, revenue, and guest activity.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b]">
          <CalendarRange className="h-4 w-4 text-[#b28a5b]" />
          <select
            value={range}
            onChange={(event) =>
              onRangeChange(event.target.value as ReportRange)
            }
            className="bg-transparent text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b] outline-none"
          >
            {reportRangeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b28a5b]" />
          <input
            placeholder="Search guests or rooms"
            className="w-60 rounded-full border border-[#eadfd2] bg-white px-9 py-2 text-xs text-[#5a4a3b] placeholder:text-[#a28d76]"
          />
        </div>
        <button className="flex items-center gap-2 rounded-full bg-[#1d2b3a] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-sm transition hover:bg-[#283b50]">
          Export PDF
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
