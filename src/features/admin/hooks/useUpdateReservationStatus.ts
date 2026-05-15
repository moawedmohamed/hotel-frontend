import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminReservationsApi } from "../api/adminReservationsApi";

interface UpdateReservationPayload {
  reservationId: number;
  status: string;
}

export const useUpdateReservationStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ reservationId, status }: UpdateReservationPayload) =>
      adminReservationsApi.updateReservationStatus(reservationId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "reservations"] });
    },
  });
};
