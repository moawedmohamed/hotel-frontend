import type { ReportRange } from "../types/dashboard.types";

export const reportRangeOptions: { label: string; value: ReportRange }[] = [
  { label: "Weekly", value: "week" },
  { label: "Monthly", value: "month" },
  { label: "Yearly", value: "year" },
];

export const reservationStatusLabels: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  completed: "Completed",
};

export const reservationStatusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Completed", value: "completed" },
];

export const reservationStatusStyles: Record<string, string> = {
  pending: "bg-[#f4e6cf] text-[#7a5a18] border-[#e4d2b6]",
  confirmed: "bg-[#e1f1e4] text-[#2b6b3c] border-[#cbe4d0]",
  cancelled: "bg-[#f7d7d7] text-[#8b3d3d] border-[#efc1c1]",
  completed: "bg-[#dfe9f6] text-[#2b4f7a] border-[#c6d8f0]",
};
