import { useQuery } from "@tanstack/react-query";
import { adminDashboardApi } from "../api/adminDashboardApi";
import type { ReportRange, ReportsResult } from "../types/dashboard.types";

export const useReports = (range: ReportRange) => {
  return useQuery<ReportsResult>({
    queryKey: ["admin-dashboard", "reports", range],
    queryFn: () => adminDashboardApi.getReports(range),
    staleTime: 1000 * 60,
  });
};
