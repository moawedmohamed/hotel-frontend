import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  supporting?: string;
  icon?: ReactNode;
  accent?: string;
}

export const StatCard = ({
  label,
  value,
  supporting,
  icon,
  accent = "#b28a5b",
}: StatCardProps) => {
  return (
    <div className="rounded-2xl border border-[#eadfd2] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
          {label}
        </p>
        {icon && (
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4e6cf]"
            style={{ color: accent }}
          >
            {icon}
          </span>
        )}
      </div>
      <div className="mt-4 text-2xl font-semibold text-[#1d2b3a]">{value}</div>
      {supporting && (
        <p className="mt-2 text-xs text-[#7b6c5c]">{supporting}</p>
      )}
    </div>
  );
};
