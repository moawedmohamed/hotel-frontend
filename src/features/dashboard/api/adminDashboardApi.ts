import axiosInstance from "../../../shared/api/axios";
import type {
  AdminReservationsResponse,
  DashboardStats,
  ReportRange,
  ReportsResult,
} from "../types/dashboard.types";

export const adminDashboardApi = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    const res = await axiosInstance.get<DashboardStats>("/admin/dashboard");
    return res.data;
  },

  getReports: async (range: ReportRange): Promise<ReportsResult> => {
    const res = await axiosInstance.get<ReportsResult>("/admin/reports", {
      params: { range },
    });
    return res.data;
  },

  getReservations: async (
    page: number,
    limit: number
  ): Promise<AdminReservationsResponse> => {
    const res = await axiosInstance.get<AdminReservationsResponse>(
      "/admin/reservations",
      { params: { page, limit } }
    );
    return res.data;
  },
};
