import { useQuery } from "@tanstack/react-query";
import { adminReservationsApi } from "../api/adminReservationsApi";
import type { AdminReservationsResponse } from "../../dashboard/types/dashboard.types";

export const useAdminReservationsPage = (page: number, limit: number) => {
  return useQuery<AdminReservationsResponse>({
    queryKey: ["admin", "reservations", page, limit],
    queryFn: () => adminReservationsApi.getReservations(page, limit),
    placeholderData: (prev) => prev,
  });
};
