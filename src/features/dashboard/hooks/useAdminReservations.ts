import { useQuery } from "@tanstack/react-query";
import { adminDashboardApi } from "../api/adminDashboardApi";
import type { AdminReservationsResponse } from "../types/dashboard.types";

export const useAdminReservations = (page: number, limit: number) => {
  return useQuery<AdminReservationsResponse>({
    queryKey: ["admin-dashboard", "reservations", page, limit],
    queryFn: () => adminDashboardApi.getReservations(page, limit),
    placeholderData: (prev) => prev,
  });
};
