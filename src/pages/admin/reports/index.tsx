import { useState } from "react";
import { Download } from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { SectionHeader } from "../../../features/admin/components/SectionHeader";
import { RevenueLineChart } from "../../../features/dashboard/components/RevenueLineChart";
import { TopRoomsBarChart } from "../../../features/dashboard/components/TopRoomsBarChart";
import { StatusBreakdown } from "../../../features/dashboard/components/StatusBreakdown";
import { reportRangeOptions } from "../../../features/dashboard/constants/dashboard.constants";
import { useReports } from "../../../features/dashboard/hooks/useReports";
import type { ReportRange } from "../../../features/dashboard/types/dashboard.types";

export const AdminReportsPage = () => {
  const [range, setRange] = useState<ReportRange>("month");
  const { data, isLoading, isError } = useReports(range);

  return (
    <AdminLayout>
      <div className="space-y-8 rounded-3xl bg-[#f8f3ec] px-4 pb-10 pt-6 sm:px-6">
        <SectionHeader
          eyebrow="Reports"
          title="Analytics & Insights"
          subtitle="Track performance trends across revenue, bookings, and demand."
          actions={
            <>
              <div className=" flex  items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b]">
                <select
                  value={range}
                  onChange={(event) =>
                    setRange(event.target.value as ReportRange)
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
              <button className="flex items-center gap-2 rounded-full bg-[#1d2b3a] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-sm transition hover:bg-[#283b50]">
                <Download className="h-4 w-4" />
                Export PDF
              </button>
            </>
          }
        />

        {isLoading ? (
          <p className="text-sm text-[#6c6358]">Loading report data...</p>
        ) : isError ? (
          <p className="text-sm text-[#9b4a3b]">Unable to load report data.</p>
        ) : (
          <>
            <section className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
              <RevenueLineChart data={data?.revenueByMonth ?? []} />
              <StatusBreakdown data={data?.reservationsByStatus ?? []} />
            </section>
            <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
              <TopRoomsBarChart data={data?.topBookedRooms ?? []} />
              <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
                  Top booked rooms
                </p>
                <div className="mt-4 space-y-4 text-sm">
                  {data?.topBookedRooms.map((room, index) => (
                    <div
                      key={room.roomId}
                      className="flex items-center justify-between rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3"
                    >
                      <div>
                        <p className="font-semibold text-[#1d2b3a]">
                          {room.title}
                        </p>
                        <p className="text-xs text-[#7b6c5c]">
                          Rank #{index + 1}
                        </p>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b28a5b]">
                        {room.totalBookings} bookings
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </AdminLayout>
  );
};
