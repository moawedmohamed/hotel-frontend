import {
  reservationStatusLabels,
  reservationStatusStyles,
} from "../../dashboard/constants/dashboard.constants";

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span
      className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
        reservationStatusStyles[status] ||
        "bg-[#f4e6cf] text-[#7a5a18] border-[#e4d2b6]"
      }`}
    >
      {reservationStatusLabels[status] || status}
    </span>
  );
};
