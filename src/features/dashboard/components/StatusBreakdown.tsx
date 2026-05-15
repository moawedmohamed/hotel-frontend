import type { ReservationStatusCount } from "../types/dashboard.types";
import {
  reservationStatusLabels,
  reservationStatusStyles,
} from "../constants/dashboard.constants";

interface StatusBreakdownProps {
  data: ReservationStatusCount[];
}

export const StatusBreakdown = ({ data }: StatusBreakdownProps) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
            Reservation Status
          </p>
          <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
            Booking distribution
          </p>
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b28a5b]">
          {total} total
        </p>
      </div>

      {data.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#eadfd2] bg-[#fbf7f1] px-4 py-6 text-center text-sm text-[#6c6358]">
          No reservations for this range.
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {data.map((item) => (
            <div
              key={item.status}
              className="flex items-center justify-between rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-4 py-3 text-sm"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#7b6c5c]">
                  {reservationStatusLabels[item.status] || item.status}
                </p>
                <p className="mt-1 text-lg font-semibold text-[#1d2b3a]">
                  {item.count}
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                  reservationStatusStyles[item.status] ||
                  "bg-[#f4e6cf] text-[#7a5a18] border-[#e4d2b6]"
                }`}
              >
                {Math.round((item.count / total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
