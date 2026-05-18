import { useMemo, useState } from "react";
import { BarChart3, BedDouble, Users, Wallet } from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { AdminTopbar } from "../../../features/dashboard/components/AdminTopbar";
import { StatCard } from "../../../features/dashboard/components/StatCard";
import { RevenueLineChart } from "../../../features/dashboard/components/RevenueLineChart";
import { TopRoomsBarChart } from "../../../features/dashboard/components/TopRoomsBarChart";
import { StatusBreakdown } from "../../../features/dashboard/components/StatusBreakdown";
import { RecentActivity } from "../../../features/dashboard/components/RecentActivity";
import { ReservationsTable } from "../../../features/dashboard/components/ReservationsTable";
import { useDashboardStats } from "../../../features/dashboard/hooks/useDashboardStats";
import { useReports } from "../../../features/dashboard/hooks/useReports";
import { useAdminReservations } from "../../../features/dashboard/hooks/useAdminReservations";
import type { ReportRange } from "../../../features/dashboard/types/dashboard.types";
import {
  formatCurrency,
  formatNumber,
} from "../../../features/dashboard/utils/formatters";

export const AdminDashboardPage = () => {
  const [range, setRange] = useState<ReportRange>("month");

  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
  } = useDashboardStats();
  const {
    data: reports,
    isLoading: reportsLoading,
    isError: reportsError,
  } = useReports(range);
  const {
    data: reservations,
    isLoading: reservationsLoading,
    isError: reservationsError,
  } = useAdminReservations(1, 6);
  console.log(reports)
  const recentReservations = useMemo(
    () => reservations?.data.slice(0, 4) ?? [],
    [reservations],
  );

  const statsCards = stats
    ? [
        {
          label: "Occupancy rate",
          value: stats.occupancyRate,
          supporting: `${stats.availableRooms} available rooms`,
          icon: <BarChart3 className="h-4 w-4" />,
        },
        {
          label: "Monthly revenue",
          value: formatCurrency(stats.monthlyRevenue),
          supporting: "Current month",
          icon: <Wallet className="h-4 w-4" />,
        },
        {
          label: "Total reservations",
          value: formatNumber(stats.totalReservations),
          supporting: `${stats.confirmedReservations} confirmed`,
          icon: <BedDouble className="h-4 w-4" />,
        },
        {
          label: "Active guests",
          value: formatNumber(stats.totalUsers),
          supporting: `${stats.totalHotels} hotels`,
          icon: <Users className="h-4 w-4" />,
        },
      ]
    : [];

  return (
    <AdminLayout>
      <div className="space-y-8 rounded-3xl bg-[#f8f3ec] px-4 pb-10 pt-6 sm:px-6">
        <div className="lg:hidden">
          <div className="rounded-2xl border border-[#eadfd2] bg-[#0b1b2b] px-5 py-4 text-white">
            <p className="text-xs uppercase tracking-[0.4em] text-[#bfa06a]">
              Royal Reserve
            </p>
            <p className="mt-2 text-lg font-semibold">Admin Dashboard</p>
          </div>
        </div>

        <AdminTopbar range={range} onRangeChange={setRange} />

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {statsLoading &&
            Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`stat-skeleton-${index}`}
                className="h-28 rounded-2xl border border-[#eadfd2] bg-white/80 p-4 shadow-sm"
              >
                <div className="h-3 w-24 rounded bg-[#f0e8dc]" />
                <div className="mt-4 h-6 w-20 rounded bg-[#f0e8dc]" />
                <div className="mt-4 h-3 w-28 rounded bg-[#f0e8dc]" />
              </div>
            ))}
          {!statsLoading && statsError && (
            <div className="col-span-full rounded-2xl border border-[#eadfd2] bg-white p-6 text-sm text-[#9b4a3b]">
              Unable to load dashboard stats.
            </div>
          )}
          {!statsLoading &&
            !statsError &&
            statsCards.map((card) => (
              <StatCard
                key={card.label}
                label={card.label}
                value={card.value}
                supporting={card.supporting}
                icon={card.icon}
              />
            ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <RevenueLineChart data={reports?.revenueByMonth ?? []} />
          <div className="space-y-6">
            <StatusBreakdown data={reports?.reservationsByStatus ?? []} />
            <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
                Performance Snapshot
              </p>
              <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
                {stats
                  ? `${formatNumber(stats.totalRooms)} rooms in rotation`
                  : "Room inventory"}
              </p>
              <p className="mt-3 text-sm text-[#6c6358]">
                {stats
                  ? `${formatNumber(stats.pendingReservations)} reservations awaiting confirmation.`
                  : "Loading occupancy signals."}
              </p>
              <div className="mt-5 rounded-xl border border-[#eadfd2] bg-[#fbf7f1] p-4 text-xs text-[#7b6c5c]">
                Track daily occupancy and revenue for precision forecasting.
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <TopRoomsBarChart data={reports?.topBookedRooms ?? []} />
          <RecentActivity
            data={recentReservations}
            isLoading={reservationsLoading}
            isError={reservationsError}
          />
        </section>

        <section>
          <ReservationsTable
            data={reservations?.data ?? []}
            isLoading={reservationsLoading}
            isError={reservationsError}
          />
          {reportsLoading && (
            <p className="mt-3 text-xs uppercase tracking-[0.3em] text-[#7b6c5c]">
              Loading analytics...
            </p>
          )}
          {reportsError && (
            <p className="mt-3 text-xs text-[#9b4a3b]">
              Unable to load analytics for this range.
            </p>
          )}
        </section>
      </div>
    </AdminLayout>
  );
};
