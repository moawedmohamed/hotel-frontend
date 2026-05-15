import type { RevenuePoint } from "../types/dashboard.types";
import { formatCurrency } from "../utils/formatters";

interface RevenueLineChartProps {
  data: RevenuePoint[];
}

const buildPath = (points: { x: number; y: number }[]) => {
  if (points.length === 0) return "";
  return points.reduce(
    (path, point, index) =>
      index === 0
        ? `M ${point.x} ${point.y}`
        : `${path} L ${point.x} ${point.y}`,
    "",
  );
};

export const RevenueLineChart = ({ data }: RevenueLineChartProps) => {
  const maxRevenue = Math.max(...data.map((item) => item.revenue), 1);
  const minRevenue = Math.min(...data.map((item) => item.revenue), 0);
  const chartHeight = 160;
  const chartWidth = 360;
  const padding = 16;

  const points = data.map((item, index) => {
    const x =
      padding +
      (index / Math.max(1, data.length - 1)) * (chartWidth - padding * 2);
    const ratio = (item.revenue - minRevenue) / (maxRevenue - minRevenue || 1);
    const y = chartHeight - padding - ratio * (chartHeight - padding * 2);
    return { x, y };
  });

  return (
    <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
            Revenue Trends
          </p>
          <p className="mt-2 text-xl font-semibold text-[#1d2b3a]">
            {formatCurrency(data.reduce((sum, item) => sum + item.revenue, 0))}
          </p>
        </div>
        <div className="text-right text-xs text-[#7b6c5c]">
          <p>Current period</p>
          <p className="mt-1 text-sm font-semibold text-[#1d2b3a]">
            {formatCurrency(maxRevenue)} peak
          </p>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#eadfd2] bg-[#fbf7f1] px-4 py-6 text-center text-sm text-[#6c6358]">
          No revenue data available for this range.
        </div>
      ) : (
        <div className="mt-6">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-40 w-full"
            role="img"
            aria-label="Revenue trend chart"
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#b8925c" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#b8925c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`${buildPath(points)} L ${chartWidth - padding} ${chartHeight - padding} L ${padding} ${chartHeight - padding} Z`}
              fill="url(#revenueGradient)"
            />
            <path
              d={buildPath(points)}
              fill="none"
              stroke="#8c6a3a"
              strokeWidth="2.5"
            />
            {points.map((point, index) => (
              <circle
                key={`${point.x}-${point.y}`}
                cx={point.x}
                cy={point.y}
                r={index === points.length - 1 ? 4 : 3}
                fill="#1d2b3a"
              />
            ))}
          </svg>
          <div className="mt-4 flex justify-between text-[11px] uppercase tracking-[0.2em] text-[#7b6c5c]">
            {data.map((item) => (
              <span key={item.month}>{item.month}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
