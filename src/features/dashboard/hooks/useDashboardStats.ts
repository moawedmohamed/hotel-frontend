import { useQuery } from "@tanstack/react-query";
import { adminDashboardApi } from "../api/adminDashboardApi";
import type { DashboardStats } from "../types/dashboard.types";

export const useDashboardStats = () => {
  return useQuery<DashboardStats>({
    queryKey: ["admin-dashboard", "stats"],
    queryFn: adminDashboardApi.getDashboardStats,
    staleTime: 1000 * 60,
  });
};
