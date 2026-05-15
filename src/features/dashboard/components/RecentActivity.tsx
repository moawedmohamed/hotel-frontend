import type { AdminReservation } from "../types/dashboard.types";
import { formatShortDate } from "../utils/formatters";

interface RecentActivityProps {
  data: AdminReservation[];
  isLoading: boolean;
  isError: boolean;
}

export const RecentActivity = ({
  data,
  isLoading,
  isError,
}: RecentActivityProps) => {
  return (
    <div className=" rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
            Recent Activity
          </p>
          <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
            Latest reservations
          </p>
        </div>
        <button className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b28a5b]">
          View all
        </button>
      </div>

      {isLoading ? (
        <p className="mt-6 text-sm text-[#6c6358]">Loading activity...</p>
      ) : isError ? (
        <p className="mt-6 text-sm text-[#9b4a3b]">
          Unable to load recent activity.
        </p>
      ) : data.length === 0 ? (
        <p className="mt-6 text-sm text-[#6c6358]">
          No recent reservations yet.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {data.map((reservation) => (
            <div
              key={reservation.id}
              className="flex items-center justify-between rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-[#1d2b3a]">
                  {reservation.guest?.username || "Guest"}
                </p>
                <p className="text-xs text-[#7b6c5c]">
                  {reservation.room?.title || "Room"}
                  <span className="text-[#b28a5b]">•</span>{" "}
                  {formatShortDate(reservation.checkIn)}
                </p>
              </div>
              <div className="text-right text-xs text-[#7b6c5c]">
                <p className="uppercase tracking-[0.2em]">
                  {reservation.status}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1d2b3a]">
                  {reservation.numberOfNights} nights
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
