import axiosInstance from "../../../shared/api/axios";
import type {
  AdminReservationsResponse,
} from "../../dashboard/types/dashboard.types";

export const adminReservationsApi = {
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

  updateReservationStatus: async (
    reservationId: number,
    status: string
  ) => {
    const res = await axiosInstance.patch(`/admin/reservations/${reservationId}/status`, {
      status,
    });
    return res.data;
  },

  deleteReservation: async (reservationId: number) => {
    const res = await axiosInstance.delete(`/admin/reservations/${reservationId}`);
    return res.data;
  },
};
