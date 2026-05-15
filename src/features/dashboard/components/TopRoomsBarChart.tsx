import type { TopBookedRoom } from "../types/dashboard.types";
import { formatNumber } from "../utils/formatters";

interface TopRoomsBarChartProps {
  data: TopBookedRoom[];
}

export const TopRoomsBarChart = ({ data }: TopRoomsBarChartProps) => {
  const maxValue = Math.max(...data.map((item) => item.totalBookings), 1);

  return (
    <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
            Top Rooms
          </p>
          <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
            Most booked suites
          </p>
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b28a5b]">
          Popularity
        </p>
      </div>

      {data.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#eadfd2] bg-[#fbf7f1] px-4 py-6 text-center text-sm text-[#6c6358]">
          No booking data available.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {data.map((item, index) => {
            const width = (item.totalBookings / maxValue) * 100;
            return (
              <div key={item.roomId} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-[#3f3b36]">
                  <span>{item.title}</span>
                  <span className="text-xs font-semibold text-[#1d2b3a]">
                    {formatNumber(item.totalBookings)}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#f0e8dc]">
                  <div
                    className={`h-2 rounded-full ${
                      index === 0 ? "bg-[#8c6a3a]" : "bg-[#1d2b3a]"
                    }`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
