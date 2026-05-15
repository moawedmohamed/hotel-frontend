import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminReservationsApi } from "../api/adminReservationsApi";

export const useDeleteReservation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (reservationId: number) =>
            adminReservationsApi.deleteReservation(reservationId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "reservations"] });
        },
    });
};
